# DESIGN.md — Open Karawang

## Identity & Purpose
**Open Karawang** (`open-karawang`) adalah portal data terbuka dan dokumentasi Civic API untuk Kabupaten Karawang. Antarmuka harus terasa seperti **alat kerja teknis yang terpercaya dan hidup** — bukan landing page pemasaran generik.

## Personality & Mood
- **Editorial Civic Tech**: Tegas, terstruktur, padat informasi yang berguna, dan mudah dipindai.
- **Data-First**: Angka makro, tabel kecamatan, peta interaktif, dan JSON Explorer adalah bintang utama, bukan dekorasi kosong.

## Dials (antislop)
- **ENERGY:** 2 (Terkendali, fokus pada kejelasan data dan interaksi yang responsif)
- **RHYTHM:** 2 (Variasi antara kartu metrik makro, peta interaktif, tabel analitik 30 kecamatan, dan JSON Explorer)
- **MOTION:** 1 (Transisi mikro fungsional pada hover, tab, dan progress bar; tanpa animasi dekoratif berlebihan)

## Palette
- **Background:** `#F8FAFC` (Slate 50)
- **Surface:** `#FFFFFF` dengan border `#E2E8F0` (1px solid)
- **Text Primary:** `#0F172A` (Slate 900)
- **Text Secondary:** `#475569` (Slate 600)
- **Primary Accent (Civic Emerald):** `#059669` — progres cakupan data, indikator positif, CTA utama
- **Secondary Accent (Industrial Blue):** `#2563EB` — tautan, marker kawasan industri, filter aktif
- **Alert / Disaster:** `#DC2626` — indikator kejadian bencana / banjir
- **Code Surface:** `#0F172A` dengan teks `#E2E8F0`

## Typography
- **UI & Heading:** `Plus Jakarta Sans` / `Inter`
- **Data, Kode Wilayah, & JSON:** `JetBrains Mono` (tabular-nums untuk seluruh angka di tabel dan metrik)
