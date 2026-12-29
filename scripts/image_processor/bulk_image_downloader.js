#!/usr/bin/env node
/**
 * bulk_image_downloader.js — downloads product packshots for bulk-collected records.
 *
 * - one request per unique image URL, sequential with jitter
 * - filenames derived from product slug only (no source/competitor tokens)
 * - validates content-type + minimum size before accepting a file
 * - records an explicit license/reuse status; nothing is claimed as "authorized"
 * - writes data/raw/bulk/image_map.json  { source_url: {file, bytes, mime, status} }
 * - appends every skip/failure to logs/missing_images.csv
 *
 * Usage:
 *   node scripts/image_processor/bulk_image_downloader.js --limit 300
 */

const fs = require('fs');
const path = require('path');

const BASE_DIR = path.resolve(__dirname, '..', '..');
const BULK_DIR = path.join(BASE_DIR, 'data', 'raw', 'bulk');
const OUT_DIR = path.join(BASE_DIR, 'images', 'originals', 'bulk');
const PUB_DIR = path.join(BASE_DIR, 'public', 'images', 'products');
const MAP_FILE = path.join(BULK_DIR, 'image_map.json');
const MISSING_CSV = path.join(BASE_DIR, 'logs', 'missing_images.csv');

for (const d of [OUT_DIR, PUB_DIR, BULK_DIR]) if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });

const UA = 'MedicalStoreCatalogBot/1.0 (+https://medicalstore.web.app; catalog research)';
const DELAY_MIN = 1500;
const DELAY_JITTER = 1200;
const MIN_BYTES = 2048;

function arg(name, fallback) {
  const i = process.argv.indexOf(`--${name}`);
  if (i === -1) return fallback;
  const v = process.argv[i + 1];
  return v && !v.startsWith('--') ? v : true;
}
const LIMIT = parseInt(arg('limit', '0'), 10) || 0;

const sleep = ms => new Promise(r => setTimeout(r, ms));

function slugify(s) {
  return String(s || '').toLowerCase().replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').replace(/-{2,}/g, '-');
}

function csvEscape(v) {
  return `"${String(v == null ? '' : v).replace(/"/g, '""')}"`;
}

function logMissing(product_id, name, reason) {
  fs.appendFileSync(MISSING_CSV, [product_id, name, reason, new Date().toISOString()].map(csvEscape).join(',') + '\n', 'utf8');
}

/** Category-level stock images, favicons and logos are not packshots — treat as missing. */
function isGenericImage(url) {
  return /\/gen-|generic|placeholder|no-?image|default\.(jpg|png|webp)|fav-?icon|fav-2|\/logo|logo\.|icon\./i.test(url);
}

function extFromMime(mime) {
  if (/webp/.test(mime)) return 'webp';
  if (/png/.test(mime)) return 'png';
  if (/jpe?g/.test(mime)) return 'jpg';
  if (/gif/.test(mime)) return 'gif';
  return '';
}

function loadRecords() {
  const files = fs.existsSync(BULK_DIR)
    ? fs.readdirSync(BULK_DIR).filter(f => f.endsWith('.jsonl'))
    : [];
  const rows = [];
  for (const f of files) {
    for (const line of fs.readFileSync(path.join(BULK_DIR, f), 'utf8').split('\n')) {
      if (!line.trim()) continue;
      try { rows.push(JSON.parse(line)); } catch (_) {}
    }
  }
  return rows;
}

async function main() {
  const records = loadRecords();
  const map = fs.existsSync(MAP_FILE) ? JSON.parse(fs.readFileSync(MAP_FILE, 'utf8')) : {};

  // unique image URL -> representative product (for naming + logging)
  const byUrl = new Map();
  for (const r of records) {
    if (!r.image_url) continue;
    if (!byUrl.has(r.image_url)) byUrl.set(r.image_url, r);
  }

  const pending = [...byUrl.entries()].filter(([url]) => !map[url]);
  console.log(`records: ${records.length} | unique image URLs: ${byUrl.size} | already handled: ${Object.keys(map).length} | pending: ${pending.length}`);

  const budget = LIMIT ? Math.min(LIMIT, pending.length) : pending.length;
  let downloaded = 0, skipped = 0, failed = 0;

  for (let i = 0; i < budget; i++) {
    const [url, rec] = pending[i];
    const productId = `BULK-${slugify(rec.name).slice(0, 28)}-${String(rec.source_product_id || '').slice(-6)}`;

    if (isGenericImage(url)) {
      map[url] = { status: 'skipped_generic_category_image' };
      logMissing(productId, rec.name, 'source serves a category-level image, not a packshot');
      skipped++;
      continue;
    }

    let ok = false;
    let lastErr = '';
    for (let attempt = 0; attempt < 2 && !ok; attempt++) {
      try {
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), 30000);
        const res = await fetch(url, {
          signal: ctrl.signal,
          headers: { 'User-Agent': UA, 'Accept': 'image/webp,image/png,image/jpeg,*/*' },
        });
        clearTimeout(t);

        if (!res.ok) { lastErr = `HTTP ${res.status}`; await sleep(1200); continue; }

        const mime = res.headers.get('content-type') || '';
        const ext = extFromMime(mime);
        if (!ext) { lastErr = `unexpected content-type ${mime}`; break; }

        const buf = Buffer.from(await res.arrayBuffer());
        if (buf.length < MIN_BYTES) { lastErr = `file too small (${buf.length} bytes)`; break; }

        const slug = slugify(rec.name);
        const fileBase = `${slug}${rec.source_product_id ? '-' + rec.source_product_id : ''}`;
        const fileName = `${fileBase}.${ext}`;
        fs.writeFileSync(path.join(OUT_DIR, fileName), buf);
        fs.writeFileSync(path.join(PUB_DIR, fileName), buf);

        map[url] = {
          status: 'downloaded_pending_rights_verification',
          file: fileName,
          bytes: buf.length,
          mime,
          product_name: rec.name,
          downloaded_at: new Date().toISOString(),
        };
        downloaded++;
        ok = true;
      } catch (e) {
        lastErr = e.message;
      }
    }

    if (!ok) {
      map[url] = { status: 'failed', reason: lastErr };
      logMissing(productId, rec.name, `image download failed: ${lastErr}`);
      failed++;
    }

    if ((i + 1) % 25 === 0) {
      fs.writeFileSync(MAP_FILE, JSON.stringify(map, null, 1), 'utf8');
      console.log(`  ${i + 1}/${budget} | downloaded ${downloaded} | skipped ${skipped} | failed ${failed}`);
    }
    await sleep(DELAY_MIN + Math.random() * DELAY_JITTER);
  }

  fs.writeFileSync(MAP_FILE, JSON.stringify(map, null, 1), 'utf8');
  console.log(`\nDone. downloaded ${downloaded}, skipped ${skipped}, failed ${failed}`);
  console.log(`map: ${MAP_FILE}`);
}

main().catch(e => { console.error('Fatal:', e); process.exit(1); });
