---
title: naoTimes WebUI
---

<logo-banner webui>nao<b>Times</b></logo-banner>

# {{ $frontmatter.title }}

Atur garapan, staf, dan server Showtimes anda langsung dari browser. Dengan _update_ cepat ke bot Discord.

:::info
Akses di sini: [https://panel.naoti.me/](https://panel.naoti.me/)
:::

## Masuk

Satu akun dipakai untuk semua server yang anda pegang. Anda bisa masuk dengan:

- **Discord**, pilih "Masuk dengan Discord". Akunnya dibuat otomatis.
- **Email dan kata sandi**, pilih "Buat akun" terlebih dahulu.
- **_Passkey_**, misalnya sidik jari atau PIN perangkat anda. Email tidak wajib diisi.

:::tip Sudah memakai Showtimes sebelum 2027?
Masuk dengan Discord yang sama, dan semua server serta garapan anda akan langsung muncul. Jika anda membuat akun dengan email atau _passkey_, hubungkan Discord anda di laman Akun.

ID server dan kode rahasia dari `/showui` tidak dipakai lagi.
:::

Di laman **Akun** anda bisa mengganti nama, gambar, email, dan kata sandi, menambah _passkey_, menghubungkan Discord, membuat [kunci API](#kunci-api), atau menghapus akun.

## Mulai memakai

1. [Undang Bot](/invite) ke server Discord anda, supaya kanal dan stafnya bisa dicari.
2. Masuk ke WebUI dengan Discord.
3. Pilih "Tambah peladen", lalu pilih server Discord anda. Hanya pemilik server Discord yang bisa menambahkannya.
4. Buka pengaturan server, lalu isi "Kanal pengumuman" supaya progres garapan diumumkan di sana.
5. Pilih "Tambah proyek", lalu cari judulnya.
6. Buka garapannya, lalu isi stafnya.

Tidak memakai Discord? Pilih "Tambah tanpa Discord". Server Discord bisa dihubungkan nanti dari pengaturan server.

Server juga bisa didaftarkan dari Discord dengan [`/daftar`](/docs/perintah/showtimes/admin#mendaftarkan-server).

## Garapan

### Menambah garapan

Pilih "Tambah proyek", lalu cari judul Inggris, romaji, atau aslinya. Poster, episode, serta tanggal tayangnya diisi otomatis dari sumber berikut:

| Sumber | Untuk |
| --- | --- |
| AniList | Anime, manga, dan novel ringan |
| TMDB | Film |
| VNDB | Novel visual |

Sebelum ditambahkan, anda bisa sekalian:

- Mengubah jumlah episode dan tanggalnya, jika data dari sumbernya kurang tepat.
- Mengisi stafnya, atau menyalinnya dari proyek lain.
- Membuat role Discord untuk garapan tersebut, jika servernya terhubung ke Discord.

#### Film dengan beberapa bagian

Untuk film yang berisi beberapa cerita, pilih cara merilisnya: "Sebagai satu film" atau "Dalam 3 bagian". Setiap bagian bisa diberi nama, serta punya posisi dan tombol rilisnya sendiri. Semua bagian langsung terlihat di daftar proyek dan bisa digarap bersamaan.

### Mencatat progres

- Tekan sebuah posisi untuk menandainya selesai atau belum.
- Pilih "Rilis" saat episodenya sudah rilis. Tautan rilisannya bisa ikut diisi.
- Pilih "Ubah banyak" untuk mengubah beberapa episode sekaligus. Pengumumannya tetap satu pesan.
- Centang "Tanpa pengumuman" jika perubahannya tidak perlu diumumkan di Discord.

Garapan yang belum selesai juga bisa menampilkan perkiraan kapan episode berikutnya rilis.

### Mengubah garapan

- Ubah judul, poster, dan alias.
- Tambah, ubah, atau hapus episode, termasuk judul, tanggal tayang, dan alasan delay.
- Geser tanggal satu episode bersama semua episode setelahnya. Tanggal yang anda ubah sendiri tidak akan tertimpa saat diperbarui dari AniList, TMDB, atau VNDB.
- Ganti staf dengan mencari namanya di server Discord anda, tidak perlu ID. Staf juga bisa disalin dari proyek lain.
- Pilih pengganti untuk satu episode saja, di pengaturan episodenya.
- Tambah posisi kustom, lengkap dengan terjemahan namanya.
- Ubah status garapan menjadi "Berjalan", "Ditunda", atau "Diarsipkan". Garapan yang diarsipkan tidak bisa diubah sampai statusnya diganti lagi.

### Mencari garapan

Saring daftar garapan dengan "Tugasku" untuk melihat yang menunggu anda, atau "Siap rilis" untuk yang semua posisinya sudah selesai.

Tekan `Ctrl` + `K` (atau `⌘` + `K`) di laman mana pun untuk langsung membuka proyek, laman, atau server lain.

## Tugas

Laman **Tugas** mengumpulkan semua yang perlu dikerjakan, dari satu server atau semua server anda:

| Pilihan | Isinya |
| --- | --- |
| Tugasku | Posisi anda yang belum selesai, bisa langsung ditandai dari sini |
| Siap rilis | Episode yang semua posisinya sudah selesai |
| Macet | Episode yang terlambat lebih dari 3 hari, tidak berubah selama 2 minggu, atau punya posisi tanpa staf. Hanya untuk Pengelola ke atas |

Di Discord, gunakan [`/tugas`](/docs/perintah/showtimes/staff#melihat-tugas-anda).

## Kalender

Laman **Kalender** menampilkan jadwal rilis setiap minggu. Anda juga bisa membuka minggu di bulan atau tahun lain.

Pilih "Aplikasi kalender" untuk membuat alamat yang bisa ditambahkan ke aplikasi kalender di ponsel atau komputer anda. Isinya rilisan dari semua server anda dan diperbarui otomatis.

:::warning
Siapa pun yang punya alamat ini bisa melihat kalender anda. Jika terlanjur tersebar, buat alamat baru dan alamat yang lama akan berhenti berfungsi.
:::

## Anggota server

Tambahkan anggota dari pengaturan server, lalu pilih hak aksesnya:

| Hak akses | Bisa apa |
| --- | --- |
| Pemilik | Semuanya, termasuk menghapus server dan menunjuk Admin. Hanya ada satu di setiap server |
| Admin | Mengatur server, anggota, dan FansubRSS, serta melihat [log server](#log-server) |
| Pengelola | Menambah, mengubah, dan menghapus semua garapan, serta mengatur kolaborasi |
| Pengelola proyek | Mengubah garapan yang dipilihkan untuknya |

Setiap hak akses juga bisa melakukan semua yang ada di bawahnya.

Staf tidak perlu menjadi anggota server. Mereka bisa menandai posisinya sendiri, dan QC juga bisa merilis episodenya.

### Log server

Admin bisa membuka laman **Log** untuk melihat siapa mengubah apa dan kapan di servernya, termasuk perubahan lewat Bot. Admin hanya bisa melihat log servernya sendiri.

## Kolaborasi

1. Buka garapannya, pilih "Kolaborasi", lalu cari dan undang server lain.
2. Pengelola server tersebut menerima atau menolak ajakannya di WebUI, tanpa perlu kode.

Setelah diterima, progresnya sama di semua server yang ikut. Jika server tersebut sudah punya garapan yang sama, keduanya digabung.

Kolaborasi juga bisa diatur [lewat Bot](/docs/perintah/showtimes/kolaborasi).

## FansubRSS

Tambah dan atur [FansubRSS](/docs/perintah/fansubrss) dari menu "RSS". Pesan dan embednya bisa dilihat dulu di pratinjau, memakai rilisan terakhir dari umpan anda.

## Status di website anda

Salin "Kode sematan" dari pengaturan server untuk menampilkan progres garapan di website anda. Bahasa, warna, dan temanya bisa dipilih di sana. Penjelasan lengkapnya ada di [Status Proyek di Website](/docs/integrasi/website).

## Kunci API

Buat kunci API di laman Akun untuk mengakses data Showtimes dari program anda sendiri. Pilih hanya izin yang dibutuhkan, dan langsung salin kuncinya karena hanya ditampilkan sekali.

Alamat API-nya adalah `https://api.naoti.me`. Contohnya, untuk melihat proyek anda dengan izin "Lihat proyek":

```sh
curl https://api.naoti.me/graphql \
  -H "Authorization: Token KUNCI_API_ANDA" \
  -H "Content-Type: application/json" \
  -d '{"query": "{ projects(perPage: 5) { nodes { id title } } }"}'
```

Kunci API hanya bisa dipakai dari program atau server anda, tidak langsung dari halaman website.

Cara memakainya, daftar izin, dan contohnya ada di [panduan API](https://github.com/naoTimesdev/showtimes-rs/blob/master/docs/api.md) (bahasa Inggris).

:::warning
Jangan bagikan kunci API anda. Jika terlanjur bocor, hapus kuncinya di laman Akun dan buat yang baru.
:::

## Tampilan dan bahasa

WebUI punya tema terang dan gelap, dan tersedia dalam bahasa Indonesia, Inggris, Jepang, Jawa, Sunda, dan Melayu (Rumi dan Jawi).
