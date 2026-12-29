---
title: Administrasi
---

# {{ $frontmatter.title }}

Perintah di halaman ini hanya untuk Admin Showtimes di server anda. Daftar Admin diatur lewat [naoTimes WebUI](/docs/integrasi/naotimesui).

## Mendaftarkan server

Server bisa didaftarkan oleh pemiliknya, langsung dari Discord atau lewat [naoTimes WebUI](/docs/integrasi/naotimesui#mulai-memakai).

> `/daftar [kanal]`

`kanal` adalah kanal untuk mengumumkan progres garapan. Jalankan lagi perintahnya untuk mengganti kanal tersebut.

Jika anda sudah membuat server di WebUI tanpa Discord, hubungkan Discord anda dari sana dan jangan pakai `/daftar`.

## Menambah garapan

> `/tambahutang anilist_id [jumlah_episode] [role] [buat_role_otomatis] [tl] [tlc] [enc] [ed] [tm] [ts] [qc]`

- `anilist_id`: ID anime di AniList, bisa dilihat dengan `/anime anime`.
- `jumlah_episode`: isi hanya jika AniList belum punya jumlah episodenya.
- `role`: role Discord untuk garapan ini. Aktifkan `buat_role_otomatis` jika ingin dibuatkan Bot.
- `tl` sampai `qc`: staf yang memegang setiap posisi.

**Contoh**: `/tambahutang anilist_id:1 buat_role_otomatis:True tl:@N4O qc:@N4O`

Jika filmnya berisi beberapa bagian, Bot akan bertanya apakah filmnya digarap per bagian atau dirilis sekaligus sebagai satu film.

Manga, novel, novel visual, dan film dari TMDB ditambahkan lewat [naoTimes WebUI](/docs/integrasi/naotimesui#menambah-garapan).

## Delay

| Perintah | Penjelasan |
| --- | --- |
| `/delay judul alasan [episode]` | Tambah alasan delay di episode yang sedang digarap, atau `episode` yang anda pilih |
| `/hapusdelay judul [episode]` | Hapus alasan delay |

Kedua perintah ini juga bisa dipakai oleh QC garapan tersebut.

## Mengubah garapan

| Perintah | Penjelasan |
| --- | --- |
| `/ubahdata staff list judul` | Lihat staf di setiap posisi |
| `/ubahdata staff set judul posisi orang` | Ganti orang yang memegang sebuah posisi |
| `/ubahdata episode tambah judul jumlah` | Tambah episode |
| `/ubahdata episode hapus judul rentang` | Hapus episode, misalnya `4` atau `4-6` |
| `/ubahdata rolediscord judul [role] [buat_otomatis]` | Ganti role Discord garapan |
| `/ubahdata drop judul` | Hapus garapan |

:::danger Drop tidak bisa dibatalkan
`/ubahdata drop` menghapus garapan beserta semua progresnya untuk selamanya.
:::

## Posisi kustom

Tambahkan posisi di luar tujuh posisi bawaan, misalnya Song Styling atau Insert Song TL. Satu garapan bisa punya maksimal 5 posisi kustom.

| Perintah | Penjelasan |
| --- | --- |
| `/ubahdata role list judul` | Lihat semua posisi |
| `/ubahdata role tambah judul kode nama` | Tambah posisi. `kode` maksimal 10 huruf tanpa spasi |
| `/ubahdata role hapus judul kode` | Hapus posisi |

**Contoh**: `/ubahdata role tambah judul:kyuuketsuki kode:KFX nama:Song Styling`
