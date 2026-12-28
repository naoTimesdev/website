---
title: FansubDB
---

# {{ $frontmatter.title }}

Hubungkan garapan anda dengan [FansubDB](https://fansubdb.com/) supaya statusnya ikut diperbarui otomatis.

| Perintah | Penjelasan |
| --- | --- |
| `/fsdb fansub pencarian` | Cari Fansub dan ID-nya di FansubDB |
| `/fsdb integrasi fansub_id` | Hubungkan server ini dengan Fansub di FansubDB (Admin) |
| `/fsdb bind judul` | Hubungkan sebuah garapan dengan FansubDB (Admin) |

## Cara menghubungkan

1. Cari ID Fansub anda dengan `/fsdb fansub pencarian:nama fansub`.
2. Jalankan `/fsdb integrasi` dengan ID tersebut.
3. Untuk garapan yang sudah ada, jalankan `/fsdb bind`.
