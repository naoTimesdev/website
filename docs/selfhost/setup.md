---
title: Instalasi
---

# Selfhost - {{ $frontmatter.title }}

Selesaikan [Persiapan](/docs/selfhost/prepare) terlebih dahulu.

## Showtimes API dan WebUI

Lewati bagian ini jika anda hanya ingin memakai Bot tanpa Showtimes.

Ikuti [panduan self-hosting](https://github.com/naoTimesdev/showtimes-rs/blob/master/docs/self-hosting.md) (bahasa Inggris). Isinya mulai dari konfigurasi, _reverse proxy_, sampai _backup_ dan cara memperbarui.

Setelah selesai, simpan `master_key` dari `config.toml` untuk Bot.

## Bot

### 1. Unduh

```sh
git clone https://github.com/naoTimesdev/naoTimes.git
cd naoTimes
uv sync --no-dev
```

Python 3.13 ikut diunduh oleh uv. Pasang juga `libmagic`:

- Debian/Ubuntu: `sudo apt-get install libmagic1`
- macOS: `brew install libmagic`

### 2. Konfigurasi

```sh
cp config.json.example config.json
chmod 600 config.json
```

Jika tidak memakai Showtimes, hapus bagian `showtimes`. Yang wajib diisi:

| Nama | Isi |
| --- | --- |
| `bot_id` | Client ID aplikasi Discord anda |
| `bot_token` | Token Bot |
| `redisdb` | Alamat Redis anda |

Untuk Showtimes, isi bagian `showtimes`:

| Nama | Isi |
| --- | --- |
| `url` | Alamat Showtimes API, misalnya `http://127.0.0.1:5560` |
| `master_key` | `master_key` dari `config.toml` |
| `public_url` | Alamat API yang bisa dibuka dari internet, supaya Discord bisa memuat posternya. Wajib jika `url` adalah alamat internal |

`default_prefix` tidak dipakai lagi, tetapi tetap harus ada. Opsi lainnya dijelaskan di [README Bot](https://github.com/naoTimesdev/naoTimes#konfigurasi).

:::danger
`master_key` bisa melakukan **semuanya** di Showtimes. Jaga seperti password.
:::

### 3. Jalankan

```sh
touch authorize_prod
uv run python bot.py
```

Tanpa file `authorize_prod`, Bot menolak jalan di mode production. Untuk mencoba saja, jalankan `uv run python bot.py -dev`.

### 4. Undang dan daftarkan

1. Undang Bot anda dari laman OAuth2 di Developer Portal, dengan _scope_ `bot` dan `applications.commands`.
2. Coba jalankan `/ping`.
3. Daftarkan servernya dengan [`/daftar`](/docs/perintah/showtimes/admin#mendaftarkan-server).

Slash Command didaftarkan ke Discord setiap kali Bot dinyalakan. Jika belum muncul, muat ulang Discord anda.

## Memperbarui

Perbarui Showtimes API terlebih dahulu, lalu WebUI dan Bot. Untuk Bot:

```sh
git pull
uv sync --no-dev
```

Lalu nyalakan ulang.
