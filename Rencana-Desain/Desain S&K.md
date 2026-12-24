# Rencana Desain — Halaman Syarat dan Ketentuan

## Metadata
- **Title:** Halaman Syarat dan Ketentuan
- **Description:** Ketentuan layanan pembuatan website NFShark.
- **Bahasa:** Indonesia
- **Halaman:** Syarat dan Ketentuan (S&K)
- **Fokus:** Membantu pelanggan membaca, menelusuri, dan memahami ketentuan layanan NFShark.
- **Sumber isi resmi:** `site/syarat-dan-ketentuan/persetujuan.md`
- **Status sumber:** Isi S&K sudah tersedia dalam Markdown dan dirender ke halaman HTML melalui proses build.

## Susunan halaman

### A. Header
1. Identitas atau navigasi halaman mengikuti pola halaman NFShark.
2. Tombol kembali dengan teks **Kembali**.
3. Tujuan tombol mengikuti pola navigasi halaman website.
4. navigasi Breadcrumb seperti rencana halaman faq dan feedback

### B. Judul dan informasi dokumen
1. Judul utama: **Syarat dan Ketentuan Layanan NFShark**.
2. Tampilkan alamat website.
3. Tampilkan tanggal berlaku ketentuan dasar.
4. Tampilkan tanggal terakhir diperbarui.
5. Tampilkan tautan menuju daftar perubahan S&K apabila alamat tujuan telah diverifikasi.
7. Jangan mengubah tanggal atau isi ketentuan tanpa memperbarui sumber Markdown resmi.

### C. Navigasi isi dokumen
1. Sediakan daftar isi yang mengarah ke bagian terkait.
2. Gunakan judul dan urutan bagian sesuai dokumen sumber.
3. Daftar isi harus tetap mudah digunakan pada layar ponsel.
4. Tentukan apakah daftar isi selalu terlihat, dapat dibuka-tutup, atau ditempatkan di awal dokumen: dapat di buka-tutup.

### D. Isi Syarat dan Ketentuan
Tampilkan seluruh bagian berikut secara berurutan dan pertahankan isi dari sumber resmi:

1. Ketentuan Umum
2. Ruang Lingkup Pengerjaan
3. Informasi dan Materi dari Pelanggan
4. Harga dan Biaya Tambahan
5. Pembayaran dan Tahapan Pengerjaan
6. Pembatalan Pesanan dan Pengembalian Dana
7. Revisi dan Perubahan Pekerjaan
8. Waktu Pengerjaan dan Konfirmasi Pelanggan
9. Hak Cipta dan Kepemilikan Website
10. Lisensi Font, Gambar, Ikon, dan Aset Pihak Ketiga
11. Publikasi Website sebagai Portofolio NFShark
12. Gangguan Layanan Eksternal
13. Persetujuan Perubahan Harga dan Ruang Lingkup
14. Masa Pemeliharaan Setelah Penyerahan
15. Penghentian Langganan Pemeliharaan Bulanan
16. Tidak Ada Konfirmasi dari Pelanggan
17. Penggunaan Informasi Brief Pelanggan
18. Perlindungan Data dan Informasi Rahasia
19. Penggunaan Website untuk Aktivitas Ilegal
20. Batas Tanggung Jawab NFShark
21. Pengalihan Pesanan
22. Penghentian Proyek oleh NFShark
23. Keadaan Kahar (*Force Majeure*)
24. Perubahan Syarat dan Ketentuan
25. Persetujuan Pelanggan
26. Penyelesaian Perselisihan
27. Hukum yang Berlaku
28. Bahasa Resmi
29. Komunikasi dan Pemberitahuan Resmi
30. Bukti Pembayaran
31. Kredit dan Identitas NFShark
32. Ketentuan Penutup

### E. Riwayat perubahan
1. Tampilkan informasi perubahan sesuai data tanggal publikasi dan tanggal efektif yang tersedia pada sumber.
2. Tautkan ke halaman daftar perubahan hanya jika rute tujuan telah tersedia dan diverifikasi.
3. Jangan membuat ringkasan perubahan yang mengubah makna ketentuan.
4. tempatkan riwayat perubahan di bagian bawah setelah dokumen/syarat dan ketentuan.

### F. Footer
1. Identitas NFShark.
2. Tautan halaman publik yang relevan.
3. Hak cipta mengikuti pola footer website.

## Catatan desain dan perilaku
- Pertahankan isi, nomor, urutan, dan makna 32 bagian S&K dari `site/syarat-dan-ketentuan/persetujuan.md`.
- Jangan menulis ulang atau mengubah isi hukum sebagai bagian dari pekerjaan desain.
- Gunakan tampilan dokumen editorial yang nyaman dibaca, dengan lebar teks terukur, hierarki judul yang jelas, jarak antarbagian, dan daftar isi yang mudah dijangkau.
- Gunakan template UI NFShark dan gaya umum dari `site/css/index.css`; stylesheet halaman tetap `site/syarat-dan-ketentuan/css/index.css`.
- Pertahankan mekanisme build yang merender Markdown ke dalam penanda `AGREEMENT_CONTENT`; jangan menghapus atau mengganti alur sumber Markdown tanpa persetujuan.
- Dokumen ini merupakan rancangan struktur dan tampilan; bukan perubahan isi S&K atau implementasi HTML/CSS/JavaScript.
