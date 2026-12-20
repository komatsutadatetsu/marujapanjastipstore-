# Maru's Jastip Store

Katalog jastip barang asli dari Jepang. Situs statis, di-host gratis lewat GitHub Pages.

## Isi folder

| File | Fungsi |
| --- | --- |
| `index.html` | Halaman utama |
| `css/style.css` | Tampilan (warna, ukuran, layout) |
| `js/app.js` | **Edit di sini**: nama toko, nomor WhatsApp, kurs yen (`RATE`), dan daftar produk (`DATA`) |
| `js/photos.js` | Daftar foto tambahan |
| `images/` | Foto produk (`.webp`) |

## Menambah produk

1. Upload fotonya ke folder `images/` (misal `images/produk-baru.webp`).
2. Di `js/app.js`, tambahkan satu baris di dalam `DATA`:
   `Nama Produk | 45000 | #kategori #sub | images/produk-baru.webp | Deskripsi`
3. Commit. Situs akan ter-update otomatis dalam 1–2 menit.

## Hosting (GitHub Pages)

Settings → Pages → Source: **Deploy from a branch**, Branch: **main**, folder **/ (root)**.
Alamat situs: https://komatsutadatetsu.github.io/marujapanjastipstore-/

## Lihat di komputer sendiri

Buka `index.html` langsung di browser, atau jalankan `python3 -m http.server` lalu buka http://localhost:8000.
