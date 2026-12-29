---
title: Persiapan
---

# Selfhost - {{ $frontmatter.title }}

## Server

- Server Linux. _Image_ Docker untuk Showtimes API hanya tersedia untuk x86-64, untuk ARM harus di-_build_ sendiri.
- Untuk Showtimes API: Docker dan Docker Compose.
- Untuk WebUI: [Node.js](https://nodejs.org) 24.15 ke atas, [pnpm](https://pnpm.io), dan domain dengan HTTPS.
- Untuk Bot: [uv](https://docs.astral.sh/uv/), Redis, dan `libmagic`.

WebUI dan API harus berada di domain yang sama, misalnya `panel.contoh.com` dan `api.contoh.com`. Jika tidak, login tidak akan tersimpan.

## Aplikasi Discord

Buat aplikasi di [Developer Portal](https://discord.com/developers/applications), lalu simpan:

| Data | Lokasi | Dipakai oleh |
| --- | --- | --- |
| Client ID | OAuth2 | Bot dan API |
| Client Secret | OAuth2 | API |
| Token | Bot | Bot dan API |

Untuk WebUI, tambahkan juga _redirect_ `https://panel.contoh.com/callback/discord` di laman OAuth2.

Bot tidak membutuhkan **Privileged Gateway Intents**.

:::danger
Jangan bagikan Client Secret dan Token ke siapa pun.
:::

## Layanan lain

Semuanya opsional. Fitur yang datanya tidak diisi tidak bisa dipakai, sedangkan yang lain tetap jalan.

| Layanan | Untuk | Dipakai oleh |
| --- | --- | --- |
| [TMDB](https://www.themoviedb.org/settings/api) | Mencari film | API |
| [VNDB](https://vndb.org/u/tokens) | Mencari novel visual | API |
| [Lavalink](https://lavalink.dev/) | [Pemutar musik](/docs/perintah/musik/) | Bot |
| [KBBI](https://kbbi.kemendikdasmen.go.id/) | Kamus | Bot |
| [WolframAlpha](https://products.wolframalpha.com/api/) | `/alat wolfram` | Bot |
| [Merriam-Webster](https://dictionaryapi.com/) | Kamus bahasa Inggris, pilih Collegiate Dictionary dan Thesaurus | Bot |
| [OpenWeather](https://openweathermap.org/api) dan [OpenCage](https://opencagedata.com/api) | Cuaca | Bot |

AniList tidak membutuhkan akun.

Lanjut ke [Instalasi](/docs/selfhost/setup).
