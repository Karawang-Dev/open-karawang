# Implementation Roadmap: Open Karawang

## Fase 1: Fondasi Repositori & Skema Data (Minggu 1)
- [ ] Inisialisasi struktur folder `data/`, `scripts/`, `api/`, dan `web/`.
- [ ] Susun JSON Schema / Zod validator untuk data administrasi, kawasan industri, dan fasilitas publik.
- [ ] Siapkan GitHub Actions workflow untuk validasi otomatis setiap Pull Request ke folder `data/`.
- [ ] Buat `README.md` utama repositori dengan panduan kontribusi data (`CONTRIBUTING.md`).

## Fase 2: Kurasi & Pembersihan Dataset Inti (Minggu 2-3)
- [ ] Kumpulkan dan validasi data 30 Kecamatan dan 309 Desa/Kelurahan beserta kode pos.
- [ ] Simplifikasi file GeoJSON batas kecamatan dan desa agar ringan (< 2 MB).
- [ ] Susun direktori awal Kawasan Industri utama (KIIC, Suryacipta, KIM, KNIC) dan daftar perusahaan inti.
- [ ] Kumpulkan data awal fasilitas publik (RS, Puskesmas, titik rawan banjir Citarum/Cibeet, stasiun KRL/KAI).

## Fase 3: REST API & Edge Deployment (Minggu 4)
- [ ] Inisialisasi proyek Cloudflare Workers + Hono + Cloudflare D1.
- [ ] Buat skrip seeding otomatis dari `data/` ke D1.
- [ ] Implementasikan endpoint `/api/v1/districts`, `/villages`, `/industrial-estates`, `/companies`, dan `/facilities`.
- [ ] Aktifkan CORS publik dan edge caching.

## Fase 4: Portal Web & Visualisasi Peta (Minggu 5-6)
- [ ] Bangun portal web menggunakan Astro + Tailwind CSS sesuai `05-design-guidelines.md`.
- [ ] Integrasikan peta interaktif (Leaflet / MapLibre) dengan toggle layer data.
- [ ] Tambahkan halaman Katalog Dataset (unduh JSON/CSV/GeoJSON) dan API Playground sederhana.
- [ ] Rilis publik v1.0 dan publikasi ke komunitas KarawangDev.
