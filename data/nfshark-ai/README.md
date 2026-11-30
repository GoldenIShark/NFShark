# Data AI NFShark

Direktori ini menyimpan data publik NFShark yang akan diterbitkan ke repository privat `GoldenIShark/NFShark-WhatsApp` melalui GitHub Actions.

## Struktur

- `layanan/langganan-website.json`: informasi layanan langganan.
- `layanan/layanan-lain.json`: layanan lain yang tersedia.
- `kebijakan/revisi.json`: kebijakan revisi.
- `kebijakan/pembayaran.json`: informasi pembayaran.
- `kebijakan/ketentuan.json`: ketentuan layanan.
- `informasi/tentang-nfshark.json`: informasi umum NFShark.
- `informasi/faq.json`: pertanyaan yang sering diajukan.
- `layanan/paket-website.json`: dibuat otomatis dari sumber utama `data/packages.json` saat workflow dijalankan.
- `manifest.json`: dibuat otomatis saat penerbitan, berisi versi sumber dan checksum berkas.

## Aturan data

1. Gunakan JSON UTF-8 yang valid.
2. Jangan masukkan token, API key, kata sandi, data pelanggan, log, atau data autentikasi.
3. Gunakan array kosong jika suatu kategori belum memiliki data. Jangan mengisi informasi yang belum dipastikan.
4. `data/packages.json` adalah sumber utama paket website. Jangan membuat salinan manual di direktori ini.
5. Jalankan workflow **Update Bot Data** setelah perubahan data yang ingin diterbitkan ke repository bot.

Workflow hanya berjalan melalui pemicu manual (`workflow_dispatch`) dan memperbarui direktori `data/nfshark-ai/` pada repository bot.

## Menyiapkan GitHub Actions

Sebelum workflow pertama kali dijalankan:

1. Buat fine-grained personal access token yang hanya memiliki akses ke repository `GoldenIShark/NFShark-WhatsApp`.
2. Berikan izin **Contents: Read and write** pada repository bot tersebut.
3. Buka Settings → Secrets and variables → Actions pada repository `GoldenIShark/NFShark`.
4. Tambahkan repository secret bernama `NFSHARK_BOT_SYNC_TOKEN` dengan nilai token tersebut.
5. Buka Actions → **Update Bot Data** → Run workflow, lalu jalankan dari branch `main`.

Token hanya digunakan oleh workflow untuk membaca dan memperbarui repository bot privat. Jangan menaruh token di file repository.
