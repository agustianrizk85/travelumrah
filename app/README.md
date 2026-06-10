# Travel Umroh — App + Admin + API

Satu web (React + Vite + Tailwind 4) untuk user mobile + admin dashboard,
ditambah backend PHP + MySQL.

## Struktur

```
app/
├── index.html
├── src/
│   ├── App.tsx              → routing: /admin vs / (user)
│   ├── UserApp.tsx          → halaman user mobile
│   ├── Admin.tsx            → dashboard admin (multi-role)
│   ├── AuthPage.tsx         → login / register
│   ├── NotifPage.tsx        → notifikasi user
│   ├── lib/
│   │   ├── api.ts           → fetch client + endpoint mapping
│   │   └── auth.tsx         → AuthProvider + useAuth()
│   └── ...
├── public/                  → ikon, manifest
└── php-api/                 → backend PHP
    ├── schema.sql           → semua tabel MySQL
    ├── seed.php             → isi data sample
    ├── index.php            → REST endpoint
    ├── config.example.php
    ├── config.php           → kredensial DB (ganti)
    └── .htaccess
```

## Cara Jalanin (lokal)

### 1. Database MySQL
Buat database baru:
```sql
CREATE DATABASE tavelumroh CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Import schema:
```bash
mysql -u root tavelumroh < php-api/schema.sql
```

Edit `php-api/config.php` sesuai DB kamu (default: root, password kosong).

### 2. Seed data
```bash
cd php-api
php -S localhost:8080
```

Pilih salah satu:
- **Production / minimal**: `http://localhost:8080/seed-superadmin.php`
  → Hanya bikin satu Super Admin (`super@umroh.id` / `SuperAdmin123!`).
  Override via query: `?email=...&password=...&nama=...&reset=1` (reset = ganti password jika user sudah ada).
- **Demo lengkap**: `http://localhost:8080/seed.php?fresh=1`
  → Truncate semua tabel, lalu isi sample data: admin, jamaah, paket, dll.

### 3. Run frontend
```bash
cd app
npm install
npm run dev
```
Vite proxy `/api` → `localhost:8080` (PHP).

### 4. Login
- **Jamaah:** `ahmad@email.com` / `jamaah123`
- **Agen:** `ahmad@email.com` / `jamaah123` (role agen + jamaah)
- **Super Admin:** `super@umroh.id` / `admin123`
- **Admin Operasional:** `admin@umroh.id` / `admin123`
- **Finance:** `finance@umroh.id` / `admin123`

Jamaah → `/`, Admin → `/admin`.

## Build production
```bash
npm run build
```
Output di `dist/`. Upload dist + `php-api/` ke hosting:
- `dist/*` → public_html (atau subdomain frontend)
- `php-api/*` → public_html/api (sesuaikan vite proxy target di production)

## Endpoint utama

| Method | Path | Auth | Fungsi |
|---|---|---|---|
| POST | /api/auth/register | - | Daftar jamaah baru |
| POST | /api/auth/login | - | Login |
| GET | /api/auth/me | ✓ | Profil aktif |
| PUT | /api/auth/profile | ✓ | Update profil |
| GET | /api/paket?kategori= | - | List paket (reguler/backpacker/furoda) |
| GET | /api/tabungan | ✓ | Saldo + transaksi |
| POST | /api/tabungan/setor | ✓ | Catat setoran |
| POST | /api/booking | ✓ | Daftar paket |
| GET | /api/booking | ✓ | Riwayat booking |
| POST | /api/cicilan | ✓ | Pengajuan cicilan |
| GET/POST | /api/dokumen | ✓ | Dokumen jamaah |
| GET/POST/PUT/DELETE | /api/family | ✓ | Mahram & keluarga |
| GET | /api/notifikasi | ✓ | List notifikasi |
| GET | /api/doa | - | Master doa |
| GET | /api/kajian | - | Jadwal kajian |
| POST | /api/kajian/:id/register | ✓ | Daftar kajian |
| GET | /api/admin/stats | ✓ admin | Statistik dashboard |
| GET | /api/admin/jamaah | ✓ admin | List jamaah |
| GET | /api/admin/booking | ✓ admin | List semua booking |
| GET | /api/admin/users | ✓ super_admin | List semua user |
| POST | /api/admin/users | ✓ super_admin | Buat user baru (admin/jamaah/agen/dll) |
| PUT | /api/admin/users/:id | ✓ super_admin | Update user (role, status, reset password) |
| DELETE | /api/admin/users/:id | ✓ super_admin | Hapus user |

## Tabel database (ringkasan)
`users`, `sessions`, `paket`, `booking`, `tabungan`, `tabungan_tx`,
`cicilan`, `cicilan_payment`, `dokumen`, `family`, `komunitas_group`,
`kajian`, `kajian_register`, `doa`, `doa_favorite`, `notifikasi`,
`banner`, `kupon`, `agen_link`, `agen_landing`, `agen_downline`,
`komisi`, `admin_log`.

## Catatan
- Admin views lain (jamaah list, paket admin, finance, dll) sebagian masih
  pakai mock data — wire `apiAdmin.jamaah/booking/...` saat dibutuhkan.
- Upload file dokumen aktualnya belum disetup (kalo perlu storage, tambah
  endpoint multipart di PHP + folder uploads).
