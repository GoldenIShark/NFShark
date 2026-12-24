# Rencana Desain — Halaman Feedback

## Metadata
- **Title:** Halaman Masukan dan Laporan
- **Description:** Sarana bagi pengunjung untuk menyampaikan saran atau melaporkan masalah pada website NFShark.
- **Bahasa:** Indonesia
- **Halaman:** Feedback
- **Fokus:** Menyediakan alur penyampaian masukan dan laporan yang jelas bagi pengunjung.
- **Status sumber:** HTML halaman sudah tersedia, tetapi isi halaman dan implementasi JavaScript saat ini masih kosong.

## Susunan halaman

### A. Header
1. Identitas atau navigasi halaman mengikuti pola halaman NFShark.
2. Tombol kembali dengan teks **Kembali**.
3. Tujuan tombol mengikuti pola navigasi halaman website.
4. navigasi Breadcrumb mengikuti halaman yang di buka sebelumnya misalnya dari rumah/feedback atau FAQ/feedback.

### B. Judul dan pengantar
1. Judul utama: **Masukan dan Laporan**.
2. Penjelasan singkat tentang jenis masukan atau masalah yang dapat dikirimkan bisa pertanyaan dari faq maupun saran atau laporan bug.
3. Teks pengantar final: tanpa text pengantar.

### C. Pilihan jenis masukan
1. Jenis masukan atau laporan: buat menjadi tiga pertanyaan, saran dan laporan, gunakan desain-07 radio dengan posisi horisontal atau mendatar pilihan.
2. Pilihan kategori dan keterangannya: tergantung jenis masukan atau ambil referensi dari feedback branch main.
3. Tentukan apakah formulir menggunakan satu kategori wajib atau pilihan kategori opsional.

### D. Formulir Feedback (pertanyaan)
1. Nama: gunakan input desain-01 text.
2. masalah: gunakan input desain-01 text.
3. Tombol kirim: kirim pertanyaan.

### E. Tujuan dan konfirmasi pengiriman
1. Tujuan data setelah tombol kirim ditekan: **[Tentukan tujuan atau layanan yang digunakan]**.
2. Teks konfirmasi berhasil: **[Diisi pengguna]**.
3. Teks jika pengiriman gagal: **[Diisi pengguna]**.
4. Jelaskan kepada pengunjung apakah data disimpan, dikirim ke layanan eksternal, atau diteruskan melalui kanal lain.
5. Jangan mengklaim formulir berhasil mengirim atau menyimpan data sebelum mekanismenya benar-benar ditentukan dan diuji.

### F. Footer
1. Identitas NFShark.
2. Tautan halaman publik yang relevan.
3. Hak cipta mengikuti pola footer website.

## Catatan desain dan perilaku
- Gunakan pola formulir yang sudah memiliki dasar CSS pada `.feedback-form` di `site/feedback/css/index.css`.
- Gunakan template UI NFShark dan gaya umum dari `site/css/index.css`.
- Utamakan mobile-first, label yang jelas, ukuran input yang nyaman, dan pesan validasi yang mudah dipahami.
- Pertahankan satu stylesheet halaman, yaitu `site/feedback/css/index.css`, dengan stylesheet umum sebagai impor.
- Mekanisme pengiriman belum ditetapkan; jangan menambahkan backend atau layanan eksternal tanpa keputusan pengguna.
- Dokumen ini merupakan rancangan struktur dan perilaku; belum merupakan implementasi HTML/CSS/JavaScript.
