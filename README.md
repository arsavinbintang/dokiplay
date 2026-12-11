# Demo Doki Play

Landing page demo untuk Doki Play (premium gaming cafe, Semarang).

## Isi

- `index.html`, `style.css`, `script.js`: tampilan dan logika. Biasanya tidak perlu diubah.
- `data.js`: semua data (ruangan, harga, daftar game per ruangan, menu, promo, FAQ, kontak). Ubah di sini.
- `images/`: logo dan foto dari Instagram klien (WebP, sudah dikompres). Pastikan ada izin pemilik sebelum dipublikasikan.
- `covers` di `data.js`: cover game opsional. Kosong berarti kartu warna dari CSS dipakai. Isi dengan path gambar hanya jika izin sudah ada.

## Fitur

- Profil usaha dan jam buka
- Promo (kartu, dengan gambar bila ada)
- Ruangan dengan harga 1, 3, dan 5 jam, fasilitas, dan tombol "Lihat game"
- Cari game: ketik nama, filter ruangan dan kategori (Single Player, Multiplayer, Party Games, 2 Players). Hasil menampilkan ruangan yang punya game itu, dan bisa diklik untuk melihat detail
- Daftar game lengkap per ruangan
- Menu makanan, minuman, dan layanan tambahan
- Aturan booking, fasilitas, ulasan, lokasi, FAQ
- Link booking online, WhatsApp, Instagram, TikTok, YouTube, dan Linktree

## Status data

- Harga dan daftar game diambil dari highlight Instagram. Perlu dikonfirmasi pemilik.
- Rating 4,8 dari 225 ulasan diambil dari profil Google klien. Ulasan di website adalah parafrase singkat, bukan kutipan asli.
- Cover game belum dipasang. Gambar box art dan key art adalah karya berhak cipta, jadi perlu izin atau disediakan oleh pemilik.
- Beberapa info di FAQ berbeda dengan Instagram (lihat catatan di data.js).

## Yang belum ada

- CMS: data masih di `data.js`. Pengelolaan lewat admin (PHP + MySQL) adalah tahap berikutnya.
- Ketersediaan ruangan real-time: pencarian menunjukkan ruangan yang memiliki game, bukan yang sedang kosong.
