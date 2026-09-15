-- ============================================================
-- HARDENING MIGRATION — sisa celah tabel Gudang
-- Menutup celah: kt_gudang_transaction_items & kt_gudang_resi_seq
-- dibuat di file 29 (29-gudang-migration.sql) dengan anon_full_access
-- (using true, with check true) untuk SEMUA tabel gudang saat itu.
-- File 34-hardening-migration.sql lalu mengetatkan 2 dari 4 tabel
-- gudang (kt_gudang_inventory, kt_gudang_transactions), tapi
-- kt_gudang_transaction_items & kt_gudang_resi_seq tidak ikut masuk
-- daftar hardcoded-nya — jadi siapa pun tanpa login masih bisa
-- INSERT/UPDATE/DELETE bebas ke keduanya.
--
-- Aman diterapkan: semua penulisan ke kt_gudang_transaction_items
-- (insert lewat kt_gudang_submit_pinjam, kt_gudang_import_backup) dan
-- kt_gudang_resi_seq (update lewat kt_gudang_claim_next_resi) terjadi
-- di dalam RPC SECURITY DEFINER (29-gudang-migration.sql,
-- 31-gudang-import-atomic-migration.sql, 32-gudang-atomic-fix-migration.sql)
-- — RPC ini berjalan sebagai owner tabel, jadi TIDAK terpengaruh RLS
-- tabel dan tetap berfungsi normal.
-- Satu-satunya akses tulis langsung dari client ke
-- kt_gudang_transaction_items adalah DELETE di
-- gudangPruneOldHistory()/gudangDeleteAllHistory()
-- (js/17c-gudang-histori-kelola.js), dan keduanya sudah dijaga
-- gudangCanKelola() (wajib login admin) di sisi JS sebelum dipanggil.
-- kt_gudang_resi_seq sendiri tidak pernah ditulis langsung dari
-- client (hanya dibaca, untuk snapshot).
--
-- Pola SAMA seperti file 34 (BAGIAN 3) dan file 41: baca tetap
-- terbuka untuk anon (mode "Guest (View Only)"), tulis
-- (insert/update/delete) hanya kalau login.
--
-- Jalankan di Supabase Dashboard > SQL Editor > Run.
-- Aman dijalankan berkali-kali (idempotent). Wajib setelah file 34
-- (butuh fungsi session_is_logged_in()) dan setelah file 29 (tabelnya
-- harus sudah ada).
-- ============================================================

do $$
declare
  t text;
  tables text[] := array[
    'kt_gudang_transaction_items', 'kt_gudang_resi_seq'
  ];
begin
  foreach t in array tables loop
    if to_regclass('public.' || t) is null then
      raise notice 'Lewati % (tabel belum ada)', t;
      continue;
    end if;

    execute format('alter table %I enable row level security;', t);

    execute format('drop policy if exists "anon_full_access" on %I;', t);
    execute format('drop policy if exists "%s_read" on %I;', t, t);
    execute format('drop policy if exists "%s_write" on %I;', t, t);

    execute format(
      'create policy "%s_read" on %I for select to anon using (true);', t, t
    );
    execute format(
      'create policy "%s_write" on %I for all to anon '
      'using (session_is_logged_in()) with check (session_is_logged_in());',
      t, t
    );
  end loop;
end $$;

-- ============================================================
-- SELESAI
-- ============================================================
-- Verifikasi cepat setelah dijalankan — tidak boleh ada baris
-- untuk 2 tabel ini dengan policy terbuka selain SELECT:
--
--   select tablename, policyname, cmd, qual
--   from pg_policies
--   where schemaname = 'public'
--     and tablename in (
--       'kt_gudang_transaction_items', 'kt_gudang_resi_seq'
--     )
--   order by tablename, cmd;
-- ============================================================
