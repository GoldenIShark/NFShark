# KEBIJAKAN PENGEMBALIAN DANA (REFUND) NFSHARK

## 1. Kondisi pengajuan refund

Pelanggan dapat mengajukan pengembalian dana dalam kondisi berikut:

- Pelanggan membatalkan proses pembuatan website.
- Website yang dikerjakan tidak sesuai dengan kesepakatan.

Jika website tidak sesuai kesepakatan, pelanggan memiliki dua pilihan:
1. Meminta revisi terlebih dahulu.
2. Langsung mengajukan refund tanpa harus melalui proses revisi.

## 2. Dasar perhitungan refund

Pengembalian dana dihitung dari total dana yang telah diterima NFShark (D) dan persentase progres pengerjaan yang benar-benar telah diselesaikan (P). Progres dinyatakan dalam angka persen dari 0 sampai 100.

## 3. Rumus final pengembalian dana

Jika P ≥ 50%:

**Refund = D × (1 − P/100) + D × 6%**

Jika P < 50%:

**Refund = D × (1 − P/100)**

Keterangan:
- Refund = dana yang dikembalikan kepada pelanggan.
- D = total dana yang telah diterima NFShark.
- P = persentase progres pengerjaan dalam persen (0–100).
- Tambahan 6% hanya diberikan jika progres mencapai atau melebihi 50%, dan dihitung dari seluruh dana masuk (D), bukan dari sisa dana.
- Pada progres 0%, rumus menghasilkan pengembalian dana penuh.
- Pada progres 100%, pengembalian dana sebesar 6% dari dana masuk.

Rumus spreadsheet (D pada A1 dan P sebagai angka persen pada B1):

`=IF(B1>=50,A1*(1-B1/100)+A1*6%,A1*(1-B1/100))`

## 4. Tahapan pengerjaan dan persentase progres

Tahap 01 — Diskusi
- Progres tambahan: 5%.
- Akumulasi progres: 5%.

Tahap 02 — Pratinjau Awal
- Progres tambahan: 35%.
- Akumulasi progres: 40%.

Tahap 03 — Finalisasi dan Penyerahan
- Finalisasi desain: 20% (akumulasi 60%).
- Pengembangan teknis: 20% (akumulasi 80%).
- Pengujian dan pemeriksaan: 10% (akumulasi 90%).
- Penyerahan website: 10% (akumulasi 100%).

Persentase progres harus mencerminkan pekerjaan yang benar-benar telah dilakukan. Tahapan tersebut menjadi acuan akumulasi; jika pekerjaan aktual belum menyelesaikan suatu subproses, progres tidak boleh dicatat seolah-olah sudah selesai.

## 5. Simulasi pengembalian dana

Contoh dana masuk: Rp300.000.

| Progres | Perhitungan | Dana kembali |
|---:|---|---:|
| 0% | 300.000 × (1 − 0/100) | Rp300.000 |
| 5% | 300.000 × (1 − 5/100) | Rp285.000 |
| 30% | 300.000 × (1 − 30/100) | Rp210.000 |
| 40% | 300.000 × (1 − 40/100) | Rp180.000 |
| 50% | 300.000 × (1 − 50/100) + 18.000 | Rp168.000 |
| 60% | 300.000 × (1 − 60/100) + 18.000 | Rp138.000 |
| 80% | 300.000 × (1 − 80/100) + 18.000 | Rp78.000 |
| 90% | 300.000 × (1 − 90/100) + 18.000 | Rp48.000 |
| 100% | 300.000 × (1 − 100/100) + 18.000 | Rp18.000 |

## 6. Ketentuan kompensasi

- Pada progres di bawah 50%, tidak ada tambahan kompensasi; refund dihitung dari sisa persentase dana berdasarkan progres.
- Pada progres 50% atau lebih, tambahan 6% dari total dana masuk diberikan sebagai bagian dari refund.
- Tambahan 6% tetap diberikan meskipun progres telah mencapai 100%.

## 7. Waktu pengembalian dana

Proses pengembalian dana ditargetkan berlangsung kurang lebih 1 hari.

## 8. Catatan

NFShark memberikan penjelasan dasar perhitungan refund kepada pelanggan. Rumus ini menggunakan dana masuk dan progres sebagai variabel perhitungan; jangan menambahkan potongan, biaya, atau kompensasi lain di luar rumus tanpa keputusan dan kesepakatan yang berlaku.
