# PRD — Merdeka (Baleasri Event)

Diperbarui: 24 Desember 2026

## 1. Tujuan
PWA untuk mengelola kegiatan dan keuangan Karang Taruna Inti: pencatatan, belanja lomba, dokumen, inventaris, dan laporan pertanggungjawaban dalam satu tempat.

## 2. Pengguna
| Peran | Kebutuhan |
|---|---|
| Admin | Mengelola event, pengguna, dan pengaturan |
| Pengurus / petugas | Mencatat data sesuai hak akses |
| Tamu | Melihat informasi yang dibuka untuk umum |

## 3. Fitur yang sudah ada
- **Kegiatan:** jadwal, agenda, buku kegiatan, sinoman, pengingat kalender.
- **Keuangan:** iuran, donatur, pemasukan lain, operasional, kas, dana sosial, LPJ.
- **Lomba dan belanja:** lomba dan perlengkapan, database lomba, hadiah, daftar belanja.
- **Organisasi:** anggota, pengguna, profil kop surat, surat dan dokumen, gudang aset, tautan penting.
- **AI dan integrasi:** asisten dan ringkasan AI, Second Brain, notifikasi Telegram.

## 4. Kebutuhan non-fungsional
- Nyaman dipakai di HP (acuan lebar 360px); teks dan judul kolom tidak terpotong.
- Hemat kuota: auto-refresh tiap 60 detik dan berhenti saat aplikasi di latar belakang.
- Tampilan aplikasi tetap bisa dibuka saat offline; data tetap membutuhkan koneksi untuk diperbarui.
- Akses data dibatasi sesuai peran.

## 5. Arsitektur singkat
Vanilla JS (digabung dengan esbuild), Supabase, dan Cloudflare Workers. Detail ada di `README.md` dan `CLAUDE.md`.

## 6. Perubahan terbaru (cache v59)
- Auto-refresh memuat ulang hanya jika versi data berubah (perlu `sql/45-data-version-migration.sql`).
- Auto-refresh 20 detik menjadi 60 detik, dijeda saat tidak terlihat.
- Service worker memakai `no-cache` dan hanya menyimpan respons sukses.
- Perbaikan teks/kolom terpotong di Kas dan Operasional.
- Menambah ikon `megaphone`, `tag`, `report`.
- Memperbarui menu Panduan dan label di bawah Saldo Akhir.

- Muat penuh pengaman tiap 30 menit untuk menghemat egress free tier.

- Penyesuaian iPhone: area aman, input tanpa zoom, status bar terbaca.

## 7. Backlog yang diusulkan (belum disepakati)
1. Muat ulang per tabel yang berubah, atau Supabase Realtime.
2. Uji tampilan setelah login: modal, form, dan tabel berisi banyak data.
3. Rapikan strip kosong di halaman Kas pada mode tamu.
