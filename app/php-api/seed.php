<?php
declare(strict_types=1);
// Jalankan sekali untuk isi sample data:
//   php -S localhost:8080 -t .  (dari folder php-api)
//   buka di browser: http://localhost:8080/seed.php

$config = require __DIR__ . '/config.php';
$pdo = new PDO(
    sprintf('mysql:host=%s;dbname=%s;charset=%s', $config['db_host'], $config['db_name'], $config['db_charset']),
    $config['db_user'], $config['db_pass'],
    [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
);

function uuid(): string {
    $b = random_bytes(16);
    $b[6] = chr((ord($b[6]) & 0x0f) | 0x40);
    $b[8] = chr((ord($b[8]) & 0x3f) | 0x80);
    return vsprintf('%s%s-%s-%s-%s-%s%s%s', str_split(bin2hex($b), 4));
}

header('Content-Type: text/plain; charset=utf-8');
echo "=== SEED START ===\n";

// Bersihkan data lama (opsional)
$truncate = isset($_GET['fresh']);
if ($truncate) {
    $pdo->exec('SET FOREIGN_KEY_CHECKS = 0');
    foreach (['sessions','admin_log','komisi','agen_downline','agen_landing','agen_link',
              'kupon','banner','notifikasi','doa_favorite','doa','kajian_register','kajian',
              'komunitas_group','family','dokumen','cicilan_payment','cicilan','tabungan_tx',
              'tabungan','booking','paket','users'] as $t) {
        $pdo->exec("TRUNCATE TABLE $t");
    }
    $pdo->exec('SET FOREIGN_KEY_CHECKS = 1');
    echo "Tables truncated.\n";
}

// ============================================================
// USERS — termasuk admin & jamaah & agen
// ============================================================
$users = [
    ['nama' => 'Super Admin', 'email' => 'super@umroh.id', 'password' => 'admin123', 'role' => 'super_admin'],
    ['nama' => 'Admin Operasional', 'email' => 'admin@umroh.id', 'password' => 'admin123', 'role' => 'admin'],
    ['nama' => 'Finance Manager', 'email' => 'finance@umroh.id', 'password' => 'admin123', 'role' => 'finance'],
    ['nama' => 'Marketing Lead', 'email' => 'marketing@umroh.id', 'password' => 'admin123', 'role' => 'marketing'],

    ['nama' => 'Ahmad Hidayat', 'email' => 'ahmad@email.com', 'password' => 'jamaah123', 'role' => 'agen', 'agen_tier' => 'gold', 'agen_code' => 'AHMAD2026', 'kota' => 'Bandung', 'phone' => '081234567890', 'nik' => '3273201505850001'],
    ['nama' => 'Fatimah Az-Zahra', 'email' => 'fatimah@email.com', 'password' => 'jamaah123', 'role' => 'jamaah', 'kota' => 'Bandung', 'phone' => '081234567891'],
    ['nama' => 'Budi Santoso', 'email' => 'budi@email.com', 'password' => 'jamaah123', 'role' => 'jamaah', 'kota' => 'Jakarta', 'phone' => '081234567892'],
    ['nama' => 'Siti Nurhaliza', 'email' => 'siti@email.com', 'password' => 'jamaah123', 'role' => 'jamaah', 'kota' => 'Surabaya'],
    ['nama' => 'Hendra Pratama', 'email' => 'hendra@email.com', 'password' => 'jamaah123', 'role' => 'agen', 'agen_tier' => 'silver', 'agen_code' => 'HENDRA01', 'kota' => 'Yogyakarta'],
    ['nama' => 'Rini Kusuma', 'email' => 'rini@email.com', 'password' => 'jamaah123', 'role' => 'jamaah', 'kota' => 'Semarang'],
    ['nama' => 'Hj. Aminah', 'email' => 'aminah@email.com', 'password' => 'jamaah123', 'role' => 'jamaah', 'kota' => 'Solo'],
    ['nama' => 'Bagus Setiawan', 'email' => 'bagus@email.com', 'password' => 'jamaah123', 'role' => 'jamaah', 'kota' => 'Malang'],
];
$userIds = [];
foreach ($users as $u) {
    $id = uuid();
    $userIds[$u['email']] = $id;
    $pdo->prepare(
        'INSERT INTO users (id, nama, email, phone, password_hash, role, agen_tier, agen_code, nik, kota, avatar_initial, member_sejak)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, "2024-07-15")'
    )->execute([
        $id, $u['nama'], $u['email'], $u['phone'] ?? null,
        password_hash($u['password'], PASSWORD_BCRYPT),
        $u['role'], $u['agen_tier'] ?? 'none', $u['agen_code'] ?? null,
        $u['nik'] ?? null, $u['kota'] ?? null, strtoupper(substr($u['nama'], 0, 1))
    ]);
}
echo "Users: " . count($users) . "\n";

// ============================================================
// PAKET
// ============================================================
$pakets = [
    ['kategori' => 'reguler', 'nama' => 'Umroh Reguler 9 Hari', 'harga' => 32500000, 'durasi' => 9, 'airline' => 'Saudia', 'hotel' => 'Bintang 4', 'tgl' => '2026-06-15', 'kuota' => 40, 'sisa' => 8, 'popular' => 1, 'ill' => 'ramadhan',
     'inc' => ['Tiket PP', 'Visa', 'Hotel Mekkah ★4', 'Hotel Madinah ★4', 'Muthawif', 'Ziarah']],
    ['kategori' => 'reguler', 'nama' => 'Umroh Premium 12 Hari', 'harga' => 45900000, 'durasi' => 12, 'airline' => 'Garuda', 'hotel' => 'Bintang 5', 'tgl' => '2026-07-22', 'kuota' => 30, 'sisa' => 5, 'popular' => 0, 'ill' => 'haji',
     'inc' => ['Tiket PP Garuda', 'Visa', 'Movenpick Mekkah ★5', 'Pullman Madinah ★5', 'Muthawif', 'Manasik']],
    ['kategori' => 'reguler', 'nama' => 'Umroh Plus Turki', 'harga' => 52000000, 'durasi' => 14, 'airline' => 'Turkish', 'hotel' => 'Bintang 5', 'tgl' => '2026-08-10', 'kuota' => 40, 'sisa' => 12, 'popular' => 0, 'ill' => 'backpacker',
     'inc' => ['Umroh + Tour Istanbul', 'Visa Turki & Saudi', 'Hotel ★5', 'City Tour']],
    ['kategori' => 'backpacker', 'nama' => 'Backpacker Hemat 9 Hari', 'harga' => 22500000, 'durasi' => 9, 'airline' => 'Air Asia', 'hotel' => 'Bintang 3', 'tgl' => '2026-06-20', 'kuota' => 30, 'sisa' => 15, 'popular' => 0, 'ill' => 'backpacker',
     'inc' => ['Tiket transit', 'Visa', 'Hotel ★3 area Misfalah', 'Bus reguler']],
    ['kategori' => 'backpacker', 'nama' => 'Backpacker Mahasiswa', 'harga' => 19900000, 'durasi' => 9, 'airline' => 'Salam Air', 'hotel' => 'Bintang 3', 'tgl' => '2026-07-05', 'kuota' => 25, 'sisa' => 20, 'popular' => 0, 'ill' => 'backpacker',
     'inc' => ['Tiket via Muscat', 'Visa', 'Sharing 4 bed', 'Tanpa muthawif']],
    ['kategori' => 'furoda', 'nama' => 'Haji Furoda VVIP 23 Hari', 'harga' => 295000000, 'durasi' => 23, 'airline' => 'Garuda Bisnis', 'hotel' => 'ZamZam ★5', 'tgl' => '2026-06-01', 'kuota' => 10, 'sisa' => 3, 'popular' => 0, 'ill' => 'furoda',
     'inc' => ['Visa Furoda Resmi', 'Tenda VIP Arafah-Mina', 'Garuda Business Class', 'Hotel Tower ZamZam']],
    ['kategori' => 'furoda', 'nama' => 'Haji Furoda Eksekutif', 'harga' => 245000000, 'durasi' => 25, 'airline' => 'Saudia Bisnis', 'hotel' => 'Bintang 5', 'tgl' => '2026-06-01', 'kuota' => 12, 'sisa' => 6, 'popular' => 0, 'ill' => 'furoda',
     'inc' => ['Visa Furoda', 'Tenda Eksekutif', 'Hotel Hilton ★5', 'Pembimbing Ustadz']],
];
$paketIds = [];
foreach ($pakets as $p) {
    $id = uuid();
    $paketIds[] = $id;
    $pdo->prepare(
        'INSERT INTO paket (id, kategori, nama, harga, durasi_hari, airline, hotel, tgl_berangkat, kuota, sisa_kuota, popular, illustration, includes_json)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
    )->execute([
        $id, $p['kategori'], $p['nama'], $p['harga'], $p['durasi'], $p['airline'], $p['hotel'],
        $p['tgl'], $p['kuota'], $p['sisa'], $p['popular'], $p['ill'], json_encode($p['inc'], JSON_UNESCAPED_UNICODE)
    ]);
}
echo "Paket: " . count($pakets) . "\n";

// ============================================================
// TABUNGAN untuk semua jamaah/agen
// ============================================================
foreach ($userIds as $email => $uid) {
    $u = $users[array_search($email, array_column($users, 'email'))];
    if (!in_array($u['role'], ['jamaah', 'agen'], true)) continue;
    $tabId = uuid();
    $saldo = $u['email'] === 'ahmad@email.com' ? 8450000 : random_int(500000, 12000000);
    $va = '8808' . str_pad((string)random_int(100000000000, 999999999999), 12, '0', STR_PAD_LEFT);
    $pdo->prepare('INSERT INTO tabungan (id, user_id, va_number, va_bank, saldo, target_amount, target_paket, setor_bulanan) VALUES (?, ?, ?, "BSI", ?, ?, ?, 2000000)')
        ->execute([$tabId, $uid, $va, $saldo, 32500000, $paketIds[0]]);
    // Transaksi dummy
    foreach ([
        ['in', 'Setoran Bulanan', 2000000, '2026-05-12', 'BSI VA'],
        ['in', 'Setoran', 2000000, '2026-05-01', 'BSI VA'],
        ['out', 'DP Cicilan Paket', 5000000, '2026-04-20', 'Internal'],
        ['in', 'Setoran Awal', 9000000, '2026-04-15', 'Transfer'],
    ] as $tx) {
        $pdo->prepare('INSERT INTO tabungan_tx (id, tabungan_id, tipe, label, amount, method, tanggal) VALUES (?, ?, ?, ?, ?, ?, ?)')
            ->execute([uuid(), $tabId, $tx[0], $tx[1], $tx[2], $tx[4], $tx[3]]);
    }
}
echo "Tabungan + transaksi dummy: OK\n";

// ============================================================
// FAMILY untuk Ahmad
// ============================================================
$ahmadId = $userIds['ahmad@email.com'];
foreach ([
    ['Fatimah Az-Zahra', 'Istri', 38, '3201234567890002', 1],
    ['Hasan Hidayat', 'Anak', 12, '3201234567890003', 0],
    ['Husein Hidayat', 'Anak', 9, '3201234567890004', 0],
    ['Hj. Aminah', 'Ibu', 65, '3201234567890005', 1],
] as $f) {
    $pdo->prepare('INSERT INTO family (id, user_id, nama, hubungan, umur, nik, is_mahram) VALUES (?, ?, ?, ?, ?, ?, ?)')
        ->execute([uuid(), $ahmadId, $f[0], $f[1], $f[2], $f[3], $f[4]]);
}
echo "Family: OK\n";

// ============================================================
// DOKUMEN untuk Ahmad
// ============================================================
foreach ([
    ['KTP', 'verified', '2024-07-20', null],
    ['Paspor', 'verified', '2024-08-15', '2029-08-15'],
    ['Foto Paspor 4x6', 'verified', '2024-08-15', null],
    ['Kartu Vaksin Meningitis', 'pending', null, null],
    ['Surat Kesehatan', 'rejected', '2026-05-10', null],
] as $d) {
    $pdo->prepare('INSERT INTO dokumen (id, user_id, jenis, status, uploaded_at, expire_date) VALUES (?, ?, ?, ?, ?, ?)')
        ->execute([uuid(), $ahmadId, $d[0], $d[1], $d[2] ?? date('Y-m-d'), $d[3]]);
}
echo "Dokumen: OK\n";

// ============================================================
// BANNER PROMO
// ============================================================
$banners = [
    ['Promo Ramadhan 2026', 'Diskon hingga Rp 2.5jt', 'TERBATAS', 'Lihat Promo', '/paket', 'ramadhan'],
    ['Haji Furoda 2026', 'Visa resmi, tanpa antri', 'VVIP', 'Daftar Sekarang', '/furoda', 'furoda'],
    ['Backpacker Hemat', 'Mulai Rp 19.9jt', 'HEMAT', 'Pilih Paket', '/backpacker', 'backpacker'],
    ['Umroh Dulu, Bayar Kemudian', '0% margin hingga 24 bulan', 'SYARIAH', 'Ajukan', '/cicilan', 'cicilan'],
    ['Manasik Haji & Umroh', 'Kajian gratis tiap Sabtu', 'GRATIS', 'Gabung', '/komunitas', 'haji'],
];
foreach ($banners as $i => $b) {
    $pdo->prepare('INSERT INTO banner (id, judul, subtitle, tag, cta_label, cta_link, illustration, urutan) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
        ->execute([uuid(), $b[0], $b[1], $b[2], $b[3], $b[4], $b[5], $i]);
}
echo "Banner: " . count($banners) . "\n";

// ============================================================
// DOA
// ============================================================
$doas = [
    ['umroh', 'Niat Umroh', 'لَبَّيْكَ اللَّهُمَّ عُمْرَةً', 'Labbaikallahumma \'umratan', 'Aku penuhi panggilan-Mu Ya Allah untuk melaksanakan umroh.', 1],
    ['umroh', 'Talbiyah', 'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ', 'Labbaika Allahumma labbaik, labbaika la syarika laka labbaik', 'Aku penuhi panggilan-Mu Ya Allah, tidak ada sekutu bagi-Mu, aku penuhi panggilan-Mu.', 2],
    ['tawaf', 'Doa Tawaf (Tiap Putaran)', 'سُبْحَانَ اللهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَهَ إِلَّا اللهُ وَاللهُ أَكْبَرُ', 'Subhanallah walhamdulillah wa laa ilaaha illallah wallahu akbar', 'Maha Suci Allah, segala puji bagi Allah, tiada Tuhan selain Allah, Allah Maha Besar.', 1],
    ['tawaf', 'Doa Hajar Aswad', 'بِسْمِ اللهِ وَاللهُ أَكْبَرُ', 'Bismillahi wallahu akbar', 'Dengan nama Allah, Allah Maha Besar.', 2],
    ['sai', 'Doa Sa\'i', 'رَبِّ اغْفِرْ وَارْحَمْ وَتَجَاوَزْ عَمَّا تَعْلَمُ', 'Rabbighfir warham wa tajaawaz \'ammaa ta\'lam', 'Ya Tuhanku, ampunilah, sayangilah, dan maafkanlah apa yang Engkau ketahui.', 1],
    ['haji', 'Niat Haji', 'لَبَّيْكَ اللَّهُمَّ حَجًّا', 'Labbaikallahumma hajjan', 'Aku penuhi panggilan-Mu Ya Allah untuk melaksanakan ibadah haji.', 1],
    ['haji', 'Doa Wukuf di Arafah', 'لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ', 'Laa ilaaha illallaahu wahdahu laa syariikalah', 'Tiada Tuhan selain Allah Yang Esa, tiada sekutu bagi-Nya.', 2],
];
foreach ($doas as $d) {
    $pdo->prepare('INSERT INTO doa (id, kategori, judul, arabic, latin, arti, urutan) VALUES (?, ?, ?, ?, ?, ?, ?)')
        ->execute([uuid(), $d[0], $d[1], $d[2], $d[3], $d[4], $d[5]]);
}
echo "Doa: " . count($doas) . "\n";

// ============================================================
// KOMUNITAS GROUP & KAJIAN
// ============================================================
foreach ([
    ['Calon Jamaah Umroh 2026', 'whatsapp', 487],
    ['Kajian Motivasi Haji', 'whatsapp', 1240],
    ['Tabungan Umroh Bersama', 'whatsapp', 892],
    ['Info Furoda 2026', 'telegram', 345],
] as $g) {
    $pdo->prepare('INSERT INTO komunitas_group (id, nama, platform, jumlah_anggota, link) VALUES (?, ?, ?, ?, ?)')
        ->execute([uuid(), $g[0], $g[1], $g[2], 'https://chat.whatsapp.com/dummy']);
}
foreach ([
    ['Persiapan Mental & Spiritual Umroh', 'Ust. Abdul Somad', '2026-05-15 20:00:00', 'ramadhan'],
    ['Manasik Haji & Umroh Lengkap', 'Ust. Khalid Basalamah', '2026-05-16 09:00:00', 'haji'],
    ['Motivasi Niat Lurus Berhaji', 'Ust. Adi Hidayat', '2026-05-17 19:30:00', 'furoda'],
    ['Fiqih Haji Praktis', 'Ust. Yusuf Mansur', '2026-05-22 20:00:00', 'haji'],
] as $k) {
    $pdo->prepare('INSERT INTO kajian (id, judul, ustadz, tanggal, illustration, lokasi) VALUES (?, ?, ?, ?, ?, "Online (Zoom)")')
        ->execute([uuid(), $k[0], $k[1], $k[2], $k[3]]);
}
echo "Komunitas + Kajian: OK\n";

// ============================================================
// NOTIFIKASI awal untuk Ahmad
// ============================================================
foreach ([
    ['success', 'Setoran berhasil', 'Setoran Rp 2.000.000 ke tabungan umroh sudah masuk.'],
    ['info', 'Kajian Sabtu', 'Manasik Haji & Umroh Lengkap bersama Ust. Khalid besok 09.00 WIB.'],
    ['warning', 'Dokumen perlu update', 'Surat Kesehatan ditolak — silakan upload ulang.'],
    ['promo', 'Promo Ramadhan 2026', 'Diskon hingga Rp 2.500.000 untuk paket reguler.'],
] as $n) {
    $pdo->prepare('INSERT INTO notifikasi (id, user_id, tipe, judul, pesan) VALUES (?, ?, ?, ?, ?)')
        ->execute([uuid(), $ahmadId, $n[0], $n[1], $n[2]]);
}
echo "Notifikasi: OK\n";

// ============================================================
// BOOKING contoh (riwayat Ahmad)
// ============================================================
foreach ([
    [$paketIds[0], 1, 32500000, 5000000, 'partial', 'Menunggu Visa'],
    [$paketIds[1], 2, 91800000, 91800000, 'selesai', null],
] as $b) {
    $pdo->prepare('INSERT INTO booking (id, user_id, paket_id, jumlah_jamaah, total_bayar, sudah_dibayar, status, step) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
        ->execute([uuid(), $ahmadId, $b[0], $b[1], $b[2], $b[3], $b[4], $b[5]]);
}
echo "Booking: OK\n";

echo "\n=== SEED SELESAI ===\n";
echo "Login Admin: super@umroh.id / admin123\n";
echo "Login Jamaah: ahmad@email.com / jamaah123\n";
