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

Cari judulnya, dan poster, episode, serta tanggal tayangnya diisi otomatis dari sumber berikut:

| Sumber | Untuk |
| --- | --- |
| Anilist | Anime, manga, dan novel ringan |
| TMDB | Film |
| VNDB | Novel visual |

Jika servernya terhubung ke Discord, role untuk garapan tersebut bisa sekalian dibuatkan.

### Mencatat progres

- Tekan sebuah posisi untuk menandainya selesai atau belum.
- Pilih "Rilis" saat episodenya sudah rilis. Tautan rilisannya bisa ikut diisi.
- Pilih "Ubah banyak" untuk mengubah beberapa episode sekaligus.
- Centang "Tanpa pengumuman" jika perubahannya tidak perlu diumumkan di Discord.

Garapan yang belum selesai juga bisa menampilkan perkiraan kapan episode berikutnya rilis.

### Mengubah garapan

- Ubah judul, poster, dan alias.
- Tambah, ubah, atau hapus episode, termasuk judul, tanggal tayang, dan alasan delay.
- Ganti staf dengan mencari namanya di server Discord anda, tidak perlu ID.
- Tambah posisi kustom, lengkap dengan terjemahan namanya.
- Ubah status garapan menjadi "Berjalan", "Ditunda", atau "Diarsipkan". Garapan yang diarsipkan tidak bisa diubah sampai statusnya diganti lagi.

### Mencari garapan

Saring daftar garapan dengan "Tugasku" untuk melihat yang menunggu anda, atau "Siap rilis" untuk yang semua posisinya sudah selesai.

## Anggota server

Tambahkan anggota dari pengaturan server, lalu pilih hak aksesnya:

| Hak akses | Bisa apa |
| --- | --- |
| Pemilik | Semuanya, termasuk menghapus server dan menunjuk Admin. Hanya ada satu di setiap server |
| Admin | Mengatur server, anggota, dan FansubRSS |
| Pengelola | Menambah, mengubah, dan menghapus semua garapan, serta mengatur kolaborasi |
| Pengelola proyek | Mengubah garapan yang dipilihkan untuknya |

Setiap hak akses juga bisa melakukan semua yang ada di bawahnya.

Staf tidak perlu menjadi anggota server. Mereka bisa menandai posisinya sendiri, dan QC juga bisa merilis episodenya.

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

:::warning
Jangan bagikan kunci API anda. Jika terlanjur bocor, hapus kuncinya di laman Akun dan buat yang baru.
:::

## Tampilan dan bahasa

WebUI punya tema terang dan gelap, dan tersedia dalam bahasa Indonesia, Inggris, Jepang, Jawa, Sunda, dan Melayu (Rumi dan Jawi).
