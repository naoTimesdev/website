---
title: Voting dan Giveaway
---

# {{ $frontmatter.title }}

Lakukan voting di server anda untuk membereskan masalah atau untuk senang-senang saja! Pilihan diberikan lewat reaksi di pesan voting.

Opsi `waktu` memakai [Time String Format](/docs/referensi/timestring).

## Voting

> `/vote buat topik [opsi] [ya_tidak] [waktu]`

- `topik`: hal yang ingin divoting.
- `opsi`: daftar pilihan, dipisah dengan titik koma (`;`). Minimal 2 dan maksimal 10.
- `ya_tidak`: gunakan pilihan ya dan tidak saja, `opsi` akan diabaikan.
- `waktu`: minimal 3 menit, bawaannya 5 menit.

**Contoh**:
- `/vote buat topik:Bahasa program terbaik opsi:Python; JavaScript; Brainfuck waktu:10m`
- `/vote buat topik:Apakah saya pintar? ya_tidak:True`

## Vote kick dan ban

> `/vote kick user [batas] [waktu]`

> `/vote ban user [batas] [waktu]`

- `user`: member yang ingin ditendang atau diban.
- `batas`: jumlah suara yang dibutuhkan. Minimal dan bawaannya 5.
- `waktu`: minimal 30 detik, bawaannya 1 menit.

Anda dan Bot membutuhkan izin **Kick Members** atau **Ban Members**. Pemilik server, admin, dan member dengan role yang lebih tinggi dari anda atau Bot tidak bisa divoting.

**Contoh**: `/vote kick user:@N4O batas:10 waktu:3m`

## Giveaway

> `/vote giveaway barang [waktu]`

- `barang`: hal yang ingin diberikan.
- `waktu`: minimal 5 menit, bawaannya 1 jam.

**Contoh**: `/vote giveaway barang:1x Discord Nitro waktu:30m`
