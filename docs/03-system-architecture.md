# System Architecture: Open Karawang

## 1. Prinsip Arsitektur

1. **Git-First Data Governance**: Seluruh data mentah dan terkurasi disimpan di repositori GitHub (`data/`) sehingga setiap perubahan tercatat (versioned), transparan, dan dapat ditinjau melalui Pull Request.
2. **Zero-Cost, Edge-First Delivery**: Memanfaatkan static hosting dan edge computing (Cloudflare Workers / Pages + D1) agar API tetap gratis, tahan terhadap lonjakan trafik, dan berlatensi rendah.
3. **Automated Validation**: Setiap kontribusi data wajib lolos validasi skema (JSON Schema / Zod) dan validasi geometri GeoJSON di CI/CD sebelum dipublikasikan.

---

## 2. Diagram Arsitektur

```mermaid
flowchart LR
    A["Kontributor / Maintainer"] -->|Pull Request| B["GitHub Repository (data/)"]
    B -->|Trigger| C["GitHub Actions (Schema & GeoJSON Validator)"]
    C -->|Build & Seed| D["Cloudflare D1 (Tabular Data)"]
    C -->|Deploy Static| E["Cloudflare Pages / R2 (GeoJSON & CSV)"]
    D --> F["Cloudflare Workers (Hono REST API)"]
    E --> F
    F --> G["Developer / Peneliti (REST API & Raw Files)"]
    F --> H["Portal Web (Astro + MapLibre/Leaflet)"]
```

---

## 3. Tech Stack Pilihan

| Lapisan | Teknologi | Alasan Pemilihan |
| :--- | :--- | :--- |
| **Data Pipeline & Validator** | TypeScript / Node.js (Zod) + Python (GeoPandas/Mapshaper untuk simplifikasi GeoJSON) | Ekosistem kuat untuk validasi tipe data ketat dan optimasi file spasial. |
| **API Runtime** | Cloudflare Workers + Hono | Sangat ringan, cold start mendekati nol, dukungan routing & OpenAPI bawaan. |
| **Database** | Cloudflare D1 (SQLite) | Cocok untuk query relasional ringan (filter kecamatan, perusahaan, fasilitas) dengan edge caching. |
| **Static Assets & Peta** | Cloudflare Pages / GitHub Raw | Pengiriman file GeoJSON dan CSV statis dengan bandwidth tidak terbatas. |
| **Frontend Portal** | Astro + Tailwind CSS + Leaflet / MapLibre GL JS | Performa tinggi (zero-JS default), SEO optimal, dan peta interaktif yang ringan. |

---

## 4. Alur Data (Data Flow)

1. **Ingesti & Kurasi**: Data dari PDF BPS, dinas, atau survei komunitas dikonversi menjadi file JSON/CSV/GeoJSON standar di folder `data/`.
2. **Validasi CI**: GitHub Actions menjalankan skrip validasi untuk memastikan tidak ada kode wilayah duplikat, koordinat di luar batas Karawang, atau format JSON rusak.
3. **Sinkronisasi**: Setelah merge ke `main`, pipeline otomatis memperbarui tabel di Cloudflare D1 dan mempublikasikan aset statis terbaru ke edge.
