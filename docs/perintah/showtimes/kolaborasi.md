---
title: Kolaborasi
---

# {{ $frontmatter.title }}

Garap satu proyek bersama Fansub lain. Progresnya tersinkronisasi dan diumumkan di semua server yang ikut, dan bisa lebih dari 2 server.

Perintah ini hanya untuk Admin. Server yang diajak harus terdaftar di Showtimes.

| Perintah | Penjelasan |
| --- | --- |
| `/kolaborasi dengan server judul` | Ajak server lain untuk sebuah garapan |
| `/kolaborasi konfirmasi kode` | Terima atau tolak ajakan dari server lain |
| `/kolaborasi batalkan server kode` | Batalkan ajakan yang belum diterima |
| `/kolaborasi putus judul` | Keluar dari kolaborasi |

## Cara berkolaborasi

1. Jalankan `/kolaborasi dengan`, lalu pilih `server` dari daftar atau isi dengan ID servernya.
2. Berikan kode yang muncul ke Admin server tersebut.
3. Admin server tersebut menjalankan `/kolaborasi konfirmasi` dengan kode itu.

Jika salah satu server keluar dengan `/kolaborasi putus`, server lainnya tetap tersinkronisasi.

## Tanpa kode <Badge type="tip" text="Januari 2027" />

Setelah migrasi, anda tidak perlu lagi mengirim kode. Ajakan yang masuk dan keluar bisa langsung dipilih dari daftar di opsi `kode`, dan `/kolaborasi batalkan` tidak lagi meminta `server`.
