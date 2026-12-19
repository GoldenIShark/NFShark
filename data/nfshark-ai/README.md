# Data AI NFShark

Direktori ini adalah sumber resmi dokumen publik NFShark yang dibaca oleh bot WhatsApp melalui manifest. Repository bot mengambil manifest dan dokumen dari repository ini saat startup; tidak ada penerbitan data ke repository privat.

## Struktur data

- `layanan/paket-website.json`: snapshot paket yang dibuat dari sumber utama `data/packages.json`.
- `layanan/langganan-website.json`: ringkasan data publik tarif dan ketentuan langganan pemeliharaan.
- `layanan/layanan-lain.json`: data layanan lain.
- `kebijakan/revisi.json`: kebijakan revisi.
- `kebijakan/pembayaran.json`: informasi pembayaran.
- `kebijakan/ketentuan.json`: ketentuan layanan.
- `informasi/tentang-nfshark.json`: informasi umum NFShark.
- `informasi/faq.json`: pertanyaan yang sering diajukan.
- `manifest.json`: daftar dokumen, ukuran byte, checksum SHA-256, versi skema, versi data, dan commit sumber.

## Sumber paket

`data/packages.json` adalah satu-satunya sumber resmi paket website. Workflow mengekspor hanya field `name`, `price`, `estimate`, dan `priceNote` ke `layanan/paket-website.json`. Jangan mengedit snapshot paket secara manual.

Field `priceNote` pada `data/packages.json` digunakan bersama oleh website dan ekspor data AI agar keterangan harga tidak berbeda.

## Data langganan pemeliharaan

`layanan/langganan-website.json` memuat tarif, cakupan, kuota permintaan, dan ketentuan langganan pemeliharaan yang telah diselaraskan dengan sumber kebijakan `Otomatis/KEBIJAKAN LAYANAN PEMELIHARAAN BULANAN NFSHARK.md` serta halaman publik `/langganan/`. Jangan mengedit data ini tanpa memperbarui sumber kebijakan dan halaman publik secara konsisten.

Setelah perubahan Tugas 12 digabungkan ke `main`, jalankan workflow **Generate NFShark AI Manifest** secara manual pada branch `main` agar dokumen langganan masuk ke manifest yang dibaca bot WhatsApp.

## Manifest dan versi sumber

Format manifest mengikuti kontrak yang dibaca bot:

- `commit_sha`: commit yang berisi seluruh dokumen pada daftar `documents`.
- `data_version`: versi data yang diturunkan dari commit sumber.
- `schema_version`: versi struktur manifest.
- `documents`: daftar dokumen dengan `path`, `size` (byte), dan `sha256`.

Path dokumen relatif terhadap direktori `data/nfshark-ai/`. Ukuran dan checksum dihitung otomatis dari byte file yang sebenarnya. Manifest dibuat setelah snapshot paket di-commit agar `commit_sha` menunjuk commit yang benar-benar berisi semua dokumen.

## Menjalankan pembaruan

1. Pastikan data yang akan diterbitkan sudah benar dan tidak mengandung informasi rahasia.
2. Buka tab **Actions** repository `GoldenIShark/NFShark`.
3. Pilih workflow **Generate NFShark AI Manifest**.
4. Klik **Run workflow** pada branch `main`.
5. Workflow menghasilkan snapshot paket, memvalidasi JSON, menghitung ukuran dan SHA-256, membuat manifest, lalu melakukan commit dan push ke branch `main`.

Workflow hanya berjalan manual melalui `workflow_dispatch`. Workflow ini hanya menulis ke repository publik yang sama dan tidak membutuhkan token untuk repository privat.

## Verifikasi publik

Setelah workflow selesai, periksa bahwa URL manifest merespons HTTP 200:

```sh
curl -fsS -o /tmp/nfshark-manifest.json \
  -w 'HTTP %{http_code}\n' \
  https://raw.githubusercontent.com/GoldenIShark/NFShark/main/data/nfshark-ai/manifest.json
```

Periksa isi manifest:

```sh
python -m json.tool /tmp/nfshark-manifest.json
```

Setelah bot dijalankan ulang, periksa `storage/ai/sync.json`. Status yang diharapkan adalah `sync_status: "success"` dan `is_stale: false`. Jika belum berhasil, periksa log startup bot dan pastikan seluruh file diambil dari commit yang tercantum pada `commit_sha`.

## Keamanan

Jangan menambahkan API key, token, kata sandi, kredensial WhatsApp, data pelanggan, log, database operasional, atau file autentikasi ke direktori publik ini. Hanya dokumen data yang memang boleh dibaca publik oleh AI yang boleh dicantumkan dalam manifest.
