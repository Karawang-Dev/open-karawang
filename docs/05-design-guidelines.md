# Design Guidelines: Open Karawang

## 1. Arah Visual & Brand Tone

Portal web **Open Karawang** mengusung gaya **Clean Civic Tech**: informatif, teknis, netral, dan mudah dibaca oleh developer maupun warga umum. Fokus utama adalah kejelasan data, peta yang responsif, dan dokumentasi API yang langsung bisa diuji.

---

## 2. Design Tokens (Warna & Tipografi)

### Palet Warna (Light Mode Default, Dark Mode Opsional)
- **Background Primary:** `#F8FAFC` (Slate 50)
- **Surface / Card:** `#FFFFFF` dengan border `#E2E8F0` (Slate 200)
- **Text Primary:** `#0F172A` (Slate 900)
- **Text Secondary:** `#475569` (Slate 600)
- **Primary Accent (Civic Emerald):** `#059669` (Emerald 600) — merepresentasikan pertumbuhan dan data terbuka.
- **Secondary Accent (Industrial Blue):** `#2563EB` (Blue 600) — untuk tautan interaktif dan marker peta kawasan.
- **Alert / Flood Marker:** `#DC2626` (Red 600) — khusus untuk penanda titik rawan banjir.

### Tipografi
- **UI & Heading:** `Inter` atau `Plus Jakarta Sans` (clean sans-serif).
- **Code, API Endpoint & Data:** `JetBrains Mono` (monospace untuk kode wilayah, JSON response, dan `curl` snippet).

---

## 3. Struktur Halaman Utama (Portal Web)

1. **Landing / Overview**:
   - Hero singkat dengan statistik kunci (30 Kecamatan, 309 Desa, Kawasan Industri, Fasilitas Publik).
   - Dua tombol aksi utama: **Explore Map** dan **API Documentation**.
2. **Interactive Civic Map (`/map`)**:
   - Sidebar filter layer (Batas Kecamatan, Kawasan Industri, RS/Puskesmas, Titik Rawan Banjir, Stasiun).
   - Panel detail di sisi kanan saat polygon atau marker diklik.
3. **Dataset Catalog (`/datasets`)**:
   - Daftar dataset yang bisa diunduh langsung dalam format `.json`, `.csv`, dan `.geojson` beserta tanggal pembaruan terakhir.
4. **API Playground (`/docs`)**:
   - Daftar endpoint dengan tombol "Try It" untuk melihat respons JSON langsung di browser.
