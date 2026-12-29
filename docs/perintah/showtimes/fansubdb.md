---
title: FansubDB
---

# {{ $frontmatter.title }}

Hubungkan garapan anda dengan [FansubDB](https://db.silveryasha.id/) supaya statusnya ikut diperbarui otomatis.

:::warning Sementara tidak tersedia
FansubDB sudah pindah ke situs baru dengan API yang berbeda, jadi perintah di laman ini dan pembaruan status otomatis belum bisa dipakai. Fitur Showtimes lainnya tetap berjalan seperti biasa.
:::

| Perintah | Penjelasan |
| --- | --- |
| `/fsdb fansub pencarian` | Cari Fansub dan ID-nya di FansubDB |
| `/fsdb integrasi fansub_id` | Hubungkan server ini dengan Fansub di FansubDB (Admin) |
| `/fsdb bind judul` | Hubungkan sebuah garapan dengan FansubDB (Admin) |

## Cara menghubungkan

1. Cari ID Fansub anda dengan `/fsdb fansub pencarian:nama fansub`.
2. Jalankan `/fsdb integrasi` dengan ID tersebut.
3. Untuk garapan yang sudah ada, jalankan `/fsdb bind`.
