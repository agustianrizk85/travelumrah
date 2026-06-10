<?php
declare(strict_types=1);

// ─────────────────────────────────────────────────────────────
// CONFIG
// ─────────────────────────────────────────────────────────────
$configPath = __DIR__ . '/config.php';
if (!file_exists($configPath)) {
    header('Content-Type: application/json; charset=utf-8');
    http_response_code(500);
    echo json_encode(['message' => 'Missing config.php. Salin config.example.php → config.php']);
    exit;
}
$config = require $configPath;

// ─────────────────────────────────────────────────────────────
// CORS
// ─────────────────────────────────────────────────────────────
$rawOrigins = $config['cors_origin'] ?? '*';
$allowed = is_array($rawOrigins) ? $rawOrigins : array_map('trim', explode(',', (string) $rawOrigins));
$reqOrigin = $_SERVER['HTTP_ORIGIN'] ?? '';
$corsOrigin = in_array('*', $allowed, true)
    ? ($reqOrigin !== '' ? $reqOrigin : '*')
    : (in_array($reqOrigin, $allowed, true) ? $reqOrigin : $allowed[0]);
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: ' . $corsOrigin);
header('Access-Control-Allow-Credentials: true');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Access-Control-Max-Age: 86400');
header('Vary: Origin');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }

// ─────────────────────────────────────────────────────────────
// DB
// ─────────────────────────────────────────────────────────────
try {
    $pdo = new PDO(
        sprintf('mysql:host=%s;dbname=%s;charset=%s', $config['db_host'], $config['db_name'], $config['db_charset'] ?? 'utf8mb4'),
        $config['db_user'], $config['db_pass'],
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
         PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
         PDO::ATTR_EMULATE_PREPARES => false]
    );
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(['message' => 'DB connection failed', 'error' => $e->getMessage()]);
    exit;
}

// ─────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────
function uuid(): string {
    $b = random_bytes(16);
    $b[6] = chr((ord($b[6]) & 0x0f) | 0x40);
    $b[8] = chr((ord($b[8]) & 0x3f) | 0x80);
    return vsprintf('%s%s-%s-%s-%s-%s%s%s', str_split(bin2hex($b), 4));
}
function send(int $status, array $body): void {
    http_response_code($status);
    echo json_encode($body);
    exit;
}
function readJson(): array {
    $raw = file_get_contents('php://input') ?: '';
    $d = $raw === '' ? null : json_decode($raw, true);
    return is_array($d) ? $d : [];
}
function bearerToken(): ?string {
    $h = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
    if ($h === '' && function_exists('apache_request_headers')) {
        $hh = apache_request_headers();
        $h = $hh['Authorization'] ?? $hh['authorization'] ?? '';
    }
    if (preg_match('/Bearer\s+([A-Za-z0-9]+)/', $h, $m)) return $m[1];
    return null;
}
function authUser(PDO $pdo): array {
    $token = bearerToken();
    if (!$token) send(401, ['message' => 'Unauthorized']);
    $stmt = $pdo->prepare(
        'SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id
         WHERE s.token = :t AND s.expires_at > NOW() LIMIT 1'
    );
    $stmt->execute([':t' => $token]);
    $u = $stmt->fetch();
    if (!$u) send(401, ['message' => 'Session expired']);
    unset($u['password_hash']);
    return $u;
}
function requireRole(array $u, array $roles): void {
    if (!in_array($u['role'], $roles, true)) send(403, ['message' => 'Forbidden']);
}
function ensureTabungan(PDO $pdo, string $userId): array {
    $stmt = $pdo->prepare('SELECT * FROM tabungan WHERE user_id = ? LIMIT 1');
    $stmt->execute([$userId]);
    $t = $stmt->fetch();
    if ($t) return $t;
    $tabId = uuid();
    $va = '8808' . str_pad((string) random_int(1, 999999999999), 12, '0', STR_PAD_LEFT);
    $pdo->prepare('INSERT INTO tabungan (id, user_id, va_number, va_bank, saldo) VALUES (?, ?, ?, "BSI", 0)')
        ->execute([$tabId, $userId, $va]);
    return ['id' => $tabId, 'user_id' => $userId, 'va_number' => $va, 'va_bank' => 'BSI', 'saldo' => 0, 'target_amount' => 0];
}

