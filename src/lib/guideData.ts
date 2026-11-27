/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type GuideRoleId =
  | 'all'
  | 'bendahara_umum'
  | 'bendahara_seksi'
  | 'ketua_seksi'
  | 'pendeta_ressort'
  | 'sekretaris'
  | 'auditor'
  | 'admin';

export interface GuideExampleCase {
  code: string;
  title: string;
  roleLabel: string;
  scenario: string;
  steps: string[];
  result: string;
}

export interface GuideTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface GuideSection {
  heading: string;
  intro?: string;
  bullets?: string[];
  orderedSteps?: string[];
  table?: GuideTable;
  examples?: GuideExampleCase[];
}

export interface GuideFaqItem {
  question: string;
  answer: string;
}

export interface GuideChapterData {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  roles: GuideRoleId[];
  keywords: string;
  sections: GuideSection[];
  faqs?: GuideFaqItem[];
}

export const GUIDE_ROLE_FILTERS: Array<{ id: GuideRoleId; label: string }> = [
  { id: 'all', label: 'Semua Peran' },
  { id: 'bendahara_umum', label: 'Bendahara Umum' },
  { id: 'bendahara_seksi', label: 'Bendahara Kas / Seksi' },
  { id: 'ketua_seksi', label: 'Ketua Kas & Majelis' },
  { id: 'pendeta_ressort', label: 'Pendeta Ressort' },
  { id: 'sekretaris', label: 'Sekretaris Huria' },
  { id: 'auditor', label: 'Badan Audit Huria' },
  { id: 'admin', label: 'Administrator' },
];

