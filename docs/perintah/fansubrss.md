---
title: FansubRSS
---

# {{ $frontmatter.title }}

Umumkan rilisan baru dari umpan RSS ke kanal Discord anda. Walaupun namanya **Fansub**RSS, fitur ini bisa dipakai siapa saja.

Semua perintah di sini membutuhkan izin **Manage Server**.

## Mulai cepat

1. Jalankan `/fansubrss aktifkan url:https://fansub.anda/feed` di kanal tujuan.
2. Jalankan `/fansubrss terakhir` untuk melihat hasilnya dengan rilisan terakhir.
3. Ubah tampilannya dengan `/fansubrss pesan` dan `/fansubrss embed`.

## Perintah

Opsi `[feed]` bisa dikosongkan jika anda hanya punya satu RSS.

| Perintah | Penjelasan |
| --- | --- |
| `/fansubrss aktifkan url [kanal]` | Aktifkan FansubRSS. Tanpa `kanal`, kanal saat ini yang dipakai |
| `/fansubrss tambah url [kanal]` | Tambah RSS lain (Premium untuk lebih dari satu) |
| `/fansubrss atur [feed] [url] [kanal]` | Ubah URL atau kanal sebuah RSS |
| `/fansubrss pesan [feed]` | Atur pesan teks untuk setiap rilisan |
| `/fansubrss embed bagian [nilai] [feed]` | Atur embed untuk setiap rilisan |
| `/fansubrss data [feed]` | Lihat data yang bisa dipakai di pesan dan embed |
| `/fansubrss terakhir [feed]` | Lihat contoh hasil dari rilisan terakhir |
| `/fansubrss premium` | Lihat status Premium |
| `/fansubrss deaktivasi` | Nonaktifkan FansubRSS dan **hapus semua RSS** |

## Mengatur pesan dan embed

Tulis nama data di dalam kurung kurawal untuk mengisinya otomatis, contohnya:

```
Rilisan baru: {title}
{link}
```

Setiap RSS punya data yang berbeda, gunakan `/fansubrss data` untuk melihat daftarnya.

Untuk embed, pilih `bagian` yang ingin diubah lalu isi `nilai`. Kosongkan `nilai` untuk menghapus bagian itu. Warna memakai format heksadesimal seperti `#aabbcc`, dan Timestamp diisi `ya` atau `tidak`.

**Contoh**: `/fansubrss embed bagian:Judul nilai:{title}`

## Premium

| | Normal | Premium |
| --- | --- | --- |
| Jumlah RSS | 1 | 3 |
| Interval | 5 menit | 2 menit |
| Bantuan | [Server bantuan](https://discord.gg/7KyYecn) | [`#bantuan-premium`](https://discord.gg/ufdF8M5JxP) |

Lihat halaman [Donasi](/donasi) untuk mendapatkan Premium.
