# User Personas & User Journey: Open Karawang

## 1. Persona Utama

### Persona A: Raka (Full-Stack Developer Lokal)
- **Profil**: Usia 25 tahun, bekerja remote/freelance di Karawang, sering membangun aplikasi UMKM, logistik lokal, dan proyek komunitas.
- **Pain Points**: Setiap kali membuat form alamat Karawang, harus mencari daftar kecamatan/kelurahan dan kode pos dari berbagai blog yang datanya sering tidak sinkron.
- **Kebutuhan**: Endpoint REST API yang cepat, CORS-enabled, dan format JSON yang konsisten untuk dropdown alamat atau validasi wilayah.

### Persona B: Nadia (Mahasiswa Tingkat Akhir / Peneliti GIS)
- **Profil**: Usia 21 tahun, mahasiswa Teknik Informatika / Perencanaan Wilayah yang sedang menyusun skripsi tentang pemetaan titik rawan banjir dan sebaran fasilitas kesehatan di Karawang.
- **Pain Points**: Data BPS berbentuk PDF yang sulit di-parse, dan file shapefile peta sering terlalu berat atau tidak memiliki atribut kode wilayah yang seragam.
- **Kebutuhan**: File GeoJSON ringan dan CSV bersih yang siap diimpor ke QGIS, Python (Pandas/GeoPandas), atau Leaflet.

### Persona C: Dimas (Warga & Pengurus Komunitas)
- **Profil**: Usia 30 tahun, aktif di komunitas lokal dan sering membantu warga mencari informasi fasilitas publik atau rute transportasi.
- **Pain Points**: Informasi lokasi Puskesmas, titik rawan banjir Citarum/Cibeet, dan jadwal stasiun KRL/KAI tersebar di banyak grup chat atau situs berbeda.
- **Kebutuhan**: Portal web yang ringan, bisa dibuka di HP, dan langsung menampilkan peta interaktif tanpa harus mengerti coding.

---

## 2. User Journey Utama

### Journey 1: Konsumsi API oleh Developer (Raka)
1. Membuka portal `open-karawang` dan masuk ke halaman **API Docs**.
2. Memilih endpoint `/api/v1/villages?district_code=321501` dan menguji langsung di browser.
3. Menyalin snippet `fetch()` ke dalam proyek aplikasi webnya.
4. Aplikasi langsung mendapatkan data 309 desa/kelurahan dengan latensi di bawah 100ms.

### Journey 2: Unduh Dataset oleh Peneliti (Nadia)
1. Membuka halaman **Datasets** di portal web (atau langsung clone repositori GitHub).
2. Memfilter kategori "Batas Administrasi" dan "Kebencanaan (Titik Rawan Banjir)".
3. Mengunduh file `karawang-districts.geojson` dan `flood-zones.csv`.
4. Langsung memproses data di QGIS / Jupyter Notebook tanpa perlu membersihkan format kolom.