// ─────────────────────────────────────────────────────────────
// ROUTER
// ─────────────────────────────────────────────────────────────
$method = $_SERVER['REQUEST_METHOD'];
$path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?? '/';
$path = preg_replace('#^/api/?#', '/', $path);
$path = preg_replace('#^/index\.php/?#', '/', $path);
$path = rtrim($path, '/');
if ($path === '') $path = '/';

// ============================================================
// AUTH
// ============================================================
if ($method === 'POST' && $path === '/auth/register') {
    $d = readJson();
    $nama = trim((string)($d['nama'] ?? ''));
    $email = strtolower(trim((string)($d['email'] ?? '')));
    $password = (string)($d['password'] ?? '');
    $phone = trim((string)($d['phone'] ?? ''));
    if (strlen($nama) < 2) send(400, ['message' => 'Nama minimal 2 karakter']);
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) send(400, ['message' => 'Email tidak valid']);
    if (strlen($password) < 6) send(400, ['message' => 'Password minimal 6 karakter']);

    $check = $pdo->prepare('SELECT id FROM users WHERE email = ? LIMIT 1');
    $check->execute([$email]);
    if ($check->fetch()) send(409, ['message' => 'Email sudah terdaftar']);

    $userId = uuid();
    $initial = strtoupper(substr($nama, 0, 1));
    $pdo->prepare(
        'INSERT INTO users (id, nama, email, phone, password_hash, role, avatar_initial, member_sejak)
         VALUES (?, ?, ?, ?, ?, "jamaah", ?, CURDATE())'
    )->execute([$userId, $nama, $email, $phone, password_hash($password, PASSWORD_BCRYPT), $initial]);

    ensureTabungan($pdo, $userId);

    $token = bin2hex(random_bytes(32));
    $pdo->prepare('INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, DATE_ADD(NOW(), INTERVAL ? SECOND))')
        ->execute([$token, $userId, (int) ($config['session_ttl'] ?? 2592000)]);

    send(200, ['token' => $token, 'user' => ['id' => $userId, 'nama' => $nama, 'email' => $email, 'role' => 'jamaah']]);
}

if ($method === 'POST' && $path === '/auth/login') {
    $d = readJson();
    $email = strtolower(trim((string)($d['email'] ?? '')));
    $password = (string)($d['password'] ?? '');
    $stmt = $pdo->prepare('SELECT * FROM users WHERE email = ? LIMIT 1');
    $stmt->execute([$email]);
    $u = $stmt->fetch();
    if (!$u || !password_verify($password, $u['password_hash'])) send(401, ['message' => 'Email atau password salah']);
    if ($u['status'] !== 'active') send(403, ['message' => 'Akun tidak aktif']);

    $token = bin2hex(random_bytes(32));
    $pdo->prepare('INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, DATE_ADD(NOW(), INTERVAL ? SECOND))')
        ->execute([$token, $u['id'], (int) ($config['session_ttl'] ?? 2592000)]);
    unset($u['password_hash']);
    send(200, ['token' => $token, 'user' => $u]);
}

if ($method === 'POST' && $path === '/auth/logout') {
    $token = bearerToken();
    if ($token) $pdo->prepare('DELETE FROM sessions WHERE token = ?')->execute([$token]);
    send(200, ['ok' => true]);
}

if ($method === 'GET' && $path === '/auth/me') {
    $u = authUser($pdo);
    send(200, ['user' => $u]);
}

