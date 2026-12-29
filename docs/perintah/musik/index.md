---
title: Pemutar Musik
---

# {{ $frontmatter.title }}

Putar musik di kanal suara. Semua perintah di sini hanya bisa dipakai di dalam server.

Masuk ke kanal suara, lalu jalankan `/musik play query:judul lagu`. Anda bisa mengisi `query` dengan kata kunci atau tautan, misalnya dari YouTube, SoundCloud, atau Spotify.

## Pemutaran

| Perintah | Penjelasan |
| --- | --- |
| `/musik join [kanal]` | Panggil Bot ke kanal suara |
| `/musik play query` | Putar lagu atau masukkan ke antrean |
| `/musik nowplaying` | Lihat lagu yang sedang diputar |
| `/musik lirik [kueri]` | Lihat lirik lagu yang sedang diputar, atau cari lirik lain |
| `/musik skip` | Lewati lagu yang sedang diputar |
| `/musik jeda` | Jeda pemutar musik |
| `/musik lanjut` | Lanjutkan pemutar musik |
| `/musik stop` | Hentikan musik dan kosongkan antrean |
| `/musik leave` | Keluarkan Bot dari kanal suara |
| `/musik volume [volume]` | Lihat atau atur volume (1–100) |
| `/musik repeat [mode]` | Lihat atau atur mode ulang: Mati, Satu lagu, atau Semua lagu |
| `/musik delegasi member` | Serahkan peran DJ ke orang lain |
| `/musik info` | Lihat informasi pemutar musik |

## Antrean

| Perintah | Penjelasan |
| --- | --- |
| `/musik queue list` | Lihat antrean |
| `/musik queue remove posisi` | Hapus lagu dari antrean |
| `/musik queue move dari ke` | Pindahkan posisi lagu di antrean |
| `/musik queue clear` | Kosongkan antrean |

## Siapa yang bisa mengatur?

Beberapa perintah, seperti `/musik stop` dan mengubah volume, hanya bisa dipakai oleh DJ atau orang dengan izin **Manage Server** atau **Manage Channels**.

`/musik skip` langsung melewati lagu jika dipakai oleh mereka atau orang yang meminta lagunya. Selain itu, Bot akan membuka voting dengan orang di kanal suara yang sama.
