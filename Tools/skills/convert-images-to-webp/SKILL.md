# Convert Images to WebP

## Kapan digunakan

Gunakan skill ini saat menyiapkan atau memelihara aset gambar website di dalam `portofolio/`, terutama ketika menambahkan gambar baru atau mengaudit aset yang sudah ada.

## Folder yang diperiksa

Periksa hanya folder aset milik website yang sedang dikerjakan:

```text
portofolio/<kategori>/<website>/assets/
```

Jika website berada langsung di kategori, gunakan:

```text
portofolio/<kategori>/assets/
```

Jangan memakai atau mengubah aset website utama di `assets/` kecuali diminta secara khusus.

## Format yang boleh dikonversi

- Konversi gambar raster statis seperti `.jpg`, `.jpeg`, `.png`, dan `.bmp` jika WebP sesuai dengan kebutuhan visual.
- Jangan mengonversi SVG secara otomatis karena SVG adalah format vector.
- Jangan mengubah GIF animasi menjadi WebP statis jika animasinya digunakan. Pertahankan GIF animasi atau pilih solusi yang tetap mempertahankan perilaku tersebut.
- Jangan mengubah favicon atau ikon yang memerlukan format khusus tanpa alasan yang jelas.

## Menentukan apakah konversi diperlukan

1. Identifikasi gambar raster non-WebP di folder aset website.
2. Periksa apakah gambar benar-benar digunakan oleh HTML, CSS, atau JavaScript.
3. Bandingkan kualitas visual dan ukuran hasil WebP dengan file sumber.
4. Konversi hanya bila hasilnya tetap sesuai kebutuhan visual dan memberi ukuran file yang lebih efisien.
5. Jangan mengonversi file yang tidak cocok, tidak digunakan, atau berisiko kehilangan fungsi penting.

## Aturan nama file

Pertahankan nama dasar file jika memungkinkan, misalnya `hero.jpg` menjadi `hero.webp`. Simpan hasil di folder aset yang sama dan pertahankan struktur subfolder seperti `assets/images/` atau `assets/images/gallery/`.

## Prosedur aman

1. Buat versi WebP terlebih dahulu dengan alat konversi yang tersedia dan telah diperiksa.
2. Pastikan file WebP berhasil dibuat, dapat dibaca, dan kualitasnya memadai.
3. Perbarui referensi di HTML, CSS, dan JavaScript agar menggunakan path relatif yang benar.
4. Cari ulang referensi file lama dan pastikan tidak ada referensi aktif yang tertinggal.
5. Jangan menghapus file asli sebelum versi WebP berhasil dibuat dan semua referensi sudah dipindahkan.
6. Setelah validasi berhasil, file asli yang sudah tidak digunakan boleh dihapus bila sesuai kebutuhan proyek.

## Tool pembantu

Repository saat ini tidak menyimpan skrip `convert_to_webp.py`. Jangan menjalankan contoh perintah atau mengasumsikan skrip tersebut tersedia. Jika alat konversi ditambahkan pada masa mendatang, dokumentasikan lokasi, dependensi, opsi, dan cara verifikasinya di sini.

## Validasi setelah konversi

- Periksa path gambar pada HTML, CSS, dan JavaScript dari root website yang bersangkutan.
- Pastikan tidak ada broken image dan setiap target file benar-benar ada.
- Pastikan website tetap dapat dibuka dari direktori website dengan path relatifnya.
- Periksa console untuk error JavaScript dan uji tampilan responsif pada desktop serta HP.
- Prioritaskan kualitas visual, ukuran file, dan performa loading.