if ($method === 'PUT' && $path === '/auth/profile') {
    $u = authUser($pdo);
    $d = readJson();
    $fields = ['nama','phone','nik','tgl_lahir','kota','alamat'];
    $sets = [];
    $vals = [];
    foreach ($fields as $f) {
        if (array_key_exists($f, $d)) { $sets[] = "$f = ?"; $vals[] = $d[$f]; }
    }
    if (!$sets) send(400, ['message' => 'Tidak ada perubahan']);
    $vals[] = $u['id'];
    $pdo->prepare('UPDATE users SET ' . implode(', ', $sets) . ' WHERE id = ?')->execute($vals);
    send(200, ['ok' => true]);
}

// ============================================================
// PAKET
// ============================================================
if ($method === 'GET' && $path === '/paket') {
    $kat = $_GET['kategori'] ?? null;
    $sql = 'SELECT * FROM paket WHERE status = "active"';
    $args = [];
    if ($kat) { $sql .= ' AND kategori = ?'; $args[] = $kat; }
    $sql .= ' ORDER BY popular DESC, tgl_berangkat ASC';
    $stmt = $pdo->prepare($sql);
    $stmt->execute($args);
    $rows = $stmt->fetchAll();
    foreach ($rows as &$r) $r['includes'] = $r['includes_json'] ? json_decode($r['includes_json'], true) : [];
    send(200, ['paket' => $rows]);
}

if ($method === 'GET' && preg_match('#^/paket/([^/]+)$#', $path, $m)) {
    $stmt = $pdo->prepare('SELECT * FROM paket WHERE id = ? LIMIT 1');
    $stmt->execute([$m[1]]);
    $p = $stmt->fetch();
    if (!$p) send(404, ['message' => 'Paket tidak ditemukan']);
    $p['includes'] = $p['includes_json'] ? json_decode($p['includes_json'], true) : [];
    send(200, ['paket' => $p]);
}

// ============================================================
// BANNER & DOA & KAJIAN (public)
// ============================================================
if ($method === 'GET' && $path === '/banner') {
    $stmt = $pdo->query('SELECT * FROM banner WHERE status = "active" ORDER BY urutan ASC');
    send(200, ['banner' => $stmt->fetchAll()]);
}

if ($method === 'GET' && $path === '/doa') {
    $kat = $_GET['kategori'] ?? null;
    $sql = 'SELECT * FROM doa';
    $args = [];
    if ($kat && $kat !== 'all') { $sql .= ' WHERE kategori = ?'; $args[] = $kat; }
    $sql .= ' ORDER BY urutan ASC, judul ASC';
    $stmt = $pdo->prepare($sql);
    $stmt->execute($args);
    send(200, ['doa' => $stmt->fetchAll()]);
}

if ($method === 'GET' && $path === '/kajian') {
    $stmt = $pdo->query('SELECT * FROM kajian WHERE status IN ("upcoming","live") ORDER BY tanggal ASC LIMIT 20');
    send(200, ['kajian' => $stmt->fetchAll()]);
}

if ($method === 'POST' && preg_match('#^/kajian/([^/]+)/register$#', $path, $m)) {
    $u = authUser($pdo);
    try {
        $pdo->prepare('INSERT INTO kajian_register (id, kajian_id, user_id) VALUES (?, ?, ?)')
            ->execute([uuid(), $m[1], $u['id']]);
        $pdo->prepare('UPDATE kajian SET pendaftar = pendaftar + 1 WHERE id = ?')->execute([$m[1]]);
        send(200, ['ok' => true]);
    } catch (Throwable $e) { send(409, ['message' => 'Sudah terdaftar']); }
}

if ($method === 'GET' && $path === '/komunitas') {
    $stmt = $pdo->query('SELECT * FROM komunitas_group WHERE status = "active" ORDER BY jumlah_anggota DESC');
    send(200, ['groups' => $stmt->fetchAll()]);
}

