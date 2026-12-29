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
| `/kolaborasi batalkan kode` | Batalkan ajakan yang belum diterima |
| `/kolaborasi putus judul` | Keluar dari kolaborasi |

## Cara berkolaborasi

1. Jalankan `/kolaborasi dengan`, lalu pilih `server` dari daftar atau isi dengan ID servernya.
2. Admin server tersebut menjalankan `/kolaborasi konfirmasi`, lalu memilih ajakannya dari daftar di opsi `kode`.
3. Bot menampilkan ajakannya untuk diterima atau ditolak.

Tidak ada kode yang perlu dikirim. Ajakannya juga bisa diterima lewat [naoTimes WebUI](/docs/integrasi/naotimesui#kolaborasi).

Jika server tersebut sudah punya garapan anime yang sama, keduanya digabung.

Jika salah satu server keluar dengan `/kolaborasi putus`, server lainnya tetap tersinkronisasi.
