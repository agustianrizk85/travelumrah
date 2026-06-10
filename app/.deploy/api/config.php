<?php
// Salin ke `config.php` lalu isi sesuai DB hosting/local Anda.
return [
    'db_host'     => 'localhost',
    'db_name'     => 'tavelumroh',
    'db_user'     => 'root',
    'db_pass'     => '',
    'db_charset'  => 'utf8mb4',

    // Origin frontend yang diizinkan. Pisahkan koma untuk multi-origin.
    // Gunakan '*' di dev lokal.
    'cors_origin' => '*',

    // Lama session login (detik). Default 30 hari.
    'session_ttl' => 60 * 60 * 24 * 30,
];