// ============================================================
// TABUNGAN
// ============================================================
if ($method === 'GET' && $path === '/tabungan') {
    $u = authUser($pdo);
    $t = ensureTabungan($pdo, $u['id']);
    $stmt = $pdo->prepare('SELECT * FROM tabungan_tx WHERE tabungan_id = ? ORDER BY tanggal DESC, created_at DESC LIMIT 50');
    $stmt->execute([$t['id']]);
    send(200, ['tabungan' => $t, 'transactions' => $stmt->fetchAll()]);
}

if ($method === 'POST' && $path === '/tabungan/setor') {
    $u = authUser($pdo);
    $d = readJson();
    $amount = (int)($d['amount'] ?? 0);
    if ($amount <= 0) send(400, ['message' => 'Jumlah tidak valid']);
    $t = ensureTabungan($pdo, $u['id']);
    $pdo->prepare('INSERT INTO tabungan_tx (id, tabungan_id, tipe, label, amount, method, tanggal) VALUES (?, ?, "in", ?, ?, ?, CURDATE())')
        ->execute([uuid(), $t['id'], $d['label'] ?? 'Setoran', $amount, $d['method'] ?? 'BSI VA']);
    $pdo->prepare('UPDATE tabungan SET saldo = saldo + ? WHERE id = ?')->execute([$amount, $t['id']]);
    send(200, ['ok' => true]);
}

if ($method === 'PUT' && $path === '/tabungan/target') {
    $u = authUser($pdo);
    $d = readJson();
    $t = ensureTabungan($pdo, $u['id']);
    $pdo->prepare('UPDATE tabungan SET target_amount = ?, target_paket = ?, setor_bulanan = ? WHERE id = ?')
        ->execute([(int)($d['target_amount'] ?? 0), $d['target_paket'] ?? null, (int)($d['setor_bulanan'] ?? 0), $t['id']]);
    send(200, ['ok' => true]);
}

// ============================================================
// BOOKING
// ============================================================
if ($method === 'POST' && $path === '/booking') {
    $u = authUser($pdo);
    $d = readJson();
    $paketId = (string)($d['paket_id'] ?? '');
    $jumlah = max(1, (int)($d['jumlah_jamaah'] ?? 1));
    $stmt = $pdo->prepare('SELECT * FROM paket WHERE id = ? AND status = "active" LIMIT 1');
    $stmt->execute([$paketId]);
    $p = $stmt->fetch();
    if (!$p) send(404, ['message' => 'Paket tidak tersedia']);
    if ($p['sisa_kuota'] < $jumlah) send(400, ['message' => 'Kuota tidak mencukupi']);

    $bookingId = uuid();
    $total = (int)$p['harga'] * $jumlah;
    $pdo->prepare(
        'INSERT INTO booking (id, user_id, paket_id, jumlah_jamaah, total_bayar, status, step)
         VALUES (?, ?, ?, ?, ?, "pending", "Menunggu DP")'
    )->execute([$bookingId, $u['id'], $paketId, $jumlah, $total]);
    $pdo->prepare('UPDATE paket SET sisa_kuota = sisa_kuota - ? WHERE id = ?')->execute([$jumlah, $paketId]);
    $pdo->prepare('INSERT INTO notifikasi (id, user_id, tipe, judul, pesan) VALUES (?, ?, "success", ?, ?)')
        ->execute([uuid(), $u['id'], 'Booking diterima', 'Booking ' . $p['nama'] . ' menunggu DP.']);
    send(200, ['booking_id' => $bookingId, 'total' => $total]);
}

if ($method === 'GET' && $path === '/booking') {
    $u = authUser($pdo);
    $stmt = $pdo->prepare(
        'SELECT b.*, p.nama AS paket_nama, p.illustration, p.durasi_hari, p.tgl_berangkat
         FROM booking b JOIN paket p ON p.id = b.paket_id
         WHERE b.user_id = ? ORDER BY b.created_at DESC'
    );
    $stmt->execute([$u['id']]);
    send(200, ['bookings' => $stmt->fetchAll()]);
}

