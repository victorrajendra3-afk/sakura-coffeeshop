# Sakura Coffee — Japanese Coffee Experience

Aplikasi web interaktif bertema *Kyoto kissaten* untuk kedai kopi spesialti **Sakura Coffee (`さくらコーヒー`)** yang dibangun dengan React 19, TypeScript, Vite, dan Tailwind CSS v4.

## Fitur Utama

- **Etalase Minuman Orbital 3D:** Putar otomatis, geser/drag, klik untuk memilih minuman, dan jeda/putar ulang.
- **Animasi Kelopak Sakura:** Canvas 2D interaktif dengan efek angin dan respon kursor (menghormati `prefers-reduced-motion` serta dapat dijeda dari footer).
- **Menu & Kustomisasi Minuman:** Filter kategori, kustomisasi ukuran, es, gula, dan extra topping dengan kalkulasi harga otomatis.
- **Keranjang & Checkout WhatsApp:** Simpan keranjang di `localStorage`, pilih *Ambil di Kedai* atau *Antar* (lengkap dengan alamat & nomor WhatsApp), dan kirim ringkasan pesanan langsung ke WhatsApp.
- **Reservasi Meja & Galeri Lightbox:** Pilih tanggal, jam, jumlah tamu, dan zona duduk, lalu konfirmasi langsung via WhatsApp.

## Menjalankan Secara Lokal

**Prasyarat:** Node.js 20+

1. Install dependensi:
   ```bash
   npm install
   ```
2. *(Opsional)* Salin `.env.example` menjadi `.env.local` dan atur nomor WhatsApp tujuan:
   ```env
   VITE_WHATSAPP_NUMBER="6281234567890"
   ```
3. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
4. Cek tipe TypeScript & build produksi:
   ```bash
   npm run lint
   npm run build
   ```
