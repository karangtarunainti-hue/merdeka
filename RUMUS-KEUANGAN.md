# Rumus dan Logika Keuangan — Merdeka

Disusun dari kode per 24 Desember 2026. Jika kode berubah, kode yang berlaku.

Ada tiga perhitungan saldo yang **terpisah**: Buku Kegiatan (per event), Kas Organisasi, dan Dana Sosial.

## 1. Buku Kegiatan (`hitungBukuUtama`, `js/16-ui-helpers.js`)

```
pemasukan   = iuran + donasi + pemasukanLain
pengeluaran = operasional + perlengkapanLomba + hadiahLomba + hadiahJalanSantai
saldo       = pemasukan - pengeluaran
```

| Komponen | Rumus |
|---|---|
| iuran | Σ `nominal_wajib` anggota berstatus `lunas` |
| donasi | Σ `jumlah` donatur dengan `jenis` ≠ `barang` (kosong dianggap uang) |
| pemasukanLain | Σ `jumlah` transaksi lain, termasuk penjualan kupon |
| operasional | Σ `jumlah` biaya operasional |
| perlengkapanLomba | Σ realisasi kebutuhan lomba berstatus `dibeli` |
| hadiahLomba | lihat bagian 4, hanya yang `dibeli` |
| hadiahJalanSantai | Σ realisasi hadiah jalan santai berstatus `dibeli` |

`hitungSaldoEvent(id)` memakai rumus yang sama untuk event lain. Hasilnya di-cache sampai data disimpan atau di-refresh.

## 2. Iuran, donasi, kupon, operasional

- **Tarif iuran:** kategori `sekolah`, `bekerja`, `perantauan` mengikuti tarif event; `khusus` diisi manual.
- `nominal_wajib` disimpan per anggota. Mengubah tarif tidak otomatis mengubah anggota lama; nilai baru diambil saat anggota ditambah atau kategorinya diganti.
- **Tunggakan (pengingat):** Σ `nominal_wajib` anggota yang belum bayar.
- **Donasi barang:** disimpan dengan `jumlah = 0`.
- **Operasional:** `jumlah = harga satuan × qty`.
- **Kupon jalan santai:** `jumlah = qty × harga kupon`; `terjual = Σ kuponqty`; `sisa = max(0, stok - terjual)`. Stok 0 berarti tidak dibatasi. Penjualan di atas sisa ditolak.

## 3. Perlengkapan lomba dan hadiah jalan santai

```
realisasi perlengkapan = (harga_realisasi ?? harga_estimasi ?? 0) × qty
realisasi jalan santai = harga_satuan × qty
```

Nilai disimpan di `nominal_realisasi` saat dicentang dibeli, sehingga perubahan harga sesudahnya tidak mengubah catatan itu. Data lama tanpa nilai tersebut dihitung dengan rumus di atas.

## 4. Hadiah lomba (`hitungHargaAktualHadiahLomba`, `js/11-belanja.js`)

### 4.1 Kebutuhan dan target
- Juara: `kebutuhan = Σ (hadiah_per_regu ? 1 : max(1, jumlah_anggota_regu))` untuk semua lomba di kategori itu.
- Partisipasi: `Σ estimasi_peserta`; jika semua kosong, diisi manual.
- `target qty = kebutuhan × max(1, qty_per_paket)`.
- Sinkron otomatis hanya **menaikkan** `qty_dibeli` (tidak untuk partisipasi yang manual). Jika barang sudah dicentang dibeli lalu target naik, centangnya dibuka lagi.

### 4.2 Harga per kelompok barang
Barang dikelompokkan per **nama** lintas kategori dan juara. Acuan harga diambil dari baris dengan `isi_per_pack` terbesar. `Q` = total qty, `I` = isi per pack, `H` = harga per pcs dalam pack, `E` = harga eceran (kosong = `H`).

| Kondisi | Total |
|---|---|
| I = 1 | Q × H |
| I > 1, boleh eceran | floor(Q/I) × I × H + (Q mod I) × E |
| I > 1, wajib pack | ceil(Q/I) × I × H |

Contoh Q=13, I=12, H=Rp1.000: wajib pack = Rp24.000 (lebih 11 pcs); eceran Rp1.500 = Rp13.500.

### 4.3 Pembagian ke kategori/juara
Total kelompok dibulatkan ke rupiah, lalu dibagi sebanding qty dengan metode *largest remainder*, sehingga jumlah rincian selalu sama dengan total.

### 4.4 Snapshot
Saat dicentang dibeli, qty, harga, harga eceran, isi pack, dan status wajib pack disimpan. Perhitungan "sudah dibeli" memakai snapshot tersebut.

## 5. Kas Organisasi (`js/12-jadwal-agenda-kas.js`)

```
saldo berjalan = saldo sebelumnya + debit - kredit
```
Urut menurut `tanggal`, lalu `created_at`; ditampilkan terbaru di atas. Selain entri manual, ada baris otomatis Dana Sosial per bulan (tanggal akhir bulan, terkunci): net positif jadi debit, negatif jadi kredit, nol tidak dibuat. Baris ini tidak disimpan di database.

## 6. Dana Sosial (`js/22-dana-sosial.js`)

- Iuran **Rp5.000** per orang per bulan; potongan konsumsi **Rp80.000** per bulan.
- Wajib bayar: sejak bulan gabung sampai bulan nonaktif (termasuk).
- `terkumpul` = jumlah pembayaran lunas yang **`tanggal_bayar`-nya** di bulan itu × 5.000. Tunggakan lama masuk ke bulan saat dibayar.
- `saldo bersih bulan = terkumpul - 80.000` (bisa minus).
- `saldo total` = Σ saldo bersih bulan yang sudah berjalan dan punya anggota wajib.
- `tunggakan` = bulan wajib yang sudah berjalan dan belum lunas × 5.000, dihitung per tahun yang dilihat.

## 7. LPJ (`js/13-lpj.js`)
Ringkasan memakai `hitungBukuUtama`. Barang yang belum dibeli tetap dicantumkan sebagai rencana, tetapi subtotalnya tidak dihitung.

## 8. Temuan yang perlu diperiksa

1. **Label tidak sesuai rumus.** Di bawah "Saldo Akhir" tertulis bahwa angka itu proyeksi yang sudah termasuk kebutuhan dan hadiah yang direncanakan. Rumusnya hanya mengurangi yang sudah **dibeli**.
2. **Komentar kode usang.** Di Kas, komentar menyebut bulan dengan net ≤ 0 tidak dibuat; kodenya hanya melewati net = 0.
3. **Tunggakan lintas tahun** Dana Sosial tidak dijumlahkan.
4. **Bulan tanpa anggota wajib** tidak masuk saldo total, termasuk pembayaran yang tanggalnya jatuh di bulan itu.
5. **Harga berbeda untuk nama barang sama:** seluruh kelompok memakai satu harga acuan, juga pada snapshot.
