import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const root = process.cwd();
let hasError = false;

function readJson(relPath) {
  const fullPath = resolve(root, relPath);
  if (!existsSync(fullPath)) {
    console.error(`[FAIL] File tidak ditemukan: ${relPath}`);
    hasError = true;
    return null;
  }
  try {
    return JSON.parse(readFileSync(fullPath, 'utf8'));
  } catch (err) {
    console.error(`[FAIL] JSON tidak valid di ${relPath}: ${err.message}`);
    hasError = true;
    return null;
  }
}

function assert(condition, message) {
  if (!condition) {
    console.error(`[FAIL] ${message}`);
    hasError = true;
  }
}

// 1. Validasi districts.json
const districts = readJson('data/administrative/districts.json');
const districtCodes = new Set();
if (Array.isArray(districts)) {
  for (const d of districts) {
    assert(typeof d.code === 'string' && d.code.length === 6, `District code harus 6 digit: ${JSON.stringify(d)}`);
    assert(typeof d.name === 'string' && d.name.length > 0, `District name wajib diisi: ${d.code}`);
    assert(!districtCodes.has(d.code), `Duplikat district code: ${d.code}`);
    districtCodes.add(d.code);
  }
  console.log(`[OK] districts.json (${districts.length} kecamatan)`);
}

// 2. Validasi villages.json
const villages = readJson('data/administrative/villages.json');
const villageCodes = new Set();
if (Array.isArray(villages)) {
  for (const v of villages) {
    assert(typeof v.code === 'string' && v.code.length === 10, `Village code harus 10 digit: ${JSON.stringify(v)}`);
    assert(districtCodes.has(v.district_code), `district_code ${v.district_code} pada desa ${v.name} tidak ada di districts.json`);
    assert(v.type === 'desa' || v.type === 'kelurahan', `type harus 'desa' atau 'kelurahan' pada ${v.name}`);
    assert(typeof v.postal_code === 'string' && /^\d{5}$/.test(v.postal_code), `postal_code harus 5 digit pada ${v.name}`);
    assert(!villageCodes.has(v.code), `Duplikat village code: ${v.code}`);
    villageCodes.add(v.code);
  }
  console.log(`[OK] villages.json (${villages.length} desa/kelurahan)`);
}

// 3. Validasi estates.json
const estates = readJson('data/industrial/estates.json');
if (Array.isArray(estates)) {
  for (const e of estates) {
    assert(typeof e.id === 'string' && e.id.length > 0, `Estate id wajib diisi: ${JSON.stringify(e)}`);
    assert(typeof e.name === 'string' && e.name.length > 0, `Estate name wajib diisi: ${e.id}`);
    assert(typeof e.lat === 'number' && typeof e.lng === 'number', `Koordinat lat/lng harus angka pada ${e.id}`);
  }
  console.log(`[OK] estates.json (${estates.length} kawasan industri)`);
}

if (hasError) {
  process.exit(1);
}
console.log('[PASS] Semua dataset valid.');
