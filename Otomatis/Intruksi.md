# Instruksi Kerja Harian — Direktori Otomatis

## Tujuan
Jalankan pekerjaan repository NFShark secara bertahap berdasarkan daftar tugas di `kerjaan.md`. Instruksi ini menjadi titik awal wajib setiap kali pekerjaan harian dimulai.

## Tingkat pengerjaan
Setiap tugas menggunakan salah satu dari tiga tingkat berikut. Tingkat ini menentukan urutan pemilihan dan kehati-hatian pengerjaan, bukan janji durasi.

| Tingkat | Kriteria | Perlakuan |
|---|---|---|
| **Biasa** | Perubahan kecil, ruang lingkup jelas, risiko rendah, dan tidak mengubah alur utama atau data pelanggan. | Dapat dipilih setelah tugas tingkat Prioritas dan Sedang yang siap dikerjakan. Tetap wajib diuji sesuai perubahan. |
| **Sedang** | Melibatkan beberapa file/halaman, perubahan interaksi atau tampilan lintas perangkat, atau membutuhkan koordinasi beberapa komponen. | Dikerjakan setelah tugas Prioritas yang siap. Periksa dampak lintas halaman dan dependensi sebelum mulai. |
| **Prioritas** | Berkaitan dengan keamanan/privasi, data, ketentuan pelanggan, informasi harga/layanan yang keliru, tautan atau alur pemesanan utama, kerusakan publik, atau penghambat pekerjaan lain. | Didahulukan jika seluruh dependensi dan informasi sudah tersedia. Jika terhambat, catat hambatan dan pilih tugas siap berikutnya sesuai aturan satu tugas. |

### Aturan penentuan tingkat dan pemilihan
- Setiap tugas di `kerjaan.md` wajib mencantumkan satu tingkat: **Biasa**, **Sedang**, atau **Prioritas**.
- Pilih satu tugas siap dengan urutan tingkat **Prioritas → Sedang → Biasa**, kecuali terdapat antrean atau urutan khusus yang secara eksplisit ditetapkan pemilik di `kerjaan.md`; keputusan pemilik tersebut harus diikuti.
- Tugas yang belum memenuhi dependensi, berstatus ditunda, menunggu keputusan pemilik, atau tidak dapat diverifikasi tidak dianggap siap; jangan memaksakan pengerjaannya.
- Tugas berstatus **DITUNDA** tidak boleh dipilih otomatis dan tidak boleh dianggap menghambat tugas lain apabila pemilik secara eksplisit mengizinkan pekerjaan lanjutan tanpa menunggu tugas tersebut.
- Jika pemilik menetapkan urutan khusus (misalnya Tugas A → Tugas B → Tugas C), ikuti urutan itu meskipun tingkat prioritas tugas berikutnya lebih tinggi. Urutan khusus berlaku sampai selesai atau diubah oleh pemilik.
- Jika beberapa tugas dalam tingkat yang sama siap, pilih berdasarkan dependensi, dampak terhadap pelanggan/website, dan urutan antrean. Jangan mengabaikan tugas yang lebih awal tanpa alasan yang dicatat.
- Tingkat dapat diubah hanya jika ruang lingkup atau risiko tugas berubah; catat alasan perubahan pada daftar tugas.
- Tingkat pengerjaan bukan izin untuk memperluas ruang lingkup. Batas satu tugas per hari tetap berlaku.

## Pemisahan pekerjaan harian dan audit mingguan
- Daftar `Otomatis/kerjaan.md` hanya untuk pekerjaan implementasi harian; tetap maksimal satu tugas per hari.
- Audit berkala **Audit Repository NFShark** dijalankan melalui jadwal otomatis mingguan tersendiri, bukan dipilih sebagai tugas harian. Ikuti `Otomatis/Daftar Pemeriksaan Mingguan Audit Repository NFShark.md`.
- Audit mingguan bersifat read-only untuk seluruh repository, dengan pengecualian terbatas: hanya `llms.txt`, `sitemap.txt`, dan `robots.txt` yang boleh disinkronkan jika ditemukan ketidaksesuaian terverifikasi. Tidak boleh mengubah file website atau file lain dalam rangka sinkronisasi.

