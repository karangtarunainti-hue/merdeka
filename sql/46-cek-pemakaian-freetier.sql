-- Cek pemakaian free tier (database 500 MB). Jalankan per blok di SQL Editor.
-- Blok 1 dan 2 hanya membaca.

-- 1. Total ukuran database
select pg_size_pretty(pg_database_size(current_database())) as ukuran_database;

-- 2. Sepuluh tabel terbesar (termasuk index dan TOAST)
select relname as tabel,
       pg_size_pretty(pg_total_relation_size(relid)) as ukuran,
       n_live_tup as perkiraan_baris
from pg_stat_user_tables
order by pg_total_relation_size(relid) desc
limit 10;

-- 3. OPSIONAL, MENGHAPUS DATA: log error yang lebih tua dari 30 hari.
--    Hapus tanda komentar hanya kalau log lama memang tidak dibutuhkan.
-- delete from public.kt_error_log where created_at < now() - interval '30 days';
