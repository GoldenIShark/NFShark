# Daftar Komponen UI & UX — NFShark

Dokumen katalog UI lama telah disederhanakan setelah halaman pratinjau `ui-preview.html` dan stylesheet khusus `css/ui-components.css` dipensiunkan pada 2026-12-05.

## Sumber komponen yang masih aktif

- `css/common.css`: token warna, tipografi, tombol, kartu editorial, formulir editorial, navigasi, footer, dan komponen bersama yang digunakan halaman aktif.
- `css/style-studio.css`: tata letak dan komponen khusus halaman NFShark Studio.
- `css/page-template.css`, `css/brief.css`, `css/faq.css`, `css/feedback.css`, dan `css/persetujuan.css`: gaya khusus halaman sesuai namanya.

## Ketentuan pemeliharaan

1. Periksa selector pada stylesheet aktual sebelum menggunakan atau mendokumentasikan sebuah kelas.
2. Jangan menganggap kelas yang dahulu hanya tersedia di `css/ui-components.css` masih tersedia.
3. Jangan membuat ulang katalog pratinjau UI tanpa keputusan pemilik.
4. Perubahan komponen bersama harus diuji pada seluruh halaman aktif yang memuat stylesheet terkait.
