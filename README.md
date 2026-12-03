# Open Karawang

**Karawang Open Data & Civic API** (`open-karawang` / `karawang-api`) — Repositori data terbuka terstruktur (JSON, CSV, GeoJSON, dan REST API) serta portal visualisasi publik untuk Kabupaten Karawang.

Proyek ini mengubah data publik yang sebelumnya tersebar di berbagai dokumen PDF BPS, situs dinas, dan peta non-standar menjadi infrastruktur data yang siap pakai bagi developer, peneliti, mahasiswa, dan masyarakat umum.

---

## Cakupan Data

- **Administrasi & Spasial**: 30 Kecamatan dan 309 Desa/Kelurahan lengkap dengan kode pos dan batas wilayah (GeoJSON ringan).
- **Kawasan Industri**: Direktori kawasan industri utama (KIIC, Suryacipta, KIM, KNIC, dll.) beserta daftar perusahaan dan sektornya.
- **Fasilitas Publik & Kebencanaan**: Lokasi Puskesmas, Rumah Sakit, sekolah, titik rawan banjir DAS Citarum/Cibeet, serta stasiun KRL/KAI.

---

## Struktur Repositori

```text
open-karawang/
|-- api/        # Cloudflare Workers + Hono REST API
|-- data/       # Dataset terkurasi (JSON, CSV, GeoJSON)
|-- docs/       # Blueprint arsitektur, PRD, skema, dan roadmap
|-- scripts/    # Skrip validasi skema, konversi, dan simplifikasi GeoJSON
`-- web/        # Portal visualisasi peta & dokumentasi API (Astro)
```

---

## Dokumentasi Blueprint

Seluruh spesifikasi produk, arsitektur, skema data, dan roadmap pengerjaan tersedia di folder [`docs/`](./docs/00-index.md):

- [00-index.md](./docs/00-index.md) — Ringkasan eksekutif & daftar dokumen
- [01-prd.md](./docs/01-prd.md) — Product Requirements Document
- [02-user-personas.md](./docs/02-user-personas.md) — Persona & User Journey
- [03-system-architecture.md](./docs/03-system-architecture.md) — Arsitektur sistem & Tech Stack
- [04-database-schema.md](./docs/04-database-schema.md) — ERD, struktur dataset, & kontrak API
- [05-design-guidelines.md](./docs/05-design-guidelines.md) — Panduan desain portal web
- [06-implementation-roadmap.md](./docs/06-implementation-roadmap.md) — Roadmap implementasi bertahap

---

## Lisensi & Kontribusi

Proyek ini dikelola oleh komunitas **KarawangDev**. Kontribusi data, perbaikan skema, maupun pengembangan API dan portal web sangat terbuka melalui Pull Request.
