/* ============================================================
   PANDUAN APLIKASI
   Halaman santai buat kenalan sama aplikasi ini: apa gunanya,
   gimana alurnya dari nol sampai LPJ jadi, dan menu-menu apa
   aja yang ada. Ditulis sesantai mungkin biar gampang dicerna
   pengurus baru yang belum pernah pegang aplikasi ini.
   Semua elemen pakai class tema aplikasi (panel, role-info-card,
   dst) — bukan tag/inline-style polos — biar nyatu sama halaman
   lain, bukan kayak nempel dokumen HTML biasa.
   ============================================================ */
function renderPanduan(){
  const user = getCurrentUser();
  const isAdminUser = user && user.role === 'admin';

  return `
  <div class="panel">
    <div class="panel-head">
      <div><h3>📖 Selamat Datang!</h3>
        <div class="desc">Kenalan dulu yuk sama aplikasi ini sebelum mulai pakai</div>
      </div>
    </div>
    <div class="panel-body">
      <div class="panduan-lead">
        <p>Aplikasi ini dibuat buat bantu pengurus <b>${esc(getOrgNama())}</b> ngurusin acara/kegiatan
        (17-an, jalan santai, lomba, dll) biar catatannya rapi, uangnya jelas keluar-masuknya,
        dan pas laporan pertanggungjawaban (LPJ) dibikin, semua tinggal cetak — nggak perlu
        rekap ulang dari nota-nota yang berserakan 😅.</p>
        <p>Semua data yang kamu isi otomatis tersimpan dan ikut ke-sync ke server, jadi
        biarpun kamu ganti HP/laptop atau buka dari device lain, datanya tetap sama. Perubahan dari
        orang lain muncul otomatis kira-kira tiap 1 menit, atau langsung saat kamu buka lagi aplikasinya.
        Kalau internet terputus, <b>input dinonaktifkan sementara</b> sampai online lagi.</p>
      </div>
    </div>
  </div>

  <div class="panel">
    <div class="panel-head">
      <div><h3>🚀 Alur Pemakaian, dari Nol sampai LPJ Jadi</h3>
        <div class="desc">Ikutin urutan ini biar nggak bingung mulai dari mana</div>
      </div>
    </div>
    <div class="panel-body">
      <div class="role-info-grid">
        <div class="role-info-card step-card"><span class="step-num">1</span>
          <div class="ric-title">Login</div>
          <div class="ric-desc">Login pakai akun Admin/User/Petugas di pojok kanan atas. Belum login pun kamu masih bisa lihat-lihat data (mode Guest, tapi cuma bisa lihat, nggak bisa ubah).</div>
        </div>
        <div class="role-info-card step-card"><span class="step-num">2</span>
          <div class="ric-title">Buat Event/Kegiatan</div>
          <div class="ric-desc">Khusus Admin: bikin event tahunan dulu (mis. "17 Agustus 2026") lewat tombol + Buat Event. Semua data nanti nempel ke event yang lagi aktif.</div>
        </div>
        <div class="role-info-card step-card"><span class="step-num">3</span>
          <div class="ric-title">Pilih Fitur yang Dipakai</div>
          <div class="ric-desc">Waktu bikin event, centang fitur yang memang dibutuhkan (Donatur, Lomba, Hadiah, Jalan Santai, dst) — atau pakai tombol cepat "Pilih Semua (Lengkap)"/"Hanya Iuran & LPJ". Iuran, Buku Kegiatan & LPJ selalu aktif dan nggak perlu dicentang. Nggak semua kegiatan butuh semua fitur, jadi bisa dimatikan biar menu nggak penuh — bisa diaktifkan lagi kapan aja lewat ✎ Edit Event.</div>
        </div>
        <div class="role-info-card step-card"><span class="step-num">4</span>
          <div class="ric-title">Input Data Harian</div>
          <div class="ric-desc">Mulai catat Iuran Anggota, Donatur, Pemasukan Lain, Operasional, kebutuhan Lomba & Hadiah, sampai belanja perlengkapan — sesuai kejadian sehari-hari.</div>
        </div>
        <div class="role-info-card step-card"><span class="step-num">5</span>
          <div class="ric-title">Pantau di Buku Kegiatan</div>
          <div class="ric-desc">Menu Buku Kegiatan (dashboard) nunjukin rekap saldo, pemasukan, pengeluaran secara real-time. Jadi tiap saat bisa cek "duit masih ada berapa?".</div>
        </div>
        <div class="role-info-card step-card"><span class="step-num">6</span>
          <div class="ric-title">Cetak LPJ</div>
          <div class="ric-desc">Kalau acara udah selesai, tinggal buka menu Laporan Keuangan — semua rekap otomatis kesusun rapi, tinggal cetak/print buat dilaporin ke warga.</div>
        </div>
      </div>
    </div>
  </div>

  <div class="panel">
    <div class="panel-head">
      <div><h3>💰 Cara Hitung Uangnya</h3>
        <div class="desc">Biar nggak salah baca saldo</div>
      </div>
    </div>
    <div class="panel-body">
      <div class="panduan-tip-list">
        <div class="panduan-tip"><span class="tip-icon">📊</span><span><b>Saldo Akhir</b> = (iuran lunas + donasi uang + pemasukan lain) dikurangi (operasional + belanja yang sudah dicentang dibeli).</span></div>
        <div class="panduan-tip"><span class="tip-icon">⚠️</span><span>Belanja yang <b>masih rencana belum memotong saldo</b>, walaupun keterangan di bawah Saldo Akhir menyebut proyeksi. Sisakan uang untuk rencana tersebut.</span></div>
        <div class="panduan-tip"><span class="tip-icon">🛒</span><span>Centang <b>dibeli</b> setelah barang benar-benar dibeli. Barang hadiah "wajib pack" dihitung per pack penuh.</span></div>
        <div class="panduan-tip"><span class="tip-icon">👛</span><span>Saldo per kegiatan, ${esc(getOrgNamaKas())}, dan Dana Sosial dihitung sendiri-sendiri. Rekap bulanan Dana Sosial otomatis tampil di ${esc(getOrgNamaKas())}.</span></div>
      </div>
    </div>
  </div>

  <div class="panel">
    <div class="panel-head">
      <div><h3>🌐 Menu Global</h3>
        <div class="desc">Nempel di paling atas sidebar (di atas dropdown Kegiatan Aktif) — datanya tetap sama walau event aktif dipindah-pindah</div>
      </div>
    </div>
    <div class="panel-body">
      <div class="role-info-grid">
        <div class="role-info-card"><div class="ric-title">🗒️ Agenda Kegiatan</div><div class="ric-desc">Catatan agenda organisasi yang nggak terikat ke satu event tertentu. Menu ini juga otomatis "sadar kalender" — ngasih pengingat hari besar nasional/Islam yang mendekat, lengkap sama checklist tahap persiapan (mis. jelang HUT RI) kalau memang relevan.</div></div>
        <div class="role-info-card"><div class="ric-title">🗄️ Database Lomba</div><div class="ric-desc">Riwayat lomba & perlengkapan dari event-event sebelumnya, biar tinggal contek/salin waktu bikin lomba baru tahun ini.</div></div>
        <div class="role-info-card"><div class="ric-title">🧠 Second Brain</div><div class="ric-desc">Tempat nyimpen catatan/ide/keputusan rapat/dokumen bebas (bukan angka transaksi) yang bisa dicari berdasarkan makna, bukan cuma kata kunci persis. Catatan di sini juga ikut jadi bahan buat Insight AI & Asisten AI di bawah.</div></div>
        <div class="role-info-card"><div class="ric-title">📄 Surat & Dokumen</div><div class="ric-desc">Bikin undangan, proposal, dan lembar absensi dengan cepat.</div></div>
        <div class="role-info-card"><div class="ric-title">📚 Database Anggota</div><div class="ric-desc">Data master semua anggota — bisa dicek & difilter kapan aja.</div></div>
        <div class="role-info-card"><div class="ric-title">📦 Gudang Aset</div><div class="ric-desc">Inventaris barang/aset milik desa/organisasi, lengkap sama fitur pinjam-kembalikan.</div></div>
        <div class="role-info-card"><div class="ric-title">🔗 Tautan Penting</div><div class="ric-desc">Kumpulan link penting organisasi (grup WA, form pendaftaran, rekening donasi, dll) biar gampang dibuka siapa aja tanpa perlu nyari-nyari lagi.</div></div>
        <div class="role-info-card"><div class="ric-title">🗓️ Sinoman</div><div class="ric-desc">Jadwal piket pagi/siang/sore (dan tabel petugas lain kalau ditambah) — nama dipilih dari Database Anggota. Bisa dicetak/download gambar, dan bisa langsung dilihat Guest tanpa login.</div></div>
        <div class="role-info-card"><div class="ric-title">📖 Panduan</div><div class="ric-desc">Halaman yang lagi kamu baca ini!</div></div>
        <div class="role-info-card"><div class="ric-title">👛 ${esc(getOrgNamaKas())}</div><div class="ric-desc">Buku kas umum organisasi, terpisah dari kas per event.</div></div>
        <div class="role-info-card"><div class="ric-title">🪙 Dana Sosial</div><div class="ric-desc">Iuran bulanan Rp 5.000/anggota, terpisah dari ${esc(getOrgNamaKas())}. Anggota Perantauan tidak dicatat di sini, tapi lewat Iuran Anggota kategori Perantauan.</div></div>
        ${isAdminUser ? `<div class="role-info-card"><div class="ric-title">⚙️ Pengaturan</div><div class="ric-desc">Atur tarif iuran, kelola daftar event, dan pengaturan lain (khusus Admin).</div></div>` : ''}
        ${isAdminUser ? `<div class="role-info-card"><div class="ric-title">👥 Manajemen User</div><div class="ric-desc">Tambah/atur akun pengguna beserta perannya (khusus Admin).</div></div>` : ''}
      </div>
    </div>
  </div>

  <div class="panel">
    <div class="panel-head">
      <div><h3>🧭 Menu Per Kegiatan</h3>
        <div class="desc">Ada di bawah dropdown Kegiatan Aktif — isinya ganti-ganti ngikutin event yang lagi dipilih</div>
      </div>
    </div>
    <div class="panel-body">
      <div class="role-info-grid">
        <div class="role-info-card"><div class="ric-title">📅 Jadwal Kegiatan</div><div class="ric-desc">Catat jadwal & pengingat acara biar nggak ada yang kelewat.</div></div>
        <div class="role-info-card"><div class="ric-title">📊 Buku Kegiatan</div><div class="ric-desc">Dashboard utama: rekap saldo & reminder tugas yang belum kelar.</div></div>
        <div class="role-info-card"><div class="ric-title">💰 Iuran Anggota</div><div class="ric-desc">Catat siapa aja yang udah/belum bayar iuran warga.</div></div>
        <div class="role-info-card"><div class="ric-title">❤️ Donatur</div><div class="ric-desc">Catat sumbangan dari donatur di luar iuran warga — uang maupun barang (barang dicatat terpisah, tidak dihitung sebagai uang masuk).</div></div>
        <div class="role-info-card"><div class="ric-title">🔄 Pemasukan Lain</div><div class="ric-desc">Buat pemasukan yang bukan iuran maupun donasi (mis. hasil jualan, sponsor).</div></div>
        <div class="role-info-card"><div class="ric-title">💼 Operasional Kegiatan</div><div class="ric-desc">Catat biaya operasional umum acara (konsumsi, sewa, dekorasi, dll).</div></div>
        <div class="role-info-card"><div class="ric-title">🚩 Lomba & Perlengkapan</div><div class="ric-desc">Rencanakan lomba apa aja yang diadain, plus perlengkapan yang dibutuhkan tiap lomba.</div></div>
        <div class="role-info-card"><div class="ric-title">🎁 Kebutuhan Hadiah / Hadiah Jalan Santai</div><div class="ric-desc">Susun target hadiah per kategori peserta & juara, biar belanjanya terarah.</div></div>
        <div class="role-info-card"><div class="ric-title">🛍️ Belanja Perlengkapan / Hadiah / Jalan Santai</div><div class="ric-desc">Daftar belanja aktual — catat barang yang udah dibeli beserta harganya, dibandingkan sama target di atas.</div></div>
        <div class="role-info-card"><div class="ric-title">📋 Laporan Keuangan</div><div class="ric-desc">Cetak laporan pertanggungjawaban lengkap dari semua data event ini.</div></div>
        <div class="role-info-card"><div class="ric-title">📝 Daftar Anggota</div><div class="ric-desc">Rekap & cetak daftar nama anggota untuk kebutuhan event ini (mis. absensi).</div></div>
      </div>
    </div>
  </div>

  <div class="panel">
    <div class="panel-head">
      <div><h3>🤖 Fitur AI</h3>
        <div class="desc">Dua fitur AI yang beda cara pakainya, saling melengkapi</div>
      </div>
    </div>
    <div class="panel-body">
      <div class="role-info-grid">
        <div class="role-info-card"><div class="ric-title">📣 Insight AI</div><div class="ric-desc">Panel ringkasan otomatis (badge "Haloo Inti!") yang muncul di atas Buku Kegiatan, Lomba, dan Belanja Hadiah. Nggak perlu ditanya — begitu ada perubahan data (transaksi baru, kebutuhan belum lengkap, dll), ringkasannya update sendiri di background. Cuma Admin/User/Petugas yang login yang memicu pembuatan ringkasan baru; Guest cuma baca versi yang sudah ada.</div></div>
        <div class="role-info-card"><div class="ric-title">💬 Asisten AI</div><div class="ric-desc">Tombol bulat mengambang di pojok kanan bawah (muncul kalau sudah login) — beda dari Insight AI, ini chat dua arah, bisa ditanya bebas soal data event yang lagi aktif (mis. "berapa anggota yang belum lunas iuran?"). Jawabannya juga bisa mengambil konteks dari catatan Second Brain. Riwayat obrolan cuma nempel di tab yang lagi dibuka (hilang kalau reload), nggak disimpan ke server.</div></div>
      </div>
      <div class="panduan-tip-list" style="margin-top:10px;">
        <div class="panduan-tip"><span class="tip-icon">⚠️</span><span>Ringkasan AI cuma proyeksi otomatis dari data yang sudah diinput — bisa saja meleset. Untuk angka yang pasti/valid, tetap cek langsung ke data aslinya atau tanya bendahara.</span></div>
      </div>
    </div>
  </div>

  <div class="panel">
    <div class="panel-head">
      <div><h3>🔑 Siapa Boleh Ngapain?</h3>
        <div class="desc">Level akses tiap peran, biar tau batasan masing-masing</div>
      </div>
    </div>
    <div class="panel-body">
      <div class="role-info-grid">
        <div class="role-info-card">
          <div class="ric-title">👤 Guest (Belum Login)</div>
          <div class="ric-desc">Cuma bisa lihat menu yang dibuka untuk umum (read-only). Nggak bisa tambah, edit, atau hapus apa pun.</div>
        </div>
        <div class="role-info-card">
          <div class="ric-title">🛠️ Petugas</div>
          <div class="ric-desc">Login khusus buat satu/beberapa bidang tertentu aja (mis. cuma pegang Iuran Anggota). Di luar bidang itu, menu lain nggak kelihatan.</div>
        </div>
        <div class="role-info-card">
          <div class="ric-title">👤 User</div>
          <div class="ric-desc">Bisa lihat & edit hampir semua data kegiatan. Tapi nggak bisa buka Pengaturan.</div>
        </div>
        <div class="role-info-card">
          <div class="ric-title">⚡ Admin</div>
          <div class="ric-desc">Akses penuh — termasuk bikin event baru, Pengaturan, dan Manajemen User.</div>
        </div>
      </div>
    </div>
  </div>

  <div class="panel">
    <div class="panel-head">
      <div><h3>💡 Tips Biar Makin Lancar</h3>
        <div class="desc">Beberapa hal kecil yang kadang kelewat</div>
      </div>
    </div>
    <div class="panel-body">
      <div class="panduan-tip-list">
        <div class="panduan-tip"><span class="tip-icon">📌</span><span>Selalu cek <b>event mana yang lagi aktif</b> (dropdown di sidebar) sebelum input data — salah event, datanya nyasar ke kegiatan lain.</span></div>
        <div class="panduan-tip"><span class="tip-icon">🔓</span><span>Fitur yang dimatikan pas bikin event bisa diaktifkan lagi kapan aja lewat tombol ✎ di daftar event pada menu Pengaturan.</span></div>
        <div class="panduan-tip"><span class="tip-icon">🎯</span><span>Nomor <b>Kebutuhan Hadiah/Lomba</b> itu cuma target, sedangkan <b>Belanja</b> itu catatan realisasi — dua-duanya perlu diisi biar kelihatan progres belanjanya.</span></div>
        <div class="panduan-tip"><span class="tip-icon">📚</span><span>Jangan lupa cek menu <b>Database Anggota</b> secara berkala biar data warga tetap update, soalnya dipakai di banyak menu lain (Iuran, Daftar Anggota, dll).</span></div>
        <div class="panduan-tip"><span class="tip-icon">🔑</span><span>Kalau ragu soal siapa yang boleh akses apa, cek lagi bagian "Siapa Boleh Ngapain?" di atas atau tanya Admin.</span></div>
        <div class="panduan-tip"><span class="tip-icon">🪙</span><span><b>Dana Sosial</b> dipotong konsumsi Rp 80.000 tiap bulan. Tunggakan yang dibayar belakangan masuk ke rekap bulan saat uangnya dibayar.</span></div>
      </div>
    </div>
  </div>
  `;
}