## Urutan wajib
1. Baca file ini (`Otomatis/Intruksi.md`) sampai selesai.
2. Baca seluruh isi `Otomatis/kerjaan.md`.
3. Periksa bagian **Belum Dikerjakan** dan **Sudah Dikerjakan**.
4. Periksa tingkat pengerjaan dan dependensi setiap tugas. Pilih tepat **satu tugas siap** berdasarkan urutan **Prioritas → Sedang → Biasa**. Ikuti tautan/nama file spesifikasi yang tercantum pada tugas.
5. Baca file spesifikasi yang dirujuk sampai selesai. Jika file tersebut mengarahkan ke file lain, ikuti rujukan itu dan baca seluruh instruksi terkait sebelum mengubah apa pun.
6. Telusuri file website/repository yang relevan untuk memahami kondisi saat ini. Jangan mengasumsikan implementasi belum ada hanya karena dokumen menyebut rancangan; periksa kode terlebih dahulu.
7. Kerjakan hanya ruang lingkup tugas terpilih dan patuhi semua instruksi repository yang relevan. Jangan mengerjakan tugas lain pada hari yang sama.
8. Uji atau verifikasi hasil sesuai jenis perubahan. Jika tugas tidak dapat diselesaikan karena informasi, akses, atau keputusan penting belum tersedia, jangan menebak dan jangan tandai selesai.
9. Setelah berhasil, pindahkan tugas dari **Belum Dikerjakan** ke **Sudah Dikerjakan** di `kerjaan.md`. Tambahkan ringkasan hasil dan tanggal penyelesaian. Catat file yang diubah, dibuat, atau dihapus sesuai aturan dokumentasi repository.
10. Kirim laporan di chat setelah pekerjaan selesai. Laporan harus menyebut tugas, hasil, verifikasi, dan daftar file yang diubah/dibuat/dihapus.

## Pengarsipan dokumen tugas selesai
- Folder arsip resmi: `Otomatis/tugas selesai/`.
- Setiap tugas yang telah selesai dan diverifikasi harus diarsipkan dengan memindahkan dokumen Markdown yang khusus terkait tugas tersebut ke folder ini.
- Jangan memindahkan `Intruksi.md`, `kerjaan.md`, checklist audit mingguan, dokumen kebijakan bersama yang masih menjadi acuan aktif, atau spesifikasi yang masih dirujuk oleh tugas yang belum selesai/ditunda.
- Jika satu dokumen dipakai oleh beberapa tugas atau masih menjadi acuan pekerjaan aktif, biarkan di lokasi semula sampai seluruh tugas yang bergantung padanya selesai; setelah itu arsipkan dan perbarui semua rujukannya.
- Jangan menghapus dokumen saat mengarsipkan. Gunakan pemindahan/rename di Git sehingga riwayat tetap terlacak. Jangan mengarsipkan dokumen hanya karena implementasi sebagian telah dibuat; status tugas harus sudah **Sudah Dikerjakan** dan hasilnya terverifikasi.
- Catat nama dokumen yang dipindahkan pada ringkasan penyelesaian tugas. Jika tidak ada dokumen khusus yang aman dipindahkan, jelaskan alasannya dan jangan memindahkan dokumen bersama.

## Jika tidak ada tugas
Jika bagian **Belum Dikerjakan** kosong:
- Jangan membuat pekerjaan baru sendiri.
- Jangan mengubah file website atau kebijakan.
- Jangan mengulang pekerjaan yang sudah selesai.
- Kirim pesan: **"Pemeriksaan pekerjaan selesai. Tidak ada tugas untuk melakukan perubahan yang diperintahkan di file kerjaan.md. Saya beristirahat."**

## Jika tugas terhambat
- Jangan menandai tugas sebagai selesai.
- Biarkan tugas tetap berada di **Belum Dikerjakan** dan tambahkan catatan hambatan singkat.
- Laporkan hambatan di chat dan sebutkan keputusan/informasi yang benar-benar diperlukan.

## Batasan dan keselamatan
- Satu tugas per hari; jangan mengambil tugas berikutnya setelah menyelesaikan satu tugas.
- Dokumen dalam direktori `Otomatis` adalah spesifikasi pekerjaan. Ikuti dokumen yang dirujuk oleh tugas, termasuk rujukan berantai.
- Jangan mengubah harga, identitas, kontak yang belum ditentukan, kebijakan pelanggan, atau hak/kewajiban pelanggan berdasarkan asumsi.
- Jangan menghapus file atau fitur penting tanpa dasar instruksi yang jelas.
- Pertahankan struktur, gaya, dan pendekatan teknis website yang sudah digunakan.
- Jika ada pertentangan antar dokumen, cari keputusan yang paling baru dan terdokumentasi. Jangan diam-diam menerapkan aturan yang bertentangan; catat konflik dan biarkan tugas tertunda bila dampaknya material.
- Jangan mengklaim perubahan telah dipublikasikan atau deployment berhasil tanpa verifikasi.
- Jangan membuat commit atau mengubah branch selain `main`, kecuali instruksi repository secara eksplisit mengharuskannya.

## Pencatatan
Setiap pekerjaan yang selesai harus dicatat di `kerjaan.md` dengan tanggal dan ringkasan. Laporan chat harus konsisten dengan perubahan aktual pada repository.
