# Daftar Komponen UI & UX — NFShark

Dokumen katalog UI lama telah disederhanakan setelah halaman pratinjau `ui-preview.html` dan stylesheet khusus `css/ui-components.css` dipensiunkan pada 2026-12-05.

## Sumber komponen yang masih aktif

- `css/base.css`: variabel, reset, tombol, header, footer, navigasi bersama, dan komponen dasar.
- `css/studio.css`: desain NFShark Studio dan komponen editorial.
- `css/effects.css`: loader, skeleton loading, touch feedback, dan efek bersama.
- `css/effects/transitions.css` serta `css/effects/error-animation.css`: transisi bersama dan animasi halaman error.
- `css/templates/page-template.css`, `css/studio/package-page.css`, dan `css/legal/persetujuan.css`: gaya bersama untuk kelompok halaman template, paket/langganan, dan persetujuan.
- CSS khusus halaman tetap berada di direktori masing-masing, seperti `brief/css/index.css`, `faq/css/index.css`, `feedback/css/index.css`, dan `langganan/css/index.css`.

## Ketentuan pemeliharaan

1. Periksa selector pada stylesheet aktual sebelum menggunakan atau mendokumentasikan sebuah kelas.
2. Jangan menganggap kelas yang dahulu hanya tersedia di `css/ui-components.css` masih tersedia.
3. Jangan membuat ulang katalog pratinjau UI tanpa keputusan pemilik.
4. Perubahan komponen bersama harus diuji pada seluruh halaman aktif yang memuat stylesheet terkait.
