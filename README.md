# 🪴 TerraPlant — Frontend

TerraPlant adalah aplikasi e-commerce tanaman hias. Pembeli dapat menjelajahi katalog, memasukkan tanaman ke keranjang, membayar lewat Midtrans, dan memantau status pesanan. Admin mengelola tanaman, pesanan, dan pengguna lewat dashboard terpisah.

Repositori ini berisi antarmuka web. API-nya ada di [terraplant-be](https://github.com/Biagiarchiefz/terraplant-be).

## Fitur

### Pengunjung
- Halaman beranda dan halaman kontak (dengan peta lokasi)
- Katalog tanaman dengan pencarian, filter kategori (indoor/outdoor), dan paginasi
- Registrasi dan login dengan email atau akun Google

### Pembeli (perlu login)
- Halaman detail tanaman
- Keranjang belanja: tambah, ubah jumlah, hapus
- Checkout dengan data pengiriman dan pembayaran Midtrans Snap (mode sandbox)
- Daftar pesanan dengan filter status
- Detail pesanan dan konfirmasi pesanan diterima

### Admin
- Dashboard tanaman terlaris
- Kelola tanaman: tambah, ubah, hapus, unggah gambar
- Kelola pesanan: lihat detail dan ubah status
- Kelola pengguna: ubah role dan hapus akun

### Alur status pesanan
`pembayaran` → `diproses` → `dikirim` → `selesai`

## Tech Stack

| Kebutuhan | Teknologi |
|---|---|
| Library UI | React 19 |
| Build tool | Vite 7 |
| Routing | React Router 7 |
| State management | Zustand |
| Styling | Tailwind CSS 4 |
| HTTP client | Axios |
| Login Google | @react-oauth/google |
| Pembayaran | Midtrans Snap |
| Ikon dan dialog | Lucide React, SweetAlert2 |

## Struktur Folder

```
src/
├── assets/       gambar
├── components/   komponen UI (termasuk components/admin)
├── config/       daftar menu admin
├── hooks/        custom hook
├── lib/          helper dialog
├── pages/        halaman (termasuk pages/admin)
├── routes/       ProtectedRoute
├── services/     pemanggilan API
├── store/        state Zustand
└── utils/        formatter
```

## Menjalankan di Lokal

Siapkan Node.js 20.19 atau lebih baru, dan jalankan [backend](https://github.com/Biagiarchiefz/terraplant-be) terlebih dahulu.

```bash
git clone https://github.com/Biagiarchiefz/terraplant-fe.git
cd terraplant-fe
npm install
```

Buat file `.env`:

```env
VITE_API_URL=http://localhost:8001/api
VITE_GOOGLE_CLIENT_ID=<client id Google OAuth>
VITE_MIDTRANS_CLIENT_KEY=<client key Midtrans sandbox>
```

Lalu jalankan:

```bash
npm run dev
```

Aplikasi terbuka di `http://localhost:5173`.

| Perintah | Fungsi |
|---|---|
| `npm run dev` | server pengembangan |
| `npm run build` | build produksi |
| `npm run preview` | pratinjau hasil build |
| `npm run lint` | cek ESLint |

## Catatan

Proyek ini dibuat untuk tugas kuliah dan portofolio. Pembayaran memakai Midtrans sandbox, sehingga tidak ada transaksi uang asli. Data kurir, nomor resi, dan ongkos kirim masih berupa contoh, dan formulir kontak belum mengirim pesan.
