# Dokumentasi Lengkap & Panduan Owner — Website Wisma Eldorado Waingapu

**Disiapkan oleh:** NORDRA STUDIOS ([www.nordrastudios.id](https://www.nordrastudios.id))  
**Ditujukan untuk:** Owner & Pengelola **Wisma Eldorado**, Waingapu, Sumba Timur  
**Domain Resmi (Hostinger):** `https://www.wismaeldorado.com`  
**Versi:** Desember 2026  

---

## 1. Profil Website & Ringkasan Eksekutif

Website **Wisma Eldorado** dibangun sebagai platform resmi penginapan di pusat Kota Waingapu yang **cepat, aman, ramah mesin pencari Google (SEO Sumba Timur), dwibahasa (Indonesia & Inggris)**, serta dilengkapi **Admin Panel & Aplikasi HP/Tablet (PWA)** untuk mengelola operasional harian.

### Identitas Properti di Website
- **Nama Wisma**: Wisma Eldorado
- **Alamat**: Jl. Matawai Amahu No.23, Kambajawa, Kec. Kota Waingapu, Kabupaten Sumba Timur, Nusa Tenggara Tim.
- **Jumlah Kamar**: 6 Kamar Ber-AC (`Double 1`, `Double 2`, `Standar 1`, `Standar 2`, `Twin 1`, `Twin 2`)
- **Tarif Dasar**: Mulai `Rp250.000 / malam`
- **Metode Pembayaran Tamu**: Tunai, Transfer Bank, dan QRIS
- **Check-In / Check-Out**: Check-in `14:00 WITA` • Check-out `12:00 WITA` (Resepsionis 24 Jam)

---

## 2. Teknologi yang Dipakai & Roadmap Supabase Backend

| Lapisan | Teknologi | Fungsi & Keunggulan |
| :--- | :--- | :--- |
| **Frontend** | **React 18 + TypeScript** | Antarmuka cepat, interaktif, dan minim error. |
| **Build Tool** | **Vite 5** | Waktu muat super cepat dengan *code-splitting* otomatis. |
| **UI & Styling** | **Tailwind CSS + shadcn/ui** | Desain responsif rapi di HP, Tablet, dan Desktop (*Midnight Navy & Antique Gold*). |
| **Animasi** | **Framer Motion** | Transisi halus pada halaman, kartu, galeri, dan sidebar. |
| **Tipografi** | **Cinzel, Manrope & DM Sans** | Kombinasi font klasik-modern untuk logo dan keterbacaan optimal. |
| **Backend Sementara** | **Google Apps Script (Sheets + Drive)** | Menyimpan data Pemesanan, Kamar, Pengaturan, Audit Log, dan Akun di Google Spreadsheet serta foto di Google Drive tanpa biaya server. |
| **Backend Berikutnya** | **Supabase (PostgreSQL + Auth + Storage)** | Skema database SQL (`database_setup.sql`) dan integrasi Supabase (`src/integrations/supabase/`) sudah tersedia di proyek untuk migrasi skala penuh nanti. |
| **Hosting & Keamanan** | **Vercel + Hostinger Domain** | HTTPS/SSL otomatis, `CSP`, `HSTS`, anti-XSS, dan sanitasi input. |

### Roadmap Migrasi ke Supabase Nanti
1. File `database_setup.sql` dan folder `src/integrations/supabase/` tetap disimpan aman di repositori.
2. Saat siap bermigrasi ke **Supabase**, buat proyek baru di [supabase.com](https://supabase.com), jalankan `database_setup.sql` di SQL Editor, masukkan `VITE_SUPABASE_URL` & `VITE_SUPABASE_PUBLISHABLE_KEY` ke `.env` / Vercel.
3. Ekspor data dari Google Spreadsheet ke **CSV** lalu impor ke tabel PostgreSQL Supabase tanpa perlu mengubah tampilan website.

---

## 3. Pengaturan Domain Hostinger (`www.wismaeldorado.com`)

Domain dibeli/dikelola melalui **Hostinger** dan diarahkan menjadi **`https://www.wismaeldorado.com`**:

1. **Di Dashboard Vercel**:
   - Buka proyek **Wisma Eldorado** → **Settings** → **Domains**.
   - Tambahkan domain `www.wismaeldorado.com` dan `wismaeldorado.com` (redirect `wismaeldorado.com` ke `www.wismaeldorado.com`).
   - Vercel akan menampilkan nilai DNS Record yang perlu dipasang.
2. **Di Panel DNS Hostinger (hPanel)**:
   - Masuk ke **Domains** → pilih `wismaeldorado.com` → **DNS / Nameservers**.
   - Tambahkan/perbarui record berikut:
     - **A Record**: Host `@` → Point to `76.76.21.21` (IP Vercel)
     - **CNAME Record**: Host `www` → Target `cname.vercel-dns.com`
3. Tunggu propagasi DNS (umumnya 10 menit – 2 jam). SSL/HTTPS akan aktif otomatis oleh Vercel.

---

## 4. Instalasi & Pemasangan Google Apps Script (Spreadsheet + Drive)

1. **Siapkan Akun Google Owner**: Gunakan akun Google khusus bisnis (misal `wismaeldorado.waingapu@gmail.com`) dan buka [script.google.com](https://script.google.com).
2. **Buat Proyek Script**: Klik **New project** → beri nama `Wisma Eldorado API` → salin seluruh isi file `google-apps-script/Code.gs` ke editor `Code.gs` → klik **Save**.
3. **Deploy sebagai Web App**:
   - Klik **Deploy** → **New deployment** → pilih **Web app**.
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
   - Klik **Deploy** → izinkan akses Google Sheets & Google Drive → salin **Web App URL** (`https://script.google.com/macros/s/.../exec`).
4. **Hubungkan ke Website**:
   - Tambahkan `VITE_GAS_WEBAPP_URL="URL_WEB_APP_ANDA"` ke file `.env` (lokal) atau ke **Vercel Environment Variables** (lalu Redeploy).
5. **Inisialisasi Otomatis**:
   - Buka `URL_WEB_APP_ANDA?action=ping` di browser. Script otomatis membuat Spreadsheet **`Wisma Eldorado Database`** (berisi 5 tab: `Bookings`, `Rooms`, `Settings`, `AuditLogs`, `Admins`) dan folder Drive **`Wisma Eldorado Files`**.

---

## 5. Cara Membuat Akun Owner / Admin

1. **Melalui Google Spreadsheet (`Admins` Sheet)**:
   - Buka Spreadsheet `Wisma Eldorado Database` → pilih tab **`Admins`**.
   - Isi kolom: `id` (`owner-01`), `created_at`, `email`, `name`, `role` (`owner` / `admin` / `manager`), `password_hash` (SHA-256), `is_active` (`true`).
   - Cara buat hash SHA-256 di terminal:
     ```bash
     node -e "console.log(require('crypto').createHash('sha256').update('PASSWORD_ANDA').digest('hex'))"
     ```
2. **Akun Login Bawaan Saat Ini di `/admin`**:
   - **Admin Utama (`admin`)**: `admin@wismaeldorado.com` / `Eldorado#Sumba2026!`
   - **Demo Pengelola (`manager`)**: `demo@wismaeldorado.com` / `DemoWisma2026!` *(ada tombol **Isi Akun Demo** di `/admin`)*

---

## 6. Di Mana Data Tersimpan Jika Ada Order?

Ketika tamu melakukan pemesanan kamar di halaman **`/booking`**:
1. **Otomatis Tercatat ke Google Spreadsheet**:
   - Data order (Nama, No. HP, Email, Tanggal Check-In, Check-Out, Tipe Kamar, Total Harga, Catatan, Status `pending`) langsung dikirim dan disimpan ke tab **`Bookings`** di Google Spreadsheet `Wisma Eldorado Database`.
2. **Otomatis Mengarah ke WhatsApp Admin**:
   - Setelah data tersimpan, browser otomatis membuka **WhatsApp** dengan pesan ringkasan order yang rapi ke nomor WhatsApp Wisma Eldorado agar resepsionis bisa langsung membalas & mengonfirmasi tamu.
3. **File Foto & Media**:
   - Foto yang di-upload dari menu **Kamar** atau **Pengaturan** tersimpan di folder **`Wisma Eldorado Files`** pada Google Drive Owner.

---

## 7. Panduan Penggunaan Website & Admin Panel (`/admin`)

### A. Install Aplikasi Admin di HP / Tablet
1. Buka `https://www.wismaeldorado.com/admin` di Chrome (Android) atau Safari (iPhone/iPad).
2. Klik banner **Install Aplikasi Admin** (atau ketuk *Share → Add to Home Screen* di iOS).
3. Aplikasi akan terpasang di layar utama HP dan saat dibuka langsung masuk ke **Admin Portal** (dilengkapi *Bottom Navigation Bar* di HP/Tablet dan *Open/Close Sidebar* di Desktop).

### B. Fungsi Setiap Menu Admin
- **Dashboard**: Ringkasan total pemesanan, kamar tersedia (`dari 6 kamar`), pendapatan lunas, tamu aktif, dan grafik 7 hari terakhir.
- **Pemesanan**: Tambah order manual, edit data tamu, ubah status (`Pending`, `Dikonfirmasi`, `Check-in`, `Check-out`, `Dibatalkan`), dan status pembayaran (`Belum Bayar`, `Lunas`, `Refund`).
- **Kamar**: Kelola 6 kamar (`Double 1–2`, `Standar 1–2`, `Twin 1–2`), ubah tarif, deskripsi, fasilitas, toggle tersedia/terisi, dan upload foto ke Google Drive.
- **Laporan & Download Laporan**: Filter periode (`7 / 30 / 90 / 365 hari`) dan klik **Export CSV** untuk mengunduh laporan transaksi (bisa dibuka langsung di Microsoft Excel atau Google Sheets).
- **Audit Log**: Memantau seluruh riwayat perubahan data (siapa mengubah apa dan kapan) + **Export CSV**.
- **Keamanan**: Melihat status proteksi aktif dan klik **Unduh Backup** untuk menyimpan seluruh data website dalam format `.json`.
- **Pengaturan**: Mengubah langsung **Judul Hero, Judul SEO, Meta Description, Kata Kunci SEO Sumba, Nomor Telepon, Nomor WhatsApp, Email, Alamat, Foto Hero/Logo, dan Daftar Fasilitas** — perubahan langsung aktif di website utama.

---

## 8. Legal Protection & Developer Protection

Untuk melindungi **Owner/Pengelola Wisma Eldorado** maupun **Developer (NORDRA STUDIOS)** secara hukum dan operasional, sistem menerapkan standar perlindungan berikut *(detail lengkap tersedia di `LEGAL_PROTECTION.md` dan `DEVELOPER_PROTECTION_GUIDE.md`)*:

### A. Perlindungan Hukum & Operasional Owner (Legal Protection)
1. **Jejak Audit Tidak Terhapus (*Audit Trail*)**: Setiap pembuatan, perubahan status order, perubahan tarif kamar, hingga penghapusan data tercatat di tab **`AuditLogs`** lengkap dengan waktu dan nama akun pengelola.
2. **Privasi Data Tamu**: Halaman `/admin` dilindungi `noindex, nofollow`, `Cache-Control: no-store`, verifikasi hash **SHA-256**, penguncian 30 detik setelah 5 kali salah password, dan **auto-logout 30 menit** jika tidak ada aktivitas.
3. **Kepemilikan Data Penuh oleh Owner**: Seluruh database Google Spreadsheet (`Wisma Eldorado Database`) dan folder Google Drive (`Wisma Eldorado Files`) berada di bawah **akun Google milik Owner sendiri**, serta dapat diekspor kapan saja dalam format CSV dan JSON.
4. **Kepatuhan Transaksi**: Website menampilkan tarif transparan (`Rp250.000/malam`), jadwal resmi Check-in/Check-out, dan konfirmasi akhir pemesanan tetap dilakukan langsung oleh resepsionis melalui WhatsApp sebelum pembayaran.

### B. Perlindungan Developer (Developer Protection)
1. **Pemisahan Hak Akses & Kredensial**: Kode sumber tidak menyimpan *service role key* atau password teks biasa (*plaintext*); seluruh rahasia konfigurasi dikelola melalui `.env` / Environment Variables milik Owner.
2. **Batas Tanggung Jawab Infrastruktur Pihak Ketiga**: Ketersediaan layanan Google (Sheets/Drive/Apps Script), WhatsApp, Vercel, dan Hostinger tunduk pada SLA masing-masing penyedia layanan; developer tidak bertanggung jawab atas gangguan layanan pihak ketiga atau kehilangan data akibat perubahan manual oleh pengguna di luar prosedur.
3. **Backup & Pemeliharaan**: Fitur **Export CSV** dan **Unduh Backup JSON** disediakan agar Owner dapat melakukan pencadangan berkala sebelum melakukan perubahan besar atau migrasi ke Supabase.
4. **Hak Kekayaan Intelektual**: Seluruh aset logo, foto properti, dan konten adalah milik **Wisma Eldorado**, sedangkan kredit pengembangan website tercantum atas nama **NORDRA STUDIOS** ([www.nordrastudios.id](https://www.nordrastudios.id)).
