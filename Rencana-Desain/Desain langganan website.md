# Rencana Desain — Halaman Langganan Website

## Metadata
- **Title:** Harga Langganan Website
- **Description:** Tarif dan cakupan langganan pemeliharaan website NFShark untuk paket Ringan, Populer, Premium, dan Custom.
- **Bahasa:** Indonesia
- **Halaman:** Langganan Website
- **Fokus:** Membantu pelanggan memilih paket pemeliharaan, menentukan jumlah bulan perpanjangan, dan mengetahui total biaya.

## Susunan halaman

### A. Header
1. Tombol kembali dengan teks **Kembali**.
2. Tombol mengikuti pola navigasi halaman website.

### B. Judul dan pilihan paket
1. Judul utama: **Langganan Website**.
2. Tampilkan card yang dapat dipilih untuk membandingkan paket:
   - **Ringan** — Rp10.000 per bulan.
   - **Populer** — Rp15.000 per bulan.
   - **Premium** — Rp20.000 per bulan.
   - **Custom** — tarif ditentukan berdasarkan harga dan kesepakatan pesanan website.
3. Setiap card menjelaskan tarif dan cakupan pemeliharaan secara ringkas.
4. Tampilkan kuota permintaan per paket dengan jelas:
   - Ringan: 1 permintaan.
   - Populer: 3 permintaan.
   - Premium: 5 permintaan.
   - Custom: mengikuti kesepakatan.
5. Jelaskan periode kuota secara eksplisit pada antarmuka dan samakan dengan ketentuan resmi langganan.
6. Berikan status visual yang jelas untuk card yang sedang dipilih.

### C. Pemilihan jumlah perpanjangan
Tampilkan card atau panel kalkulasi yang memperlihatkan:
1. **Jenis paket yang dipilih** — mengikuti pilihan pada bagian B.
2. **Jumlah perpanjangan bulan** — kontrol untuk menentukan durasi langganan.
3. **Hasil akhir total harga (Rp)** — dihitung otomatis berdasarkan tarif paket dan jumlah bulan.
4. **tombol pemesanan** - tombol yang mengarahkan ke WhatsApp beserta hasil pemilihan perpanjangan.

Rumus perhitungan:
- Paket Ringan: Rp10.000 × jumlah bulan.
- Paket Populer: Rp15.000 × jumlah bulan.
- Paket Premium: Rp20.000 × jumlah bulan.
- Paket Custom: gunakan tarif yang telah disepakati; jangan menampilkan total otomatis sebelum tarif tersedia.

Pastikan total menggunakan format Rupiah yang mudah dibaca. Perubahan pilihan paket atau jumlah bulan harus langsung memperbarui hasil perhitungan.

### D. Penjelasan kuota dan ketentuan
1. Berikan penjelasan singkat mengenai kuota permintaan pemeliharaan dan tarif Custom.
2. Tambahkan teks dengan label atau garis **border-bottom berwarna merah** sebagai penanda informasi ketentuan.
3. Gunakan teks tautan:
   **lihat selengkapnya di Syarat dan Ketentuan / FAQ**
4. Tautan diarahkan ke bagian langganan website pada halaman Syarat dan Ketentuan atau FAQ yang relevan.
5. Jangan membuat tautan tujuan baru yang belum tersedia. Jika bagian tujuan belum tersedia, tandai sebagai kebutuhan integrasi.

### E. Footer
1. Identitas NFShark.
2. Tautan menuju FAQ.
3. Hak cipta: **© 2026 NFShark**.

## Catatan desain dan perilaku
- Card paket harus dapat dipilih dan memperlihatkan pilihan aktif secara jelas.
- Kalkulator total harus responsif terhadap perubahan paket dan jumlah bulan.
- Untuk paket Custom, tampilkan keterangan bahwa tarif perlu disesuaikan berdasarkan pesanan; hindari mengarang harga.
- Jelaskan cakupan layanan dan batas kuota secara ringkas, dengan akses ke penjelasan lengkap.
- Pastikan teks, kontrol jumlah bulan, dan hasil total nyaman digunakan pada layar ponsel.
- Pertahankan identitas visual NFShark dan konsistensi komponen dengan halaman Harga Paket Website.
- Dokumen ini merupakan rancangan struktur dan perilaku; belum merupakan implementasi HTML/CSS/JavaScript.
