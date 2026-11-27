# Perpustakaanku API

**Final Project Backend Basic**

**Nama:** Justin Nathanael Irana 

**NIM:** 2610511030

## Deskripsi

Perpustakaanku API adalah aplikasi backend berbasis REST API untuk mengelola data perpustakaan: **buku** dan **peminjaman buku**. Aplikasi mendukung operasi CRUD (Create, Read, Update, Delete) pada kedua data dengan MongoDB sebagai database. Saat buku dipinjam, stok berkurang 1; saat dikembalikan, stok bertambah 1.

## Teknologi dan Dependencies

| Teknologi | Kegunaan |
|---|---|
| Node.js (v18+) | Runtime JavaScript |
| Express 5 | Framework web, routing, middleware |
| MongoDB | Database |
| Mongoose | Integrasi MongoDB, schema dan model |
| dotenv | Membaca konfigurasi dari file `.env` |
| nodemon (dev) | Auto-restart server saat development |
| Postman | Pengujian API |

## Struktur Folder

```text
sistem-manajemen-perpustakaan/
├── config/db.js                   # Koneksi MongoDB
├── controllers/
│   ├── bukuController.js          # Logika CRUD buku
│   └── peminjamanController.js    # Logika CRUD peminjaman
├── models/
│   ├── Buku.js                    # Schema koleksi buku
│   └── Peminjaman.js              # Schema koleksi peminjaman
├── routes/
│   ├── bukuRoutes.js              # Routing /api/buku
│   └── peminjamanRoutes.js        # Routing /api/peminjaman
├── data/                          # Data awal (buku.json, peminjaman.json)
├── seed.js                        # Mengisi database dari file JSON
├── server.js                      # Entry point server
├── .env.example
└── package.json
```

## Instalasi dan Menjalankan Server

1. **Prasyarat:** Node.js v18 ke atas dan MongoDB yang sedang berjalan (lokal atau MongoDB Atlas).
2. **Clone repository**
   ```bash
   git clone <url-repository-anda>
   cd perpustakaanku-api-simple
   ```
3. **Install dependencies**
   ```bash
   npm install
   ```
4. **Buat file `.env`** (salin dari `.env.example`)
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/perpustakaanku
   ```
5. **Isi database dengan data awal**
   ```bash
   npm run seed
   ```
6. **Jalankan server**
   ```bash
   npm start          # mode biasa
   npm run dev        # mode development (nodemon)
   ```
   Server berjalan di `http://localhost:5000`.

## Daftar Endpoint

Base URL: `http://localhost:5000`

### Buku

| Method | Endpoint | Fungsi | Status Code |
|---|---|---|---|
| GET | `/api/buku` | Menampilkan semua buku (mendukung query parameter) | 200 |
| GET | `/api/buku/:id_buku` | Menampilkan satu buku berdasarkan ID | 200, 404 |
| POST | `/api/buku` | Menambahkan buku baru (ID dibuat otomatis) | 201, 400 |
| PUT | `/api/buku/:id_buku` | Memperbarui data buku | 200, 400, 404 |
| DELETE | `/api/buku/:id_buku` | Menghapus buku | 200, 404 |

Query parameter `GET /api/buku`: `kategori` (filter), `search` (cari judul), `sortBy` dan `order` (`asc`/`desc`).
Contoh: `/api/buku?kategori=Ilmu Komputer&sortBy=tahun_terbit&order=desc`

Body `POST /api/buku`:
```json
{ "judul": "Struktur Data", "penulis": "Nama Penulis", "kategori": "Ilmu Komputer", "tahun_terbit": 2022, "stok": 5 }
```

### Peminjaman

| Method | Endpoint | Fungsi | Status Code |
|---|---|---|---|
| GET | `/api/peminjaman` | Menampilkan semua peminjaman (mendukung query parameter) | 200 |
| GET | `/api/peminjaman/:id_peminjaman` | Menampilkan satu peminjaman berdasarkan ID | 200, 404 |
| POST | `/api/peminjaman` | Mencatat peminjaman baru (stok buku berkurang 1) | 201, 400, 404 |
| PUT | `/api/peminjaman/:id_peminjaman` | Memperbarui peminjaman / mencatat pengembalian (stok bertambah 1) | 200, 400, 404 |
| DELETE | `/api/peminjaman/:id_peminjaman` | Menghapus peminjaman | 200, 404 |

Query parameter `GET /api/peminjaman`: `id_buku` (filter), `status` (`dipinjam`/`dikembalikan`), `sortBy` dan `order`.
Contoh: `/api/peminjaman?status=dipinjam`

Body `POST /api/peminjaman`:
```json
{ "id_buku": "IK002", "nama_peminjam": "Nama Peminjam", "tanggal_pinjam": "2026-11-27" }
```
Body pengembalian `PUT /api/peminjaman/:id_peminjaman`:
```json
{ "tanggal_kembali": "2026-12-01" }
```

## Pengujian API (Postman)

1. Import `Perpustakaanku API.postman_collection.json` ke Postman.
2. Pastikan variabel koleksi `base_url` bernilai `http://localhost:5000`.
3. Jalankan `npm run seed`, lalu jalankan server.
4. Jalankan request satu per satu atau lewat **Collection Runner**. Setiap request punya test otomatis untuk HTTP Status Code.

Yang diuji: seluruh operasi CRUD, Path Parameter, Query Parameter, dan kasus error (data tidak ditemukan, input tidak lengkap/tidak valid, stok habis).
