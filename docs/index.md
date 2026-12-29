---
layout: doc
title: Selamat datang
---

<script setup>
import { data } from './config.data.ts';
</script>

# {{ $frontmatter.title }}

## naoTimes

<h4>Versi <span>{{ data.version }}</span></h4>

<div class="img-rows">
    <img src="https://img.shields.io/endpoint?color=%231c7d9a&logo=discord&logoColor=white&style=for-the-badge&url=https%3A%2F%2Fapi.ihateani.me%2Fshield%2Fserver" alt="Server Count" />
    <img src="https://img.shields.io/endpoint?color=%231c7d9a&logo=discord&logoColor=white&style=for-the-badge&url=https%3A%2F%2Fapi.ihateani.me%2Fshield%2Fshowtimes" alt="Showtimes Count" />
    <img src="https://img.shields.io/endpoint?color=%231c7d9a&logo=discord&logoColor=white&style=for-the-badge&url=https%3A%2F%2Fapi.ihateani.me%2Fshield%2Fpengguna" alt="Users Count" />
    <img src="https://img.shields.io/endpoint?color=%231c7d9a&logo=discord&logoColor=white&style=for-the-badge&url=https%3A%2F%2Fapi.ihateani.me%2Fshield%2Fperintah" alt="Commands Count" />
    <img src="https://status.n4o.xyz/badge/naotimes-bot/status?style=for-the-badge&label=Bot%20Status" alt="Bot Status" />
</div>

## Informasi

Bot ini dibuat dengan Inspirasi dari Bot Aquarius yang ada di server discord GJM dan DDY.
Bot ini dibuat oleh saya sendiri (N4O) pada 21 Maret 2019 karena gabut.

## Invite Bot

Males setup sendiri? Mau simpel dan cepat?

1. Invite Bot dengan klik link ini: [Invite Bot](/invite)
2. [Daftarkan server anda](/docs/perintah/showtimes/admin#mendaftarkan-server) ke Showtimes.
3. Tambah garapan baru lewat [`/tambahutang`](/docs/perintah/showtimes/admin#menambah-garapan) atau [WebUI](/docs/integrasi/naotimesui).

:::info
Langkah 2 dan 3 hanya untuk yang ingin memakai Showtimes. Untuk fitur lainnya, cukup invite Bot saja.
:::


## Langkah Selanjutnya

Sudah di set-up oleh N4O? Mari kita melihat berbagai macam perintah yang bisa digunakan!

[Perintah Bot](/docs/perintah/)

## Source Code

naoTimes open-sourced di GitHub! Cek repositorynya di sini:
- Bot: [naoTimesdev/naoTimes](https://github.com/naoTimesdev/naoTimes)
- Showtimes API: [naoTimesdev/showtimes-rs](https://github.com/naoTimesdev/showtimes-rs)
- WebUI: [naoTimesdev/ui](https://github.com/naoTimesdev/ui)

Dokumentasi juga terdapat di GitHub, bantu improvisasi di sini: [naoTimesdev/website](https://github.com/naoTimesdev/website)
