# Product Requirements Document (PRD): Open Karawang

## 1. Problem Statement & Kebutuhan Inti

### Masalah Riil
Data publik mengenai Kabupaten Karawang (administrasi wilayah, kawasan industri, fasilitas kesehatan, pendidikan, titik rawan banjir, dan transportasi) saat ini tersebar di berbagai laporan PDF BPS, portal dinas yang tidak memiliki API, serta peta statis. Developer, mahasiswa, dan peneliti harus melakukan scraping atau input manual berulang kali dari nol setiap kali membangun aplikasi lokal.

### Value Proposition
Menyediakan **satu sumber kebenaran (single source of truth)** berupa dataset terstruktur (JSON, CSV, GeoJSON) dan REST API publik yang cepat, gratis, terdokumentasi dengan baik, serta dapat langsung di-clone atau di-consume tanpa autentikasi yang rumit.

---

## 2. Target Pengguna

1. **Developer Lokal & Indie Hacker** — Membutuhkan endpoint API cepat untuk autocomplete kecamatan/desa, kode pos, atau peta interaktif di aplikasi komersial maupun komunitas.
2. **Mahasiswa & Peneliti** — Membutuhkan dataset bersih (CSV/JSON/GeoJSON) untuk tugas akhir, riset spasial (GIS), atau analisis data tanpa proses data cleaning yang panjang.
3. **Warga & Pegiat Komunitas** — Membutuhkan portal visualisasi sederhana untuk mengecek titik rawan banjir, lokasi fasilitas kesehatan terdekat, atau jadwal stasiun.

---

## 3. Goals & Success Metrics

| Metrik | Target MVP (Rilis v1.0) |
| :--- | :--- |
| **Cakupan Wilayah** | 100% (30 Kecamatan, 309 Desa/Kelurahan) tervalidasi dengan kode pos |
| **Ukuran GeoJSON** | Dioptimalkan (< 2 MB total untuk batas kecamatan/desa ringan) |
| **API Response Time** | < 100ms (p95) melalui edge caching |
| **Dokumentasi & Aksesibilitas** | 100% endpoint terdokumentasi dengan contoh `curl` dan `fetch` |

---

## 4. Scope of Work

### In-Scope (MVP v1.0)
- **FR-1: Data Administrasi & Spasial**: Daftar 30 Kecamatan, 309 Desa/Kelurahan, kode pos, kode Kemendagri/BPS, dan batas wilayah dalam format GeoJSON ringan.
- **FR-2: Direktori Kawasan Industri**: Data terstruktur kawasan industri utama (KIIC, Suryacipta, KIM, KNIC, dll.) beserta daftar perusahaan dan sektor industrinya.
- **FR-3: Data Fasilitas Publik & Kebencanaan**: Data Puskesmas, Rumah Sakit, sekolah, titik rawan banjir (DAS Citarum/Cibeet), dan stasiun KRL/KAI.
- **FR-4: REST API Publik & Static Dump**: Endpoint `GET` untuk query/filter data serta tautan unduh langsung format JSON, CSV, dan GeoJSON.
- **FR-5: Portal Visualisasi Web**: Halaman eksplorasi peta interaktif dan dokumentasi API (API Playground sederhana).

### Out-of-Scope (Non-Goals MVP)
- Sistem autentikasi user / API key berbayar (seluruh data publik terbuka tanpa login di v1.0).
- Data real-time IoT sensor banjir (v1.0 fokus pada titik rawan historis dan referensi statis/semi-statis).
- Panel admin CMS berbasis web (kontribusi dan pembaruan data di v1.0 dikelola melalui Pull Request di GitHub dengan validasi CI).

---

## 5. Functional Requirements Detail

- **FR-1.1**: Endpoint `/api/v1/districts` mengembalikan daftar 30 kecamatan beserta metadata dan tautan GeoJSON.
- **FR-1.2**: Endpoint `/api/v1/villages?district_id=...` mengembalikan daftar desa/kelurahan dan kode pos.
- **FR-2.1**: Endpoint `/api/v1/industrial-estates` dan `/api/v1/companies?estate_id=...&sector=...` mendukung filter berdasarkan kawasan dan sektor.
- **FR-3.1**: Endpoint `/api/v1/facilities?type=hospital|puskesmas|school|flood_zone|station` mengembalikan daftar titik koordinat (lat/lng) dan metadata.
- **FR-4.1**: Setiap perubahan pada folder `data/` di repositori wajib melewati skrip validasi skema otomatis via GitHub Actions sebelum di-merge.
