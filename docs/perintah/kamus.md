---
title: Kamus dan Translasi
---

# {{ $frontmatter.title }}

## Bahasa Indonesia

| Perintah | Penjelasan | Contoh |
| --- | --- | --- |
| `/kamus kbbi kata` | Cari definisi kata di [KBBI Daring](https://kbbi.kemendikdasmen.go.id/) | `/kamus kbbi kata:contoh` |
| `/kamus tesaurus kata [kelas]` | Cari sinonim dan antonim di Tesaurus Tematis | `/kamus tesaurus kata:makan kelas:Verba` |
| `/kamus sinonim kata` | Cari sinonim di [Kateglo](https://kateglo.com/) | `/kamus sinonim kata:duduk` |
| `/kamus antonim kata` | Cari antonim di Kateglo | `/kamus antonim kata:duduk` |
| `/kamus padanan kata` | Cari padanan bahasa Indonesia untuk kata asing | `/kamus padanan kata:tank` |

Pilihan untuk `kelas`: Adjektiva, Adverbia, Konjungsi, Nomina, Numeralia, Partikel, dan Verba. Jika dikosongkan, semua kelas kata akan ditampilkan.

## Bahasa Inggris

| Perintah | Penjelasan | Contoh |
| --- | --- | --- |
| `/kamus define word` | Cari definisi kata di Merriam-Webster | `/kamus define word:test` |
| `/kamus thesaurus word` | Cari sinonim dan antonim di Merriam-Webster | `/kamus thesaurus word:test` |

## Bahasa Jepang

| Perintah | Penjelasan | Contoh |
| --- | --- | --- |
| `/kamus jisho kata` | Cari arti kata di [Jisho](https://jisho.org/) | `/kamus jisho kata:常闇` |
| `/kamus kanji kanji` | Lihat informasi detail sebuah kanji | `/kamus kanji kanji:闇` |

## Translasi

> `/kamus translasi kalimat [target] [awal]`

Menerjemahkan kalimat dengan Google Translate.

- `target`: kode bahasa tujuan, bawaannya `id` (Indonesia).
- `awal`: kode bahasa asal, bawaannya `auto` (dideteksi otomatis).

**Contoh**: `/kamus translasi kalimat:トワ様マジ天使 target:en`
