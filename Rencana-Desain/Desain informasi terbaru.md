# Rencana Desain — Halaman Informasi Terbaru

## Metadata
- **Title:** Halaman Informasi Terbaru
- **Description:** Informasi dan pembaruan terbaru mengenai layanan, kebijakan, dan website NFShark.
- **Bahasa:** Indonesia
- **Halaman:** Informasi Terbaru
- **Fokus:** Menyajikan pengumuman dan pembaruan NFShark agar pengunjung dapat mengetahui informasi terbaru.
- **Status sumber:** File HTML halaman sudah tersedia, tetapi isi halaman dan sumber data daftar informasi belum ditetapkan pada halaman ini.

## Susunan halaman

### A. Header
1. Identitas atau navigasi halaman mengikuti pola halaman NFShark.
2. Tombol kembali dengan teks **Kembali**.
3. Tujuan tombol mengikuti pola navigasi halaman website.
4. navigasi seperti pada halaman desain rencana faq dan feedback.

### B. Judul dan pengantar
1. Judul utama: **Informasi Terbaru**.
2. Deskripsi singkat mengenai jenis informasi yang ditampilkan.
3. Teks pengantar final: tidak ada.

### C. Daftar informasi dan pembaruan
Tentukan susunan setiap item informasi:
1. Tanggal publikasi: dd/mm/yyyy.
2. Kategori informasi: buat beberapa kategori postingan informasi.
3. Judul informasi: judul informasi tergantung isi postingan.
4. Ringkasan: ringkasan deskripsi tentang postingan informasi.
5. Isi lengkap atau tautan detail: buat tombol selengkapnya.
6. Penanda informasi terbaru atau penting: label kategori informasi.
7. Urutan daftar: urutan postingan informasi yang terbaru yang paling atas.

### D. Navigasi daftar
1. Batas jumlah informasi yang ditampilkan: 13 postingan.
2. Mekanisme untuk melihat informasi lainnya: menggunakan pagination.
3. Pencarian atau filter kategori: buat input pencarian di bagian atas content setelah header.
4. Tampilan ketika belum ada informasi: kosong.

### E. Sumber dan pengelolaan konten
1. Lokasi atau format sumber data: buat file atau direktori di dalam root direktori informasi, buat 2 hal, direktori asset untuk file penyimpanan gambar atau lainnya untuk postingan dan gunakan sql atau file lain sebagai data penyimpanan postingan informasi.
2. Cara menambahkan informasi baru: ketika owner atau aku memerintahkan membuat postingan.
3. Pastikan tanggal, kategori, judul, ringkasan, dan isi yang tampil berasal dari sumber data yang sama.
4. Jangan menampilkan informasi contoh sebagai pengumuman nyata.

### F. Footer
1. Identitas NFShark.
2. Tautan halaman publik yang relevan.
3. Hak cipta mengikuti pola footer website.

## Catatan desain dan perilaku
- Gunakan gaya editorial dan komponen daftar atau kartu dari template UI NFShark.
- Gunakan gaya umum dari `site/css/index.css` dan pertahankan satu stylesheet halaman sesuai struktur proyek.
- Utamakan mobile-first, keterbacaan tanggal dan judul, serta pembedaan visual antara kategori dan isi.
- Jangan membuat tanggal, pengumuman, kategori, atau isi informasi fiktif.
- Bentuk sumber data dan fitur pencarian/filter menunggu keputusan pengguna.
- Dokumen ini merupakan rancangan struktur dan perilaku; belum merupakan implementasi HTML/CSS/JavaScript.
