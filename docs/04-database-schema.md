# Database & Data Schema: Open Karawang

## 1. Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    DISTRICTS ||--o{ VILLAGES : "memiliki"
    DISTRICTS ||--o{ FACILITIES : "berlokasi_di"
    DISTRICTS ||--o{ INDUSTRIAL_ESTATES : "mencakup"
    INDUSTRIAL_ESTATES ||--o{ COMPANIES : "menampung"

    DISTRICTS {
        string code PK "Kode Kemendagri (mis. 321501)"
        string name "Nama Kecamatan"
        float area_km2 "Luas wilayah"
        int population "Estimasi populasi"
        string geojson_path "Path ke file GeoJSON"
    }

    VILLAGES {
        string code PK "Kode Kemendagri (mis. 3215012001)"
        string district_code FK "Kode Kecamatan"
        string name "Nama Desa / Kelurahan"
        string type "desa | kelurahan"
        string postal_code "Kode Pos 5 digit"
    }

    INDUSTRIAL_ESTATES {
        string id PK "Slug (mis. kiic, suryacipta, kim, knic)"
        string name "Nama Kawasan Industri"
        string district_code FK "Kode Kecamatan utama"
        float area_ha "Luas kawasan (hektar)"
        float lat "Latitude pusat kawasan"
        float lng "Longitude pusat kawasan"
    }

    COMPANIES {
        int id PK "Auto increment"
        string estate_id FK "ID Kawasan Industri"
        string name "Nama Perusahaan"
        string sector "Sektor (Otomotif, Elektronik, dll.)"
        string address "Alamat ringkas"
    }

    FACILITIES {
        int id PK "Auto increment"
        string name "Nama Fasilitas / Titik"
        string category "hospital | puskesmas | school | flood_zone | station"
        string district_code FK "Kode Kecamatan"
        float lat "Latitude"
        float lng "Longitude"
        string metadata_json "Detail tambahan (jadwal, tingkat rawan, dll.)"
    }
```

---

## 2. Struktur Direktori Dataset (`data/`)

```text
data/
|-- administrative/
|   |-- districts.json          # 30 Kecamatan
|   |-- villages.json           # 309 Desa/Kelurahan + Kode Pos
|   `-- geojson/
|       |-- karawang-districts.geojson
|       `-- karawang-villages.geojson
|-- industrial/
|   |-- estates.json            # KIIC, Suryacipta, KIM, KNIC, dll.
|   `-- companies.csv           # Daftar perusahaan & sektor
`-- civic/
    |-- health-facilities.json  # RS & Puskesmas
    |-- schools.json            # Sekolah
    |-- flood-zones.geojson     # Titik rawan banjir Citarum/Cibeet
    `-- transit-stations.json   # Stasiun KRL/KAI & jadwal ringkas
```

---

## 3. Kontrak REST API (`/api/v1`)

Seluruh respons menggunakan format JSON standar:

```json
{
  "status": "success",
  "meta": {
    "total": 30,
    "source": "open-karawang",
    "version": "1.0.0"
  },
  "data": []
}
```

### Daftar Endpoint Utama
- `GET /api/v1/districts` — Daftar 30 kecamatan.
- `GET /api/v1/villages?district_code=321501&postal_code=41311` — Daftar desa/kelurahan dengan filter.
- `GET /api/v1/industrial-estates` — Daftar kawasan industri.
- `GET /api/v1/companies?estate_id=kiic&sector=otomotif` — Daftar perusahaan dalam kawasan.
- `GET /api/v1/facilities?category=flood_zone&district_code=321501` — Daftar fasilitas publik dan titik rawan banjir.
