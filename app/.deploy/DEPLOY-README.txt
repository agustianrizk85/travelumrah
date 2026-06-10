═══════════════════════════════════════════════════════════════
  TRAVEL UMROH — DEPLOYMENT README
═══════════════════════════════════════════════════════════════

ISI ZIP:
  /              → frontend SPA (React build) — upload ke public_html
  /assets/       → JS/CSS/asset bundle (hashed filenames)
  /api/          → backend PHP REST API
  /api/schema.sql       → struktur DB (import sekali)
  /api/config.php       → kredensial DB (WAJIB EDIT)
  /api/seed-superadmin.php  → bikin super admin
  /api/seed.php         → opsional: isi data sample lengkap

═══════════════════════════════════════════════════════════════
  STEP-BY-STEP DEPLOY (cPanel / shared hosting)
═══════════════════════════════════════════════════════════════

1. UPLOAD
   Extract isi zip ini langsung ke public_html (root domain).
   Struktur akhir di hosting:
     public_html/index.html
     public_html/.htaccess
     public_html/assets/...
     public_html/api/index.php
     public_html/api/config.php
     ...

2. BUAT DATABASE MySQL di cPanel
   - cPanel → MySQL Databases
   - Buat database baru (mis. "umroh_db")
   - Buat user DB + password, link ke database, beri ALL PRIVILEGES

3. EDIT KREDENSIAL DB
   Buka file: public_html/api/config.php
   Ganti:
     'db_host'  => 'localhost',
     'db_name'  => 'umroh_db',         ← ganti
     'db_user'  => 'cpaneluser_dbuser',← ganti
     'db_pass'  => 'PASSWORD_DB',      ← ganti
     'cors_origin' => 'https://domain-anda.com',  ← ganti dari '*'

4. IMPORT SCHEMA
   - cPanel → phpMyAdmin → pilih DB → tab Import
   - Upload file: api/schema.sql
   - Klik Go

5. BIKIN SUPER ADMIN
   Buka URL di browser:
     https://domain-anda.com/api/seed-superadmin.php
   → Default: super@umroh.id / SuperAdmin123!

   Atau custom:
     https://domain-anda.com/api/seed-superadmin.php?email=owner@xyz.com&password=Pass123!&nama=Owner

   ⚠ Setelah berhasil, HAPUS file seed-superadmin.php dari server
     untuk keamanan (atau rename).

6. (OPSIONAL) ISI DATA DEMO
   Kalau mau ada paket, kajian, banner contoh:
     https://domain-anda.com/api/seed.php?fresh=1
   ⚠ "?fresh=1" akan TRUNCATE semua tabel dulu — JANGAN dipakai
     di production yang sudah ada data real.

7. AKSES
   - https://domain-anda.com/         → user (login dulu)
   - https://domain-anda.com/admin    → admin dashboard

═══════════════════════════════════════════════════════════════
  TROUBLESHOOTING
═══════════════════════════════════════════════════════════════

■ Halaman muncul tapi login error "Network error"
  → .htaccess di /api/ belum aktif. Aktifkan mod_rewrite di hosting,
    atau hubungi support hosting.

■ "DB connection failed"
  → Cek api/config.php — host/user/pass salah.
    Di shared hosting biasanya db_user formatnya "cpaneluser_xxx".

■ Halaman utama 404 saat refresh di URL bukan "/"
  → mod_rewrite belum aktif atau AllowOverride None.
    Cek dengan upload file phpinfo() dan cari "mod_rewrite".

■ CORS error di browser console
  → Edit cors_origin di api/config.php ke domain frontend kamu,
    JANGAN pakai '*' di production.

■ Service Worker cache halaman lama
  → File sw.js sengaja tidak diaktifkan di build ini. Kalau ada
    SW lama dari deploy sebelumnya, user perlu F12 → Application →
    Service Workers → Unregister, lalu reload.

═══════════════════════════════════════════════════════════════
  LOGIN AKUN
═══════════════════════════════════════════════════════════════

Setelah seed-superadmin:
  Email     : super@umroh.id   (atau yang kamu set)
  Password  : SuperAdmin123!   (atau yang kamu set)
  Role      : super_admin
  Akses     : /admin → Manajemen User → bisa tambah admin lain

Setelah seed.php (lengkap):
  super@umroh.id      / admin123   (super admin)
  admin@umroh.id      / admin123   (admin operasional)
  finance@umroh.id    / admin123   (finance)
  marketing@umroh.id  / admin123   (marketing)
  ahmad@email.com     / jamaah123  (agen gold + jamaah)
  fatimah@email.com   / jamaah123  (jamaah)
  ... dst

═══════════════════════════════════════════════════════════════
v2.0 — Travel Umroh Mitra
═══════════════════════════════════════════════════════════════
