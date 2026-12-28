---
title: Staf
---

# {{ $frontmatter.title }}

Anda hanya bisa mengubah posisi yang anda pegang. Admin bisa mengubah semua posisi.

## Menandakan progres

| Perintah | Penjelasan | Contoh |
| --- | --- | --- |
| `/beres judul posisi` | Tandakan posisi sudah selesai di episode yang sedang digarap | `/beres judul:hitoribocchi posisi:Encoder` |
| `/gakjadi judul posisi` | Batalkan `/beres` | `/gakjadi judul:hitoribocchi posisi:Encoder` |
| `/tandakan judul posisi episode` | Ubah status posisi di episode tertentu, dari belum ke sudah atau sebaliknya | `/tandakan judul:hitoribocchi posisi:Encoder episode:3` |

`/beres` dan `/gakjadi` diumumkan ke kanal progres, sedangkan `/tandakan` tidak.

Pilih `posisi` dari daftar yang muncul:

| Kode | Posisi |
| --- | --- |
| `TL` | Translator |
| `TLC` | Translation Checker |
| `ENC` | Encoder |
| `ED` | Editor |
| `TM` | Timer |
| `TS` | Typesetter |
| `QC` | Quality Checker |

Garapan anda juga bisa punya [posisi kustom](/docs/perintah/showtimes/admin#posisi-kustom).

## Merilis episode

Perintah ini hanya bisa dipakai oleh Admin dan QC garapan tersebut.

> `/rilis judul [mode] [jumlah] [tautan]`

> `/batalrilis judul [mode] [jumlah]`

| Mode | Yang dirilis | Contoh |
| --- | --- | --- |
| Satu episode (bawaan) | Episode yang sedang digarap | `/rilis judul:kyuuketsuki` |
| Batch | Beberapa episode, sesuai `jumlah` | `/rilis judul:kyuuketsuki mode:Batch jumlah:4` |
| Semua | Semua episode yang tersisa | `/rilis judul:kyuuketsuki mode:Semua` |

`/batalrilis` memakai mode yang sama, tetapi mundur dari episode terakhir yang sudah dirilis.

:::tip Menghitung jumlah untuk Batch
Hitungannya dimulai dari episode yang sedang digarap. Jika anda sedang menggarap episode 4 dan ingin merilis sampai episode 7, tulis `jumlah:4` (episode 4, 5, 6, dan 7).
:::

### Tautan rilisan

Isi opsi `tautan` di `/rilis` untuk menyertakan tautan rilisannya.

**Contoh**: `/rilis judul:kyuuketsuki tautan:https://fansub.anda/kyuuketsuki-04`