// ============================================================
// CICILAN
// ============================================================
if ($method === 'POST' && $path === '/cicilan') {
    $u = authUser($pdo);
    $d = readJson();
    $cicId = uuid();
    $pdo->prepare(
        'INSERT INTO cicilan (id, user_id, paket_id, tenor_bulan, dp_persen, margin_persen, dp_amount, total_amount, cicilan_per_bulan, status, tgl_pengajuan)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, "pengajuan", CURDATE())'
    )->execute([
        $cicId, $u['id'], $d['paket_id'], (int)$d['tenor_bulan'], (float)$d['dp_persen'], (float)$d['margin_persen'],
        (int)$d['dp_amount'], (int)$d['total_amount'], (int)$d['cicilan_per_bulan']
    ]);
    send(200, ['cicilan_id' => $cicId]);
}

if ($method === 'GET' && $path === '/cicilan') {
    $u = authUser($pdo);
    $stmt = $pdo->prepare('SELECT c.*, p.nama AS paket_nama FROM cicilan c JOIN paket p ON p.id = c.paket_id WHERE c.user_id = ? ORDER BY c.created_at DESC');
    $stmt->execute([$u['id']]);
    send(200, ['cicilan' => $stmt->fetchAll()]);
}

// ============================================================
// DOKUMEN
// ============================================================
if ($method === 'GET' && $path === '/dokumen') {
    $u = authUser($pdo);
    $stmt = $pdo->prepare('SELECT * FROM dokumen WHERE user_id = ? ORDER BY uploaded_at DESC');
    $stmt->execute([$u['id']]);
    send(200, ['dokumen' => $stmt->fetchAll()]);
}

if ($method === 'POST' && $path === '/dokumen') {
    $u = authUser($pdo);
    $d = readJson();
    $pdo->prepare('INSERT INTO dokumen (id, user_id, jenis, nama_file, url, status) VALUES (?, ?, ?, ?, ?, "pending")')
        ->execute([uuid(), $u['id'], $d['jenis'], $d['nama_file'] ?? null, $d['url'] ?? null]);
    send(200, ['ok' => true]);
}

// ============================================================
// FAMILY / MAHRAM
// ============================================================
if ($method === 'GET' && $path === '/family') {
    $u = authUser($pdo);
    $stmt = $pdo->prepare('SELECT * FROM family WHERE user_id = ? ORDER BY created_at ASC');
    $stmt->execute([$u['id']]);
    send(200, ['family' => $stmt->fetchAll()]);
}

if ($method === 'POST' && $path === '/family') {
    $u = authUser($pdo);
    $d = readJson();
    $id = uuid();
    $pdo->prepare('INSERT INTO family (id, user_id, nama, hubungan, umur, nik, is_mahram) VALUES (?, ?, ?, ?, ?, ?, ?)')
        ->execute([$id, $u['id'], $d['nama'], $d['hubungan'], (int)($d['umur'] ?? 0), $d['nik'] ?? null, !empty($d['is_mahram']) ? 1 : 0]);
    send(200, ['id' => $id]);
}

if ($method === 'PUT' && preg_match('#^/family/([^/]+)$#', $path, $m)) {
    $u = authUser($pdo);
    $d = readJson();
    $pdo->prepare('UPDATE family SET nama=?, hubungan=?, umur=?, nik=?, is_mahram=? WHERE id=? AND user_id=?')
        ->execute([$d['nama'], $d['hubungan'], (int)($d['umur'] ?? 0), $d['nik'] ?? null, !empty($d['is_mahram']) ? 1 : 0, $m[1], $u['id']]);
    send(200, ['ok' => true]);
}

if ($method === 'DELETE' && preg_match('#^/family/([^/]+)$#', $path, $m)) {
    $u = authUser($pdo);
    $pdo->prepare('DELETE FROM family WHERE id = ? AND user_id = ?')->execute([$m[1], $u['id']]);
    send(200, ['ok' => true]);
}

