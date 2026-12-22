# SIS 2.0 & Admin Dashboard — User Registration & Manajemen Data

Project **React JS Lanjutan #3** yang melanjutkan project React JS Lanjutan #2 dengan menambahkan fitur **Registrasi Pengguna (`/register`)** dan **Halaman Login (`/login`)** yang modern, responsif, dan terintegrasi dengan REST API Laravel (`Tugas 7 Framework Laravel`), sambil mempertahankan seluruh fitur sebelumnya (Portal Publik, Katalog Buku, dan Admin Dashboard CRUD Genre & Author).

## Fitur Utama

1. **Registrasi Pengguna (`/register`) — Fitur Baru Tugas #3**
   - **Komponen Terstruktur**: `RegisterPage.jsx`, `RegisterForm.jsx`, `Register.css`, dan `AuthService.js`.
   - **Field Lengkap dengan Validasi Ketat**:
     - **Nama Lengkap** (wajib, min 3 karakter, dipetakan ke `name` backend)
     - **Email** (wajib, validasi format email, dipetakan ke `email` backend)
     - **Username** (wajib, 3–30 karakter, huruf/angka/`.`/`_` tanpa spasi)
     - **Password** (wajib, min 8 karakter, fitur **Show/Hide Password**, dan indikator kekuatan password)
   - **Integrasi REST API (`POST /api/register`)**:
     - Validasi dijalankan sebelum pengiriman data; tombol daftar tidak mengirim request apabila validasi belum terpenuhi.
     - Error field otomatis hilang saat pengguna memperbaiki input.
     - Loading state, notifikasi toast & alert banner sukses/gagal, penanganan error duplikat email/username (`422`), serta pengalihan otomatis ke `/login` setelah registrasi berhasil.
   - **Halaman Login (`/login`)**: Mendukung login pengguna & admin via `POST /api/login`, pre-fill email setelah registrasi, dan status pengguna di Navbar.

2. **Portal Publik (Fitur Sebelumnya Tetap Dipertahankan)**
   - `/` — Beranda SIS 2.0 & Rekomendasi Buku
   - `/books` — Katalog Buku dengan Pencarian & Form Tambah Buku (State React)
   - `/team` — Stakeholder Proyek SIS 2.0
   - `/contact` — Formulir Kontak & Validasi

3. **Admin Dashboard (`/admin`) — Full CRUD Genre & Author**
   - `/admin` — Ringkasan Dashboard
   - `/admin/genres` — CRUD Data Genre (`GET`, `POST`, `PUT`, `DELETE`)
   - `/admin/authors` — CRUD Data Author (`GET`, `POST`, `PUT`, `DELETE`)
   - Autentikasi Admin Sanctum (`admin@example.com` / `password`)

## Cara Menjalankan Project

### 1. Jalankan Backend REST API (Laravel)
Buka terminal pada folder backend `Tugas 7 Framework Laravel`:
```bash
php artisan serve
```
Server berjalan pada `http://127.0.0.1:8000`.

### 2. Jalankan Frontend (React + Vite)
Pastikan Node.js (v18+ / LTS) dan `npm` sudah terpasang, lalu jalankan di folder project ini:
```bash
npm install
npm run dev
```
Buka browser ke URL yang ditampilkan Vite (umumnya `http://localhost:5173`), lalu akses menu **Daftar** (`/register`) atau **Login** (`/login`).
Permintaan ke `/api/*` diteruskan ke `http://127.0.0.1:8000/api/*` melalui `vite.config.js`.
