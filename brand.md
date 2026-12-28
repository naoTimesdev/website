---
title: Brand
description: Logo, ikon, warna, dan huruf yang dipakai naoTimes
sidebar: false
---

<script setup>
import BrandAssets from './.vitepress/theme/components/BrandAssets.vue'
import BrandColors from './.vitepress/theme/components/BrandColors.vue'
import LogoClock from './.vitepress/theme/components/LogoClock.vue'

const logos = [
  { name: 'Untuk latar terang', file: 'naotimes', on: 'light' },
  { name: 'Untuk latar gelap', file: 'naotimes-dark', on: 'dark' },
]

const icons = [
  { name: 'WebUI', note: 'Jarum jam', file: 'webui', small: true },
  { name: 'API', note: 'Kurung kurawal', file: 'api', small: true },
  { name: 'Website', note: 'Buku terbuka', file: 'docs', small: true },
  { name: 'Bot', note: 'Pesan dengan garis miring', file: 'bot', small: true },
]

const services = [
  { name: 'WebUI', hex: '#F46FA9' },
  { name: 'API', hex: '#C8EA76' },
  { name: 'Website', hex: '#FD8455' },
  { name: 'Bot', hex: '#3FD0BE' },
]

const base = [
  { name: 'Cokelat', hex: '#30241F', note: 'Latar ikon' },
  { name: 'Rambut', hex: '#46302C', note: 'Jarum di latar terang' },
  { name: 'Krem', hex: '#FBDBCB', note: 'Jarum dan simbol di latar gelap' },
]

const light = [
  { name: 'Selesai', hex: '#B24B6B' },
  { name: 'Dikerjakan', hex: '#7FA32B', note: 'Garisnya #D5E3AE' },
  { name: 'Belum', hex: '#EBC3C4' },
]

const dark = [
  { name: 'Selesai', hex: '#F46FA9' },
  { name: 'Dikerjakan', hex: '#C8EA76', note: 'Garisnya #59653C' },
  { name: 'Belum', hex: '#6B4F4A' },
]

const main = [
  { name: 'WebUI, terang', hex: '#A94766' },
  { name: 'WebUI, gelap', hex: '#F471AA' },
  { name: 'Website, terang', hex: '#B03A0C' },
  { name: 'Website, gelap', hex: '#FBA078' },
  { name: 'Tombol website', hex: '#FF6933' },
]

const roles = [
  ['TL', '#ef4444', 'Merah'],
  ['TLC', '#eab308', 'Kuning'],
  ['ENC', '#22c55e', 'Hijau'],
  ['ED', '#3b82f6', 'Biru'],
  ['TM', '#6366f1', 'Nila'],
  ['TS', '#a855f7', 'Ungu'],
  ['QC', '#ec4899', 'Merah muda'],
]
</script>

# {{ $frontmatter.title }}

Logo, ikon, warna, dan huruf yang dipakai naoTimes. Semua gambarnya bisa diunduh di sini.

## Nama