// ============================================================
// NOTIFIKASI
// ============================================================
if ($method === 'GET' && $path === '/notifikasi') {
    $u = authUser($pdo);
    $stmt = $pdo->prepare('SELECT * FROM notifikasi WHERE user_id = ? OR user_id IS NULL ORDER BY created_at DESC LIMIT 50');
    $stmt->execute([$u['id']]);
    send(200, ['notifikasi' => $stmt->fetchAll()]);
}

if ($method === 'POST' && $path === '/notifikasi/read-all') {
    $u = authUser($pdo);
    $pdo->prepare('UPDATE notifikasi SET dibaca = 1 WHERE user_id = ? AND dibaca = 0')->execute([$u['id']]);
    send(200, ['ok' => true]);
}

// ============================================================
// ADMIN — DASHBOARD STATS
// ============================================================
if ($method === 'GET' && $path === '/admin/stats') {
    $u = authUser($pdo);
    requireRole($u, ['super_admin','admin','finance']);
    $rev = (int) $pdo->query('SELECT IFNULL(SUM(sudah_dibayar),0) AS s FROM booking WHERE status IN ("dp_paid","partial","lunas","berangkat","selesai")')->fetchColumn();
    $jamaah = (int) $pdo->query('SELECT COUNT(*) FROM users WHERE role = "jamaah"')->fetchColumn();
    $bookingActive = (int) $pdo->query('SELECT COUNT(*) FROM booking WHERE status IN ("pending","dp_paid","partial","lunas")')->fetchColumn();
    $paketActive = (int) $pdo->query('SELECT COUNT(*) FROM paket WHERE status = "active"')->fetchColumn();
    send(200, ['stats' => [
        'revenue' => $rev,
        'jamaah' => $jamaah,
        'booking_active' => $bookingActive,
        'paket_active' => $paketActive,
    ]]);
}

// List semua user (super_admin only) dengan filter role
if ($method === 'GET' && $path === '/admin/users') {
    $u = authUser($pdo);
    requireRole($u, ['super_admin']);
    $role = $_GET['role'] ?? null;
    $sql = 'SELECT id, nama, email, phone, kota, role, agen_tier, agen_code, status, member_sejak FROM users';
    $args = [];
    if ($role) { $sql .= ' WHERE role = ?'; $args[] = $role; }
    $sql .= ' ORDER BY created_at DESC LIMIT 500';
    $stmt = $pdo->prepare($sql);
    $stmt->execute($args);
    send(200, ['users' => $stmt->fetchAll()]);
}

// Buat user baru (super_admin only — bisa buat admin/finance/marketing/agen/jamaah)
if ($method === 'POST' && $path === '/admin/users') {
    $u = authUser($pdo);
    requireRole($u, ['super_admin']);
    $d = readJson();
    $nama = trim((string)($d['nama'] ?? ''));
    $email = strtolower(trim((string)($d['email'] ?? '')));
    $password = (string)($d['password'] ?? '');
    $role = (string)($d['role'] ?? 'jamaah');
    $allowedRoles = ['jamaah','agen','admin','finance','marketing','super_admin'];
    if (!in_array($role, $allowedRoles, true)) send(400, ['message' => 'Role tidak valid']);
    if (strlen($nama) < 2) send(400, ['message' => 'Nama minimal 2 karakter']);
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) send(400, ['message' => 'Email tidak valid']);
    if (strlen($password) < 6) send(400, ['message' => 'Password minimal 6 karakter']);

    $check = $pdo->prepare('SELECT id FROM users WHERE email = ? LIMIT 1');
    $check->execute([$email]);
    if ($check->fetch()) send(409, ['message' => 'Email sudah terdaftar']);

    $id = uuid();
    $pdo->prepare(
        'INSERT INTO users (id, nama, email, phone, password_hash, role, agen_tier, agen_code, kota, avatar_initial, member_sejak, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURDATE(), "active")'
    )->execute([
        $id, $nama, $email, $d['phone'] ?? null,
        password_hash($password, PASSWORD_BCRYPT),
        $role,
        $d['agen_tier'] ?? ($role === 'agen' ? 'silver' : 'none'),
        $d['agen_code'] ?? null,
        $d['kota'] ?? null,
        strtoupper(substr($nama, 0, 1))
    ]);

    if (in_array($role, ['jamaah','agen'], true)) ensureTabungan($pdo, $id);

    // Audit log
    $pdo->prepare('INSERT INTO admin_log (id, user_id, aksi, target, target_id, detail, ip) VALUES (?, ?, "create_user", "users", ?, ?, ?)')
        ->execute([uuid(), $u['id'], $id, "Buat user $role: $email", $_SERVER['REMOTE_ADDR'] ?? null]);

    send(200, ['id' => $id, 'nama' => $nama, 'email' => $email, 'role' => $role]);
}

