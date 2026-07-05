# BayarBayar

**Solusi Pembayaran Digital Premium**

BayarBayar adalah aplikasi web pembayaran digital yang menyediakan berbagai layanan pembayaran tagihan dalam satu platform. Dirancang dengan antarmuka modern dan responsif, BayarBayar memungkinkan pengguna untuk membayar tagihan listrik, PDAM, internet, biaya kuliah, serta membeli pulsa dan paket data dengan mudah.

---

## Deskripsi Singkat

BayarBayar adalah aplikasi pembayaran premium yang menghadirkan pengalaman transaksi digital yang cepat, aman, dan nyaman. Dengan dukungan berbagai metode pembayaran seperti Virtual Account dan QRIS, pengguna dapat melakukan pembayaran kapan saja dan di mana saja. Aplikasi ini dilengkapi dengan sistem otentikasi pengguna, riwayat transaksi, serta fitur manajemen profil yang lengkap.

---

## Cara Menjalankan

1. Clone atau download seluruh file proyek.
2. Buka file `index.html` menggunakan browser (Chrome, Firefox, Edge, dll).
3. Tidak diperlukan server atau instalasi tambahan — aplikasi berjalan sepenuhnya di sisi klien (client-side).

> **Catatan**: Pastikan semua file pendukung berada dalam struktur folder yang benar:
> ```
> project-root/
> ├── index.html
> ├── pages/
> │   ├── dashboard.html
> │   ├── bayar-tagihan.html
> │   ├── biaya-kuliah.html
> │   ├── isi-pulsa.html
> │   ├── riwayat.html
> │   ├── profil.html
> │   ├── bantuan.html
> │   └── login.html
> └── js/
>     ├── app.js
>     ├── data.js
>     └── utils.js
> ```

---

## Fitur yang Diimplementasikan

### 1. **Landing Page (index.html)**
- Splash screen animasi dengan logo interaktif.
- Navigasi navbar dengan efek scroll.
- Hero section dengan call-to-action.
- About section dengan animasi SVG.
- Fitur unggulan dan statistik pengguna.
- Footer dengan navigasi lengkap.

### 2. **Sistem Autentikasi**
- Halaman login dengan validasi email dan password.
- Demo account (premium & basic) untuk kemudahan akses.
- Fitur "Lupa Password" dengan reset password otomatis.
- Session management dengan localStorage.

### 3. **Dashboard (dashboard.html)**
- Ringkasan saldo pengguna.
- Layanan cepat (Quick Access) untuk berbagai pembayaran.
- Riwayat transaksi terbaru.
- Statistik transaksi (total, sukses, pengeluaran, bulan ini).
- Partikel latar belakang interaktif.
- Dark/Light theme toggle.

### 4. **Bayar Tagihan (bayar-tagihan.html)**
- Kategori tagihan: Listrik PLN, PDAM, Internet, Seminar/Event.
- Validasi nomor pelanggan per kategori.
- Cek tagihan dengan data simulasi.
- Detail tagihan dengan denda dan jatuh tempo.
- 3 metode pembayaran:
  - **Virtual Account** (dengan pilihan bank: BCA, BNI, Mandiri, BRI, CIMB Niaga, Permata).
  - **QRIS** (dengan countdown timer dan QR Code generator).
  - **Bayar di Teller** (Alfamart, Indomaret, Alfamidi, Kantor Pos).
- Notifikasi sukses pembayaran.
- Penyimpanan riwayat transaksi.

### 5. **Biaya Kuliah (biaya-kuliah.html)**
- Cek tagihan SPP via NIM atau Kode Tagihan.
- Detail mahasiswa (nama, fakultas, jurusan, semester).
- Daftar cicilan SPP dengan status lunas/belum.
- Pemilihan cicilan untuk pembayaran.
- Virtual Account untuk pembayaran SPP.
- Update status pembayaran secara persisten.
- Statistik ringkasan pembayaran.

### 6. **Isi Pulsa & Paket Data (isi-pulsa.html)**
- Pilih provider (Telkomsel, Indosat, XL, Three, Smartfren, AXIS).
- Deteksi provider otomatis dari nomor HP.
- Pulsa reguler dengan nominal pilihan (5K - 200K).
- Paket data dengan berbagai pilihan kuota dan masa aktif.
- Preview ringkasan sebelum pembayaran.
- Metode pembayaran: Virtual Account dan QRIS.
- Konfirmasi pembayaran dengan simulasi.

### 7. **Riwayat Transaksi (riwayat.html)**
- Tabel transaksi lengkap dengan filter per kategori.
- Statistik total transaksi, sukses, pengeluaran, dan bulan ini.
- Grafik pengeluaran per kategori (Pie Chart).
- Grafik pengeluaran bulanan 6 bulan terakhir (Bar Chart).
- Export data ke CSV.
- Export data ke PDF (menggunakan jsPDF).
- Detail transaksi dengan modal popup.
- Fitur cetak struk transaksi.

### 8. **Profil Pengguna (profil.html)**
- Tampilan informasi pribadi pengguna.
- Edit profil (nama, telepon, alamat).
- Ubah password dengan validasi.
- Statistik aktivitas pengguna.
- Informasi member (Premium/Basic).

### 9. **Bantuan & FAQ (bantuan.html)**
- Pencarian pertanyaan.
- Filter kategori (Umum, Keamanan, Pembayaran, SPP, Pulsa, Akun, Riwayat, Teknis).
- FAQ interaktif dengan toggle jawaban.
- Informasi kontak support (email, telepon, 24 jam).

### 10. **Fitur Umum**
- **Dark/Light Theme**: Toggle tema gelap dan terang di seluruh halaman.
- **Partikel Background**: Animasi latar belakang interaktif.
- **Responsive Design**: Mendukung desktop, tablet, dan mobile.
- **Notifikasi Toast**: Feedback visual untuk aksi pengguna.
- **Sidebar Navigation**: Navigasi yang konsisten di semua halaman.
- **Dropdown User**: Akses cepat ke profil, bantuan, dan logout.
- **Data Persistence**: Transaksi dan status pembayaran tersimpan di localStorage.
- **Simulasi Pembayaran**: Proses pembayaran dengan konfirmasi simulasi.

---

## Teknologi yang Digunakan

- **HTML5** - Struktur halaman.
- **CSS3** - Styling dengan CSS variables untuk dark/light mode.
- **Bootstrap 5** - Framework CSS untuk layout dan komponen.
- **Font Awesome 6** - Ikon-ikon modern.
- **Chart.js** - Visualisasi data grafik.
- **QRCode.js** - Generator QR Code.
- **jsPDF & AutoTable** - Export PDF dengan tabel.
- **Vanilla JavaScript** - Logika aplikasi tanpa framework tambahan.

---

## Catatan Pengembangan

- Data pengguna dan tagihan disimpan di `js/data.js` sebagai data simulasi.
- Fungsi utilitas (validasi, format, storage) ada di `js/utils.js`.
- Tidak ada backend — semua data disimpan di localStorage.
- Aplikasi ini dibuat untuk tujuan demonstrasi dan portofolio.

---

## Kontributor

Dikembangkan sebagai proyek portofolio oleh tim pengembang BayarBayar.

---

© 2026 BayarBayar Premium Edition. All rights reserved.