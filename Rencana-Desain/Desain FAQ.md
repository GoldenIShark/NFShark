# Rencana Desain — Halaman FAQ

## Metadata
- **Title:** Halaman FAQ
- **Description:** Jawaban atas pertanyaan umum mengenai layanan NFShark.
- **Bahasa:** Indonesia
- **Halaman:** FAQ
- **Fokus:** Membantu pengunjung menemukan jawaban sebelum menghubungi NFShark.
- **Status sumber:** Struktur HTML sudah tersedia, tetapi isi halaman dan data FAQ pada `site/data/nfshark-ai/informasi/faq.json` masih kosong.

## Susunan halaman

### A. Header
1. Identitas atau navigasi halaman mengikuti pola halaman NFShark.
2. Tombol kembali dengan teks **Kembali**.
3. Tujuan tombol mengikuti pola navigasi halaman website.

### B. Judul dan pengantar
1. Judul utama: **Pertanyaan yang Sering Diajukan** atau judul final yang ditentukan.
2. Deskripsi singkat mengenai fungsi halaman FAQ.
3. Isi pengantar final: **[Diisi pengguna]**.

### C. Daftar pertanyaan dan jawaban
1. Daftar pertanyaan ditampilkan dalam komponen yang dapat dibuka dan ditutup.
2. Setiap item memuat:
   - Pertanyaan: **[Diisi pengguna]**.
   - Jawaban: **[Diisi pengguna]**.
3. Pengelompokan kategori: **[Tentukan apakah diperlukan dan tuliskan nama kategorinya]**.
4. Urutan pertanyaan: **[Diisi pengguna]**.
5. Jangan membuat pertanyaan, jawaban, kebijakan, harga, atau janji layanan yang belum disetujui.

### D. Bantuan lanjutan
1. Teks pengarah jika pengunjung belum menemukan jawaban: **[Diisi pengguna]**.
2. Tautan atau tombol tujuan: **[Tentukan halaman atau kanal kontak]**.
3. Jangan membuat tujuan tautan baru sebelum alamatnya dipastikan.

### E. Footer
1. Identitas NFShark.
2. Tautan halaman publik yang relevan.
3. Hak cipta mengikuti pola footer website.

## Catatan desain dan perilaku
- Gunakan pola accordion yang sudah didukung oleh elemen `details` dan `summary` pada CSS FAQ saat ini.
- Gunakan template UI NFShark dan gaya umum dari `site/css/index.css`.
- Utamakan mobile-first, keterbacaan pertanyaan dan jawaban, serta area sentuh yang nyaman.
- Pertahankan satu stylesheet halaman, yaitu `site/faq/css/index.css`, dengan stylesheet umum sebagai impor.
- Jangan mengarang isi FAQ. Konten final menunggu masukan pengguna.
- Dokumen ini merupakan rancangan struktur dan konten; belum merupakan implementasi HTML/CSS/JavaScript.