// Update user (super_admin) — ubah role / status / reset password
if ($method === 'PUT' && preg_match('#^/admin/users/([^/]+)$#', $path, $m)) {
    $u = authUser($pdo);
    requireRole($u, ['super_admin']);
    $d = readJson();
    $sets = []; $vals = [];
    foreach (['nama','email','phone','kota','role','agen_tier','agen_code','status'] as $f) {
        if (array_key_exists($f, $d)) { $sets[] = "$f = ?"; $vals[] = $d[$f]; }
    }
    if (!empty($d['password'])) {
        if (strlen($d['password']) < 6) send(400, ['message' => 'Password minimal 6 karakter']);
        $sets[] = 'password_hash = ?';
        $vals[] = password_hash($d['password'], PASSWORD_BCRYPT);
    }
    if (!$sets) send(400, ['message' => 'Tidak ada perubahan']);
    $vals[] = $m[1];
    $pdo->prepare('UPDATE users SET ' . implode(', ', $sets) . ' WHERE id = ?')->execute($vals);

    $pdo->prepare('INSERT INTO admin_log (id, user_id, aksi, target, target_id, ip) VALUES (?, ?, "update_user", "users", ?, ?)')
        ->execute([uuid(), $u['id'], $m[1], $_SERVER['REMOTE_ADDR'] ?? null]);
    send(200, ['ok' => true]);
}

// Hapus user (super_admin)
if ($method === 'DELETE' && preg_match('#^/admin/users/([^/]+)$#', $path, $m)) {
    $u = authUser($pdo);
    requireRole($u, ['super_admin']);
    if ($m[1] === $u['id']) send(400, ['message' => 'Tidak bisa menghapus akun sendiri']);
    $pdo->prepare('DELETE FROM users WHERE id = ?')->execute([$m[1]]);
    $pdo->prepare('INSERT INTO admin_log (id, user_id, aksi, target, target_id, ip) VALUES (?, ?, "delete_user", "users", ?, ?)')
        ->execute([uuid(), $u['id'], $m[1], $_SERVER['REMOTE_ADDR'] ?? null]);
    send(200, ['ok' => true]);
}

if ($method === 'GET' && $path === '/admin/jamaah') {
    $u = authUser($pdo);
    requireRole($u, ['super_admin','admin','finance']);
    $stmt = $pdo->query('SELECT id, nama, email, phone, kota, status, member_sejak, role FROM users WHERE role = "jamaah" ORDER BY created_at DESC LIMIT 200');
    send(200, ['jamaah' => $stmt->fetchAll()]);
}

if ($method === 'GET' && $path === '/admin/booking') {
    $u = authUser($pdo);
    requireRole($u, ['super_admin','admin','finance']);
    $stmt = $pdo->query(
        'SELECT b.*, u.nama AS jamaah_nama, p.nama AS paket_nama
         FROM booking b JOIN users u ON u.id = b.user_id JOIN paket p ON p.id = b.paket_id
         ORDER BY b.created_at DESC LIMIT 100'
    );
    send(200, ['booking' => $stmt->fetchAll()]);
}

// ─────────────────────────────────────────────────────────────
// 404
// ─────────────────────────────────────────────────────────────
send(404, ['message' => 'Endpoint not found', 'path' => $path, 'method' => $method]);
