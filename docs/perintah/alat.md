---
title: Alat Bantu
---

# {{ $frontmatter.title }}

| Perintah | Penjelasan | Contoh |
| --- | --- | --- |
| `/alat kalkulator teks` | Hitung ekspresi matematika | `/alat kalkulator teks:24 + 7 * 8` |
| `/alat wolfram query` | Tanya WolframAlpha | `/alat wolfram query:x + 2 = 4` |
| `/alat cuaca lokasi` | Lihat cuaca sebuah lokasi | `/alat cuaca lokasi:Jakarta` |
| `/alat kurs dari ke [jumlah]` | Konversi mata uang | `/alat kurs dari:usd ke:idr jumlah:49.9` |
| `/alat ingatkan reminder [timeout]` | Buat pengingat | `/alat ingatkan reminder:Makan timeout:30m` |
| `/alat bigemote emote` | Perbesar emote kustom | `/alat bigemote emote::nama_emote:` |
| `/alat emotesteal emote` | Salin emote dari server lain ke server ini | `/alat emotesteal emote::nama_emote:` |

## Kurs mata uang

Isi `dari` dan `ke` dengan kode mata uang tiga huruf dari [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217), atau kode mata uang kripto seperti `btc`. Jika `jumlah` dikosongkan, nilainya dianggap `1`.

## Pengingat

`timeout` memakai [Time String Format](/docs/referensi/timestring), bawaannya `5m` (5 menit). Bot akan me-_mention_ anda di kanal yang sama saat waktunya tiba.

## Salin emote

Anda membutuhkan izin **Manage Expressions** untuk memakai `/alat emotesteal`, dan Bot membutuhkan izin **Create Expressions**.
