---
title: Introduksi
---

# Selfhost - {{ $frontmatter.title }}

Anda bisa menjalankan naoTimes di server anda sendiri. Untuk kebanyakan Fansub, cukup [undang Bot](/invite) dan pakai [naoTimes WebUI](/docs/integrasi/naotimesui) yang sudah kami sediakan.

:::info
Panduan ini untuk versi baru, setelah [migrasi Januari 2027](/blog/2026-12-28-migrasi).
:::

## Bagian-bagiannya

| Bagian | Gunanya | Membutuhkan |
| --- | --- | --- |
| [Showtimes API](https://github.com/naoTimesdev/showtimes-rs) | Menyimpan semua data Showtimes dan mengambil FansubRSS | PostgreSQL dan Valkey, sudah termasuk di Docker Compose |
| [WebUI](https://github.com/naoTimesdev/ui) | Mengatur Showtimes lewat browser | Showtimes API |
| [Bot](https://github.com/naoTimesdev/naoTimes) | Semua perintah di Discord | Redis |

Pilih yang anda butuhkan saja:

- **Bot tanpa Showtimes**: cukup Bot. Perintah Showtimes dan FansubRSS tidak akan tersedia.
- **Showtimes lewat browser saja**: Showtimes API dan WebUI.
- **Semuanya**: ketiganya.

## Direktori

1. [Persiapan](/docs/selfhost/prepare)
2. [Instalasi](/docs/selfhost/setup)
