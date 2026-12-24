-- Penanda versi data: auto-refresh cukup membaca 1 angka, dan baru memuat ulang
-- semua tabel kalau angkanya berubah. Aman dijalankan berulang.
-- Jalankan manual di Supabase SQL Editor.
create table if not exists public.kt_data_version (
  id int primary key default 1 check (id = 1),
  version bigint not null default 1
);
insert into public.kt_data_version (id) values (1) on conflict do nothing;

alter table public.kt_data_version enable row level security;
drop policy if exists kt_data_version_read on public.kt_data_version;
create policy kt_data_version_read on public.kt_data_version for select using (true);
grant select on public.kt_data_version to anon, authenticated;

create or replace function public.kt_bump_data_version() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  update kt_data_version set version = version + 1 where id = 1;
  return null;
end $$;

do $$
declare t text;
begin
  foreach t in array array[
    'kt_events','kt_anggota','kt_donatur','kt_transaksi_lain','kt_operasional','kt_lomba',
    'kt_lomba_kebutuhan','kt_lomba_arsip','kt_hadiah_kategori','kt_lomba_hadiah',
    'kt_daftar_belanja_hadiah','kt_daftar_belanja_perlengkapan','kt_hadiah_jalan_santai',
    'kt_daftar_belanja_jalan_santai','kt_jadwal','kt_agenda','kt_kas','kt_dana_sosial_anggota',
    'kt_dana_sosial_bayar','kt_bookmark','kt_settings','kt_telegram_settings',
    'kt_guest_menu_settings','kt_dokumen_global','kt_organisasi_profil','kt_whatsapp_settings',
    'kt_ai_insight','kt_ai_insight_lomba','kt_ai_insight_belanja_hadiah',
    'kt_gudang_inventory','kt_gudang_transactions','kt_gudang_transaction_items'
  ] loop
    if to_regclass('public.' || t) is not null then
      execute format('drop trigger if exists kt_data_version_bump on public.%I', t);
      execute format('create trigger kt_data_version_bump after insert or update or delete or truncate on public.%I for each statement execute function public.kt_bump_data_version()', t);
    end if;
  end loop;
end $$;
