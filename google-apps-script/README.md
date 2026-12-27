# Migrasi Google Apps Script (Spreadsheet & Google Drive)

Folder ini berisi backend sementara berbasis **Google Apps Script** yang menyimpan seluruh data website (**Pemesanan, Kamar, Pengaturan, Audit Log**) ke **Google Spreadsheet** dan file gambar/backup ke **Google Drive**.

## Cara Pasang (5 Menit)

1. Buka [https://script.google.com](https://script.google.com) lalu klik **New project**.
2. Hapus isi `Code.gs` bawaan, lalu copy-paste seluruh isi file `google-apps-script/Code.gs`.
3. Klik **Save** (beri nama `Wisma Eldorado API`).
4. Klik **Deploy** → **New deployment**:
   - **Select type**: `Web app`
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
5. Klik **Deploy**, berikan izin akses Google Sheets & Google Drive, lalu salin **Web app URL** (`https://script.google.com/macros/s/.../exec`).
6. Tambahkan ke file `.env` di root project:
   ```env
   VITE_GAS_WEBAPP_URL="https://script.google.com/macros/s/PASTE_URL_DISINI/exec"
   ```
7. Restart `npm run dev` (atau deploy ulang di Vercel dengan env `VITE_GAS_WEBAPP_URL`).

> **Catatan:** Selama `VITE_GAS_WEBAPP_URL` belum diisi, Admin Panel tetap berjalan penuh menggunakan penyimpanan browser (`localStorage`) dengan data bawaan website saat ini.
