# Dokumentasi Website — Wisma Eldorado Waingapu

**Website by [NORDRA STUDIOS](https://www.nordrastudios.id)**

---

## 1. Informasi Properti
- **Nama**: Wisma Eldorado
- **Alamat**: Jl. Matawai Amahu No.23, Kambajawa, Kec. Kota Waingapu, Kabupaten Sumba Timur, Nusa Tenggara Tim.
- **Google Maps**: https://maps.google.com/?cid=4559729279911849602
- **Tarif Kamar**: Mulai `Rp250.000 / malam`
- **Tipe Kamar (6 Kamar Ber-AC)**:
  - `Double` (`Double 1`, `Double 2`)
  - `Standar` / `Standard` (`Standar 1`, `Standar 2`)
  - `Twin` (`Twin 1`, `Twin 2`)
- **Jam Check-In / Check-Out**: Check-in `14:00 WITA` • Check-out `12:00 WITA` (Resepsionis 24 Jam)
- **WhatsApp Reservasi**: `+62 812-3456-7890`
- **Email**: `info@wismaeldorado.com`

---

## 2. Akun Login Admin (`/admin`)

> **Penting:** Simpan kredensial ini dengan aman. Halaman admin dilindungi auto-logout setelah **30 menit** tidak ada aktivitas dan penguncian sementara **30 detik** setelah 5 kali salah password.

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin Utama** (`admin`) | `admin@wismaeldorado.com` | `Eldorado#Sumba2026!` |
| **Demo Pengelola** (`manager`) | `demo@wismaeldorado.com` | `DemoWisma2026!` |

- **Catatan Supabase**: URL Supabase pada `.env` (`odnozyolfstpuvsqhqud.supabase.co`) saat ini tidak aktif (`ENOTFOUND`). Autentikasi lokal menggunakan verifikasi **SHA-256** dan `sessionStorage`. Jika nanti mengganti `.env` dengan proyek Supabase baru yang aktif, login Supabase Auth otomatis ikut berjalan.

---

## 3. Halaman & Fitur Utama
- **`/` (Beranda)**: Hero dengan Quick-Booking Bar custom (`Popover + Calendar + Select`), ringkasan wisma, showcase kamar interaktif (`Double`, `Standar`, `Twin`), fasilitas, akses lokasi strategis, FAQ, dan CTA.
- **`/rooms` (Kamar)**: Daftar 6 kamar dengan filter tipe kamar dan rincian fasilitas.
- **`/gallery` (Galeri)**: Galeri foto dengan filter kategori dan lightbox (tekan `Esc` untuk menutup).
- **`/booking` (Pemesanan)**: Form reservasi online dengan kalkulasi malam & total otomatis, info pembayaran (*Tunai*, *Transfer*, *QRIS*), serta tombol **Pesan via WhatsApp** yang mengirim detail pesanan langsung ke WhatsApp.
- **`/contact` (Kontak)**: Panel kontak, tombol Chat WhatsApp, dan peta Google Maps.
- **`/admin` & `/admin/dashboard`**: Portal login dan dashboard pengelola.
- **Dwibahasa (`ID | EN`)**: Switcher bahasa di navbar atas.

---

## 4. Branding, Warna & Tipografi
- **Logo SVG**: `src/components/BrandLogo.tsx` (`WismaEmblem`, `WismaNavbarLogo`, `WismaFooterLogo`) & `public/favicon.svg`
- **Logo PNG**: `public/WismaEldorado-logo.png`, `public/WismaEldorado-navbar.png`, `public/WismaEldorado-footer.png`
- **Palet Warna**:
  - Primary (*Midnight Navy*): `#0B1B2E`
  - Accent (*Antique Gold*): `#C09730` / `#C59B33`
  - Background (*Soft Off-White*): `#FAF9F6`
  - Secondary (*Warm Linen*): `#F2EFE9`
- **Font**:
  - Brand Wordmark (`Wisma Eldorado`): `Cinzel`
  - Heading: `Manrope`
  - Body: `DM Sans`

---

## 5. SEO & Keamanan
- **SEO**:
  - `public/robots.txt` (izinkan halaman publik, blokir `/admin`)
  - `public/sitemap.xml` (daftar halaman + image sitemap)
  - `index.html` (Meta lokal Waingapu, Open Graph, Twitter Card, JSON-LD `LodgingBusiness` + `FAQPage`)
  - `src/hooks/use-page-title.tsx` (judul, deskripsi, dan canonical dinamis per rute & per bahasa)
- **Keamanan**:
  - `vercel.json`: `Content-Security-Policy`, `HSTS`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`, `Referrer-Policy`, `Permissions-Policy`, dan `no-store` untuk `/admin(.*)`
  - `vite.config.ts`: `build.sourcemap: false`
  - `src/lib/security.ts`: Sanitasi input anti-XSS & validasi form booking

---

## 6. Perintah Pengembangan
```bash
# Jalankan server lokal
npm run dev

# Cek TypeScript & build produksi
npx tsc --noEmit
npm run build
```

### Checklist Setelah Deploy
1. Daftarkan domain `wismaeldorado.com` di **Google Search Console**.
2. Submit URL sitemap: `https://wismaeldorado.com/sitemap.xml`.
