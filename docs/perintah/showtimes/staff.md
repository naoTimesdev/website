---
title: Staf
---

# {{ $frontmatter.title }}

Anda hanya bisa mengubah posisi yang anda pegang. Admin bisa mengubah semua posisi.

Jika anda menggantikan seseorang di satu episode, anda bisa mengubah posisi tersebut di episode itu saja. [Pengganti dipilih lewat WebUI](/docs/integrasi/naotimesui#mengubah-garapan).

## Melihat tugas anda

> `/tugas`

Menampilkan semua yang menunggu anda di server ini: posisi yang belum selesai, dan episode yang siap anda rilis. Hanya anda yang bisa melihat balasannya.

## Menandakan progres

| Perintah | Penjelasan | Contoh |
| --- | --- | --- |
| `/beres judul posisi [episode]` | Tandakan posisi sudah selesai | `/beres judul:hitoribocchi posisi:Encoder` |
| `/gakjadi judul posisi [episode]` | Batalkan `/beres` | `/gakjadi judul:hitoribocchi posisi:Encoder` |
| `/tandakan judul posisi episode` | Ubah status posisi di episode tertentu, dari belum ke sudah atau sebaliknya | `/tandakan judul:hitoribocchi posisi:Encoder episode:3` |

Tanpa `episode`, yang diubah adalah episode yang sedang digarap. `/beres` dan `/gakjadi` diumumkan ke kanal progres, sedangkan `/tandakan` tidak.

:::tip Film dengan beberapa bagian
Bagian dari sebuah film bisa digarap bersamaan, jadi pilih bagiannya di opsi `episode`.<br />
**Contoh**: `/beres judul:grotesqqque posisi:Encoder episode:3`
:::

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

Perintah ini hanya bisa dipakai oleh Admin dan QC garapan tersebut, termasuk pengganti QC di episodenya.

> `/rilis judul [mode] [jumlah] [tautan] [episode]`

> `/batalrilis judul [mode] [jumlah] [episode]`

| Mode | Yang dirilis | Contoh |
| --- | --- | --- |
| Satu episode (bawaan) | Episode yang sedang digarap | `/rilis judul:kyuuketsuki` |
| Batch | Beberapa episode, sesuai `jumlah` | `/rilis judul:kyuuketsuki mode:Batch jumlah:4` |
| Semua | Semua episode yang tersisa | `/rilis judul:kyuuketsuki mode:Semua` |

`/batalrilis` memakai mode yang sama, tetapi mundur dari episode terakhir yang sudah dirilis.

Untuk satu episode tertentu, isi `episode` tanpa mengisi `mode`. **Contoh**: `/rilis judul:grotesqqque episode:3`

:::tip Menghitung jumlah untuk Batch
Hitungannya dimulai dari episode yang sedang digarap. Jika anda sedang menggarap episode 4 dan ingin merilis sampai episode 7, tulis `jumlah:4` (episode 4, 5, 6, dan 7).
:::

### Tautan rilisan

Isi opsi `tautan` di `/rilis` untuk menyertakan tautan rilisannya.

**Contoh**: `/rilis judul:kyuuketsuki tautan:https://fansub.anda/kyuuketsuki-04`