export function buildGuideChapters(receiptThresholdText: string): GuideChapterData[] {
  return [
    {
      id: 'bab-dasar',
      number: '01',
      title: 'Landasan Hukum, Aturan PPKU 2023 & Pemisahan Tugas',
      subtitle:
        'Acuan Aturan Peraturan HKBP, Sentralisasi Keuangan 55/45, Basis Kas Dimodifikasi ISAK 35, dan Matriks Wewenang',
      roles: [
        'all',
        'bendahara_umum',
        'bendahara_seksi',
        'ketua_seksi',
        'pendeta_ressort',
        'sekretaris',
        'auditor',
        'admin',
      ],
      keywords:
        'ppku 2023 sentralisasi 55 45 bpsk isak 35 aturan hkbp peran hak akses independensi audit dasar hukum',
      sections: [
        {
          heading: '1.1 Prinsip Dasar Pembukuan SISKEU HKBP',
          intro:
            'Aplikasi SISKEU dirancang mengikuti Aturan & Peraturan HKBP 2002 Amandemen IV, Pedoman Pengelolaan Keuangan Umum (PPKU) HKBP 2023, serta penyajian laporan keuangan organisasi nirlaba keagamaan ISAK 35.',
          bullets: [
            'Sentralisasi Keuangan (55% BPSK / 45% Huria): Setiap penerimaan objek sentralisasi otomatis dipecah oleh aplikasi menjadi 45% masuk ke Kas Huria dan 55% langsung terakumulasi ke Kas Sentralisasi (BPSK) untuk disetor paling lambat H+3 melalui Virtual Account BPSK HKBP.',
            'Non-Sentralisasi (100% Lokal): Penerimaan khusus seperti Pembangunan Fisik Lokal, Diakonia Sosial/Duka (Gariana), Beasiswa (Dana Belajar), dan Dana Transitoris/Titipan masuk 100% ke kas lokal dengan memilih Dasar Pengecualian.',
            'Basis Kas yang Dimodifikasi (ISAK 35): Penerimaan dan pengeluaran kas diakui saat uang tunai/bank berpindah, dilengkapi pencatatan Inventaris Aset Tetap (beserta penyusutan), Panjar Kegiatan, serta Utang/Piutang jangka pendek.',
            `Kewajiban Bukti Nota (${receiptThresholdText}): Setiap pengeluaran bernilai sama dengan atau di atas ${receiptThresholdText} wajib melampirkan foto/PDF kuitansi atau nota sah (tersimpan aman secara privat di Google Drive gereja).`,
          ],
        },
        {
          heading: '1.2 Matriks Pemisahan Tugas & Batasan Pengendalian Internal',
          table: {
            caption: 'Pembagian wewenang 7 peran utama di aplikasi SISKEU HKBP',
            headers: ['Peran di SISKEU', 'Tugas & Menu Utama', 'Batasan Kontrol Internal'],
            rows: [
              [
                'Bendahara Umum',
                'Catat transaksi, Impor Excel, Pelean Taon, Transfer, Pembukaan Buku, APBG, Data LPJ, Tutup Buku, Setoran BPSK, Laporan Semester & LPJ ISAK 35.',
                'Dilarang merangkap Badan Audit; transaksi yang sudah Disetujui dikoreksi memakai Pembalik (Reversal).',
              ],
              [
                'Bendahara Kas / Seksi',
                'Input transaksi & Impor Excel khusus pada kas yang ditugaskan, ajukan transfer kas seksi, kelola panjar & aset seksi, lihat Warta & Rekap Pelean Taon.',
                'Hanya dapat mengakses kas miliknya; transaksi wajib disetujui Ketua Kas sebelum mengubah saldo resmi.',
              ],
              [
                'Ketua Kas / Majelis',
                'Memeriksa bukti nota & menyetujui/menolak transaksi serta transfer di menu Persetujuan; memantau Dashboard, Warta, dan Laporan.',
                'Tidak menginput transaksi harian sendiri kecuali diberi akses ganda oleh Admin sesuai kebutuhan jemaat.',
              ],
              [
                'Pendeta Ressort',
                'Menetapkan Tim Badan Audit & membuka periode audit, mengesahkan APBG & Pembukaan Buku, menelaah Laporan Semester & LPJ, memantau setoran BPSK 55%.',
                'Berfungsi sebagai pengawas & pengesah pimpinan (tidak menginput/mengubah kuitansi harian).',
              ],
              [
                'Sekretaris Huria',
                'Mengambil ringkasan Warta Keuangan mingguan berdasarkan Tanggal Warta, meneruskan Laporan Semester ke Pendeta, mencatat tanggal pewartaan mimbar.',
                'Akses baca pembukuan (read-only); tidak memegang kas fisik atau menyetujui belanja.',
              ],
              [
                'Badan Audit Huria',
                'Uji bukti transaksi (Lolos/Temuan), opname fisik brankas, checklist 6 poin pemeriksaan berkala, Berita Acara 2/3 suara, cek Audit Trail.',
                'Independen mutlak (read-only; dilarang merangkap Bendahara, Ketua Kas, Pendeta, atau Sekretaris).',
              ],
              [
                'Administrator',
                'Kelola Data Master (Kas, Tahun Anggaran, Rekening, Kategori, Pengguna, Keluarga), Hak Akses Kas, Edit/Hapus Transaksi darurat, Pengaturan Sistem.',
                'Semua perubahan darurat oleh Admin otomatis terekam lengkap di Audit Trail dengan alasan wajib.',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'bab-data-awal',
      number: '02',
      title: 'Kustomisasi Data Awal, Pembukaan Buku & Persiapan Tahun Baru',
      subtitle:
        'Pengaturan identitas gereja, penyesuaian kas/rekening/pengguna, impor daftar jemaat, saldo awal per 31 Desember, hingga persiapan mulai 2027',
      roles: ['all', 'admin', 'bendahara_umum', 'pendeta_ressort'],
      keywords:
        'kustomisasi data awal master identitas gereja kas rekening pengguna hak akses keluarga lingkungan pembukaan buku saldo awal 2027 reset latihan',
      sections: [
        {
          heading: '2.1 Urutan Menyiapkan Aplikasi Sebelum Mulai Dipakai Resmi',
          intro:
            'Sebelum bendahara mulai mencatat transaksi harian, Administrator bersama Bendahara Umum wajib menyesuaikan Data Master dan Pengaturan agar kop laporan, daftar kas, akun pengguna, dan saldo awal sesuai dengan kondisi riil gereja.',
          orderedSteps: [
            'Buka menu Pengaturan: perbarui Nama Gereja, Subjudul/Distrik, Alamat, Kontak, Nomor Virtual Account BPSK HKBP, serta nama lengkap Pejabat Penandatangan (Pendeta Ressort, Ketua Parartaon, Sekretaris, Bendahara Umum).',
            'Buka menu Data Master -> Daftar Kas: sesuaikan kas yang aktif di huria (atau nonaktifkan kas yang belum ada, dan tambahkan kas baru bila perlu).',
            'Buka menu Data Master -> Rekening & Brankas: masukkan seluruh brankas tunai dan rekening bank riil gereja (BRI, Mandiri, BNI, dll.) lengkap dengan nomor rekening.',
            'Buka menu Data Master -> Pengguna & Pelayan Huria dan Penugasan Pengurus Kas: buat/sesuaikan akun login masing-masing pelayan lalu tentukan siapa menjadi Bendahara (penginput) dan siapa menjadi Ketua (penyetuju) di tiap kas.',
            'Buka menu Data Master -> Keluarga & Lingkungan: impor daftar seluruh kepala keluarga jemaat per lingkungan untuk keperluan pencatatan Pelean Taon.',
            'Buka menu Data Master -> Tahun Anggaran: pastikan tahun anggaran berjalan (misal 2027) sudah tersedia dan berstatus Aktif.',
            'Buka menu Pembukaan Buku: input Saldo Awal per 31 Desember tahun sebelumnya untuk setiap kas dan rekening, cocokkan fisik, ajukan, setujui, dan Kunci (Locked).',
          ],
        },
        {
          heading: '2.2 Contoh Soal Kustomisasi Data Awal & Pembukaan Buku',
          examples: [
            {
              code: 'Contoh Soal 1',
              title: 'Menyesuaikan Identitas Gereja, Menambah Kas Baru & Menugaskan Pengurus',
              roleLabel: 'Administrator',
              scenario:
                'Huria ingin menambahkan kas baru bernama "Kas Seksi Lansia", mengganti nama Pendeta Ressort pada kop laporan menjadi "Pdt. J. Lumbantobing, S.Th", dan menugaskan St. M. Sitompul sebagai Bendahara Kas Lansia serta St. P. Pasaribu sebagai Ketua Kas Lansia.',
              steps: [
                'Buka menu Pengaturan -> pada bagian "Pejabat Penandatangan Laporan", ubah kolom Pendeta Ressort menjadi "Pdt. J. Lumbantobing, S.Th" -> klik "Simpan Perubahan Pengaturan".',
                'Buka menu Data Master -> tab "Daftar Kas" -> klik "+ Tambah Kas Baru".',
                'Isi Kode Kas: "KAS-LANSIA", Nama Kas: "Kas Seksi Lansia", Jenis Dana: "Tidak Terikat (Unrestricted)", status Aktif: dicentang -> klik Simpan.',
                'Buka tab "Pengguna & Pelayan Huria" -> pastikan akun St. M. Sitompul dan St. P. Pasaribu sudah dibuat dengan peran "pengurus_kas" (jika belum, klik "+ Tambah Pengguna Baru").',
                'Buka tab "Penugasan Pengurus Kas" -> tambahkan 2 penugasan: (1) St. M. Sitompul -> Kas Seksi Lansia sebagai "Bendahara (Input)", dan (2) St. P. Pasaribu -> Kas Seksi Lansia sebagai "Ketua (Penyetuju)".',
              ],
              result:
                'Seluruh PDF laporan resmi langsung memakai nama Pendeta terbaru, dan saat St. M. Sitompul login ia hanya melihat serta bisa menginput transaksi untuk Kas Seksi Lansia.',
            },
            {
              code: 'Contoh Soal 2',
              title: 'Impor Daftar Keluarga Jemaat dari Excel untuk Fitur Pelean Taon',
              roleLabel: 'Administrator / Bendahara Umum',
              scenario:
                'Gereja memiliki 180 kepala keluarga yang tersebar di 6 lingkungan (Efesus, Letare, Exaudi, Judika, Galatia, Jeremia). Daftar tersebut sudah ada di Excel namun penulisan namanya masih belum seragam (ada yang tanpa awalan "Kel.").',
              steps: [
                'Buka menu Data Master -> tab "Keluarga & Lingkungan" -> klik "Unduh Template Excel".',
                'Isi data keluarga pada template tersebut (bisa digabung di 1 sheet dengan kolom Lingkungan, atau dipisah per tab sesuai nama lingkungan seperti tab EFESUS, LETARE, dst.).',
                'Ketik nama keluarga cukup namanya saja (misal: "St. R. Sinaga / Br. Sitepu" atau "Ny. M. Tampubolon") dan isi target/catatan jika ada.',
                'Unggah file Excel kembali ke tab "Keluarga & Lingkungan", periksa tabel pratinjau (sistem otomatis mendeteksi lingkungan baru maupun duplikat nama).',
                'Klik "Simpan / Impor Keluarga".',
              ],
              result:
                'Seluruh 180 keluarga otomatis tersimpan dengan format seragam diawali "Kel. " (misalnya "Kel. St. R. Sinaga / Br. Sitepu") dan langsung muncul di dropdown Pelean Taon.',
            },
            {
              code: 'Contoh Soal 3',
              title: 'Pembukaan Buku Saldo Awal per 31 Desember & Penanganan Selisih Fisik',
              roleLabel: 'Bendahara Umum & Ketua/Pendeta',
              scenario:
                'Pada 1 Januari, saldo Kas Umum Huria menurut buku kas manual per 31 Desember adalah Rp 4.500.000 di Brankas Tunai dan Rp 38.350.000 di Bank BRI. Namun saat dicek ke Rekening Koran BRI per 31 Desember, saldo akhir BRI ternyata Rp 38.200.000 (selisih minus Rp 150.000 karena biaya admin & pajak bunga bank Desember belum dicatat di buku manual).',
              steps: [
                'Bendahara Umum membuka menu "Pembukaan Buku" -> klik "Mulai / Lanjutkan Wizard" pada kartu Kas Umum Huria.',
                'Langkah 1 (Matriks Saldo): Isi Brankas Tunai = 4.500.000 dan Bank BRI = 38.200.000 (gunakan angka saldo riil yang diakui sebagai titik awal baru).',
                'Langkah 2 (Pencocokan Fisik): Untuk Bank BRI, masukkan Saldo Buku Manual = 38.350.000 dan Saldo Rekening Koran = 38.200.000 -> sistem otomatis menghitung Selisih = -150.000.',
                'Isi kolom Penjelasan Selisih (wajib karena selisih tidak nol): "Biaya administrasi & pajak bank bulan Desember belum dibukukan di buku manual" dan unggah foto rekening koran 31 Desember.',
                'Langkah 3 & 4: Tambahkan inventaris/panjar lama bila ada, cek ringkasan cek silang, lalu klik "Ajukan ke Ketua".',
                'Ketua Parartaon / Pendeta login -> buka "Pembukaan Buku" -> klik "Setujui", lalu Bendahara Umum / Admin klik "Kunci Saldo Awal (Locked)".',
              ],
              result:
                'Kas Umum Huria berstatus Terkunci (Locked) dengan saldo awal resmi Rp 42.700.000 dan siap mencatat transaksi baru.',
            },
            {
              code: 'Contoh Soal 4',
              title: 'Transisi Bersih Setelah Masa Pelatihan ke Pembukuan Resmi Tahun 2027',
              roleLabel: 'Administrator',
              scenario:
                'Selama November–Desember 2026 pengurus mengadakan pelatihan memakai berbagai transaksi contoh dan mengunggah bukti contoh ke Google Drive. Pada akhir Desember 2026 aplikasi hendak dimulai resmi untuk pembukuan 1 Januari 2027 tanpa terbawa data latihan.',
              steps: [
                'Selama masih masa uji coba di 2026, jika ingin mengulang latihan dari nol cukup pakai menu Pengaturan -> "Reset Semua Data ke Nol".',
                'Ketika pelatihan benar-benar selesai menjelang 1 Januari 2027, salin isi file "/supabase/RESET_BERSIH_MULAI_2027.sql".',
                'Buka Supabase Dashboard -> SQL Editor -> New Query -> tempel skrip SQL tersebut -> klik "Run".',
                'Buka folder Google Drive bukti transaksi -> hapus manual semua file foto/PDF contoh hasil latihan.',
                'Refresh browser aplikasi SISKEU: pastikan di Data Master -> Tahun Anggaran sudah aktif di T.A. 2027 dan akun pengguna/kas/rekening/keluarga jemaat tetap utuh.',
              ],
              result:
                'Seluruh transaksi, saldo awal 2026, audit trail, dan laporan latihan terhapus bersih; tahun operasional bergeser resmi ke 2027-01-01 sementara seluruh data master pengurus dan jemaat tetap aman.',
            },
          ],
        },
      ],
    },
    {
      id: 'bab-bendahara-transaksi',
      number: '03',
      title: 'Pencatatan Transaksi Kas Harian & Bukti Google Drive',
      subtitle:
        'Mode 1 Pos Kas, Multi Pos Ucapan Syukur, Pelean Taon, Upload Bukti Nota Privat, Persetujuan Ketua, Koreksi Reversal & Transfer',
      roles: ['all', 'bendahara_umum', 'bendahara_seksi', 'ketua_seksi'],
      keywords:
        'bendahara catat transaksi tanggal warta minggu berikutnya 1 pos multi pos ucapan syukur pelean taon sentralisasi non sentralisasi draft ajukan reversal transfer google drive bukti nota',
      sections: [
        {
          heading: '3.1 Alur Standar Transaksi & Aturan Bukti Nota',
          intro:
            'Setiap transaksi harian melewati 3 status: Draft (belum diajukan) -> Diajukan (menunggu persetujuan Ketua Kas) -> Disetujui (sah memutasi saldo kas). Khusus bukti nota (JPG, PNG, atau PDF maksimal 4 MB) diunggah otomatis ke folder Google Drive privat gereja dan hanya bisa dilihat oleh pihak berwenang di aplikasi.',
          orderedSteps: [
            'Buka menu Transaksi Kas -> klik "+ Catat Transaksi".',
            'Pilih "+ Pemasukan" (1 Pos Kas atau Multi Pos / Ucapan Syukur) atau "- Pengeluaran".',
            'Isi Nominal, Tanggal Transaksi, dan Tanggal Warta (klik tombol cepat "Minggu Berikutnya" agar otomatis mengarah ke hari Minggu warta terdekat).',
            'Pilih Kas, Tempat Simpan (Tunai / Rekening Bank), dan Kategori. Untuk Pemasukan, tentukan Sentralisasi (45/55) atau Non-Sentralisasi (100% + Dasar Pengecualian).',
            `Unggah Foto/PDF Bukti Nota bila ada (wajib untuk pengeluaran >= ${receiptThresholdText}). Tunggu hingga muncul status bukti berhasil terunggah sebelum menekan simpan.`,
            'Klik "Simpan Draft" jika ingin dicek ulang, atau klik "Ajukan" agar langsung masuk ke antrean menu Persetujuan Ketua Kas.',
          ],
        },
        {
          heading: '3.2 Contoh Soal Pencatatan Transaksi, Bukti Nota, Persetujuan & Koreksi',
          examples: [
            {
              code: 'Contoh Soal 5',
              title: 'Pemasukan 1 Pos Sentralisasi (45/55): Pelean Kebaktian Minggu',
              roleLabel: 'Bendahara Umum',
              scenario:
                'Pada kebaktian Minggu 15 Januari terkumpul Pelean Ibadah IA sebesar Rp 4.000.000 tunai masuk ke Brankas Gereja, untuk diwartakan pada Ibadah Minggu berikutnya tanggal 22 Januari.',
              steps: [
                'Buka menu Transaksi Kas -> "+ Catat Transaksi" -> pilih "+ Pemasukan" -> mode "1 Pos Kas".',
                'Isi Nominal: 4.000.000 | Tanggal Transaksi: 15 Januari | Tanggal Warta: klik "Minggu Berikutnya" (22 Januari).',
                'Kas Tujuan: Kas Umum Huria | Tempat Simpan: Brankas Tunai Huria | Kategori: Pelean Ibadah Ia, Ib & II.',
                'Status Sentralisasi: pilih "Sentralisasi (45/55)".',
                'Isi Uraian: "Pelean Ibadah Minggu IA, 15 Jan" -> unggah lembar hitung pelean (opsional) -> klik "Ajukan".',
              ],
              result:
                'Setelah disetujui Ketua Kas (Pendeta/Sekretaris), sistem otomatis membagi Rp 1.800.000 (45%) ke Kas Umum Huria dan Rp 2.200.000 (55%) ke kewajiban Kas Sentralisasi BPSK.',
            },
            {
              code: 'Contoh Soal 6',
              title: 'Pemasukan Non-Sentralisasi (100%): Sumbangan Pembangunan & Dana Duka',
              roleLabel: 'Bendahara Umum / Bendahara Seksi',
              scenario:
                'Seorang donatur mentransfer Rp 5.000.000 ke Rekening Bank Mandiri khusus untuk renovasi atap gereja. Di hari yang sama terkumpul pula kotak Pelean Duka/Gariana Rp 1.250.000 tunai.',
              steps: [
                'Transaksi 1: Mode "+ Pemasukan" -> "1 Pos Kas" -> Nominal 5.000.000 -> Kas: Kas Pembangunan -> Tempat Simpan: Bank Mandiri -> Kategori: Dana Pembangunan Fisik Lokal.',
                'Pilih Status Sentralisasi: "Non-Sentralisasi (100%)" -> Dasar Pengecualian: "Pembangunan Lokal" -> klik "Ajukan".',
                'Transaksi 2: Mode "+ Pemasukan" -> "1 Pos Kas" -> Nominal 1.250.000 -> Kas: Kas Sosial Huria -> Tempat Simpan: Brankas Tunai -> Kategori: Pelean Sosial / Duka.',
                'Pilih Status Sentralisasi: "Non-Sentralisasi (100%)" -> Dasar Pengecualian: "Sosial / Duka (Gariana)" -> klik "Ajukan".',
              ],
              result:
                'Seluruh Rp 5.000.000 masuk utuh 100% ke Kas Pembangunan dan Rp 1.250.000 masuk utuh 100% ke Kas Sosial tanpa terhitung sebagai objek potongan 55% BPSK.',
            },
            {
              code: 'Contoh Soal 7',
              title: 'Pemasukan Multi Pos / Ucapan Syukur Keluarga dalam 1 Amplop',
              roleLabel: 'Bendahara Umum',
              scenario:
                'Keluarga St. R. Sinaga menyerahkan 1 amplop Ucapan Syukur (Hamauliateon) total Rp 600.000 dengan perincian: Rp 200.000 ke Kas Huria, Rp 100.000 ke Pembangunan, Rp 100.000 ke Sosial Huria, Rp 100.000 titipan ke Pendeta, dan Rp 100.000 titipan ke Lingkungan.',
              steps: [
                'Klik "+ Catat Transaksi" -> "+ Pemasukan" -> pilih mode "Multi Pos / Ucapan Syukur" (dapat memakai tombol "Contoh Ucapan Syukur" untuk mempercepat baris).',
                'Baris 1: Sub-Uraian "Ke Kas Huria" | Kas Umum Huria | 200.000 | Sentralisasi (45/55) -> Rp 90rb Huria, Rp 110rb BPSK.',
                'Baris 2: Sub-Uraian "Ke Kas Pembangunan" | Kas Pembangunan | 100.000 | Non-Sentralisasi (100% - Pembangunan Lokal).',
                'Baris 3: Sub-Uraian "Ke Kas Sosial" | Kas Sosial Huria | 100.000 | Non-Sentralisasi (100% - Sosial/Duka).',
                'Baris 4 & 5: Sub-Uraian "Ke Pendeta" & "Ke Lingkungan" | Kas Transitoris | masing-masing 100.000 | Non-Sentralisasi (100% - Transitoris).',
                'Isi Uraian Utama: "Ucapan Syukur Kel. St. R. Sinaga", pastikan total Rp 600.000 cocok -> klik "Ajukan".',
              ],
              result:
                'Seluruh 5 baris terhubung dalam 1 kelompok amplop yang rapi di Buku Kas Bendahara dan langsung tampil utuh pada Warta Keuangan minggu berikutnya.',
            },
            {
              code: 'Contoh Soal 8',
              title: 'Pencatatan Pelean Taon Keluarga Terdaftar & Keluarga Baru',
              roleLabel: 'Bendahara Umum',
              scenario:
                'Dua keluarga dari Lingkungan Efesus membayar Pelean Taon sebesar Rp 300.000 tunai. Keluarga pertama (Kel. St. R. Sinaga) sudah ada di Master Data; keluarga kedua (keluarga muda baru menikah: B. Pasaribu / R. Br. Hutagalung) belum terdaftar.',
              steps: [
                'Cara Cepat Keluarga Terdaftar: Buka menu "Rekap Pelean Taon" -> filter Lingkungan "Efesus" -> klik tombol "Catat Bayar" pada baris Kel. St. R. Sinaga -> isi Nominal 300.000 & Tanggal Warta -> klik "Ajukan".',
                'Cara Input Keluarga Baru: Di modal "+ Catat Transaksi" -> Kategori "Pelean Namarboho / Tahunan" -> pilih Tahun Anggaran aktif & Lingkungan "Efesus".',
                'Klik tab "Input Manual", ketik "B. Pasaribu / R. Br. Hutagalung" (tanpa mengetik "Kel.") dan centang opsi simpan ke Master Keluarga.',
                'Masukkan nominal 300.000 -> klik "Ajukan".',
              ],
              result:
                'Aplikasi otomatis mengubah nama menjadi "Kel. B. Pasaribu / R. Br. Hutagalung", mengunci kas ke Kas Umum Huria (55% BPSK / 45% Huria), dan langsung memperbarui status "Sudah Bayar" di Rekap Pelean Taon.',
            },
            {
              code: 'Contoh Soal 9',
              title: `Pengeluaran >= ${receiptThresholdText} dengan Upload Nota Google Drive & Penolakan Ketua Kas`,
              roleLabel: 'Bendahara Pembangunan & Ketua Kas',
              scenario:
                'Bendahara mencatat pembelian 20 sak semen Rp 2.400.000, namun salah mengetik nominal menjadi Rp 2.500.000 sambil mengunggah foto kuitansi toko bangunan.',
              steps: [
                'Bendahara memilih "- Pengeluaran" -> Kas Pembangunan -> Tempat Simpan: Brankas Tunai -> Nominal 2.500.000 -> unggah foto nota toko (JPG/PNG/PDF maks. 4 MB) -> tunggu indikator centang hijau terunggah -> klik "Ajukan".',
                'Ketua Kas membuka menu "Persetujuan" -> klik tombol "Lihat Bukti" untuk memeriksa foto nota dari Google Drive.',
                'Ketua Kas melihat di foto nota tertulis Rp 2.400.000 (tidak cocok dengan input Rp 2.500.000) -> Ketua klik "Tolak" dan isi catatan: "Nominal input Rp 2.500.000 tidak sesuai foto nota Rp 2.400.000, harap perbaiki."',
                'Bendahara membuka transaksi berstatus "Ditolak", memperbaiki nominal menjadi 2.400.000 (atau input ulang yang benar), lalu klik "Ajukan" kembali.',
                'Ketua Kas memeriksa ulang dan klik "Setujui".',
              ],
              result:
                'Saldo Kas Pembangunan berkurang tepat Rp 2.400.000 setelah nota terverifikasi sah, dan foto bukti tetap tersimpan aman secara privat di folder Google Drive gereja.',
            },
            {
              code: 'Contoh Soal 10',
              title: 'Koreksi Transaksi Disetujui (Reversal) & Transfer Antar Kas/Bank',
              roleLabel: 'Bendahara Umum & Ketua Kas',
              scenario:
                'Dua kasus: (A) Transaksi pengeluaran listrik Rp 850.000 sudah telanjur berstatus Disetujui ternyata di rekening koran tercatat Rp 855.000. (B) Uang tunai Pelean Minggu di brankas sebesar Rp 11.500.000 disetor ke Rekening BRI, dan dilakukan transfer subsidi Rp 2.000.000 dari Kas Umum ke Kas Sekolah Minggu.',
              steps: [
                'Kasus A (Koreksi Reversal): Jangan dihapus. Buka menu "Transaksi Kas" -> cari transaksi listrik Rp 850.000 -> klik "Pembalik (Reversal)" -> isi alasan: "Koreksi selisih tagihan listrik Rp 855.000 sesuai rekening koran". Sistem membuat jurnal lawan -Rp 850.000.',
                'Setelah itu, buat transaksi pengeluaran baru senilai Rp 855.000 dan ajukan untuk disetujui.',
                'Kasus B1 (Setor Tunai ke Bank): Klik tombol "Transfer" -> Asal: Kas Umum Huria (Brankas Tunai) -> Tujuan: Kas Umum Huria (Bank BRI) -> Nominal 11.500.000 + unggah slip setor bank -> Ajukan -> cukup disetujui Ketua Kas Umum.',
                'Kasus B2 (Transfer Beda Kas): Klik "Transfer" -> Asal: Kas Umum Huria -> Tujuan: Kas Sekolah Minggu -> Nominal 2.000.000 -> disetujui Ketua Kas Umum, lalu Ketua Kas Sekolah Minggu wajib membuka menu Persetujuan dan klik "Konfirmasi Terima".',
              ],
              result:
                'Koreksi tercatat transparan tanpa merusak nomor urut/audit trail, dan transfer antar kas tidak memengaruhi perhitungan surplus/defisit.',
            },
          ],
        },
      ],
    },
    {
      id: 'bab-excel-import',
      number: '04',
      title: 'Impor Transaksi & Transfer Massal via Template Excel',
      subtitle:
        'Mengunduh template ber-dropdown resmi, penguncian tanggal YYYY-MM-DD, penggunaan ID Grup Multi-Pos, dan unggah bukti per baris',
      roles: ['all', 'bendahara_umum', 'bendahara_seksi'],
      keywords:
        'impor excel template dropdown tanggal seragam yyyy-mm-dd id grup multi pos syukur-01 pelean taon transfer antar kas unggah nota',
      sections: [
        {
          heading: '4.1 Aturan Penting Template Excel Resmi',
          intro:
            'Fitur Impor Excel mempercepat penginputan puluhan transaksi sekaligus (misalnya hasil rekap kolekte sebulan atau daftar pembayar Pelean Taon satu lingkungan).',
          orderedSteps: [
            'Buka menu Transaksi Kas -> klik "Impor Excel" -> klik "Unduh Template Excel".',
            'Isi data mulai baris ke-4 pada sheet "Transaksi_Kas" atau sheet "Transfer_Antar_Kas". Jangan mengubah atau menghapus sheet "Referensi_Dropdown".',
            'Pilih nilai kolom dari dropdown yang tersedia dan ketik seluruh tanggal dalam format YYYY-MM-DD (contoh: 2027-01-18).',
            'Unggah kembali file .xlsx ke jendela Impor -> periksa tabel Pratinjau & Validasi -> klik "Unggah Nota" langsung di baris pengeluaran yang butuh lampiran bukti -> klik "Impor Entri Transaksi".',
          ],
        },
        {
          heading: '4.2 Contoh Soal Impor Excel Massal & Multi-Pos',
          examples: [
            {
              code: 'Contoh Soal 11',
              title: 'Impor Gabungan Pelean Minggu, Pelean Taon Lingkungan & Pengeluaran Sekaligus',
              roleLabel: 'Bendahara Umum',
              scenario:
                'Bendahara ingin mengimpor 4 baris sekaligus dari catatan akhir pekan: (1) Pelean Ibadah II Rp 3.200.000, (2) Pelean Taon Kel. M. Nababan Lingkungan Letare Rp 250.000, (3) Pelean Taon keluarga baru H. Simatupang Rp 300.000, dan (4) Pembelian alat tulis kantor Rp 650.000.',
              steps: [
                'Pada sheet "Transaksi_Kas", baris 1–3 diisi Mode = "1 Pos Kas" / "Pelean Taon", tanggal berformat "2027-01-18", kolom ID Grup Multi-Pos dibiarkan kosong.',
                'Untuk keluarga baru "H. Simatupang", ketik langsung namanya pada kolom Keluarga dan nanti di layar Pratinjau centang opsi "Simpan keluarga baru ke Master".',
                'Baris 4 diisi Mode = "1 Pos Kas", Jenis = "Pengeluaran", Nominal = 650000.',
                `Saat file diunggah ke pratinjau, baris 4 ditandai memerlukan bukti karena >= ${receiptThresholdText} -> klik tombol "Unggah Nota" pada baris ke-4 tersebut untuk memilih foto/PDF nota.`,
                'Setelah seluruh baris berwarna hijau ("Siap impor"), klik "Impor Entri Transaksi".',
              ],
              result:
                'Keempat transaksi langsung tersimpan bersama bukti nota Google Drive untuk baris pengeluaran, dan keluarga baru otomatis terdaftar dengan awalan "Kel. H. Simatupang".',
            },
            {
              code: 'Contoh Soal 12',
              title: 'Penggunaan "ID Grup Multi-Pos" untuk 2 Amplop Ucapan Syukur di Excel',
              roleLabel: 'Bendahara Umum',
              scenario:
                'Dalam satu hari terdapat 2 amplop Ucapan Syukur berbeda yang sama-sama dibagi ke Kas Huria, Pembangunan, dan Transitoris: amplop pertama dari Kel. M. Sihombing dan amplop kedua dari Kel. R. Sinaga.',
              steps: [
                'Pilih Mode Input = "Multi Pos (Gabung Grup)" pada seluruh baris rincian kedua amplop.',
                'Isi kolom "ID Grup Multi-Pos" dengan kode "SYUKUR-01" untuk semua baris milik Kel. M. Sihombing, dan kode "SYUKUR-02" untuk semua baris milik Kel. R. Sinaga.',
                'Isi kolom Kas Tujuan, Nominal, Status Sentralisasi (45/55 untuk pos Kas Huria; Non-Sentralisasi 100% untuk Pembangunan/Transitoris), Uraian Utama, dan Sub-Uraian per baris.',
                'Unggah file Excel dan pastikan di pratinjau kedua grup terbaca terpisah rapi sebelum mengklik Impor.',
              ],
              result:
                'Aplikasi mengelompokkan baris SYUKUR-01 dan SYUKUR-02 sebagai 2 transaksi induk Multi Pos yang terpisah rapi di Buku Kas Bendahara.',
            },
          ],
          table: {
            caption: 'Ilustrasi pengisian kolom ID Grup Multi-Pos pada sheet Transaksi_Kas',
            headers: ['Mode Input', 'ID Grup', 'Kas Tujuan', 'Nominal', 'Sentralisasi', 'Uraian Utama', 'Sub-Uraian'],
            rows: [
              ['Multi Pos (Gabung Grup)', 'SYUKUR-01', 'Kas Umum Huria', '200.000', 'Sentralisasi (45/55)', 'Ucapan Syukur Kel. M. Sihombing', 'Ke Kas Huria'],
              ['Multi Pos (Gabung Grup)', 'SYUKUR-01', 'Kas Pembangunan', '150.000', 'Non-Sentralisasi (100%)', 'Ucapan Syukur Kel. M. Sihombing', 'Ke Pembangunan'],
              ['Multi Pos (Gabung Grup)', 'SYUKUR-01', 'Kas Transitoris', '100.000', 'Non-Sentralisasi (100%)', 'Ucapan Syukur Kel. M. Sihombing', 'Ke Pendeta'],
              ['Multi Pos (Gabung Grup)', 'SYUKUR-02', 'Kas Umum Huria', '250.000', 'Sentralisasi (45/55)', 'Ucapan Syukur Kel. R. Sinaga', 'Ke Kas Huria'],
              ['Multi Pos (Gabung Grup)', 'SYUKUR-02', 'Kas Sosial Huria', '150.000', 'Non-Sentralisasi (100%)', 'Ucapan Syukur Kel. R. Sinaga', 'Ke Diakonia'],
            ],
          },
        },
      ],
    },
    {
      id: 'bab-anggaran-lpj-data',
      number: '05',
      title: 'Anggaran (APBG) & Data Pendukung LPJ (Aset, Panjar, Utang/Piutang)',
      subtitle:
        'Penyusunan pagu APBG, pergeseran anggaran, pencatatan inventaris aset tetap, penyelesaian panjar panitia, dan utang/piutang',
      roles: ['all', 'bendahara_umum', 'bendahara_seksi', 'pendeta_ressort'],
      keywords:
        'anggaran apbg realokasi pergeseran data pendukung lpj aset tetap inventaris penyusutan panjar uang muka settlement piutang utang',
      sections: [
        {
          heading: '5.1 Pengelolaan Anggaran & Modul Pendukung LPJ',
          intro:
            'Selain transaksi kas harian, Bendahara Umum dan Bendahara Seksi memelihara rencana anggaran (APBG) serta catatan pendukung di menu Data Pendukung LPJ agar laporan akhir tahun ISAK 35 menyajikan posisi aset dan kewajiban secara lengkap.',
          bullets: [
            'Anggaran (APBG): Pagu pemasukan dan belanja disusun per tahun dan dibagi per bulan; jika ada realisasi belanja melebihi pagu, wajib dijelaskan di Catatan atas Laporan Keuangan (CaLK).',
            'Inventaris & Aset Tetap: Mencatat aset gereja dan menghitung otomatis akumulasi penyusutan metode garis lurus.',
            'Panjar / Uang Muka Kegiatan: Memantau dana yang dipinjam panitia kegiatan hingga nota pertanggungjawaban dan sisa uang dikembalikan lunas (Settled).',
            'Piutang & Utang: Memantau kewajiban jangka pendek (seperti utang material ke toko bangunan atau piutang sewa Sopo Godang) hingga lunas.',
          ],
        },
        {
          heading: '5.2 Contoh Soal APBG, Panjar Kegiatan & Inventaris Aset Tetap',
          examples: [
            {
              code: 'Contoh Soal 13',
              title: 'Realokasi / Pergeseran Pagu Anggaran (APBG) Antar Pos Belanja',
              roleLabel: 'Bendahara Umum & Pendeta Ressort',
              scenario:
                'Pada bulan September, pos "Belanja Cetak Warta Jemaat" masih memiliki sisa pagu Rp 3.000.000, sedangkan pos "Pemeliharaan Gedung, Gereja & Inventaris" kekurangan pagu Rp 1.500.000 untuk mengganti mikrofon mimbar altar yang rusak.',
              steps: [
                'Buka menu "Anggaran (APBG)" -> pilih dokumen APBG Kas Umum Huria tahun berjalan.',
                'Klik tombol "Realokasi Anggaran".',
                'Pilih Pos Sumber: "Belanja Cetak Warta Jemaat" | Pos Tujuan: "Pemeliharaan Gedung, Gereja & Inventaris" | Nominal Pergeseran: 1.500.000.',
                'Isi Alasan: "Pergeseran anggaran mendesak untuk penggantian mikrofon mimbar altar sesuai disposisi Rapat Parhalado."',
                'Klik "Simpan Realokasi".',
              ],
              result:
                'Pagu cetak warta berkurang Rp 1.500.000, pagu pemeliharaan bertambah Rp 1.500.000 (total anggaran APBG tetap seimbang), dan riwayat pergeseran tercatat permanen.',
            },
            {
              code: 'Contoh Soal 14',
              title: 'Siklus Panjar Panitia Natal Rp 5.000.000 & Pengembalian Sisa Dana',
              roleLabel: 'Bendahara Umum / Bendahara Seksi',
              scenario:
                'Panitia Natal membutuhkan uang muka (panjar) Rp 5.000.000 pada 1 Desember dengan batas pertanggungjawaban 14 hari. Setelah acara selesai, total nota belanja panitia adalah Rp 4.650.000 dan sisa uang tunai Rp 350.000 dikembalikan ke kas.',
              steps: [
                'Tahap Pengeluaran Panjar: Catat transaksi pengeluaran panjar atau langsung buka menu "Data Pendukung LPJ" -> tab "Panjar / Uang Muka" -> klik "+ Catat Panjar Baru".',
                'Isi Penerima: "St. M. Hutapea (Ketua Panitia Natal)", Nominal: 5.000.000, Kas Sumber: Kas Umum Huria, Batas Waktu LPJ: 15 Desember.',
                'Tahap Penyelesaian (Settlement): Setelah acara, klik tombol "Pertanggungjawaban / Selesai" pada baris panjar tersebut.',
                'Isi Realisasi Belanja: 4.650.000 dan Sisa Uang Dikembalikan: 350.000 (unggah rekap nota panitia) -> klik "Simpan Penyelesaian".',
              ],
              result:
                'Status panjar berubah menjadi Lunas (Settled), kas menerima kembali sisa Rp 350.000, dan saldo piutang panjar pada Laporan Posisi Keuangan menjadi Rp 0.',
            },
            {
              code: 'Contoh Soal 15',
              title: 'Pencatatan Aset Tetap Baru (Mixer Audio) & Utang Tempo Toko Bangunan',
              roleLabel: 'Bendahara Umum',
              scenario:
                'Gereja membeli 1 unit Mixer Audio Digital seharga Rp 24.000.000 (masa manfaat 5 tahun) yang ditautkan dengan transaksi belanja, serta mencatat pembelian semen secara tempo ke Toko Bangunan Karya senilai Rp 3.500.000.',
              steps: [
                'Aset Tetap: Buka menu "Data Pendukung LPJ" -> tab "Inventaris & Aset" -> klik "+ Tambah Aset Tetap".',
                'Isi Kode: "AST-MSK-004", Nama: "Mixer Audio Digital 32 Channel", Kategori: "Alat Musik & Elektronik", Tanggal & Nilai Perolehan: 24.000.000, Masa Manfaat: 5 Tahun -> Simpan.',
                'Utang Tempo: Buka tab "Piutang & Utang" -> klik "+ Catat Baru" -> pilih Jenis: "Utang Huria", Pihak Terkait: "Toko Bangunan Karya", Nominal: 3.500.000 -> Simpan.',
                'Saat bulan berikutnya utang dilunasi, klik "Catat Pelunasan" pada baris utang tersebut dan tautkan transaksi pembayarannya.',
              ],
              result:
                'Sistem menghitung penyusutan Mixer Audio sebesar Rp 400.000/bulan secara otomatis untuk Neraca ISAK 35, dan utang toko bangunan terpantau hingga berstatus Lunas.',
            },
          ],
        },
      ],
    },
    {
      id: 'bab-auditor',
      number: '06',
      title: 'Proses Audit Badan Audit Huria & Pengendalian Internal',
      subtitle:
        'Penugasan tim independen, uji bukti transaksi (Lolos vs Temuan), opname fisik brankas, 6 poin kepatuhan, Berita Acara 2/3 suara, dan Audit Trail',
      roles: ['all', 'auditor', 'pendeta_ressort', 'bendahara_umum'],
      keywords:
        'badan audit uji bukti transaksi lolos temuan tindak lanjut opname fisik kas kalkulator uang pemeriksaan berkala 6 poin berita acara 2/3 suara opini kolegial audit trail',
      sections: [
        {
          heading: '6.1 Alur Kerja Pemeriksaan Badan Audit (Triwulan, Semester & Tahunan)',
          intro:
            'Badan Audit Huria beranggotakan 3 orang independen (1 Ketua + 2 Anggota) yang tidak boleh merangkap sebagai pengurus kas, Bendahara Umum, Sekretaris, maupun Pendeta Ressort. Pemeriksaan dijalankan berkala per Triwulan, Semester, hingga LPJ Tahunan.',
          orderedSteps: [
            'Pendeta Ressort menetapkan 3 anggota Badan Audit dan membuka periode penugasan pada menu Badan Audit -> tab "Daftar Penugasan".',
            'Auditor melakukan pengujian setiap bukti nota di tab "Verifikasi Transaksi" (menandai Lolos atau mencatat Temuan Audit).',
            'Bendahara menanggapi dan melengkapi bukti atas temuan pada tab "Temuan Audit", lalu Auditor memverifikasi penutupan temuan.',
            'Auditor menghitung fisik uang tunai di brankas melalui tab "Opname Kas Fisik" dan mencocokkannya dengan saldo buku.',
            'Auditor melengkapi daftar cek 6 Poin Kepatuhan AP HKBP pada tab "Pemeriksaan Berkala".',
            'Ketiga anggota mengisi opini pribadi di tab "Opini Kolegial 3 Anggota". Berita Acara resmi baru sah diterbitkan apabila minimal 2 dari 3 suara menyetujui.',
          ],
        },
        {
          heading: '6.2 Contoh Soal Lengkap Proses Audit dari Penugasan hingga Berita Acara',
          examples: [
            {
              code: 'Contoh Soal 16',
              title: 'Penugasan Tim Audit & Validasi Independensi Anti-Rangkap Jabatan',
              roleLabel: 'Pendeta Ressort / Administrator',
              scenario:
                'Memasuki awal Triwulan II, Pendeta Ressort hendak membentuk tim Badan Audit beranggotakan 3 orang dan membuka penugasan pemeriksaan Triwulan I. Salah satu calon yang sempat dicoba dimasukkan ternyata masih terdaftar sebagai Bendahara Seksi Sekolah Minggu.',
              steps: [
                'Buka menu "Badan Audit" -> tab "Keanggotaan & Independensi".',
                'Ketika mencoba memilih user yang masih aktif memegang kas Seksi Sekolah Minggu, sistem otomatis menolak karena aturan independensi (anti rangkap jabatan).',
                'Pilih 3 warga jemaat/sintua yang tidak memiliki penugasan kas aktif (1 Ketua Badan Audit + 2 Anggota Badan Audit) lalu simpan.',
                'Pindah ke tab "Daftar Penugasan" -> klik "+ Buka Penugasan Audit" -> pilih Periode "Semester I" / "Triwulan I", isi batas waktu pemeriksaan 14 hari -> Simpan.',
              ],
              result:
                'Tim Badan Audit aktif secara sah tanpa konflik kepentingan dan seluruh anggota dapat langsung mengakses modul verifikasi secara read-only.',
            },
            {
              code: 'Contoh Soal 17',
              title: 'Uji Bukti Transaksi (Lolos vs Temuan Audit) & Tindak Lanjut Perbaikan',
              roleLabel: 'Badan Audit Huria & Bendahara',
              scenario:
                'Saat memeriksa transaksi bulan Maret di layar Verifikasi Transaksi, Auditor menemukan 2 kasus: (1) Pembelian perlengkapan perjamuan Rp 450.000 lengkap dengan nota asli bertanda tangan toko, dan (2) Pengeluaran konsumsi rapat Parhalado Rp 1.250.000 tidak memiliki foto kuitansi atau cap warung.',
              steps: [
                'Buka menu "Badan Audit" -> tab "Verifikasi Transaksi" -> filter Periode & Kas Umum Huria.',
                'Pada transaksi perjamuan Rp 450.000: klik "Lihat Bukti" -> pastikan tanggal, nominal, dan tanda tangan sesuai -> klik tombol "Lolos".',
                'Pada transaksi konsumsi rapat Rp 1.250.000: klik tombol "Temuan" -> pilih Tingkat Keparahan: "Wajib Diperbaiki", batas waktu 7 hari -> isi catatan: "Kuitansi asli bertanda tangan/cap warung belum diunggah."',
                'Bendahara menerima notifikasi temuan di tab "Temuan Audit", mengunggah foto kuitansi yang benar (melalui Edit Darurat Admin/lampiran tindak lanjut), lalu menulis tanggapan di temuan tersebut.',
                'Auditor memeriksa ulang bukti baru pada tab "Temuan Audit" -> klik "Tandai Selesai".',
              ],
              result:
                'Temuan statusnya berubah dari "Terbuka" -> "Ditanggapi" -> "Selesai", sehingga tidak lagi mengganjal syarat pengesahan Laporan Semester/LPJ.',
            },
            {
              code: 'Contoh Soal 18',
              title: 'Opname Fisik Brankas Tunai & Penanganan Selisih Kas Rp 50.000',
              roleLabel: 'Badan Audit Huria & Bendahara Umum',
              scenario:
                'Pada pemeriksaan fisik brankas di akhir Triwulan I, saldo Kas Tunai tercatat di buku aplikasi sebesar Rp 2.250.000. Namun setelah dihitung lembar demi lembar bersama Bendahara Umum sebagai saksi, uang fisik di brankas berjumlah Rp 2.200.000 (kurang Rp 50.000 karena Bendahara lupa menginput bon pembelian meterai Rp 50.000).',
              steps: [
                'Buka menu "Badan Audit" -> tab "Opname Kas Fisik".',
                'Pilih Kas & Tempat Simpan: Brankas Tunai Huria, isi nama saksi: "St. Manaek Lumban Gaol (Bendahara Umum)".',
                'Masukkan jumlah masing-masing pecahan uang kertas dan koin (100rb, 50rb, 20rb, 10rb, dst.) pada Kalkulator Lembar Uang hingga total fisik tercatat Rp 2.200.000.',
                'Sistem otomatis mendeteksi Selisih = -Rp 50.000. Isi penjelasan: "Selisih Rp 50.000 berupa pembelian 5 lembar meterai Rp 10.000 yang kuitansinya ada di map namun belum diinput ke sistem." -> unggah foto berita acara hitung fisik -> Simpan.',
                'Bendahara segera menginput transaksi pengeluaran meterai Rp 50.000 agar saldo buku cocok kembali menjadi Rp 2.200.000.',
              ],
              result:
                'Riwayat opname fisik terdokumentasi sah, selisih Rp 50.000 tercatat sebagai temuan yang langsung ditindaklanjuti dan diselesaikan.',
            },
            {
              code: 'Contoh Soal 19',
              title: 'Pemeriksaan 6 Poin Kepatuhan, Opini Kolegial 2/3 Suara & Cek Audit Trail',
              roleLabel: '3 Anggota Badan Audit',
              scenario:
                'Seluruh transaksi semester sudah diverifikasi dan opname kas selesai. Kini ke-3 anggota Badan Audit harus menerbitkan Berita Acara Resmi Hasil Pemeriksaan serta memeriksa riwayat perubahan data sensitif.',
              steps: [
                'Buka tab "Pemeriksaan Berkala (Triwulan & Semester)" -> pilih periode aktif -> lengkapi 6 poin kepatuhan AP HKBP (Opname Kas/Bank, Keabsahan Bukti, Kepatuhan APBG, Panjar Kegiatan, Penyetoran BPSK 55%, Tindak Lanjut Temuan) -> klik Simpan Verifikasi.',
                'Buka menu "Audit Trail" di bilah kiri -> filter aksi "UPDATE / DELETE / REVERSAL" untuk memastikan seluruh koreksi/edit darurat selama periode berjalan memiliki alasan yang sah.',
                'Buka tab "Opini Kolegial 3 Anggota" -> Anggota 1 dan Anggota 2 masing-masing login lalu memilih opini pribadi ("Sesuai" atau "Sesuai dengan Catatan") dan mengklik "Kirim Opini Pribadi".',
                'Setelah minimal 2 dari 3 suara masuk (kuorum 2/3 tercapai), Ketua Badan Audit mengklik "Finalisasi & Terbitkan Berita Acara" -> mengisi Nomor Berita Acara -> lalu cetak PDF di tab "Arsip Berita Acara".',
              ],
              result:
                'Berita Acara Resmi Badan Audit bertandatangan kolegial 3 anggota terbit dan otomatis membuka tahap lanjutan Laporan Semester / LPJ Tahunan.',
            },
          ],
        },
      ],
    },
    {
      id: 'bab-tutup-buku-bpsk',
      number: '07',
      title: 'Penyetoran Sentralisasi BPSK 55%, Rekonsiliasi Bank & Tutup Buku Bulanan',
      subtitle:
        'Pelunasan kewajiban 55% H+3 ke Virtual Account BPSK HKBP, penyesuaian bunga/admin bank, dan penguncian periode bulanan',
      roles: ['all', 'bendahara_umum', 'pendeta_ressort'],
      keywords:
        'sentralisasi 55 45 bpsk setor h+3 virtual account rekonsiliasi bank bunga admin tutup buku bulanan kunci periode',
      sections: [
        {
          heading: '7.1 Siklus Pengendalian Akhir Pekan & Akhir Bulan',
          intro:
            'Ketertiban kas dijaga melalui dua rutinitas wajib Bendahara Umum: penyetoran 55% Sentralisasi BPSK setiap minggu (maksimal H+3 setelah ibadah) serta Rekonsiliasi Bank dan Tutup Buku setiap akhir bulan.',
          bullets: [
            'Sentralisasi BPSK (55% / 45%): Menu Laporan & LPJ -> tab Sentralisasi BPSK HKBP menampilkan daftar penerimaan objek sentralisasi yang belum disetor agar tidak pernah terlewat.',
            'Rekonsiliasi Bank: Mencocokkan saldo buku bank di aplikasi dengan saldo akhir Rekening Koran bulanan.',
            'Tutup Buku Bulanan: Mengunci bulan berjalan setelah seluruh transaksi berstatus Disetujui (tidak ada Draft/Diajukan menggantung).',
          ],
        },
        {
          heading: '7.2 Contoh Soal Setoran BPSK 55%, Rekonsiliasi Bank & Tutup Buku',
          examples: [
            {
              code: 'Contoh Soal 20',
              title: 'Menghitung & Mencatat Penyetoran 55% Sentralisasi ke VA BPSK HKBP (H+3)',
              roleLabel: 'Bendahara Umum',
              scenario:
                'Dari ibadah hari Minggu terdapat 2 pemasukan objek sentralisasi yang sudah disetujui: Pelean Ibadah IA Rp 4.000.000 (porsi BPSK Rp 2.200.000) dan Pelean Taon Rp 300.000 (porsi BPSK Rp 165.000). Pada hari Rabu (H+3), Bendahara Umum mentransfer total Rp 2.365.000 ke Virtual Account BPSK HKBP.',
              steps: [
                'Buka menu "Sentralisasi (55/45)" -> lihat panel daftar transaksi yang berstatus "Belum Disetor ke BPSK" -> centang kedua transaksi tersebut (total kewajiban otomatis terbaca Rp 2.365.000).',
                'Lakukan transfer bank riil ke nomor Virtual Account BPSK HKBP yang tertera pada layar dan simpan bukti resi transfernya.',
                'Catat transaksi pengeluaran penyetoran ke BPSK (Kategori: "Penyetoran 55% Sentralisasi ke Kas Pusat") dari Kas Sentralisasi + unggah resi transfer bank.',
                'Pada menu Sentralisasi (55/45), klik "Tandai Sudah Disetor" sambil memasukkan nomor referensi transfer bank dan tanggal setor.',
              ],
              result:
                'Kewajiban tertunggak BPSK menjadi Rp 0 dan kepatuhan H+3 tercatat rapi untuk pemeriksaan Badan Audit.',
            },
            {
              code: 'Contoh Soal 21',
              title: 'Rekonsiliasi Rekening Koran Bank BRI Akhir Bulan (Bunga & Biaya Admin)',
              roleLabel: 'Bendahara Umum',
              scenario:
                'Pada 31 Januari, saldo Bank BRI di buku aplikasi tercatat Rp 42.500.000, sedangkan saldo akhir di cetak Rekening Koran BRI adalah Rp 42.535.000 (selisih +Rp 35.000). Setelah diteliti di mutasi koran, terdapat pendapatan jasa giro/bunga bank Rp 50.000 dan biaya administrasi bank Rp 15.000.',
              steps: [
                'Catat 2 transaksi penyesuaian di Transaksi Kas bertanggal 31 Januari pada Bank BRI: (1) Pemasukan Jasa Giro Rp 50.000 (Non-Sentralisasi), dan (2) Pengeluaran Biaya Admin Bank Rp 15.000 -> ajukan dan setujui.',
                'Setelah kedua transaksi disetujui, saldo Bank BRI di sistem otomatis berubah menjadi Rp 42.535.000.',
                'Buka menu "Laporan & LPJ" -> tab "Rekonsiliasi Bank & Kas" -> pilih Bank BRI, masukkan Saldo Rekening Koran = 42.535.000.',
                'Pastikan indikator selisih menunjukkan Rp 0 ("Cocok / Reconciled") -> klik "Simpan Rekonsiliasi".',
              ],
              result:
                'Buku Bank BRI cocok 100% dengan Rekening Koran per akhir bulan dan siap menjadi syarat sah Tutup Buku.',
            },
            {
              code: 'Contoh Soal 22',
              title: 'Menutup Buku Bulan Januari & Mengatasi Transaksi Menggantung',
              roleLabel: 'Bendahara Umum',
              scenario:
                'Pada tanggal 2 Februari, Bendahara Umum hendak menutup buku bulan Januari. Namun saat membuka menu Tutup Buku, sistem memberi peringatan masih ada 1 transaksi berstatus "Diajukan" bertanggal 29 Januari.',
              steps: [
                'Buka menu "Tutup Buku" -> pilih Tahun dan Bulan Januari.',
                'Lihat daftar transaksi menggantung (Draft / Diajukan) pada bulan Januari -> hubungi Ketua Kas terkait untuk segera menyetujui atau menolak transaksi bertanggal 29 Januari tersebut.',
                'Jika transaksi itu memang batal/duplikat, tarik kembali ke Draft lalu hapus sebelum tutup buku.',
                'Setelah indikator transaksi menggantung bernilai 0 dan rekonsiliasi selesai, klik tombol "Kunci Buku Bulan Ini".',
              ],
              result:
                'Periode Januari resmi berstatus Terkunci (Closed). Tidak ada pengguna yang dapat menyisipkan atau mengubah transaksi Januari sehingga angka laporan Januari tetap stabil sepanjang tahun.',
            },
          ],
        },
      ],
    },
    {
      id: 'bab-laporan',
      number: '08',
      title: 'Penerbitan Laporan Resmi: Warta Keuangan, Laporan Semester & LPJ ISAK 35',
      subtitle:
        'Menyusun Warta Keuangan Mingguan, alur 5 tahap Laporan Semester, penyusunan CaLK & 4 Laporan Pokok ISAK 35, hingga ekspor PDF/Excel',
      roles: ['all', 'bendahara_umum', 'sekretaris', 'pendeta_ressort', 'ketua_seksi'],
      keywords:
        'penerbitan laporan warta keuangan tanggal warta laporan semester snapshot lock pelaporan semester diwartakan lpj tahunan isak 35 neraca aktivitas arus kas perubahan saldo dana calk pdf excel',
      sections: [
        {
          heading: '8.1 Ragam Laporan di Menu Laporan & LPJ',
          intro:
            'Menu Laporan & LPJ menyediakan laporan mingguan untuk jemaat hingga laporan tahunan resmi sesuai standar akuntansi ISAK 35 lengkap dengan Kop Surat Gereja dan kolom tanda tangan pejabat.',
          bullets: [
            'Warta Keuangan (Minggu–Sabtu): Menyaring seluruh transaksi Disetujui berdasarkan kolom Tanggal Warta untuk dibacakan atau dicetak di Warta Jemaat Minggu.',
            'Buku Kas Seksi & Konsolidasi Kas: Menampilkan rincian buku kas per seksi maupun gabungan seluruh kas huria, siap ekspor PDF/Excel.',
            'Laporan Semester (Semester I & II): Mengikuti siklus 5 tahap (Persiapan -> Disusun/Snapshot Lock -> Diperiksa Audit -> Dilaporkan ke Pendeta -> Diwartakan).',
            'LPJ Tahunan (ISAK 35): Menghasilkan 4 laporan utama (Posisi Keuangan/Neraca, Penghasilan Komprehensif/Aktivitas, Perubahan Saldo Dana Terikat vs Tidak Terikat, Arus Kas) beserta Catatan atas Laporan Keuangan (CaLK).',
          ],
        },
        {
          heading: '8.2 Contoh Soal Penerbitan Warta, Laporan Semester & LPJ Tahunan ISAK 35',
          examples: [
            {
              code: 'Contoh Soal 23',
              title: 'Menerbitkan Warta Keuangan Mingguan untuk Ibadah Hari Minggu',
              roleLabel: 'Sekretaris Huria / Bendahara Umum',
              scenario:
                'Menjelang pencetakan Warta Jemaat untuk ibadah Minggu tanggal 22 Januari, Sekretaris perlu menarik seluruh daftar penerimaan Pelean Minggu lalu, Ucapan Syukur Multi Pos, daftar nama pembayar Pelean Taon, dan pengeluaran yang dijadwalkan masuk warta minggu tersebut.',
              steps: [
                'Buka menu "Warta Keuangan" (atau Laporan & LPJ -> tab "Warta Keuangan (Minggu–Sabtu)").',
                'Pilih rentang atau Tanggal Warta yang bertepatan dengan Minggu 22 Januari (misal Minggu 22 Jan s.d. Sabtu 28 Jan, atau tanggal warta 2027-01-22).',
                'Periksa tabel Pemasukan: pastikan transaksi Sentralisasi menampilkan pembagian 45% Huria dan 55% BPSK, Multi Pos menampilkan rinciannya, dan Pelean Taon menampilkan nama "Kel. ..." beserta lingkungannya.',
                'Klik tombol "Ekspor PDF" atau "Ekspor Excel" untuk ditempelkan ke naskah cetak Warta Jemaat Minggu.',
              ],
              result:
                'Daftar keuangan yang diwartakan 100% sinkron dengan pembukuan kas yang sudah disetujui tanpa perlu mengetik ulang satu per satu di Word/Excel.',
            },
            {
              code: 'Contoh Soal 24',
              title: 'Penerbitan Laporan Semester I Lewat Alur 5 Tahap hingga Status Diwartakan',
              roleLabel: 'Bendahara Umum, Badan Audit, Sekretaris, Pendeta Ressort',
              scenario:
                'Memasuki awal Juli setelah periode Januari–Juni ditutup buku, gereja menerbitkan Laporan Keuangan Semester I secara resmi dari penyusunan hingga diwartakan ke jemaat.',
              steps: [
                'Tahap 1 (Persiapan — Bendahara Umum): Buka "Laporan & LPJ" -> tab "Laporan Semester" -> pilih Semester I -> cek 6 syarat checklist otomatis (6 bulan sudah ditutup, tidak ada transaksi menggantung, rekonsiliasi selesai, panjar tertib).',
                'Tahap 2 (Snapshot Lock — Bendahara Umum): Klik "Kunci Angka & Susun Laporan (Snapshot Lock)" -> angka per 30 Juni terkunci permanen agar tidak berubah oleh transaksi bulan Juli.',
                'Tahap 3 (Diperiksa — Badan Audit): Badan Audit menerbitkan Berita Acara Pemeriksaan Semester I melalui menu Badan Audit.',
                'Tahap 4 (Dilaporkan — Sekretaris & Pendeta): Sekretaris klik "Kirim ke Pendeta Ressort" dengan nomor surat pengantar -> Pendeta Ressort menelaah angka di akunnya lalu klik "Tandai Diterima / Disahkan".',
                'Tahap 5 (Diwartakan — Sekretaris): Setelah laporan dibacakan di ibadah Minggu, Sekretaris masuk ke tab "Pelaporan Semester" -> catat Tanggal Diwartakan dan media pewartaan (Warta Jemaat / Mimbar).',
              ],
              result:
                'Siklus pelaporan Semester I berstatus tuntas ("Diwartakan") dengan arsip angka terkunci dan bukti pengesahan pimpinan.',
            },
            {
              code: 'Contoh Soal 25',
              title: 'Menerbitkan Buku LPJ Tahunan Lengkap ISAK 35 untuk Rapat Huria',
              roleLabel: 'Bendahara Umum & Pendeta Ressort',
              scenario:
                'Di akhir tahun setelah Tutup Buku bulan Desember dan audit tahunan rampung, Bendahara Umum harus mencetak dokumen LPJ Tahunan ISAK 35 lengkap beserta CaLK untuk dibagikan pada Rapat Huria.',
              steps: [
                'Buka menu "Data Pendukung LPJ" -> tab "CaLK" -> lengkapi ke-7 bagian narasi Catatan atas Laporan Keuangan (termasuk penjelasan selisih anggaran > 10% dan rincian dana terikat Pembangunan/Diakonia).',
                'Buka menu "Laporan & LPJ" -> tab "LPJ Tahunan (ISAK 35)" -> pastikan seluruh 7 indikator checklist LPJ terpenuhi (12 bulan ditutup, opname & rekonsiliasi beres, aset & panjar tercatat).',
                'Tinjau satu per satu 4 tab laporan pokok: (1) Laporan Posisi Keuangan (Neraca), (2) Laporan Penghasilan Komprehensif, (3) Laporan Perubahan Saldo Dana, dan (4) Laporan Arus Kas.',
                'Klik "Susun & Kunci LPJ" -> setelah disetujui Rapat Huria, catat tanggal rapat, nomor berita acara rapat, dan jumlah peserta rapat -> klik "Cetak / Unduh PDF LPJ Resmi".',
              ],
              result:
                'Terbit dokumen PDF LPJ Tahunan ber-Kop Surat Gereja lengkap dengan 4 laporan standar ISAK 35, CaLK, dan kolom tanda tangan Ketua Parartaon, Sekretaris, Bendahara Umum, serta Pendeta Ressort.',
            },
            {
              code: 'Contoh Soal 26',
              title: 'Penanganan Dispensasi / Pengecualian Checklist Saat Rapat Huria Mendesak',
              roleLabel: 'Bendahara Umum / Pendeta Ressort',
              scenario:
                'Menjelang Rapat Huria awal Januari, 11 dari 12 syarat LPJ sudah hijau, tetapi ada 1 panjar renovasi kecil yang notanya masih menunggu pengiriman dari tukang luar kota sehingga checklist panjar masih merah.',
              steps: [
                'Pada halaman "Laporan & LPJ" -> klik tombol "Berikan Dispensasi / Pengecualian" pada butir checklist yang terhalang.',
                'Tuliskan alasan resmi dan jelas (misal: "Nota perbaikan atap Rp 450.000 dari tukang di luar kota masih dalam pengiriman; telah dikonfirmasi Badan Audit dan dicatat sebagai komitmen tindak lanjut 7 hari").',
                'Simpan dispensasi tersebut agar sistem mengizinkan penguncian snapshot sementara catatan pengecualian tetap tercetak transparan pada berkas LPJ.',
              ],
              result:
                'Proses penerbitan laporan tidak macet saat jadwal Rapat Huria sudah ditetapkan, namun jejak pengecualiannya tetap terbuka dan diaudit.',
            },
          ],
        },
      ],
    },
    {
      id: 'bab-peran-khusus',
      number: '09',
      title: 'Ringkasan Tugas Khusus Pendeta, Sekretaris & Administrator',
      subtitle:
        'Panduan cepat harian/bulanan untuk Pendeta Ressort, Sekretaris Huria, dan Administrator Sistem (termasuk Edit Darurat & Reset)',
      roles: ['all', 'pendeta_ressort', 'sekretaris', 'admin'],
      keywords:
        'pendeta ressort sekretaris huria administrator edit hapus darurat pengaturan batas nota kop gereja reset data',
      sections: [
        {
          heading: '9.1 Checklist Rutin Pendeta Ressort, Sekretaris & Administrator',
          table: {
            caption: 'Ringkasan fokus tugas di luar pencatatan kas harian',
            headers: ['Peran', 'Rutinitas Mingguan / Bulanan', 'Rutinitas Semester / Tahunan'],
            rows: [
              [
                'Pendeta Ressort',
                'Pantau saldo kas di Dashboard, pantau kepatuhan setoran 55% BPSK H+3, pantau progres Rekap Pelean Taon.',
                'Tetapkan 3 anggota Badan Audit & buka penugasan audit, sahkan APBG & Pembukaan Buku, terima & setujui Laporan Semester/LPJ.',
              ],
              [
                'Sekretaris Huria',
                'Tarik Warta Keuangan mingguan berdasarkan Tanggal Warta; cocokkan rincian Pelean Minggu, Ucapan Syukur, & Pelean Taon untuk warta jemaat.',
                'Teruskan Laporan Semester yang sudah diaudit ke Pendeta Ressort dan catat tanggal pewartaan mimbar hingga status Diwartakan.',
              ],
              [
                'Administrator',
                'Kelola akun pelayan baru/nonaktif, atur hak akses Bendahara/Ketua Kas, tangani Edit/Hapus Darurat bila ada kesalahan teknis.',
                'Perbarui Tahun Anggaran aktif, kelola Data Master Keluarga/Kas/Kategori, perbarui pejabat penandatangan & kebijakan batas nota.',
              ],
            ],
          },
        },
        {
          heading: '9.2 Edit / Hapus Transaksi Darurat oleh Administrator',
          intro:
            'Untuk koreksi kesalahan normal, bendahara tetap diwajibkan memakai fitur Pembalik (Reversal). Fitur Edit & Hapus Transaksi milik Administrator hanya digunakan untuk kondisi darurat teknis (misal salah lampir foto nota atau kesalahan sistem) dan selalu dicatat permanen di Audit Trail.',
          orderedSteps: [
            'Login sebagai Administrator -> buka menu "Edit & Hapus Transaksi" di bilah kiri.',
            'Cari transaksi yang dimaksud melalui filter tanggal, kas, atau kata kunci uraian.',
            'Klik "Edit" (untuk memperbaiki tanggal/kategori/uraian/lampiran bukti) atau "Hapus".',
            'Isi kolom "Alasan Perubahan / Penghapusan" secara lengkap dan jujur -> klik Simpan.',
            'Periksa menu "Audit Trail" untuk memastikan perubahan sebelum dan sesudah sudah tercatat lengkap beserta nama Administrator dan alasannya.',
          ],
        },
      ],
    },
    {
      id: 'bab-faq',
      number: '10',
      title: 'Tanya Jawab (FAQ) & Solusi Cepat Kendala Operasional',
      subtitle:
        'Solusi cepat untuk kendala Google Drive bukti nota, format Excel, awalan Kel., kunci periode, dan pembatalan transaksi',
      roles: [
        'all',
        'bendahara_umum',
        'bendahara_seksi',
        'ketua_seksi',
        'pendeta_ressort',
        'sekretaris',
        'auditor',
        'admin',
      ],
      keywords:
        'faq tanya jawab masalah error tanggal excel kel. hapus kas reversal kunci tutup buku google drive gagal upload lihat bukti',
      sections: [],
      faqs: [
        {
          question: 'Mengapa tombol "Lihat Bukti" tidak muncul atau muncul pesan sesi habis saat membuka foto/PDF nota?',
          answer:
            'Pertama, pastikan Anda sudah Logout lalu Login kembali satu kali setelah pembaruan sistem agar sesi izin bukti nota aktif. Kedua, demi privasi jemaat, bukti nota di Google Drive hanya bisa dibuka oleh Pembuat transaksi, Admin, Pendeta Ressort, Badan Audit, Sekretaris, Majelis, dan Bendahara Umum. Bendahara Seksi lain tidak dapat melihat nota kas seksi yang bukan miliknya.',
        },
        {
          question: 'Mengapa saat mengunggah bukti nota ke Google Drive muncul pesan gagal atau ukuran terlalu besar?',
          answer:
            'Pastikan format file adalah JPG, PNG, atau PDF dengan ukuran maksimal 4 MB. Untuk foto kamera ponsel, aplikasi otomatis memperkecil ukuran gambar sebelum diunggah; jika file PDF hasil scan melebihi 4 MB, kecilkan dulu resolusi PDF-nya lalu klik "Coba lagi".',
        },
        {
          question: 'Bagaimana bila nama keluarga di Pelean Taon diketik tanpa "Kel." (di aplikasi maupun di Excel)?',
          answer:
            'Sistem otomatis menambahkan awalan "Kel. " saat disimpan atau diimpor sehingga format di database, Warta Keuangan, dan Rekap Pelean Taon selalu rapi dan seragam.',
        },
        {
          question: 'Mengapa baris Excel ditolak saat impor karena tanggal tidak valid atau periode terkunci?',
          answer:
            'Pastikan seluruh tanggal memakai format seragam YYYY-MM-DD (misal 2027-01-18), tanggal transaksi tidak lebih awal dari Tanggal Mulai Pemakaian di Pembukaan Buku, status Pembukaan Buku kas tujuan sudah Dikunci (Locked), dan bulan tersebut belum dilakukan Tutup Buku.',
        },
        {
          question: 'Bagaimana jika transaksi yang sudah Disetujui ternyata salah nominal atau salah pilih kas?',
          answer:
            'Bendahara wajib menekan tombol "Pembalik (Reversal)" pada transaksi tersebut agar sistem membuat jurnal lawan bernilai minus secara transparan, lalu menginput ulang transaksi yang benar. Bila menyangkut perubahan teknis mendesak (seperti salah unggah foto bukti), hubungi Administrator melalui menu Edit & Hapus Transaksi.',
        },
        {
          question: 'Mengapa Kas yang sudah pernah dipakai tidak bisa dihapus di Data Master?',
          answer:
            'Kas yang sudah memiliki riwayat transaksi, saldo awal, panjar, atau aset dilindungi dari penghapusan permanen agar laporan periode sebelumnya tidak rusak. Gunakan tombol "Nonaktifkan Kas" bila kas tersebut tidak digunakan lagi.',
        },
        {
          question: 'Bagaimana agar data latihan saat pelatihan tidak terbawa ketika resmi mulai tahun 2027?',
          answer:
            'Saat masa latihan masih berlangsung, Admin bisa mengulang simulasi dari nol lewat menu Pengaturan -> "Reset Semua Data ke Nol". Ketika pelatihan benar-benar selesai menjelang 1 Januari 2027, jalankan skrip "/supabase/RESET_BERSIH_MULAI_2027.sql" di Supabase SQL Editor lalu hapus file contoh di folder Google Drive bukti transaksi.',
        },
      ],
    },
  ];
}
