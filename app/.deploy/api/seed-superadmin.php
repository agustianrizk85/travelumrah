<?php
declare(strict_types=1);
// Seeder khusus Super Admin — tanpa data sample lain.
// Jalankan sekali setelah schema.sql diimport:
//   php -S localhost:8080 -t .
//   buka: http://localhost:8080/seed-superadmin.php
//
// Default: super@umroh.id / SuperAdmin123!
// Bisa override via query: ?email=admin@xyz.com&password=Rahasia123&nama=Sutarno

$config = require __DIR__ . '/config.php';
$pdo = new PDO(
    sprintf('mysql:host=%s;dbname=%s;charset=%s', $config['db_host'], $config['db_name'], $config['db_charset']),
    $config['db_user'], $config['db_pass'],
    [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
);

header('Content-Type: text/plain; charset=utf-8');

function uuid(): string {
    $b = random_bytes(16);
    $b[6] = chr((ord($b[6]) & 0x0f) | 0x40);
    $b[8] = chr((ord($b[8]) & 0x3f) | 0x80);
    return vsprintf('%s%s-%s-%s-%s-%s%s%s', str_split(bin2hex($b), 4));
}

$email = strtolower(trim($_GET['email'] ?? 'super@umroh.id'));
$password = (string)($_GET['password'] ?? 'SuperAdmin123!');
$nama = trim($_GET['nama'] ?? 'Super Admin');

// Cek apakah sudah ada
$stmt = $pdo->prepare('SELECT id FROM users WHERE email = ? LIMIT 1');
$stmt->execute([$email]);
$existing = $stmt->fetch();

if ($existing) {
    echo "Super admin '$email' SUDAH ADA (id: {$existing['id']}).\n";
    echo "Apa mau reset password jadi '$password'? Tambah parameter ?reset=1\n\n";
    if (isset($_GET['reset']) && $_GET['reset'] === '1') {
        $pdo->prepare('UPDATE users SET password_hash = ?, role = "super_admin", status = "active" WHERE id = ?')
            ->execute([password_hash($password, PASSWORD_BCRYPT), $existing['id']]);
        echo "✓ Password & role direset.\n";
    }
} else {
    $id = uuid();
    $pdo->prepare(
        'INSERT INTO users (id, nama, email, password_hash, role, avatar_initial, member_sejak, status)
         VALUES (?, ?, ?, ?, "super_admin", ?, CURDATE(), "active")'
    )->execute([$id, $nama, $email, password_hash($password, PASSWORD_BCRYPT), strtoupper(substr($nama, 0, 1))]);
    echo "✓ Super Admin DIBUAT.\n";
    echo "  ID    : $id\n";
}

echo "  Nama  : $nama\n";
echo "  Email : $email\n";
echo "  Pass  : $password\n";
echo "\nLogin di /admin atau halaman utama → masuk → akses /admin.\n";
echo "\n⚠ Setelah login pertama, segera ganti password lewat menu profil.\n";
