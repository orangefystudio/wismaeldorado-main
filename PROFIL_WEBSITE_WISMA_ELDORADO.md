# Profil & Spesifikasi Website — Wisma Eldorado Waingapu

**Disiapkan oleh:** NORDRA STUDIOS ([www.nordrastudios.id](https://www.nordrastudios.id))  
**Ditujukan untuk:** Owner / Pengelola Wisma Eldorado, Waingapu, Sumba Timur  
**Versi Dokumen:** Desember 2026  

---

## 1. Ringkasan Eksekutif

Website **Wisma Eldorado** dibangun sebagai platform informasi penginapan modern yang **cepat, ramah mesin pencari Google (SEO), aman, dwibahasa (Indonesia & Inggris)**, serta dilengkapi **Admin Panel & Aplikasi PWA (bisa di-install di HP/Tablet)** untuk mengelola operasional harian wisma.

### Keunggulan Utama
- **Desain Profesional & Tenang**: Menggunakan identitas warna resmi logo Wisma Eldorado (*Midnight Navy* `#0B1B2E`, *Antique Gold* `#C59B33`, dan *Warm Linen* `#FAF9F6`) yang nyaman dilihat tamu.
- **Reservasi Praktis Langsung ke WhatsApp**: Tamu dapat memilih tanggal Check-In/Check-Out, tipe kamar (`Double`, `Standar`, `Twin`), melihat estimasi total harga (`Rp250.000/malam`), dan mengirim detail pesanan langsung ke WhatsApp resepsionis.
- **Mudah Ditemukan di Google (SEO Lokal Sumba Timur)**: Dioptimasi untuk pencarian lokal seperti *"penginapan di Waingapu"*, *"penginapan murah Sumba Timur"*, serta destinasi sekitar (*Bandara Umbu Mehang Kunda*, *Bukit Wairinding*, *Pantai Walakiri*, *Kampung Raja Prailiu*).
- **Kontrol Penuh dari Admin Panel**: Pengelola dapat mengubah foto hero, alamat, telepon, nomor WhatsApp, email, kata kunci SEO, fasilitas, tarif kamar, dan status ketersediaan tanpa menyentuh kode.
- **Siap Dipakai di HP & Tablet (PWA Admin App)**: Halaman Admin dapat di-install langsung di Android maupun iPhone/iPad seperti aplikasi native.

---

## 2. Teknologi yang Digunakan (*Tech Stack*)

Website ini dibangun menggunakan standar industri web modern agar ringan, cepat, dan mudah dikembangkan di masa depan:

| Lapisan | Teknologi | Fungsi & Keunggulan |
| :--- | :--- | :--- |
| **Frontend Framework** | **React 18 + TypeScript** | Antarmuka cepat, interaktif, dan minim error berkat pengecekan tipe data. |
| **Build Tool** | **Vite 5** | Waktu muat super cepat dengan *code-splitting* otomatis per halaman. |
| **Styling & UI** | **Tailwind CSS + shadcn/ui (Radix UI)** | Desain responsif rapi di HP, Tablet, dan Desktop. |
| **Animasi** | **Framer Motion** | Transisi halaman, kartu, galeri, dan sidebar yang halus serta ringan. |
| **Tipografi** | **Cinzel, Manrope & DM Sans** | Kombinasi font klasik-modern untuk brand logo dan keterbacaan optimal. |
| **Backend Saat Ini (Sementara)** | **Google Apps Script (Google Sheets + Drive)** | Menyimpan data Pemesanan, Kamar, Pengaturan, Audit Log, dan upload foto tanpa biaya server tambahan. |
| **Rencana Backend Berikutnya** | **Supabase (PostgreSQL + Auth + Storage)** | Skema database SQL (`database_setup.sql`) dan integrasi Supabase sudah disiapkan di proyek untuk migrasi skala penuh kapan saja. |
| **Hosting & Keamanan** | **Vercel + HTTP Security Headers** | SSL/HTTPS otomatis, `Content-Security-Policy`, `HSTS`, anti-XSS, dan sanitasi input. |

---

## 3. Struktur Halaman Website Publik

1. **Beranda (`/`)**
   - Hero section dengan **Quick-Booking Bar** (pilih tanggal Check-In, Check-Out, dan tipe kamar langsung).
   - Profil singkat Wisma Eldorado (6 kamar ber-AC, resepsionis 24 jam, mulai Rp250.000/malam).
   - Showcase kamar interaktif (`Double`, `Standar`, `Twin`), daftar 8 fasilitas, akses lokasi strategis, dan bagian **FAQ**.
2. **Kamar (`/rooms`)**
   - Daftar lengkap 6 kamar (`Double 1–2`, `Standar 1–2`, `Twin 1–2`) dengan filter tipe kamar dan rincian fasilitas.
3. **Galeri (`/gallery`)**
   - Galeri foto kamar, lobi, dan eksterior dengan filter kategori serta *lightbox* layar penuh.
4. **Pemesanan (`/booking`)**
   - Kalkulasi jumlah malam & total biaya otomatis, info metode pembayaran (*Tunai*, *Transfer Bank*, *QRIS*), dan pengiriman pesanan langsung ke **WhatsApp**.
5. **Kontak (`/contact`)**
   - Informasi telepon, WhatsApp, email, alamat lengkap (`Jl. Matawai Amahu No.23, Kambajawa, Kec. Kota Waingapu`), rating Google (`4.0 ★ • 75 ulasan`), dan peta Google Maps.

---

## 4. Fitur Admin Panel & Aplikasi HP/Tablet (`/admin`)

Admin Panel dirancang dengan **Sidebar Collapsible (Open/Close)** untuk Desktop dan **Bottom Navigation Bar** untuk Mode Aplikasi HP/Tablet:

- **Dashboard**: Ringkasan total pemesanan, kamar tersedia (`dari 6 kamar`), pendapatan lunas, tamu aktif, serta grafik 7 hari terakhir.
- **Pemesanan**: Tambah, edit, hapus, filter status (`Pending`, `Dikonfirmasi`, `Check-in`, `Check-out`, `Dibatalkan`), dan status pembayaran (`Belum Bayar`, `Lunas`, `Refund`).
- **Kamar**: Kelola 6 kamar, ubah tarif, deskripsi, fasilitas, toggle status tersedia/terisi, dan upload foto ke Google Drive.
- **Laporan**: Rekap keuangan berdasarkan rentang waktu (`7/30/90/365 hari`) dan ekspor ke **CSV** (Excel/Google Sheets).
- **Audit Log**: Catatan riwayat aktivitas setiap perubahan data.
- **Keamanan**: Pemantauan status proteksi dan ekspor cadangan data lengkap (**JSON Backup**).
- **Pengaturan**: Edit langsung judul website, judul hero, deskripsi, kontak, WhatsApp, alamat, foto hero/logo, fasilitas, serta **SEO Keywords Sumba Timur**.

---

## 5. Optimasi SEO & Keamanan

### SEO (Agar Mudah Ditemukan di Google)
- **JSON-LD Structured Data**: Schema `LodgingBusiness` (koordinat Waingapu, tarif, rating Google, area layanan Sumba Timur) dan `FAQPage` untuk *Rich Results* di Google.
- **Dynamic Meta Tags**: Judul, deskripsi, dan *canonical URL* otomatis menyesuaikan setiap halaman dan bahasa (`ID` / `EN`).
- **Sitemap & Robots**: `sitemap.xml` (termasuk *image sitemap*) dan `robots.txt` sudah tersedia (halaman `/admin` otomatis diblokir dari indeks Google).

### Keamanan
- **Proteksi Brute-Force & Sesi**: Penguncian sementara 30 detik setelah 5 kali salah password, verifikasi hash **SHA-256**, dan **auto-logout** otomatis setelah 30 menit tidak aktif.
- **Header Keamanan & Sanitasi**: `CSP`, `HSTS`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `sourcemap` produksi dinonaktifkan, dan sanitasi input anti-XSS.

---

## 6. Roadmap Migrasi ke Supabase Backend

Saat ini website menggunakan **Google Spreadsheet & Google Drive** (via Google Apps Script) agar operasional bisa langsung berjalan cepat dan mudah dipantau owner di Sheets. Untuk tahap berikutnya menuju **Supabase**:
1. File skema SQL lengkap (`database_setup.sql`) dan klien Supabase (`src/integrations/supabase/`) sudah tersedia dan tetap disimpan di repositori.
2. Ketika proyek Supabase baru siap, cukup buat proyek di [supabase.com](https://supabase.com), jalankan `database_setup.sql` di SQL Editor, perbarui `VITE_SUPABASE_URL` & `VITE_SUPABASE_PUBLISHABLE_KEY` di `.env`, dan hubungkan kembali endpoint data ke Supabase.
3. Seluruh data di Google Spreadsheet dapat diekspor ke CSV dan diimpor langsung ke tabel PostgreSQL Supabase tanpa mengubah tampilan website.

---

*Dokumen ini disusun oleh **NORDRA STUDIOS** ([www.nordrastudios.id](https://www.nordrastudios.id)) untuk **Wisma Eldorado Waingapu**.*
