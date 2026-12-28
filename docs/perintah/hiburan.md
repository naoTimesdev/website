---
title: Hiburan
---

# {{ $frontmatter.title }}

## Tanya bot

| Perintah | Penjelasan | Contoh |
| --- | --- | --- |
| `/hiburan 8ball pertanyaan` | Tanya bola delapan | `/hiburan 8ball pertanyaan:Apakah saya pintar?` |
| `/hiburan kerang pertanyaan` | Tanya kerang ajaib | `/hiburan kerang pertanyaan:Apakah saya wibu?` |
| `/hiburan agama [tentang]` | Tanya agama seseorang atau sesuatu | `/hiburan agama tentang:N4O` |
| `/hiburan ras [tentang]` | Tanya ras seseorang atau sesuatu | `/hiburan ras tentang:N4O` |

## Acak

| Perintah | Penjelasan | Contoh |
| --- | --- | --- |
| `/hiburan pilih pilihan` | Pilih salah satu, pisahkan pilihan dengan koma | `/hiburan pilih pilihan:makan, tidur, ngoding` |
| `/hiburan dadu jenis` | Lempar dadu | `/hiburan dadu jenis:3d6` |
| `/hiburan kocok dari [sampai]` | Ambil angka acak. Tanpa `sampai`, angkanya dimulai dari 1 | `/hiburan kocok dari:10 sampai:50` |

## Iseng

| Perintah | Penjelasan |
| --- | --- |
| `/hiburan f [pesan]` | Press F to pay respects |
| `/hiburan santet target` | Kirim santet ke seseorang |
| `/hiburan crot [orang]` | Crot |
| `/hiburan kontol [orang]` | Ukur panjang kontol seseorang |

:::warning Hati-hati dengan santet
Jika anda dan Bot punya izin **Kick Members**, ada kemungkinan 10% targetnya benar-benar ditendang dari server.
:::

## Imageboard

> `/hiburan booru engine [tags] [acak] [aman]`

Cari gambar di Danbooru, Konachan, e621, atau Gelbooru.

- `tags`: tag yang dicari, dipisah dengan spasi.
- `acak`: ambil gambar secara acak.
- `aman`: hanya tampilkan gambar yang aman, bawaannya aktif. Hanya bisa dimatikan di kanal NSFW.

**Contoh**: `/hiburan booru engine:Danbooru tags:hitori_bocchi acak:True`