| Nama | Untuk | Jangan ditulis |
| --- | --- | --- |
| **naoTimes** | Semuanya, termasuk Bot | NaoTimes, Naotimes, Nao Times |
| **naoTimesUI**, **naoTimes WebUI**, atau **ShowtimesUI** | WebUI di [panel.naoti.me](https://panel.naoti.me/) | NaoTimesUI, Naotimes UI, Showtimes UI |
| **Showtimes** | Fitur untuk melacak garapan, dan API-nya | ShowTimes, Show Times |

## Logo

Sebuah jam dengan dua belas kelopak, satu untuk setiap episode dalam satu musim. Tujuh sudah selesai, yang bergaris sedang dikerjakan, dan empat lagi belum. Jarum pendeknya menunjuk ke kelopak yang sedang dikerjakan.

<BrandAssets :items="logos" />

### Saat bergerak

Jarum panjangnya melompat dari satu kelopak ke kelopak berikutnya. Setelah satu putaran, kelopak yang bergaris selesai dan jarum pendeknya pindah ke kelopak berikutnya. Saat WebUI sedang dimuat atau tidak bisa terhubung ke API, jamnya rusak dan kedua jarumnya berputar berlawanan arah. Jarumnya diam untuk orang yang mematikan animasi.

<div class="clocks">
  <figure><LogoClock /><figcaption>Biasa</figcaption></figure>
  <figure><LogoClock broken /><figcaption>Dimuat atau tidak terhubung</figcaption></figure>
</div>

## Ikon

Setiap layanan punya warna dan simbolnya sendiri. Pakai ikon ini untuk favicon, halaman status, atau tempat lain yang latarnya tidak bisa ditentukan.

<BrandAssets :items="icons" />

::: info Avatar Bot
Avatar Bot di Discord tetap memakai gambar yang lama. Ikon Bot di atas dipakai di tempat lain, seperti halaman status.
:::

### Ukuran kecil

Dua belas kelopak menyatu saat ikonnya kecil. Pakai versi kecil dengan delapan kelopak untuk 48 piksel ke bawah.

<div class="sizes">
  <figure v-for="[file, label] in [['webui', 'Biasa'], ['webui-small', 'Kecil']]" :key="file">
    <div>
      <img v-for="size in [96, 48, 32, 16]" :key="size" :src="`/assets/brand/${file}.svg`" :width="size" :height="size" :alt="`${label}, ${size} piksel`" />
    </div>
    <figcaption>{{ label }}: 96, 48, 32, dan 16 piksel</figcaption>
  </figure>
</div>

## Warna

Tekan sebuah warna untuk menyalin kodenya.

### Layanan

<BrandColors :colors="services" />

### Dasar

<BrandColors :colors="base" />

### Kelopak di latar terang

<BrandColors :colors="light" />

### Kelopak di latar gelap

<BrandColors :colors="dark" />

### Tautan dan tombol

Warna tautan berbeda di tema terang dan gelap supaya tulisannya tetap mudah dibaca. Tombol WebUI memakai warna yang sama dengan tautannya.

<BrandColors :colors="main" />

### Posisi

Setiap posisi staf punya warna tetap di WebUI.

<div class="roles">
  <span v-for="[role, color, name] in roles" :key="role"><b :style="{ '--role': color }">{{ role }}</b> {{ name }}</span>
</div>

## Huruf

<div class="fonts">
  <div>
    <p class="xenon">naoTimes mencatat garapan</p>
    <p><a href="https://monaspace.githubnext.com/">Monaspace Xenon</a>, untuk semua tulisan di WebUI</p>
  </div>
  <div>
    <p class="neon">/beres judul: Contoh</p>
    <p><a href="https://monaspace.githubnext.com/">Monaspace Neon</a>, untuk kode di WebUI</p>
  </div>
  <div>
    <p class="mplus" lang="ja">字幕の進み具合をひと目で</p>
    <p><a href="https://fonts.google.com/specimen/M+PLUS+1+Code">M PLUS 1 Code</a>, untuk tulisan Jepang di WebUI</p>
  </div>
  <div>
    <p class="inter">Dokumentasi naoTimes</p>
    <p><a href="https://rsms.me/inter/">Inter</a>, untuk website ini</p>
  </div>
</div>

## Contoh

Kepingan posisi yang miring dan memudar ke tengah dipakai sebagai latar, dengan logo di depannya.

<logo-banner>Showtimes</logo-banner>

<logo-banner webui>nao<b>Times</b></logo-banner>

<div class="examples">
  <figure>
    <img src="/assets/brand/preview.webp" width="1200" height="630" loading="lazy" alt="Pratinjau tautan WebUI: logo naoTimes di tengah, dengan kepingan posisi di sekelilingnya" />
    <figcaption>Pratinjau tautan WebUI</figcaption>
  </figure>
  <figure>
    <img src="/assets/brand/preview-embed.webp" width="1280" height="720" loading="lazy" alt="Pratinjau tautan embed: logo, nama fansub, sisa utang, dan jumlah proyek" />
    <figcaption>Pratinjau tautan embed, dibuat oleh API</figcaption>
  </figure>
</div>

## Penggunaan

Anda boleh memakai logo dan ikon ini untuk menulis tentang naoTimes, menautkan ke naoTimes, atau menunjukkan bahwa grup anda memakainya. Mohon jangan:

- Mengubah warna, bentuk, atau perbandingan ukurannya.
- Memakai versi terang di latar gelap, atau sebaliknya.
- Menjadikannya logo grup, bot, atau layanan anda sendiri.
- Memakainya sehingga terlihat seperti dibuat atau didukung oleh kami.

Gambar di halaman ini dirilis dengan lisensi [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/deed.id), seperti yang tertulis di [Syarat dan Ketentuan](/terms). Avatar Bot tidak termasuk: gambarnya merupakan karakter dari anime Hitori Bocchi no Marumaru Seikatsu, dan hak ciptanya milik pemiliknya masing-masing.

Ada yang kurang jelas? [Hubungi kami](/kontak).

<style scoped>
@font-face {
  font-family: 'Brand Xenon';
  src: url('/assets/brand/monaspace-xenon.woff2') format('woff2');
  font-weight: 400 700;
  font-display: swap;
}

@font-face {
  font-family: 'Brand Neon';
  src: url('/assets/brand/monaspace-neon.woff2') format('woff2');
  font-display: swap;
}

@font-face {
  font-family: 'Brand M PLUS';
  src: url('/assets/brand/mplus1-code.woff2') format('woff2');
  font-weight: 400 700;
  font-display: swap;
}

figure {
  margin: 0;
}

figcaption {
  margin-top: 8px;
  color: var(--vp-c-text-2);
  font-size: 14px;
}

.clocks,
.sizes,
.examples,
.fonts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr));
  gap: 16px;
  margin: 16px 0;
}

.clocks figure,
.sizes figure,
.fonts > div {
  padding: 24px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  text-align: center;
}

.clocks svg {
  width: 128px;
  height: 128px;
  margin: 0 auto;
}

.sizes figure > div {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
}

.examples img {
  border-radius: 12px;
}

.roles {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 20px;
  margin: 16px 0;
  font-size: 14px;
}

.roles b {
  margin-inline-end: 4px;
  padding: 3px 10px;
  border: 1px solid var(--role);
  border-radius: 6px;
  background: color-mix(in srgb, var(--role) 16%, transparent);
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
}

.fonts p {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 14px;
}

.fonts p:first-child {
  margin-bottom: 12px;
  color: var(--vp-c-text-1);
  font-size: 20px;
  font-weight: 700;
}

.fonts .xenon {
  font-family: 'Brand Xenon', monospace;
}

.fonts .neon {
  font-family: 'Brand Neon', monospace;
  font-weight: 400;
}

.fonts .mplus {
  font-family: 'Brand M PLUS', monospace;
}
</style>
