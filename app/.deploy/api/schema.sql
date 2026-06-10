-- Travel Umroh & Haji — MySQL schema
-- Jalankan di phpMyAdmin atau via mysql CLI:
--   mysql -u USER -p DBNAME < schema.sql

SET NAMES utf8mb4;
SET time_zone = '+07:00';

-- ============================================================
-- USERS & AUTH
-- ============================================================
CREATE TABLE IF NOT EXISTS users (
  id              CHAR(36)      NOT NULL,
  nama            VARCHAR(120)  NOT NULL,
  email           VARCHAR(150)  NOT NULL,
  phone           VARCHAR(20)   DEFAULT NULL,
  password_hash   VARCHAR(255)  NOT NULL,
  role            ENUM('jamaah','agen','admin','finance','super_admin','marketing') NOT NULL DEFAULT 'jamaah',
  agen_tier       ENUM('none','silver','gold','platinum') NOT NULL DEFAULT 'none',
  agen_code       VARCHAR(30)   DEFAULT NULL,
  nik             VARCHAR(20)   DEFAULT NULL,
  tgl_lahir       DATE          DEFAULT NULL,
  kota            VARCHAR(80)   DEFAULT NULL,
  alamat          TEXT          DEFAULT NULL,
  avatar_initial  VARCHAR(4)    DEFAULT NULL,
  member_sejak    DATE          DEFAULT NULL,
  poin            INT           NOT NULL DEFAULT 0,
  status          ENUM('active','suspended','pending') NOT NULL DEFAULT 'active',
  created_at      TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uniq_email (email),
  UNIQUE KEY uniq_agen_code (agen_code),
  KEY idx_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS sessions (
  token       CHAR(64)   NOT NULL,
  user_id     CHAR(36)   NOT NULL,
  expires_at  TIMESTAMP  NOT NULL,
  created_at  TIMESTAMP  NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (token),
  KEY idx_session_user (user_id),
  CONSTRAINT fk_session_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- PAKET (UMROH / HAJI / BACKPACKER / FURODA)
-- ============================================================
CREATE TABLE IF NOT EXISTS paket (
  id              CHAR(36)      NOT NULL,
  kategori        ENUM('reguler','backpacker','furoda','plus') NOT NULL DEFAULT 'reguler',
  nama            VARCHAR(150)  NOT NULL,
  harga           BIGINT        NOT NULL,
  durasi_hari     INT           NOT NULL,
  airline         VARCHAR(80)   DEFAULT NULL,
  hotel           VARCHAR(80)   DEFAULT NULL,
  tgl_berangkat   DATE          DEFAULT NULL,
  kuota           INT           NOT NULL DEFAULT 0,
  sisa_kuota      INT           NOT NULL DEFAULT 0,
  popular         TINYINT(1)    NOT NULL DEFAULT 0,
  illustration    VARCHAR(40)   DEFAULT 'ramadhan',
  deskripsi       TEXT          DEFAULT NULL,
  includes_json   JSON          DEFAULT NULL,
  status          ENUM('active','closed','draft') NOT NULL DEFAULT 'active',
  created_at      TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_kategori (kategori),
  KEY idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- BOOKING (pendaftaran jamaah ke paket)
-- ============================================================
CREATE TABLE IF NOT EXISTS booking (
  id              CHAR(36)      NOT NULL,
  user_id         CHAR(36)      NOT NULL,
  paket_id        CHAR(36)      NOT NULL,
  agen_id         CHAR(36)      DEFAULT NULL,
  jumlah_jamaah   INT           NOT NULL DEFAULT 1,
  total_bayar     BIGINT        NOT NULL,
  sudah_dibayar   BIGINT        NOT NULL DEFAULT 0,
  status          ENUM('pending','dp_paid','partial','lunas','berangkat','selesai','batal') NOT NULL DEFAULT 'pending',
  step            VARCHAR(60)   DEFAULT NULL,
  rating          TINYINT       DEFAULT NULL,
  catatan         TEXT          DEFAULT NULL,
  created_at      TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at      TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_booking_user (user_id),
  KEY idx_booking_paket (paket_id),
  KEY idx_booking_status (status),
  CONSTRAINT fk_book_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_book_paket FOREIGN KEY (paket_id) REFERENCES paket(id) ON DELETE RESTRICT,
  CONSTRAINT fk_book_agen FOREIGN KEY (agen_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- TABUNGAN UMROH
-- ============================================================
CREATE TABLE IF NOT EXISTS tabungan (
  id              CHAR(36)      NOT NULL,
  user_id         CHAR(36)      NOT NULL,
  va_number       VARCHAR(30)   DEFAULT NULL,
  va_bank         VARCHAR(20)   DEFAULT 'BSI',
  saldo           BIGINT        NOT NULL DEFAULT 0,
  target_amount   BIGINT        DEFAULT 0,
  target_paket    CHAR(36)      DEFAULT NULL,
  setor_bulanan   BIGINT        DEFAULT 0,
  created_at      TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uniq_tabungan_user (user_id),
  CONSTRAINT fk_tab_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_tab_target FOREIGN KEY (target_paket) REFERENCES paket(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS tabungan_tx (
  id            CHAR(36)      NOT NULL,
  tabungan_id   CHAR(36)      NOT NULL,
  tipe          ENUM('in','out') NOT NULL,
  label         VARCHAR(120)  NOT NULL,
  amount        BIGINT        NOT NULL,
  method        VARCHAR(40)   DEFAULT NULL,
  tanggal       DATE          NOT NULL,
  created_at    TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_tx_tab (tabungan_id, tanggal),
  CONSTRAINT fk_tx_tab FOREIGN KEY (tabungan_id) REFERENCES tabungan(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- CICILAN (umroh dulu bayar kemudian)
-- ============================================================
CREATE TABLE IF NOT EXISTS cicilan (
  id              CHAR(36)      NOT NULL,
  user_id         CHAR(36)      NOT NULL,
  paket_id        CHAR(36)      NOT NULL,
  booking_id      CHAR(36)      DEFAULT NULL,
  tenor_bulan     INT           NOT NULL,
  dp_persen       DECIMAL(5,2)  NOT NULL,
  margin_persen   DECIMAL(5,2)  NOT NULL,
  dp_amount       BIGINT        NOT NULL,
  total_amount    BIGINT        NOT NULL,
  cicilan_per_bulan BIGINT      NOT NULL,
  status          ENUM('pengajuan','approved','running','lunas','default','tolak') NOT NULL DEFAULT 'pengajuan',
  tgl_pengajuan   DATE          NOT NULL,
  tgl_jatuh_tempo DATE          DEFAULT NULL,
  created_at      TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_cic_user (user_id),
  CONSTRAINT fk_cic_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_cic_paket FOREIGN KEY (paket_id) REFERENCES paket(id) ON DELETE RESTRICT,
  CONSTRAINT fk_cic_booking FOREIGN KEY (booking_id) REFERENCES booking(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS cicilan_payment (
  id              CHAR(36)      NOT NULL,
  cicilan_id      CHAR(36)      NOT NULL,
  cicilan_ke      INT           NOT NULL,
  amount          BIGINT        NOT NULL,
  tgl_bayar       DATE          DEFAULT NULL,
  tgl_jatuh_tempo DATE          NOT NULL,
  status          ENUM('upcoming','due','paid','late') NOT NULL DEFAULT 'upcoming',
  created_at      TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_cp_cic (cicilan_id, cicilan_ke),
  CONSTRAINT fk_cp_cic FOREIGN KEY (cicilan_id) REFERENCES cicilan(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- DOKUMEN JAMAAH
-- ============================================================
CREATE TABLE IF NOT EXISTS dokumen (
  id            CHAR(36)      NOT NULL,
  user_id       CHAR(36)      NOT NULL,
  jenis         VARCHAR(50)   NOT NULL,
  nama_file     VARCHAR(200)  DEFAULT NULL,
  url           VARCHAR(255)  DEFAULT NULL,
  status        ENUM('pending','verified','rejected') NOT NULL DEFAULT 'pending',
  catatan       TEXT          DEFAULT NULL,
  expire_date   DATE          DEFAULT NULL,
  uploaded_at   TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  verified_at   TIMESTAMP     NULL DEFAULT NULL,
  PRIMARY KEY (id),
  KEY idx_dok_user (user_id),
  CONSTRAINT fk_dok_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- MAHRAM / KELUARGA
-- ============================================================
CREATE TABLE IF NOT EXISTS family (
  id          CHAR(36)      NOT NULL,
  user_id     CHAR(36)      NOT NULL,
  nama        VARCHAR(120)  NOT NULL,
  hubungan    VARCHAR(30)   NOT NULL,
  umur        INT           DEFAULT NULL,
  nik         VARCHAR(20)   DEFAULT NULL,
  is_mahram   TINYINT(1)    NOT NULL DEFAULT 0,
  created_at  TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_fam_user (user_id),
  CONSTRAINT fk_fam_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- KOMUNITAS & KAJIAN
-- ============================================================
CREATE TABLE IF NOT EXISTS komunitas_group (
  id            CHAR(36)      NOT NULL,
  nama          VARCHAR(150)  NOT NULL,
  platform      ENUM('whatsapp','telegram','line') NOT NULL DEFAULT 'whatsapp',
  link          VARCHAR(255)  DEFAULT NULL,
  jumlah_anggota INT          NOT NULL DEFAULT 0,
  status        ENUM('active','full','closed') NOT NULL DEFAULT 'active',
  created_at    TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS kajian (
  id            CHAR(36)      NOT NULL,
  judul         VARCHAR(200)  NOT NULL,
  ustadz        VARCHAR(120)  NOT NULL,
  tanggal       DATETIME      NOT NULL,
  lokasi        VARCHAR(150)  DEFAULT 'Online',
  link_zoom     VARCHAR(255)  DEFAULT NULL,
  illustration  VARCHAR(40)   DEFAULT 'ramadhan',
  deskripsi     TEXT          DEFAULT NULL,
  kuota         INT           DEFAULT NULL,
  pendaftar     INT           NOT NULL DEFAULT 0,
  status        ENUM('upcoming','live','done','cancel') NOT NULL DEFAULT 'upcoming',
  created_at    TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_kajian_tgl (tanggal)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS kajian_register (
  id          CHAR(36)      NOT NULL,
  kajian_id   CHAR(36)      NOT NULL,
  user_id     CHAR(36)      NOT NULL,
  created_at  TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uniq_kreg (kajian_id, user_id),
  CONSTRAINT fk_kreg_kajian FOREIGN KEY (kajian_id) REFERENCES kajian(id) ON DELETE CASCADE,
  CONSTRAINT fk_kreg_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- DOA (master list)
-- ============================================================
CREATE TABLE IF NOT EXISTS doa (
  id          CHAR(36)      NOT NULL,
  kategori    VARCHAR(30)   NOT NULL,
  judul       VARCHAR(150)  NOT NULL,
  arabic      TEXT          NOT NULL,
  latin       TEXT          NOT NULL,
  arti        TEXT          NOT NULL,
  urutan      INT           NOT NULL DEFAULT 0,
  PRIMARY KEY (id),
  KEY idx_doa_kat (kategori, urutan)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS doa_favorite (
  user_id     CHAR(36)   NOT NULL,
  doa_id      CHAR(36)   NOT NULL,
  created_at  TIMESTAMP  NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, doa_id),
  CONSTRAINT fk_fav_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_fav_doa FOREIGN KEY (doa_id) REFERENCES doa(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- NOTIFIKASI
-- ============================================================
CREATE TABLE IF NOT EXISTS notifikasi (
  id          CHAR(36)      NOT NULL,
  user_id     CHAR(36)      DEFAULT NULL,
  tipe        ENUM('info','warning','success','danger','promo') NOT NULL DEFAULT 'info',
  judul       VARCHAR(150)  NOT NULL,
  pesan       TEXT          NOT NULL,
  link        VARCHAR(255)  DEFAULT NULL,
  dibaca      TINYINT(1)    NOT NULL DEFAULT 0,
  created_at  TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_notif_user (user_id, dibaca, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- BANNER PROMO & KUPON
-- ============================================================
CREATE TABLE IF NOT EXISTS banner (
  id            CHAR(36)      NOT NULL,
  judul         VARCHAR(150)  NOT NULL,
  subtitle      VARCHAR(200)  DEFAULT NULL,
  tag           VARCHAR(30)   DEFAULT NULL,
  cta_label     VARCHAR(50)   DEFAULT 'Lihat',
  cta_link      VARCHAR(255)  DEFAULT NULL,
  illustration  VARCHAR(40)   DEFAULT 'ramadhan',
  urutan        INT           NOT NULL DEFAULT 0,
  aktif_dari    DATE          DEFAULT NULL,
  aktif_sampai  DATE          DEFAULT NULL,
  status        ENUM('active','inactive') NOT NULL DEFAULT 'active',
  PRIMARY KEY (id),
  KEY idx_banner_status (status, urutan)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS kupon (
  id            CHAR(36)      NOT NULL,
  kode          VARCHAR(40)   NOT NULL,
  judul         VARCHAR(150)  NOT NULL,
  tipe_diskon   ENUM('nominal','persen') NOT NULL DEFAULT 'nominal',
  nilai         BIGINT        NOT NULL,
  min_belanja   BIGINT        DEFAULT 0,
  kuota         INT           DEFAULT NULL,
  terpakai      INT           NOT NULL DEFAULT 0,
  agen_id       CHAR(36)      DEFAULT NULL,
  paket_id      CHAR(36)      DEFAULT NULL,
  berlaku_dari  DATE          DEFAULT NULL,
  berlaku_sampai DATE         DEFAULT NULL,
  status        ENUM('active','expired','draft') NOT NULL DEFAULT 'active',
  created_at    TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uniq_kupon_kode (kode),
  CONSTRAINT fk_kup_agen FOREIGN KEY (agen_id) REFERENCES users(id) ON DELETE SET NULL,
  CONSTRAINT fk_kup_paket FOREIGN KEY (paket_id) REFERENCES paket(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- AGEN: LINK AFFILIATE, LANDING, DOWNLINE, KOMISI
-- ============================================================
CREATE TABLE IF NOT EXISTS agen_link (
  id          CHAR(36)      NOT NULL,
  agen_id     CHAR(36)      NOT NULL,
  nama        VARCHAR(150)  NOT NULL,
  slug        VARCHAR(80)   NOT NULL,
  paket_id    CHAR(36)      DEFAULT NULL,
  klik        INT           NOT NULL DEFAULT 0,
  konversi    INT           NOT NULL DEFAULT 0,
  earning     BIGINT        NOT NULL DEFAULT 0,
  created_at  TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uniq_link_slug (agen_id, slug),
  CONSTRAINT fk_link_agen FOREIGN KEY (agen_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_link_paket FOREIGN KEY (paket_id) REFERENCES paket(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS agen_landing (
  id          CHAR(36)      NOT NULL,
  agen_id     CHAR(36)      NOT NULL,
  judul       VARCHAR(150)  NOT NULL,
  slug        VARCHAR(80)   NOT NULL,
  template    VARCHAR(40)   DEFAULT 'minimal',
  content_json JSON         DEFAULT NULL,
  status      ENUM('draft','published') NOT NULL DEFAULT 'draft',
  view_count  INT           NOT NULL DEFAULT 0,
  created_at  TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  CONSTRAINT fk_land_agen FOREIGN KEY (agen_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS agen_downline (
  id          CHAR(36)      NOT NULL,
  agen_id     CHAR(36)      NOT NULL,
  jamaah_id   CHAR(36)      NOT NULL,
  level       INT           NOT NULL DEFAULT 1,
  joined_at   TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uniq_down (agen_id, jamaah_id),
  CONSTRAINT fk_down_agen FOREIGN KEY (agen_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_down_jam FOREIGN KEY (jamaah_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS komisi (
  id            CHAR(36)      NOT NULL,
  agen_id       CHAR(36)      NOT NULL,
  booking_id    CHAR(36)      DEFAULT NULL,
  jenis         ENUM('booking','referral','bonus','penalty') NOT NULL DEFAULT 'booking',
  amount        BIGINT        NOT NULL,
  keterangan    VARCHAR(255)  DEFAULT NULL,
  status        ENUM('pending','approved','paid','reject') NOT NULL DEFAULT 'pending',
  tanggal       DATE          NOT NULL,
  paid_at       TIMESTAMP     NULL DEFAULT NULL,
  created_at    TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_kom_agen (agen_id, status),
  CONSTRAINT fk_kom_agen FOREIGN KEY (agen_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_kom_book FOREIGN KEY (booking_id) REFERENCES booking(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- LOG ADMIN (audit trail)
-- ============================================================
CREATE TABLE IF NOT EXISTS admin_log (
  id          CHAR(36)      NOT NULL,
  user_id     CHAR(36)      NOT NULL,
  aksi        VARCHAR(50)   NOT NULL,
  target      VARCHAR(50)   DEFAULT NULL,
  target_id   CHAR(36)      DEFAULT NULL,
  detail      TEXT          DEFAULT NULL,
  ip          VARCHAR(50)   DEFAULT NULL,
  created_at  TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_log_user (user_id, created_at),
  CONSTRAINT fk_log_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
