---
title: Introduksi
---

<logo-banner>Showtimes</logo-banner>

# {{ $frontmatter.title }}

Showtimes adalah sistem untuk melacak garapan Fansub anda. Staf menandakan progresnya, dan pengunjung bisa melihat sendiri sejauh mana garapannya. Modul inilah yang membuat naoTimes lahir ke dunia bot Discord.

## Mulai cepat

1. [Undang Bot](/invite) dan [daftarkan server anda](/docs/perintah/showtimes/admin#mendaftarkan-server).
2. Tambah garapan dengan [`/tambahutang`](/docs/perintah/showtimes/admin#menambah-garapan).
3. Tandakan progres dengan `/beres`, lalu `/rilis` saat episodenya selesai.

## Bagian

| Halaman | Untuk siapa | Perintah |
| --- | --- | --- |
| [Pengunjung](/docs/perintah/showtimes/user) | Semua orang | `/tagih`, `/jadwal`, `/staff` |
| [Staf](/docs/perintah/showtimes/staff) | Staf garapan | `/tugas`, `/beres`, `/gakjadi`, `/tandakan`, `/rilis`, `/batalrilis` |
| [Administrasi](/docs/perintah/showtimes/admin) | Admin | `/tambahutang`, `/ubahdata`, `/delay`, `/hapusdelay` |
| [Alias](/docs/perintah/showtimes/alias) | Admin | `/alias` |
| [Kolaborasi](/docs/perintah/showtimes/kolaborasi) | Admin | `/kolaborasi` |
| [FansubDB](/docs/perintah/showtimes/fansubdb) | Admin | `/fsdb` |

Semuanya juga bisa diatur lewat browser dengan [naoTimes WebUI](/docs/integrasi/naotimesui), dan statusnya bisa [ditampilkan di website anda](/docs/integrasi/website).

:::tip Memilih judul
Opsi `judul` memiliki autocomplete. Ketik sebagian judul atau aliasnya, lalu pilih dari daftar.
Opsi `episode` juga, dan bisa dicari dengan nomor atau judul episodenya.
:::
