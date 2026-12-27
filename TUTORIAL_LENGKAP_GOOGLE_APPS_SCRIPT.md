# Tutorial Lengkap Instalasi & Setup Owner (Google Spreadsheet, Google Drive & Google Apps Script)

Panduan ini menjelaskan langkah demi langkah dari nol hingga website **Wisma Eldorado Waingapu** terhubung penuh ke **Google Spreadsheet** (untuk menyimpan data Pemesanan, Kamar, Pengaturan, Audit Log, dan Akun Owner/Admin) serta **Google Drive** (untuk menyimpan gambar/foto).

---

## Bagian 1: Persiapan Akun Google Owner

1. **Siapkan Akun Google Khusus Bisnis** *(disarankan)*:
   - Buat akun Google baru (misalnya `wismaeldorado.waingapu@gmail.com`) di [accounts.google.com](https://accounts.google.com) agar data penginapan tidak tercampur dengan akun pribadi.
2. **Pastikan Google Drive Aktif**:
   - Buka [drive.google.com](https://drive.google.com) menggunakan akun Google Owner tersebut.
   - Nantinya script akan otomatis membuat 1 folder bernama **`Wisma Eldorado Files`** dan 1 file Spreadsheet bernama **`Wisma Eldorado Database`** di Google Drive Anda.

---

## Bagian 2: Memasang Backend Google Apps Script (`Code.gs`)

1. Buka [https://script.google.com](https://script.google.com) dengan akun Google Owner.
2. Klik tombol **New project** (Proyek baru) di pojok kiri atas.
3. Ganti nama proyek di bagian atas (misalnya: **`Wisma Eldorado API`**).
4. Di editor sebelah kiri, klik file **`Code.gs`**, hapus seluruh isi default-nya (`function myFunction() {}`).
5. Buka file **`google-apps-script/Code.gs`** dari folder proyek website ini, salin (*copy*) seluruh isinya, lalu tempel (*paste*) ke editor `Code.gs` di Google Apps Script.
6. Tekan **Ctrl + S** (atau klik ikon **Save**) untuk menyimpan.

---

## Bagian 3: Deploy Web App & Izin Akses

1. Di pojok kanan atas Google Apps Script, klik **Deploy** → **New deployment**.
2. Pada bagian **Select type** (ikon roda gigi), pilih **Web app**.
3. Isi konfigurasi berikut dengan tepat:
   - **Description**: `Wisma Eldorado API v1`
   - **Execute as**: `Me (email-owner@gmail.com)`
   - **Who has access**: `Anyone` *(wajib `Anyone` agar website publik & Admin Panel dapat mengakses API tanpa error CORS)*
4. Klik **Deploy**.
5. Akan muncul jendela **Authorize access**:
   - Klik **Authorize access** → pilih akun Google Owner Anda.
   - Jika muncul peringatan *"Google hasn't verified this app"*, klik **Advanced** → klik **Go to Wisma Eldorado API (unsafe)** → klik **Allow**.
6. Setelah selesai, salin **Web app URL** yang muncul (berformat `https://script.google.com/macros/s/AKfycb.../exec`).

---

## Bagian 4: Menghubungkan ke Website (`.env` & Vercel)

### A. Untuk Lokal (`localhost`)
1. Buka file `.env` di root folder proyek website.
2. Tambahkan baris berikut (tempel Web app URL dari Bagian 3):
   ```env
   VITE_GAS_WEBAPP_URL="https://script.google.com/macros/s/PASTE_URL_DISINI/exec"
   ```
3. Simpan file `.env`, lalu jalankan ulang server:
   ```bash
   npm run dev
   ```

### B. Untuk Production (Vercel)
1. Buka dashboard **Vercel** → pilih proyek **Wisma Eldorado**.
2. Masuk ke **Settings** → **Environment Variables**.
3. Tambahkan variabel:
   - **Key**: `VITE_GAS_WEBAPP_URL`
   - **Value**: URL Web App Google Apps Script Anda
4. Lakukan **Redeploy** agar perubahan langsung aktif.

---

## Bagian 5: Inisialisasi Spreadsheet & Akun Owner / Admin

1. **Jalankan Inisialisasi Otomatis**:
   - Buka URL Web App Anda di browser (`https://script.google.com/macros/s/.../exec?action=ping`).
   - Jika berhasil, akan tampil JSON `{ "ok": true, "spreadsheetUrl": "https://docs.google.com/spreadsheets/d/..." }`.
   - Buka link `spreadsheetUrl` tersebut — di dalamnya otomatis sudah terbentuk 5 tab sheet:
     - `Bookings` (Data pemesanan tamu)
     - `Rooms` (Data 6 kamar: `Double 1`, `Double 2`, `Standar 1`, `Standar 2`, `Twin 1`, `Twin 2`)
     - `Settings` (Pengaturan website, alamat, kontak, fasilitas)
     - `AuditLogs` (Riwayat aktivitas admin)
     - `Admins` (Daftar akun Owner / Admin / Manager)

2. **Membuat Akun Owner / Staff di Sheet `Admins`**:
   - Buka tab **`Admins`** di Google Spreadsheet.
   - Tambahkan baris baru dengan kolom:
     - `id`: `owner-01`
     - `created_at`: `2026-12-27T00:00:00.000Z`
     - `email`: email owner (misal `owner@wismaeldorado.com`)
     - `name`: `Owner Wisma Eldorado`
     - `role`: `owner` (atau `admin` / `manager`)
     - `password_hash`: hash **SHA-256** dari password Anda *(jangan simpan password teks biasa!)*.
     - `is_active`: `true`
   - **Cara membuat hash SHA-256 cepat** (jalankan di terminal):
     ```bash
     node -e "console.log(require('crypto').createHash('sha256').update('PASSWORD_ANDA').digest('hex'))"
     ```

3. **Akun Login Bawaan Saat Ini di Website (`/admin`)**:
   - **Admin Utama**: `admin@wismaeldorado.com` / `Eldorado#Sumba2026!`
   - **Demo Pengelola**: `demo@wismaeldorado.com` / `DemoWisma2026!` *(tersedia tombol **Isi Akun Demo** di halaman `/admin`)*

---

## Bagian 6: Cara Menggunakan Admin Panel & Google Drive

- **Dashboard**: Melihat ringkasan total pemesanan, ketersediaan dari 6 kamar, pendapatan lunas, dan grafik 7 hari terakhir. Klik ikon **Tutup/Buka Sidebar** di kiri atas untuk memperluas ruang kerja.
- **Pemesanan**: Tambah, edit, hapus, serta ubah status (`Pending`, `Dikonfirmasi`, `Check-in`, `Check-out`, `Dibatalkan`) dan status pembayaran (`Belum Bayar`, `Lunas`, `Refund`). Pemesanan tamu dari halaman `/booking` juga otomatis tercatat di sini sebelum membuka WhatsApp.
- **Kamar**: Edit tarif, deskripsi, kapasitas tamu, fasilitas, toggle ketersediaan, serta upload foto kamar langsung ke folder **`Wisma Eldorado Files`** di Google Drive.
- **Laporan**: Filter laporan 7 hari / 30 hari / 90 hari / 1 tahun dan ekspor ke **CSV** (bisa dibuka langsung di Excel / Google Sheets).
- **Audit Log**: Memantau siapa yang membuat, mengubah, atau menghapus data.
- **Keamanan**: Mengunduh seluruh cadangan data dalam 1 file `.json`.
- **Pengaturan**: Mengedit judul website, deskripsi, nomor WhatsApp, email, alamat, daftar fasilitas, dan upload logo/hero ke Google Drive.

---

## Bagian 7: Troubleshooting Umum

- **Data di Dashboard masih "Penyimpanan Lokal"**:
  Pastikan `VITE_GAS_WEBAPP_URL` sudah diisi di `.env` (lokal) atau Environment Variables (Vercel), lalu restart/redeploy.
- **Error saat update `Code.gs`**:
  Setiap kali Anda mengubah isi `Code.gs` di Google Apps Script, klik **Deploy** → **Manage deployments** → ikon pensil (Edit) → pilih **New version** → **Deploy** agar perubahan kode aktif di URL yang sama.
- **Gambar dari Google Drive tidak muncul**:
  Pastikan folder `Wisma Eldorado Files` di Google Drive memiliki izin *Anyone with the link can view* (otomatis diatur oleh `Code.gs`).
