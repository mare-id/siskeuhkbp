# BUKU PANDUAN PENGGUNAAN APLIKASI
## SISKEU HKBP - HKBP RESSORT HUTARAJA
**Ressort Khusus - Distrik V Sumatera Timur**
*Standar: PPKU HKBP 2023 (Sentralisasi 55/45) & Basis Kas Dimodifikasi ISAK 35*
*Rujukan Gerejawi: Aturan & Peraturan HKBP 2002 Amandemen IV*

---

## DAFTAR ISI
1. [BAB 01: Landasan Hukum, Aturan PPKU 2023 & Pemisahan Tugas](#bab-dasar)
2. [BAB 02: Kustomisasi Data Awal, Pembukaan Buku & Persiapan Tahun Baru](#bab-data-awal)
3. [BAB 03: Pencatatan Transaksi Kas Harian & Bukti Google Drive](#bab-bendahara-transaksi)
4. [BAB 04: Impor Transaksi & Transfer Massal via Template Excel](#bab-excel-import)
5. [BAB 05: Anggaran (APBG) & Data Pendukung LPJ (Aset, Panjar, Utang/Piutang)](#bab-anggaran-lpj-data)
6. [BAB 06: Proses Audit Badan Audit Huria & Pengendalian Internal](#bab-auditor)
7. [BAB 07: Penyetoran Sentralisasi BPSK 55%, Rekonsiliasi Bank & Tutup Buku Bulanan](#bab-tutup-buku-bpsk)
8. [BAB 08: Penerbitan Laporan Resmi: Warta Keuangan, Laporan Semester & LPJ ISAK 35](#bab-laporan)
9. [BAB 09: Ringkasan Tugas Khusus Pendeta, Sekretaris & Administrator](#bab-peran-khusus)
10. [BAB 10: Tanya Jawab (FAQ) & Solusi Cepat Kendala Operasional](#bab-faq)

> Tersedia versi siap cetak/unduh lengkap di **`/public/panduan.pdf`** atau melalui tombol **Unduh panduan.pdf** di halaman **Panduan** aplikasi.

---

<a id="bab-dasar"></a>
## BAB 01: Landasan Hukum, Aturan PPKU 2023 & Pemisahan Tugas
*Acuan Aturan Peraturan HKBP, Sentralisasi Keuangan 55/45, Basis Kas Dimodifikasi ISAK 35, dan Matriks Wewenang*

### 1.1 Prinsip Dasar Pembukuan SISKEU HKBP
Aplikasi SISKEU dirancang mengikuti Aturan & Peraturan HKBP 2002 Amandemen IV, Pedoman Pengelolaan Keuangan Umum (PPKU) HKBP 2023, serta penyajian laporan keuangan organisasi nirlaba keagamaan ISAK 35.

- Sentralisasi Keuangan (55% BPSK / 45% Huria): Setiap penerimaan objek sentralisasi otomatis dipecah oleh aplikasi menjadi 45% masuk ke Kas Huria dan 55% langsung terakumulasi ke Kas Sentralisasi (BPSK) untuk disetor paling lambat H+3 melalui Virtual Account BPSK HKBP.
- Non-Sentralisasi (100% Lokal): Penerimaan khusus seperti Pembangunan Fisik Lokal, Diakonia Sosial/Duka (Gariana), Beasiswa (Dana Belajar), dan Dana Transitoris/Titipan masuk 100% ke kas lokal dengan memilih Dasar Pengecualian.
- Basis Kas yang Dimodifikasi (ISAK 35): Penerimaan dan pengeluaran kas diakui saat uang tunai/bank berpindah, dilengkapi pencatatan Inventaris Aset Tetap (beserta penyusutan), Panjar Kegiatan, serta Utang/Piutang jangka pendek.
- Kewajiban Bukti Nota (Rp 500.000): Setiap pengeluaran bernilai sama dengan atau di atas Rp 500.000 wajib melampirkan foto/PDF kuitansi atau nota sah (tersimpan aman secara privat di Google Drive gereja).

### 1.2 Matriks Pemisahan Tugas & Batasan Pengendalian Internal
*Pembagian wewenang 7 peran utama di aplikasi SISKEU HKBP*

| Peran di SISKEU | Tugas & Menu Utama | Batasan Kontrol Internal |
| :--- | :--- | :--- |
| Bendahara Umum | Catat transaksi, Impor Excel, Pelean Taon, Transfer, Pembukaan Buku, APBG, Data LPJ, Tutup Buku, Setoran BPSK, Laporan Semester & LPJ ISAK 35. | Dilarang merangkap Badan Audit; transaksi yang sudah Disetujui dikoreksi memakai Pembalik (Reversal). |
| Bendahara Kas / Seksi | Input transaksi & Impor Excel khusus pada kas yang ditugaskan, ajukan transfer kas seksi, kelola panjar & aset seksi, lihat Warta & Rekap Pelean Taon. | Hanya dapat mengakses kas miliknya; transaksi wajib disetujui Ketua Kas sebelum mengubah saldo resmi. |
| Ketua Kas / Majelis | Memeriksa bukti nota & menyetujui/menolak transaksi serta transfer di menu Persetujuan; memantau Dashboard, Warta, dan Laporan. | Tidak menginput transaksi harian sendiri kecuali diberi akses ganda oleh Admin sesuai kebutuhan jemaat. |
| Pendeta Ressort | Menetapkan Tim Badan Audit & membuka periode audit, mengesahkan APBG & Pembukaan Buku, menelaah Laporan Semester & LPJ, memantau setoran BPSK 55%. | Berfungsi sebagai pengawas & pengesah pimpinan (tidak menginput/mengubah kuitansi harian). |
| Sekretaris Huria | Mengambil ringkasan Warta Keuangan mingguan berdasarkan Tanggal Warta, meneruskan Laporan Semester ke Pendeta, mencatat tanggal pewartaan mimbar. | Akses baca pembukuan (read-only); tidak memegang kas fisik atau menyetujui belanja. |
| Badan Audit Huria | Uji bukti transaksi (Lolos/Temuan), opname fisik brankas, checklist 6 poin pemeriksaan berkala, Berita Acara 2/3 suara, cek Audit Trail. | Independen mutlak (read-only; dilarang merangkap Bendahara, Ketua Kas, Pendeta, atau Sekretaris). |
| Administrator | Kelola Data Master (Kas, Tahun Anggaran, Rekening, Kategori, Pengguna, Keluarga), Hak Akses Kas, Edit/Hapus Transaksi darurat, Pengaturan Sistem. | Semua perubahan darurat oleh Admin otomatis terekam lengkap di Audit Trail dengan alasan wajib. |

---

<a id="bab-data-awal"></a>
## BAB 02: Kustomisasi Data Awal, Pembukaan Buku & Persiapan Tahun Baru
*Pengaturan identitas gereja, penyesuaian kas/rekening/pengguna, impor daftar jemaat, saldo awal per 31 Desember, hingga persiapan mulai 2027*

### 2.1 Urutan Menyiapkan Aplikasi Sebelum Mulai Dipakai Resmi
Sebelum bendahara mulai mencatat transaksi harian, Administrator bersama Bendahara Umum wajib menyesuaikan Data Master dan Pengaturan agar kop laporan, daftar kas, akun pengguna, dan saldo awal sesuai dengan kondisi riil gereja.

1. Buka menu Pengaturan: perbarui Nama Gereja, Subjudul/Distrik, Alamat, Kontak, Nomor Virtual Account BPSK HKBP, serta nama lengkap Pejabat Penandatangan (Pendeta Ressort, Ketua Parartaon, Sekretaris, Bendahara Umum).
2. Buka menu Data Master -> Daftar Kas: sesuaikan kas yang aktif di huria (atau nonaktifkan kas yang belum ada, dan tambahkan kas baru bila perlu).
3. Buka menu Data Master -> Rekening & Brankas: masukkan seluruh brankas tunai dan rekening bank riil gereja (BRI, Mandiri, BNI, dll.) lengkap dengan nomor rekening.
4. Buka menu Data Master -> Pengguna & Pelayan Huria dan Penugasan Pengurus Kas: buat/sesuaikan akun login masing-masing pelayan lalu tentukan siapa menjadi Bendahara (penginput) dan siapa menjadi Ketua (penyetuju) di tiap kas.
5. Buka menu Data Master -> Keluarga & Lingkungan: impor daftar seluruh kepala keluarga jemaat per lingkungan untuk keperluan pencatatan Pelean Taon.
6. Buka menu Data Master -> Tahun Anggaran: pastikan tahun anggaran berjalan (misal 2027) sudah tersedia dan berstatus Aktif.
7. Buka menu Pembukaan Buku: input Saldo Awal per 31 Desember tahun sebelumnya untuk setiap kas dan rekening, cocokkan fisik, ajukan, setujui, dan Kunci (Locked).

### 2.2 Contoh Soal Kustomisasi Data Awal & Pembukaan Buku
#### Contoh Soal 1 — Menyesuaikan Identitas Gereja, Menambah Kas Baru & Menugaskan Pengurus *(Peran: Administrator)*
**Skenario:** Huria ingin menambahkan kas baru bernama "Kas Seksi Lansia", mengganti nama Pendeta Ressort pada kop laporan menjadi "Pdt. J. Lumbantobing, S.Th", dan menugaskan St. M. Sitompul sebagai Bendahara Kas Lansia serta St. P. Pasaribu sebagai Ketua Kas Lansia.

**Langkah Penyelesaian:**
1. Buka menu Pengaturan -> pada bagian "Pejabat Penandatangan Laporan", ubah kolom Pendeta Ressort menjadi "Pdt. J. Lumbantobing, S.Th" -> klik "Simpan Perubahan Pengaturan".
2. Buka menu Data Master -> tab "Daftar Kas" -> klik "+ Tambah Kas Baru".
3. Isi Kode Kas: "KAS-LANSIA", Nama Kas: "Kas Seksi Lansia", Jenis Dana: "Tidak Terikat (Unrestricted)", status Aktif: dicentang -> klik Simpan.
4. Buka tab "Pengguna & Pelayan Huria" -> pastikan akun St. M. Sitompul dan St. P. Pasaribu sudah dibuat dengan peran "pengurus_kas" (jika belum, klik "+ Tambah Pengguna Baru").
5. Buka tab "Penugasan Pengurus Kas" -> tambahkan 2 penugasan: (1) St. M. Sitompul -> Kas Seksi Lansia sebagai "Bendahara (Input)", dan (2) St. P. Pasaribu -> Kas Seksi Lansia sebagai "Ketua (Penyetuju)".

**Hasil:** Seluruh PDF laporan resmi langsung memakai nama Pendeta terbaru, dan saat St. M. Sitompul login ia hanya melihat serta bisa menginput transaksi untuk Kas Seksi Lansia.

#### Contoh Soal 2 — Impor Daftar Keluarga Jemaat dari Excel untuk Fitur Pelean Taon *(Peran: Administrator / Bendahara Umum)*
**Skenario:** Gereja memiliki 180 kepala keluarga yang tersebar di 6 lingkungan (Efesus, Letare, Exaudi, Judika, Galatia, Jeremia). Daftar tersebut sudah ada di Excel namun penulisan namanya masih belum seragam (ada yang tanpa awalan "Kel.").

**Langkah Penyelesaian:**
1. Buka menu Data Master -> tab "Keluarga & Lingkungan" -> klik "Unduh Template Excel".
2. Isi data keluarga pada template tersebut (bisa digabung di 1 sheet dengan kolom Lingkungan, atau dipisah per tab sesuai nama lingkungan seperti tab EFESUS, LETARE, dst.).
3. Ketik nama keluarga cukup namanya saja (misal: "St. R. Sinaga / Br. Sitepu" atau "Ny. M. Tampubolon") dan isi target/catatan jika ada.
4. Unggah file Excel kembali ke tab "Keluarga & Lingkungan", periksa tabel pratinjau (sistem otomatis mendeteksi lingkungan baru maupun duplikat nama).
5. Klik "Simpan / Impor Keluarga".

**Hasil:** Seluruh 180 keluarga otomatis tersimpan dengan format seragam diawali "Kel. " (misalnya "Kel. St. R. Sinaga / Br. Sitepu") dan langsung muncul di dropdown Pelean Taon.

#### Contoh Soal 3 — Pembukaan Buku Saldo Awal per 31 Desember & Penanganan Selisih Fisik *(Peran: Bendahara Umum & Ketua/Pendeta)*
**Skenario:** Pada 1 Januari, saldo Kas Umum Huria menurut buku kas manual per 31 Desember adalah Rp 4.500.000 di Brankas Tunai dan Rp 38.350.000 di Bank BRI. Namun saat dicek ke Rekening Koran BRI per 31 Desember, saldo akhir BRI ternyata Rp 38.200.000 (selisih minus Rp 150.000 karena biaya admin & pajak bunga bank Desember belum dicatat di buku manual).

**Langkah Penyelesaian:**
1. Bendahara Umum membuka menu "Pembukaan Buku" -> klik "Mulai / Lanjutkan Wizard" pada kartu Kas Umum Huria.
2. Langkah 1 (Matriks Saldo): Isi Brankas Tunai = 4.500.000 dan Bank BRI = 38.200.000 (gunakan angka saldo riil yang diakui sebagai titik awal baru).
3. Langkah 2 (Pencocokan Fisik): Untuk Bank BRI, masukkan Saldo Buku Manual = 38.350.000 dan Saldo Rekening Koran = 38.200.000 -> sistem otomatis menghitung Selisih = -150.000.
4. Isi kolom Penjelasan Selisih (wajib karena selisih tidak nol): "Biaya administrasi & pajak bank bulan Desember belum dibukukan di buku manual" dan unggah foto rekening koran 31 Desember.
5. Langkah 3 & 4: Tambahkan inventaris/panjar lama bila ada, cek ringkasan cek silang, lalu klik "Ajukan ke Ketua".
6. Ketua Parartaon / Pendeta login -> buka "Pembukaan Buku" -> klik "Setujui", lalu Bendahara Umum / Admin klik "Kunci Saldo Awal (Locked)".

**Hasil:** Kas Umum Huria berstatus Terkunci (Locked) dengan saldo awal resmi Rp 42.700.000 dan siap mencatat transaksi baru.

#### Contoh Soal 4 — Transisi Bersih Setelah Masa Pelatihan ke Pembukuan Resmi Tahun 2027 *(Peran: Administrator)*
**Skenario:** Selama November–Desember 2026 pengurus mengadakan pelatihan memakai berbagai transaksi contoh dan mengunggah bukti contoh ke Google Drive. Pada akhir Desember 2026 aplikasi hendak dimulai resmi untuk pembukuan 1 Januari 2027 tanpa terbawa data latihan.

**Langkah Penyelesaian:**
1. Selama masih masa uji coba di 2026, jika ingin mengulang latihan dari nol cukup pakai menu Pengaturan -> "Reset Semua Data ke Nol".
2. Ketika pelatihan benar-benar selesai menjelang 1 Januari 2027, salin isi file "/supabase/RESET_BERSIH_MULAI_2027.sql".
3. Buka Supabase Dashboard -> SQL Editor -> New Query -> tempel skrip SQL tersebut -> klik "Run".
4. Buka folder Google Drive bukti transaksi -> hapus manual semua file foto/PDF contoh hasil latihan.
5. Refresh browser aplikasi SISKEU: pastikan di Data Master -> Tahun Anggaran sudah aktif di T.A. 2027 dan akun pengguna/kas/rekening/keluarga jemaat tetap utuh.

**Hasil:** Seluruh transaksi, saldo awal 2026, audit trail, dan laporan latihan terhapus bersih; tahun operasional bergeser resmi ke 2027-01-01 sementara seluruh data master pengurus dan jemaat tetap aman.

---

<a id="bab-bendahara-transaksi"></a>
## BAB 03: Pencatatan Transaksi Kas Harian & Bukti Google Drive
*Mode 1 Pos Kas, Multi Pos Ucapan Syukur, Pelean Taon, Upload Bukti Nota Privat, Persetujuan Ketua, Koreksi Reversal & Transfer*

### 3.1 Alur Standar Transaksi & Aturan Bukti Nota
Setiap transaksi harian melewati 3 status: Draft (belum diajukan) -> Diajukan (menunggu persetujuan Ketua Kas) -> Disetujui (sah memutasi saldo kas). Khusus bukti nota (JPG, PNG, atau PDF maksimal 4 MB) diunggah otomatis ke folder Google Drive privat gereja dan hanya bisa dilihat oleh pihak berwenang di aplikasi.

1. Buka menu Transaksi Kas -> klik "+ Catat Transaksi".
2. Pilih "+ Pemasukan" (1 Pos Kas atau Multi Pos / Ucapan Syukur) atau "- Pengeluaran".
3. Isi Nominal, Tanggal Transaksi, dan Tanggal Warta (klik tombol cepat "Minggu Berikutnya" agar otomatis mengarah ke hari Minggu warta terdekat).
4. Pilih Kas, Tempat Simpan (Tunai / Rekening Bank), dan Kategori. Untuk Pemasukan, tentukan Sentralisasi (45/55) atau Non-Sentralisasi (100% + Dasar Pengecualian).
5. Unggah Foto/PDF Bukti Nota bila ada (wajib untuk pengeluaran >= Rp 500.000). Tunggu hingga muncul status bukti berhasil terunggah sebelum menekan simpan.
6. Klik "Simpan Draft" jika ingin dicek ulang, atau klik "Ajukan" agar langsung masuk ke antrean menu Persetujuan Ketua Kas.

### 3.2 Contoh Soal Pencatatan Transaksi, Bukti Nota, Persetujuan & Koreksi
#### Contoh Soal 5 — Pemasukan 1 Pos Sentralisasi (45/55): Pelean Kebaktian Minggu *(Peran: Bendahara Umum)*
**Skenario:** Pada kebaktian Minggu 15 Januari terkumpul Pelean Ibadah IA sebesar Rp 4.000.000 tunai masuk ke Brankas Gereja, untuk diwartakan pada Ibadah Minggu berikutnya tanggal 22 Januari.

**Langkah Penyelesaian:**
1. Buka menu Transaksi Kas -> "+ Catat Transaksi" -> pilih "+ Pemasukan" -> mode "1 Pos Kas".
2. Isi Nominal: 4.000.000 | Tanggal Transaksi: 15 Januari | Tanggal Warta: klik "Minggu Berikutnya" (22 Januari).
3. Kas Tujuan: Kas Umum Huria | Tempat Simpan: Brankas Tunai Huria | Kategori: Pelean Ibadah Ia, Ib & II.
4. Status Sentralisasi: pilih "Sentralisasi (45/55)".
5. Isi Uraian: "Pelean Ibadah Minggu IA, 15 Jan" -> unggah lembar hitung pelean (opsional) -> klik "Ajukan".

**Hasil:** Setelah disetujui Ketua Kas (Pendeta/Sekretaris), sistem otomatis membagi Rp 1.800.000 (45%) ke Kas Umum Huria dan Rp 2.200.000 (55%) ke kewajiban Kas Sentralisasi BPSK.

#### Contoh Soal 6 — Pemasukan Non-Sentralisasi (100%): Sumbangan Pembangunan & Dana Duka *(Peran: Bendahara Umum / Bendahara Seksi)*
**Skenario:** Seorang donatur mentransfer Rp 5.000.000 ke Rekening Bank Mandiri khusus untuk renovasi atap gereja. Di hari yang sama terkumpul pula kotak Pelean Duka/Gariana Rp 1.250.000 tunai.

**Langkah Penyelesaian:**
1. Transaksi 1: Mode "+ Pemasukan" -> "1 Pos Kas" -> Nominal 5.000.000 -> Kas: Kas Pembangunan -> Tempat Simpan: Bank Mandiri -> Kategori: Dana Pembangunan Fisik Lokal.
2. Pilih Status Sentralisasi: "Non-Sentralisasi (100%)" -> Dasar Pengecualian: "Pembangunan Lokal" -> klik "Ajukan".
3. Transaksi 2: Mode "+ Pemasukan" -> "1 Pos Kas" -> Nominal 1.250.000 -> Kas: Kas Sosial Huria -> Tempat Simpan: Brankas Tunai -> Kategori: Pelean Sosial / Duka.
4. Pilih Status Sentralisasi: "Non-Sentralisasi (100%)" -> Dasar Pengecualian: "Sosial / Duka (Gariana)" -> klik "Ajukan".

**Hasil:** Seluruh Rp 5.000.000 masuk utuh 100% ke Kas Pembangunan dan Rp 1.250.000 masuk utuh 100% ke Kas Sosial tanpa terhitung sebagai objek potongan 55% BPSK.

#### Contoh Soal 7 — Pemasukan Multi Pos / Ucapan Syukur Keluarga dalam 1 Amplop *(Peran: Bendahara Umum)*
**Skenario:** Keluarga St. R. Sinaga menyerahkan 1 amplop Ucapan Syukur (Hamauliateon) total Rp 600.000 dengan perincian: Rp 200.000 ke Kas Huria, Rp 100.000 ke Pembangunan, Rp 100.000 ke Sosial Huria, Rp 100.000 titipan ke Pendeta, dan Rp 100.000 titipan ke Lingkungan.

**Langkah Penyelesaian:**
1. Klik "+ Catat Transaksi" -> "+ Pemasukan" -> pilih mode "Multi Pos / Ucapan Syukur" (dapat memakai tombol "Contoh Ucapan Syukur" untuk mempercepat baris).
2. Baris 1: Sub-Uraian "Ke Kas Huria" | Kas Umum Huria | 200.000 | Sentralisasi (45/55) -> Rp 90rb Huria, Rp 110rb BPSK.
3. Baris 2: Sub-Uraian "Ke Kas Pembangunan" | Kas Pembangunan | 100.000 | Non-Sentralisasi (100% - Pembangunan Lokal).
4. Baris 3: Sub-Uraian "Ke Kas Sosial" | Kas Sosial Huria | 100.000 | Non-Sentralisasi (100% - Sosial/Duka).
5. Baris 4 & 5: Sub-Uraian "Ke Pendeta" & "Ke Lingkungan" | Kas Transitoris | masing-masing 100.000 | Non-Sentralisasi (100% - Transitoris).
6. Isi Uraian Utama: "Ucapan Syukur Kel. St. R. Sinaga", pastikan total Rp 600.000 cocok -> klik "Ajukan".

**Hasil:** Seluruh 5 baris terhubung dalam 1 kelompok amplop yang rapi di Buku Kas Bendahara dan langsung tampil utuh pada Warta Keuangan minggu berikutnya.

#### Contoh Soal 8 — Pencatatan Pelean Taon Keluarga Terdaftar & Keluarga Baru *(Peran: Bendahara Umum)*
**Skenario:** Dua keluarga dari Lingkungan Efesus membayar Pelean Taon sebesar Rp 300.000 tunai. Keluarga pertama (Kel. St. R. Sinaga) sudah ada di Master Data; keluarga kedua (keluarga muda baru menikah: B. Pasaribu / R. Br. Hutagalung) belum terdaftar.

**Langkah Penyelesaian:**
1. Cara Cepat Keluarga Terdaftar: Buka menu "Rekap Pelean Taon" -> filter Lingkungan "Efesus" -> klik tombol "Catat Bayar" pada baris Kel. St. R. Sinaga -> isi Nominal 300.000 & Tanggal Warta -> klik "Ajukan".
2. Cara Input Keluarga Baru: Di modal "+ Catat Transaksi" -> Kategori "Pelean Namarboho / Tahunan" -> pilih Tahun Anggaran aktif & Lingkungan "Efesus".
3. Klik tab "Input Manual", ketik "B. Pasaribu / R. Br. Hutagalung" (tanpa mengetik "Kel.") dan centang opsi simpan ke Master Keluarga.
4. Masukkan nominal 300.000 -> klik "Ajukan".

**Hasil:** Aplikasi otomatis mengubah nama menjadi "Kel. B. Pasaribu / R. Br. Hutagalung", mengunci kas ke Kas Umum Huria (55% BPSK / 45% Huria), dan langsung memperbarui status "Sudah Bayar" di Rekap Pelean Taon.

#### Contoh Soal 9 — Pengeluaran >= Rp 500.000 dengan Upload Nota Google Drive & Penolakan Ketua Kas *(Peran: Bendahara Pembangunan & Ketua Kas)*
**Skenario:** Bendahara mencatat pembelian 20 sak semen Rp 2.400.000, namun salah mengetik nominal menjadi Rp 2.500.000 sambil mengunggah foto kuitansi toko bangunan.

**Langkah Penyelesaian:**
1. Bendahara memilih "- Pengeluaran" -> Kas Pembangunan -> Tempat Simpan: Brankas Tunai -> Nominal 2.500.000 -> unggah foto nota toko (JPG/PNG/PDF maks. 4 MB) -> tunggu indikator centang hijau terunggah -> klik "Ajukan".
2. Ketua Kas membuka menu "Persetujuan" -> klik tombol "Lihat Bukti" untuk memeriksa foto nota dari Google Drive.
3. Ketua Kas melihat di foto nota tertulis Rp 2.400.000 (tidak cocok dengan input Rp 2.500.000) -> Ketua klik "Tolak" dan isi catatan: "Nominal input Rp 2.500.000 tidak sesuai foto nota Rp 2.400.000, harap perbaiki."
4. Bendahara membuka transaksi berstatus "Ditolak", memperbaiki nominal menjadi 2.400.000 (atau input ulang yang benar), lalu klik "Ajukan" kembali.
5. Ketua Kas memeriksa ulang dan klik "Setujui".

**Hasil:** Saldo Kas Pembangunan berkurang tepat Rp 2.400.000 setelah nota terverifikasi sah, dan foto bukti tetap tersimpan aman secara privat di folder Google Drive gereja.

#### Contoh Soal 10 — Koreksi Transaksi Disetujui (Reversal) & Transfer Antar Kas/Bank *(Peran: Bendahara Umum & Ketua Kas)*
**Skenario:** Dua kasus: (A) Transaksi pengeluaran listrik Rp 850.000 sudah telanjur berstatus Disetujui ternyata di rekening koran tercatat Rp 855.000. (B) Uang tunai Pelean Minggu di brankas sebesar Rp 11.500.000 disetor ke Rekening BRI, dan dilakukan transfer subsidi Rp 2.000.000 dari Kas Umum ke Kas Sekolah Minggu.

**Langkah Penyelesaian:**
1. Kasus A (Koreksi Reversal): Jangan dihapus. Buka menu "Transaksi Kas" -> cari transaksi listrik Rp 850.000 -> klik "Pembalik (Reversal)" -> isi alasan: "Koreksi selisih tagihan listrik Rp 855.000 sesuai rekening koran". Sistem membuat jurnal lawan -Rp 850.000.
2. Setelah itu, buat transaksi pengeluaran baru senilai Rp 855.000 dan ajukan untuk disetujui.
3. Kasus B1 (Setor Tunai ke Bank): Klik tombol "Transfer" -> Asal: Kas Umum Huria (Brankas Tunai) -> Tujuan: Kas Umum Huria (Bank BRI) -> Nominal 11.500.000 + unggah slip setor bank -> Ajukan -> cukup disetujui Ketua Kas Umum.
4. Kasus B2 (Transfer Beda Kas): Klik "Transfer" -> Asal: Kas Umum Huria -> Tujuan: Kas Sekolah Minggu -> Nominal 2.000.000 -> disetujui Ketua Kas Umum, lalu Ketua Kas Sekolah Minggu wajib membuka menu Persetujuan dan klik "Konfirmasi Terima".

**Hasil:** Koreksi tercatat transparan tanpa merusak nomor urut/audit trail, dan transfer antar kas tidak memengaruhi perhitungan surplus/defisit.

---

<a id="bab-excel-import"></a>
## BAB 04: Impor Transaksi & Transfer Massal via Template Excel
*Mengunduh template ber-dropdown resmi, penguncian tanggal YYYY-MM-DD, penggunaan ID Grup Multi-Pos, dan unggah bukti per baris*

### 4.1 Aturan Penting Template Excel Resmi
Fitur Impor Excel mempercepat penginputan puluhan transaksi sekaligus (misalnya hasil rekap kolekte sebulan atau daftar pembayar Pelean Taon satu lingkungan).

1. Buka menu Transaksi Kas -> klik "Impor Excel" -> klik "Unduh Template Excel".
2. Isi data mulai baris ke-4 pada sheet "Transaksi_Kas" atau sheet "Transfer_Antar_Kas". Jangan mengubah atau menghapus sheet "Referensi_Dropdown".
3. Pilih nilai kolom dari dropdown yang tersedia dan ketik seluruh tanggal dalam format YYYY-MM-DD (contoh: 2027-01-18).
4. Unggah kembali file .xlsx ke jendela Impor -> periksa tabel Pratinjau & Validasi -> klik "Unggah Nota" langsung di baris pengeluaran yang butuh lampiran bukti -> klik "Impor Entri Transaksi".

### 4.2 Contoh Soal Impor Excel Massal & Multi-Pos
*Ilustrasi pengisian kolom ID Grup Multi-Pos pada sheet Transaksi_Kas*

| Mode Input | ID Grup | Kas Tujuan | Nominal | Sentralisasi | Uraian Utama | Sub-Uraian |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Multi Pos (Gabung Grup) | SYUKUR-01 | Kas Umum Huria | 200.000 | Sentralisasi (45/55) | Ucapan Syukur Kel. M. Sihombing | Ke Kas Huria |
| Multi Pos (Gabung Grup) | SYUKUR-01 | Kas Pembangunan | 150.000 | Non-Sentralisasi (100%) | Ucapan Syukur Kel. M. Sihombing | Ke Pembangunan |
| Multi Pos (Gabung Grup) | SYUKUR-01 | Kas Transitoris | 100.000 | Non-Sentralisasi (100%) | Ucapan Syukur Kel. M. Sihombing | Ke Pendeta |
| Multi Pos (Gabung Grup) | SYUKUR-02 | Kas Umum Huria | 250.000 | Sentralisasi (45/55) | Ucapan Syukur Kel. R. Sinaga | Ke Kas Huria |
| Multi Pos (Gabung Grup) | SYUKUR-02 | Kas Sosial Huria | 150.000 | Non-Sentralisasi (100%) | Ucapan Syukur Kel. R. Sinaga | Ke Diakonia |

#### Contoh Soal 11 — Impor Gabungan Pelean Minggu, Pelean Taon Lingkungan & Pengeluaran Sekaligus *(Peran: Bendahara Umum)*
**Skenario:** Bendahara ingin mengimpor 4 baris sekaligus dari catatan akhir pekan: (1) Pelean Ibadah II Rp 3.200.000, (2) Pelean Taon Kel. M. Nababan Lingkungan Letare Rp 250.000, (3) Pelean Taon keluarga baru H. Simatupang Rp 300.000, dan (4) Pembelian alat tulis kantor Rp 650.000.

**Langkah Penyelesaian:**
1. Pada sheet "Transaksi_Kas", baris 1–3 diisi Mode = "1 Pos Kas" / "Pelean Taon", tanggal berformat "2027-01-18", kolom ID Grup Multi-Pos dibiarkan kosong.
2. Untuk keluarga baru "H. Simatupang", ketik langsung namanya pada kolom Keluarga dan nanti di layar Pratinjau centang opsi "Simpan keluarga baru ke Master".
3. Baris 4 diisi Mode = "1 Pos Kas", Jenis = "Pengeluaran", Nominal = 650000.
4. Saat file diunggah ke pratinjau, baris 4 ditandai memerlukan bukti karena >= Rp 500.000 -> klik tombol "Unggah Nota" pada baris ke-4 tersebut untuk memilih foto/PDF nota.
5. Setelah seluruh baris berwarna hijau ("Siap impor"), klik "Impor Entri Transaksi".

**Hasil:** Keempat transaksi langsung tersimpan bersama bukti nota Google Drive untuk baris pengeluaran, dan keluarga baru otomatis terdaftar dengan awalan "Kel. H. Simatupang".

#### Contoh Soal 12 — Penggunaan "ID Grup Multi-Pos" untuk 2 Amplop Ucapan Syukur di Excel *(Peran: Bendahara Umum)*
**Skenario:** Dalam satu hari terdapat 2 amplop Ucapan Syukur berbeda yang sama-sama dibagi ke Kas Huria, Pembangunan, dan Transitoris: amplop pertama dari Kel. M. Sihombing dan amplop kedua dari Kel. R. Sinaga.

**Langkah Penyelesaian:**
1. Pilih Mode Input = "Multi Pos (Gabung Grup)" pada seluruh baris rincian kedua amplop.
2. Isi kolom "ID Grup Multi-Pos" dengan kode "SYUKUR-01" untuk semua baris milik Kel. M. Sihombing, dan kode "SYUKUR-02" untuk semua baris milik Kel. R. Sinaga.
3. Isi kolom Kas Tujuan, Nominal, Status Sentralisasi (45/55 untuk pos Kas Huria; Non-Sentralisasi 100% untuk Pembangunan/Transitoris), Uraian Utama, dan Sub-Uraian per baris.
4. Unggah file Excel dan pastikan di pratinjau kedua grup terbaca terpisah rapi sebelum mengklik Impor.

**Hasil:** Aplikasi mengelompokkan baris SYUKUR-01 dan SYUKUR-02 sebagai 2 transaksi induk Multi Pos yang terpisah rapi di Buku Kas Bendahara.

---

<a id="bab-anggaran-lpj-data"></a>
## BAB 05: Anggaran (APBG) & Data Pendukung LPJ (Aset, Panjar, Utang/Piutang)
*Penyusunan pagu APBG, pergeseran anggaran, pencatatan inventaris aset tetap, penyelesaian panjar panitia, dan utang/piutang*

### 5.1 Pengelolaan Anggaran & Modul Pendukung LPJ
Selain transaksi kas harian, Bendahara Umum dan Bendahara Seksi memelihara rencana anggaran (APBG) serta catatan pendukung di menu Data Pendukung LPJ agar laporan akhir tahun ISAK 35 menyajikan posisi aset dan kewajiban secara lengkap.

- Anggaran (APBG): Pagu pemasukan dan belanja disusun per tahun dan dibagi per bulan; jika ada realisasi belanja melebihi pagu, wajib dijelaskan di Catatan atas Laporan Keuangan (CaLK).
- Inventaris & Aset Tetap: Mencatat aset gereja dan menghitung otomatis akumulasi penyusutan metode garis lurus.
- Panjar / Uang Muka Kegiatan: Memantau dana yang dipinjam panitia kegiatan hingga nota pertanggungjawaban dan sisa uang dikembalikan lunas (Settled).
- Piutang & Utang: Memantau kewajiban jangka pendek (seperti utang material ke toko bangunan atau piutang sewa Sopo Godang) hingga lunas.

### 5.2 Contoh Soal APBG, Panjar Kegiatan & Inventaris Aset Tetap
#### Contoh Soal 13 — Realokasi / Pergeseran Pagu Anggaran (APBG) Antar Pos Belanja *(Peran: Bendahara Umum & Pendeta Ressort)*
**Skenario:** Pada bulan September, pos "Belanja Cetak Warta Jemaat" masih memiliki sisa pagu Rp 3.000.000, sedangkan pos "Pemeliharaan Gedung, Gereja & Inventaris" kekurangan pagu Rp 1.500.000 untuk mengganti mikrofon mimbar altar yang rusak.

**Langkah Penyelesaian:**
1. Buka menu "Anggaran (APBG)" -> pilih dokumen APBG Kas Umum Huria tahun berjalan.
2. Klik tombol "Realokasi Anggaran".
3. Pilih Pos Sumber: "Belanja Cetak Warta Jemaat" | Pos Tujuan: "Pemeliharaan Gedung, Gereja & Inventaris" | Nominal Pergeseran: 1.500.000.
4. Isi Alasan: "Pergeseran anggaran mendesak untuk penggantian mikrofon mimbar altar sesuai disposisi Rapat Parhalado."
5. Klik "Simpan Realokasi".

**Hasil:** Pagu cetak warta berkurang Rp 1.500.000, pagu pemeliharaan bertambah Rp 1.500.000 (total anggaran APBG tetap seimbang), dan riwayat pergeseran tercatat permanen.

#### Contoh Soal 14 — Siklus Panjar Panitia Natal Rp 5.000.000 & Pengembalian Sisa Dana *(Peran: Bendahara Umum / Bendahara Seksi)*
**Skenario:** Panitia Natal membutuhkan uang muka (panjar) Rp 5.000.000 pada 1 Desember dengan batas pertanggungjawaban 14 hari. Setelah acara selesai, total nota belanja panitia adalah Rp 4.650.000 dan sisa uang tunai Rp 350.000 dikembalikan ke kas.

**Langkah Penyelesaian:**
1. Tahap Pengeluaran Panjar: Catat transaksi pengeluaran panjar atau langsung buka menu "Data Pendukung LPJ" -> tab "Panjar / Uang Muka" -> klik "+ Catat Panjar Baru".
2. Isi Penerima: "St. M. Hutapea (Ketua Panitia Natal)", Nominal: 5.000.000, Kas Sumber: Kas Umum Huria, Batas Waktu LPJ: 15 Desember.
3. Tahap Penyelesaian (Settlement): Setelah acara, klik tombol "Pertanggungjawaban / Selesai" pada baris panjar tersebut.
4. Isi Realisasi Belanja: 4.650.000 dan Sisa Uang Dikembalikan: 350.000 (unggah rekap nota panitia) -> klik "Simpan Penyelesaian".

**Hasil:** Status panjar berubah menjadi Lunas (Settled), kas menerima kembali sisa Rp 350.000, dan saldo piutang panjar pada Laporan Posisi Keuangan menjadi Rp 0.

#### Contoh Soal 15 — Pencatatan Aset Tetap Baru (Mixer Audio) & Utang Tempo Toko Bangunan *(Peran: Bendahara Umum)*
**Skenario:** Gereja membeli 1 unit Mixer Audio Digital seharga Rp 24.000.000 (masa manfaat 5 tahun) yang ditautkan dengan transaksi belanja, serta mencatat pembelian semen secara tempo ke Toko Bangunan Karya senilai Rp 3.500.000.

**Langkah Penyelesaian:**
1. Aset Tetap: Buka menu "Data Pendukung LPJ" -> tab "Inventaris & Aset" -> klik "+ Tambah Aset Tetap".
2. Isi Kode: "AST-MSK-004", Nama: "Mixer Audio Digital 32 Channel", Kategori: "Alat Musik & Elektronik", Tanggal & Nilai Perolehan: 24.000.000, Masa Manfaat: 5 Tahun -> Simpan.
3. Utang Tempo: Buka tab "Piutang & Utang" -> klik "+ Catat Baru" -> pilih Jenis: "Utang Huria", Pihak Terkait: "Toko Bangunan Karya", Nominal: 3.500.000 -> Simpan.
4. Saat bulan berikutnya utang dilunasi, klik "Catat Pelunasan" pada baris utang tersebut dan tautkan transaksi pembayarannya.

**Hasil:** Sistem menghitung penyusutan Mixer Audio sebesar Rp 400.000/bulan secara otomatis untuk Neraca ISAK 35, dan utang toko bangunan terpantau hingga berstatus Lunas.

---

<a id="bab-auditor"></a>
## BAB 06: Proses Audit Badan Audit Huria & Pengendalian Internal
*Penugasan tim independen, uji bukti transaksi (Lolos vs Temuan), opname fisik brankas, 6 poin kepatuhan, Berita Acara 2/3 suara, dan Audit Trail*

### 6.1 Alur Kerja Pemeriksaan Badan Audit (Triwulan, Semester & Tahunan)
Badan Audit Huria beranggotakan 3 orang independen (1 Ketua + 2 Anggota) yang tidak boleh merangkap sebagai pengurus kas, Bendahara Umum, Sekretaris, maupun Pendeta Ressort. Pemeriksaan dijalankan berkala per Triwulan, Semester, hingga LPJ Tahunan.

1. Pendeta Ressort menetapkan 3 anggota Badan Audit dan membuka periode penugasan pada menu Badan Audit -> tab "Daftar Penugasan".
2. Auditor melakukan pengujian setiap bukti nota di tab "Verifikasi Transaksi" (menandai Lolos atau mencatat Temuan Audit).
3. Bendahara menanggapi dan melengkapi bukti atas temuan pada tab "Temuan Audit", lalu Auditor memverifikasi penutupan temuan.
4. Auditor menghitung fisik uang tunai di brankas melalui tab "Opname Kas Fisik" dan mencocokkannya dengan saldo buku.
5. Auditor melengkapi daftar cek 6 Poin Kepatuhan AP HKBP pada tab "Pemeriksaan Berkala".
6. Ketiga anggota mengisi opini pribadi di tab "Opini Kolegial 3 Anggota". Berita Acara resmi baru sah diterbitkan apabila minimal 2 dari 3 suara menyetujui.

### 6.2 Contoh Soal Lengkap Proses Audit dari Penugasan hingga Berita Acara
#### Contoh Soal 16 — Penugasan Tim Audit & Validasi Independensi Anti-Rangkap Jabatan *(Peran: Pendeta Ressort / Administrator)*
**Skenario:** Memasuki awal Triwulan II, Pendeta Ressort hendak membentuk tim Badan Audit beranggotakan 3 orang dan membuka penugasan pemeriksaan Triwulan I. Salah satu calon yang sempat dicoba dimasukkan ternyata masih terdaftar sebagai Bendahara Seksi Sekolah Minggu.

**Langkah Penyelesaian:**
1. Buka menu "Badan Audit" -> tab "Keanggotaan & Independensi".
2. Ketika mencoba memilih user yang masih aktif memegang kas Seksi Sekolah Minggu, sistem otomatis menolak karena aturan independensi (anti rangkap jabatan).
3. Pilih 3 warga jemaat/sintua yang tidak memiliki penugasan kas aktif (1 Ketua Badan Audit + 2 Anggota Badan Audit) lalu simpan.
4. Pindah ke tab "Daftar Penugasan" -> klik "+ Buka Penugasan Audit" -> pilih Periode "Semester I" / "Triwulan I", isi batas waktu pemeriksaan 14 hari -> Simpan.

**Hasil:** Tim Badan Audit aktif secara sah tanpa konflik kepentingan dan seluruh anggota dapat langsung mengakses modul verifikasi secara read-only.

#### Contoh Soal 17 — Uji Bukti Transaksi (Lolos vs Temuan Audit) & Tindak Lanjut Perbaikan *(Peran: Badan Audit Huria & Bendahara)*
**Skenario:** Saat memeriksa transaksi bulan Maret di layar Verifikasi Transaksi, Auditor menemukan 2 kasus: (1) Pembelian perlengkapan perjamuan Rp 450.000 lengkap dengan nota asli bertanda tangan toko, dan (2) Pengeluaran konsumsi rapat Parhalado Rp 1.250.000 tidak memiliki foto kuitansi atau cap warung.

**Langkah Penyelesaian:**
1. Buka menu "Badan Audit" -> tab "Verifikasi Transaksi" -> filter Periode & Kas Umum Huria.
2. Pada transaksi perjamuan Rp 450.000: klik "Lihat Bukti" -> pastikan tanggal, nominal, dan tanda tangan sesuai -> klik tombol "Lolos".
3. Pada transaksi konsumsi rapat Rp 1.250.000: klik tombol "Temuan" -> pilih Tingkat Keparahan: "Wajib Diperbaiki", batas waktu 7 hari -> isi catatan: "Kuitansi asli bertanda tangan/cap warung belum diunggah."
4. Bendahara menerima notifikasi temuan di tab "Temuan Audit", mengunggah foto kuitansi yang benar (melalui Edit Darurat Admin/lampiran tindak lanjut), lalu menulis tanggapan di temuan tersebut.
5. Auditor memeriksa ulang bukti baru pada tab "Temuan Audit" -> klik "Tandai Selesai".

**Hasil:** Temuan statusnya berubah dari "Terbuka" -> "Ditanggapi" -> "Selesai", sehingga tidak lagi mengganjal syarat pengesahan Laporan Semester/LPJ.

#### Contoh Soal 18 — Opname Fisik Brankas Tunai & Penanganan Selisih Kas Rp 50.000 *(Peran: Badan Audit Huria & Bendahara Umum)*
**Skenario:** Pada pemeriksaan fisik brankas di akhir Triwulan I, saldo Kas Tunai tercatat di buku aplikasi sebesar Rp 2.250.000. Namun setelah dihitung lembar demi lembar bersama Bendahara Umum sebagai saksi, uang fisik di brankas berjumlah Rp 2.200.000 (kurang Rp 50.000 karena Bendahara lupa menginput bon pembelian meterai Rp 50.000).

**Langkah Penyelesaian:**
1. Buka menu "Badan Audit" -> tab "Opname Kas Fisik".
2. Pilih Kas & Tempat Simpan: Brankas Tunai Huria, isi nama saksi: "St. Manaek Lumban Gaol (Bendahara Umum)".
3. Masukkan jumlah masing-masing pecahan uang kertas dan koin (100rb, 50rb, 20rb, 10rb, dst.) pada Kalkulator Lembar Uang hingga total fisik tercatat Rp 2.200.000.
4. Sistem otomatis mendeteksi Selisih = -Rp 50.000. Isi penjelasan: "Selisih Rp 50.000 berupa pembelian 5 lembar meterai Rp 10.000 yang kuitansinya ada di map namun belum diinput ke sistem." -> unggah foto berita acara hitung fisik -> Simpan.
5. Bendahara segera menginput transaksi pengeluaran meterai Rp 50.000 agar saldo buku cocok kembali menjadi Rp 2.200.000.

**Hasil:** Riwayat opname fisik terdokumentasi sah, selisih Rp 50.000 tercatat sebagai temuan yang langsung ditindaklanjuti dan diselesaikan.

#### Contoh Soal 19 — Pemeriksaan 6 Poin Kepatuhan, Opini Kolegial 2/3 Suara & Cek Audit Trail *(Peran: 3 Anggota Badan Audit)*
**Skenario:** Seluruh transaksi semester sudah diverifikasi dan opname kas selesai. Kini ke-3 anggota Badan Audit harus menerbitkan Berita Acara Resmi Hasil Pemeriksaan serta memeriksa riwayat perubahan data sensitif.

**Langkah Penyelesaian:**
1. Buka tab "Pemeriksaan Berkala (Triwulan & Semester)" -> pilih periode aktif -> lengkapi 6 poin kepatuhan AP HKBP (Opname Kas/Bank, Keabsahan Bukti, Kepatuhan APBG, Panjar Kegiatan, Penyetoran BPSK 55%, Tindak Lanjut Temuan) -> klik Simpan Verifikasi.
2. Buka menu "Audit Trail" di bilah kiri -> filter aksi "UPDATE / DELETE / REVERSAL" untuk memastikan seluruh koreksi/edit darurat selama periode berjalan memiliki alasan yang sah.
3. Buka tab "Opini Kolegial 3 Anggota" -> Anggota 1 dan Anggota 2 masing-masing login lalu memilih opini pribadi ("Sesuai" atau "Sesuai dengan Catatan") dan mengklik "Kirim Opini Pribadi".
4. Setelah minimal 2 dari 3 suara masuk (kuorum 2/3 tercapai), Ketua Badan Audit mengklik "Finalisasi & Terbitkan Berita Acara" -> mengisi Nomor Berita Acara -> lalu cetak PDF di tab "Arsip Berita Acara".

**Hasil:** Berita Acara Resmi Badan Audit bertandatangan kolegial 3 anggota terbit dan otomatis membuka tahap lanjutan Laporan Semester / LPJ Tahunan.

---

<a id="bab-tutup-buku-bpsk"></a>
## BAB 07: Penyetoran Sentralisasi BPSK 55%, Rekonsiliasi Bank & Tutup Buku Bulanan
*Pelunasan kewajiban 55% H+3 ke Virtual Account BPSK HKBP, penyesuaian bunga/admin bank, dan penguncian periode bulanan*

### 7.1 Siklus Pengendalian Akhir Pekan & Akhir Bulan
Ketertiban kas dijaga melalui dua rutinitas wajib Bendahara Umum: penyetoran 55% Sentralisasi BPSK setiap minggu (maksimal H+3 setelah ibadah) serta Rekonsiliasi Bank dan Tutup Buku setiap akhir bulan.

- Sentralisasi BPSK (55% / 45%): Menu Laporan & LPJ -> tab Sentralisasi BPSK HKBP menampilkan daftar penerimaan objek sentralisasi yang belum disetor agar tidak pernah terlewat.
- Rekonsiliasi Bank: Mencocokkan saldo buku bank di aplikasi dengan saldo akhir Rekening Koran bulanan.
- Tutup Buku Bulanan: Mengunci bulan berjalan setelah seluruh transaksi berstatus Disetujui (tidak ada Draft/Diajukan menggantung).

### 7.2 Contoh Soal Setoran BPSK 55%, Rekonsiliasi Bank & Tutup Buku
#### Contoh Soal 20 — Menghitung & Mencatat Penyetoran 55% Sentralisasi ke VA BPSK HKBP (H+3) *(Peran: Bendahara Umum)*
**Skenario:** Dari ibadah hari Minggu terdapat 2 pemasukan objek sentralisasi yang sudah disetujui: Pelean Ibadah IA Rp 4.000.000 (porsi BPSK Rp 2.200.000) dan Pelean Taon Rp 300.000 (porsi BPSK Rp 165.000). Pada hari Rabu (H+3), Bendahara Umum mentransfer total Rp 2.365.000 ke Virtual Account BPSK HKBP.

**Langkah Penyelesaian:**
1. Buka menu "Sentralisasi (55/45)" -> lihat panel daftar transaksi yang berstatus "Belum Disetor ke BPSK" -> centang kedua transaksi tersebut (total kewajiban otomatis terbaca Rp 2.365.000).
2. Lakukan transfer bank riil ke nomor Virtual Account BPSK HKBP yang tertera pada layar dan simpan bukti resi transfernya.
3. Catat transaksi pengeluaran penyetoran ke BPSK (Kategori: "Penyetoran 55% Sentralisasi ke Kas Pusat") dari Kas Sentralisasi + unggah resi transfer bank.
4. Pada menu Sentralisasi (55/45), klik "Tandai Sudah Disetor" sambil memasukkan nomor referensi transfer bank dan tanggal setor.

**Hasil:** Kewajiban tertunggak BPSK menjadi Rp 0 dan kepatuhan H+3 tercatat rapi untuk pemeriksaan Badan Audit.

#### Contoh Soal 21 — Rekonsiliasi Rekening Koran Bank BRI Akhir Bulan (Bunga & Biaya Admin) *(Peran: Bendahara Umum)*
**Skenario:** Pada 31 Januari, saldo Bank BRI di buku aplikasi tercatat Rp 42.500.000, sedangkan saldo akhir di cetak Rekening Koran BRI adalah Rp 42.535.000 (selisih +Rp 35.000). Setelah diteliti di mutasi koran, terdapat pendapatan jasa giro/bunga bank Rp 50.000 dan biaya administrasi bank Rp 15.000.

**Langkah Penyelesaian:**
1. Catat 2 transaksi penyesuaian di Transaksi Kas bertanggal 31 Januari pada Bank BRI: (1) Pemasukan Jasa Giro Rp 50.000 (Non-Sentralisasi), dan (2) Pengeluaran Biaya Admin Bank Rp 15.000 -> ajukan dan setujui.
2. Setelah kedua transaksi disetujui, saldo Bank BRI di sistem otomatis berubah menjadi Rp 42.535.000.
3. Buka menu "Laporan & LPJ" -> tab "Rekonsiliasi Bank & Kas" -> pilih Bank BRI, masukkan Saldo Rekening Koran = 42.535.000.
4. Pastikan indikator selisih menunjukkan Rp 0 ("Cocok / Reconciled") -> klik "Simpan Rekonsiliasi".

**Hasil:** Buku Bank BRI cocok 100% dengan Rekening Koran per akhir bulan dan siap menjadi syarat sah Tutup Buku.

#### Contoh Soal 22 — Menutup Buku Bulan Januari & Mengatasi Transaksi Menggantung *(Peran: Bendahara Umum)*
**Skenario:** Pada tanggal 2 Februari, Bendahara Umum hendak menutup buku bulan Januari. Namun saat membuka menu Tutup Buku, sistem memberi peringatan masih ada 1 transaksi berstatus "Diajukan" bertanggal 29 Januari.

**Langkah Penyelesaian:**
1. Buka menu "Tutup Buku" -> pilih Tahun dan Bulan Januari.
2. Lihat daftar transaksi menggantung (Draft / Diajukan) pada bulan Januari -> hubungi Ketua Kas terkait untuk segera menyetujui atau menolak transaksi bertanggal 29 Januari tersebut.
3. Jika transaksi itu memang batal/duplikat, tarik kembali ke Draft lalu hapus sebelum tutup buku.
4. Setelah indikator transaksi menggantung bernilai 0 dan rekonsiliasi selesai, klik tombol "Kunci Buku Bulan Ini".

**Hasil:** Periode Januari resmi berstatus Terkunci (Closed). Tidak ada pengguna yang dapat menyisipkan atau mengubah transaksi Januari sehingga angka laporan Januari tetap stabil sepanjang tahun.

---

<a id="bab-laporan"></a>
## BAB 08: Penerbitan Laporan Resmi: Warta Keuangan, Laporan Semester & LPJ ISAK 35
*Menyusun Warta Keuangan Mingguan, alur 5 tahap Laporan Semester, penyusunan CaLK & 4 Laporan Pokok ISAK 35, hingga ekspor PDF/Excel*

### 8.1 Ragam Laporan di Menu Laporan & LPJ
Menu Laporan & LPJ menyediakan laporan mingguan untuk jemaat hingga laporan tahunan resmi sesuai standar akuntansi ISAK 35 lengkap dengan Kop Surat Gereja dan kolom tanda tangan pejabat.

- Warta Keuangan (Minggu–Sabtu): Menyaring seluruh transaksi Disetujui berdasarkan kolom Tanggal Warta untuk dibacakan atau dicetak di Warta Jemaat Minggu.
- Buku Kas Seksi & Konsolidasi Kas: Menampilkan rincian buku kas per seksi maupun gabungan seluruh kas huria, siap ekspor PDF/Excel.
- Laporan Semester (Semester I & II): Mengikuti siklus 5 tahap (Persiapan -> Disusun/Snapshot Lock -> Diperiksa Audit -> Dilaporkan ke Pendeta -> Diwartakan).
- LPJ Tahunan (ISAK 35): Menghasilkan 4 laporan utama (Posisi Keuangan/Neraca, Penghasilan Komprehensif/Aktivitas, Perubahan Saldo Dana Terikat vs Tidak Terikat, Arus Kas) beserta Catatan atas Laporan Keuangan (CaLK).

### 8.2 Contoh Soal Penerbitan Warta, Laporan Semester & LPJ Tahunan ISAK 35
#### Contoh Soal 23 — Menerbitkan Warta Keuangan Mingguan untuk Ibadah Hari Minggu *(Peran: Sekretaris Huria / Bendahara Umum)*
**Skenario:** Menjelang pencetakan Warta Jemaat untuk ibadah Minggu tanggal 22 Januari, Sekretaris perlu menarik seluruh daftar penerimaan Pelean Minggu lalu, Ucapan Syukur Multi Pos, daftar nama pembayar Pelean Taon, dan pengeluaran yang dijadwalkan masuk warta minggu tersebut.

**Langkah Penyelesaian:**
1. Buka menu "Warta Keuangan" (atau Laporan & LPJ -> tab "Warta Keuangan (Minggu–Sabtu)").
2. Pilih rentang atau Tanggal Warta yang bertepatan dengan Minggu 22 Januari (misal Minggu 22 Jan s.d. Sabtu 28 Jan, atau tanggal warta 2027-01-22).
3. Periksa tabel Pemasukan: pastikan transaksi Sentralisasi menampilkan pembagian 45% Huria dan 55% BPSK, Multi Pos menampilkan rinciannya, dan Pelean Taon menampilkan nama "Kel. ..." beserta lingkungannya.
4. Klik tombol "Ekspor PDF" atau "Ekspor Excel" untuk ditempelkan ke naskah cetak Warta Jemaat Minggu.

**Hasil:** Daftar keuangan yang diwartakan 100% sinkron dengan pembukuan kas yang sudah disetujui tanpa perlu mengetik ulang satu per satu di Word/Excel.

#### Contoh Soal 24 — Penerbitan Laporan Semester I Lewat Alur 5 Tahap hingga Status Diwartakan *(Peran: Bendahara Umum, Badan Audit, Sekretaris, Pendeta Ressort)*
**Skenario:** Memasuki awal Juli setelah periode Januari–Juni ditutup buku, gereja menerbitkan Laporan Keuangan Semester I secara resmi dari penyusunan hingga diwartakan ke jemaat.

**Langkah Penyelesaian:**
1. Tahap 1 (Persiapan — Bendahara Umum): Buka "Laporan & LPJ" -> tab "Laporan Semester" -> pilih Semester I -> cek 6 syarat checklist otomatis (6 bulan sudah ditutup, tidak ada transaksi menggantung, rekonsiliasi selesai, panjar tertib).
2. Tahap 2 (Snapshot Lock — Bendahara Umum): Klik "Kunci Angka & Susun Laporan (Snapshot Lock)" -> angka per 30 Juni terkunci permanen agar tidak berubah oleh transaksi bulan Juli.
3. Tahap 3 (Diperiksa — Badan Audit): Badan Audit menerbitkan Berita Acara Pemeriksaan Semester I melalui menu Badan Audit.
4. Tahap 4 (Dilaporkan — Sekretaris & Pendeta): Sekretaris klik "Kirim ke Pendeta Ressort" dengan nomor surat pengantar -> Pendeta Ressort menelaah angka di akunnya lalu klik "Tandai Diterima / Disahkan".
5. Tahap 5 (Diwartakan — Sekretaris): Setelah laporan dibacakan di ibadah Minggu, Sekretaris masuk ke tab "Pelaporan Semester" -> catat Tanggal Diwartakan dan media pewartaan (Warta Jemaat / Mimbar).

**Hasil:** Siklus pelaporan Semester I berstatus tuntas ("Diwartakan") dengan arsip angka terkunci dan bukti pengesahan pimpinan.

#### Contoh Soal 25 — Menerbitkan Buku LPJ Tahunan Lengkap ISAK 35 untuk Rapat Huria *(Peran: Bendahara Umum & Pendeta Ressort)*
**Skenario:** Di akhir tahun setelah Tutup Buku bulan Desember dan audit tahunan rampung, Bendahara Umum harus mencetak dokumen LPJ Tahunan ISAK 35 lengkap beserta CaLK untuk dibagikan pada Rapat Huria.

**Langkah Penyelesaian:**
1. Buka menu "Data Pendukung LPJ" -> tab "CaLK" -> lengkapi ke-7 bagian narasi Catatan atas Laporan Keuangan (termasuk penjelasan selisih anggaran > 10% dan rincian dana terikat Pembangunan/Diakonia).
2. Buka menu "Laporan & LPJ" -> tab "LPJ Tahunan (ISAK 35)" -> pastikan seluruh 7 indikator checklist LPJ terpenuhi (12 bulan ditutup, opname & rekonsiliasi beres, aset & panjar tercatat).
3. Tinjau satu per satu 4 tab laporan pokok: (1) Laporan Posisi Keuangan (Neraca), (2) Laporan Penghasilan Komprehensif, (3) Laporan Perubahan Saldo Dana, dan (4) Laporan Arus Kas.
4. Klik "Susun & Kunci LPJ" -> setelah disetujui Rapat Huria, catat tanggal rapat, nomor berita acara rapat, dan jumlah peserta rapat -> klik "Cetak / Unduh PDF LPJ Resmi".

**Hasil:** Terbit dokumen PDF LPJ Tahunan ber-Kop Surat Gereja lengkap dengan 4 laporan standar ISAK 35, CaLK, dan kolom tanda tangan Ketua Parartaon, Sekretaris, Bendahara Umum, serta Pendeta Ressort.

#### Contoh Soal 26 — Penanganan Dispensasi / Pengecualian Checklist Saat Rapat Huria Mendesak *(Peran: Bendahara Umum / Pendeta Ressort)*
**Skenario:** Menjelang Rapat Huria awal Januari, 11 dari 12 syarat LPJ sudah hijau, tetapi ada 1 panjar renovasi kecil yang notanya masih menunggu pengiriman dari tukang luar kota sehingga checklist panjar masih merah.

**Langkah Penyelesaian:**
1. Pada halaman "Laporan & LPJ" -> klik tombol "Berikan Dispensasi / Pengecualian" pada butir checklist yang terhalang.
2. Tuliskan alasan resmi dan jelas (misal: "Nota perbaikan atap Rp 450.000 dari tukang di luar kota masih dalam pengiriman; telah dikonfirmasi Badan Audit dan dicatat sebagai komitmen tindak lanjut 7 hari").
3. Simpan dispensasi tersebut agar sistem mengizinkan penguncian snapshot sementara catatan pengecualian tetap tercetak transparan pada berkas LPJ.

**Hasil:** Proses penerbitan laporan tidak macet saat jadwal Rapat Huria sudah ditetapkan, namun jejak pengecualiannya tetap terbuka dan diaudit.

---

<a id="bab-peran-khusus"></a>
## BAB 09: Ringkasan Tugas Khusus Pendeta, Sekretaris & Administrator
*Panduan cepat harian/bulanan untuk Pendeta Ressort, Sekretaris Huria, dan Administrator Sistem (termasuk Edit Darurat & Reset)*

### 9.1 Checklist Rutin Pendeta Ressort, Sekretaris & Administrator
*Ringkasan fokus tugas di luar pencatatan kas harian*

| Peran | Rutinitas Mingguan / Bulanan | Rutinitas Semester / Tahunan |
| :--- | :--- | :--- |
| Pendeta Ressort | Pantau saldo kas di Dashboard, pantau kepatuhan setoran 55% BPSK H+3, pantau progres Rekap Pelean Taon. | Tetapkan 3 anggota Badan Audit & buka penugasan audit, sahkan APBG & Pembukaan Buku, terima & setujui Laporan Semester/LPJ. |
| Sekretaris Huria | Tarik Warta Keuangan mingguan berdasarkan Tanggal Warta; cocokkan rincian Pelean Minggu, Ucapan Syukur, & Pelean Taon untuk warta jemaat. | Teruskan Laporan Semester yang sudah diaudit ke Pendeta Ressort dan catat tanggal pewartaan mimbar hingga status Diwartakan. |
| Administrator | Kelola akun pelayan baru/nonaktif, atur hak akses Bendahara/Ketua Kas, tangani Edit/Hapus Darurat bila ada kesalahan teknis. | Perbarui Tahun Anggaran aktif, kelola Data Master Keluarga/Kas/Kategori, perbarui pejabat penandatangan & kebijakan batas nota. |

### 9.2 Edit / Hapus Transaksi Darurat oleh Administrator
Untuk koreksi kesalahan normal, bendahara tetap diwajibkan memakai fitur Pembalik (Reversal). Fitur Edit & Hapus Transaksi milik Administrator hanya digunakan untuk kondisi darurat teknis (misal salah lampir foto nota atau kesalahan sistem) dan selalu dicatat permanen di Audit Trail.

1. Login sebagai Administrator -> buka menu "Edit & Hapus Transaksi" di bilah kiri.
2. Cari transaksi yang dimaksud melalui filter tanggal, kas, atau kata kunci uraian.
3. Klik "Edit" (untuk memperbaiki tanggal/kategori/uraian/lampiran bukti) atau "Hapus".
4. Isi kolom "Alasan Perubahan / Penghapusan" secara lengkap dan jujur -> klik Simpan.
5. Periksa menu "Audit Trail" untuk memastikan perubahan sebelum dan sesudah sudah tercatat lengkap beserta nama Administrator dan alasannya.

---

<a id="bab-faq"></a>
## BAB 10: Tanya Jawab (FAQ) & Solusi Cepat Kendala Operasional
*Solusi cepat untuk kendala Google Drive bukti nota, format Excel, awalan Kel., kunci periode, dan pembatalan transaksi*

**T1: Mengapa tombol "Lihat Bukti" tidak muncul atau muncul pesan sesi habis saat membuka foto/PDF nota?**
*Jawaban:* Pertama, pastikan Anda sudah Logout lalu Login kembali satu kali setelah pembaruan sistem agar sesi izin bukti nota aktif. Kedua, demi privasi jemaat, bukti nota di Google Drive hanya bisa dibuka oleh Pembuat transaksi, Admin, Pendeta Ressort, Badan Audit, Sekretaris, Majelis, dan Bendahara Umum. Bendahara Seksi lain tidak dapat melihat nota kas seksi yang bukan miliknya.

**T2: Mengapa saat mengunggah bukti nota ke Google Drive muncul pesan gagal atau ukuran terlalu besar?**
*Jawaban:* Pastikan format file adalah JPG, PNG, atau PDF dengan ukuran maksimal 4 MB. Untuk foto kamera ponsel, aplikasi otomatis memperkecil ukuran gambar sebelum diunggah; jika file PDF hasil scan melebihi 4 MB, kecilkan dulu resolusi PDF-nya lalu klik "Coba lagi".

**T3: Bagaimana bila nama keluarga di Pelean Taon diketik tanpa "Kel." (di aplikasi maupun di Excel)?**
*Jawaban:* Sistem otomatis menambahkan awalan "Kel. " saat disimpan atau diimpor sehingga format di database, Warta Keuangan, dan Rekap Pelean Taon selalu rapi dan seragam.

**T4: Mengapa baris Excel ditolak saat impor karena tanggal tidak valid atau periode terkunci?**
*Jawaban:* Pastikan seluruh tanggal memakai format seragam YYYY-MM-DD (misal 2027-01-18), tanggal transaksi tidak lebih awal dari Tanggal Mulai Pemakaian di Pembukaan Buku, status Pembukaan Buku kas tujuan sudah Dikunci (Locked), dan bulan tersebut belum dilakukan Tutup Buku.

**T5: Bagaimana jika transaksi yang sudah Disetujui ternyata salah nominal atau salah pilih kas?**
*Jawaban:* Bendahara wajib menekan tombol "Pembalik (Reversal)" pada transaksi tersebut agar sistem membuat jurnal lawan bernilai minus secara transparan, lalu menginput ulang transaksi yang benar. Bila menyangkut perubahan teknis mendesak (seperti salah unggah foto bukti), hubungi Administrator melalui menu Edit & Hapus Transaksi.

**T6: Mengapa Kas yang sudah pernah dipakai tidak bisa dihapus di Data Master?**
*Jawaban:* Kas yang sudah memiliki riwayat transaksi, saldo awal, panjar, atau aset dilindungi dari penghapusan permanen agar laporan periode sebelumnya tidak rusak. Gunakan tombol "Nonaktifkan Kas" bila kas tersebut tidak digunakan lagi.

**T7: Bagaimana agar data latihan saat pelatihan tidak terbawa ketika resmi mulai tahun 2027?**
*Jawaban:* Saat masa latihan masih berlangsung, Admin bisa mengulang simulasi dari nol lewat menu Pengaturan -> "Reset Semua Data ke Nol". Ketika pelatihan benar-benar selesai menjelang 1 Januari 2027, jalankan skrip "/supabase/RESET_BERSIH_MULAI_2027.sql" di Supabase SQL Editor lalu hapus file contoh di folder Google Drive bukti transaksi.

---
