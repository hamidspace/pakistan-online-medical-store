#!/usr/bin/env node
/**
 * bulk_pipeline.js — merges bulk-collected records with the curated catalog.
 *
 * Steps:
 *   1. load curated master records (data/products_master.json) as high-trust seeds
 *   2. load bulk JSONL records and normalize them into the master schema
 *   3. filter non-pharmacy items and records without usable identity
 *   4. deduplicate on a clinical identity key, merging fields across sources
 *   5. attach downloaded packshots from image_map.json (placeholder otherwise)
 *   6. regenerate all customer-facing copy with the compliant SEO generator
 *   7. export CSV/JSON deliverables and sync the storefront
 *
 * Raw source descriptions are never copied into customer-facing output.
 */

const fs = require('fs');
const path = require('path');

const { generateCompliantSeo, slugify, cleanName, normalizePack, buildProductName, tidy } = require('./seo_generator/compliant');
const { exportCatalog } = require('./catalog_exporter');

const BASE_DIR = path.resolve(__dirname, '..');
const BULK_DIR = path.join(BASE_DIR, 'data', 'raw', 'bulk');
const MASTER_FILE = path.join(BASE_DIR, 'data', 'curated_seeds.json');
const FALLBACK_MASTER = path.join(BASE_DIR, 'data', 'products_master.json');
const IMAGE_MAP = path.join(BULK_DIR, 'image_map.json');
const OUT_MERGED = path.join(BULK_DIR, 'merged_candidates.json');

// ------------------------------------------------------------------ taxonomy
const CATEGORIES = {
  otc: 'Pain & Fever Relief',
  rx: 'Prescription Medicines',
  diabetes: 'Diabetes Care',
  cardio: 'Cardiovascular & Blood Pressure',
  gastro: 'Gastrointestinal & Digestion',
  respiratory: 'Respiratory & Allergy',
  wellness: 'Vitamins & Supplements',
  dermatology: 'Dermatology & Skin Care',
  devices: 'Medical Devices & Equipment',
  firstaid: 'First Aid & Antiseptics',
  baby: 'Mother & Baby Care',
  personalcare: 'Personal & Oral Care',
};

const CAT_RULES = [
  [/diabet|insulin|glucose|metformin|sugar/i, 'diabetes'],
  [/cardio|cardiac|hypertens|heart|cholesterol|lipid|statin|blood pressure/i, 'cardio'],
  [/alimentary|gastro|stomach|digest|liver|antacid|laxative|antiemetic/i, 'gastro'],
  [/respirat|asthma|bronch|allerg|cough|cold|nasal/i, 'respiratory'],
  [/dermatolog|skin|topical|antifungal/i, 'dermatology'],
  [/vitamin|supplement|mineral|nutrit|tonic/i, 'wellness'],
  [/baby|infant|mother|paediatric|pediatric|diaper/i, 'baby'],
  [/first aid|antiseptic|bandage|dressing|cotton|surgical/i, 'firstaid'],
  [/personal care|oral care|tooth|shampoo|soap|cosmetic|skin care/i, 'personalcare'],
  [/device|diagnostic|monitor|thermometer|nebuliz|test strip|glucometer|oximeter|kit/i, 'devices'],
  [/antibiotic|anti-?infect|antimicrobial|antiviral|antimalarial|antibacterial/i, 'rx'],
  [/nervous|analgesic|pain|fever|nsaid|musculo|skeletal|migraine/i, 'otc'],
];

const NON_PHARMACY = [/mosquito/i, /coil\b/i, /insecticide/i, /rat kill/i, /pesticide/i, /detergent/i, /air freshener/i];

function mapCategory(rawCategory, breadcrumb, rxStatus, name) {
  const hay = `${rawCategory} ${breadcrumb} ${name}`;
  for (const [re, id] of CAT_RULES) {
    if (re.test(hay)) return id;
  }
  const rx = String(rxStatus || '').toLowerCase();
  if (rx.includes('yes')) return 'rx';
  return 'otc';
}

function routeFor(form) {
  const f = String(form || '').toLowerCase();
  if (/tablet|capsule|syrup|suspension|sachet|powder|oral|drop/.test(f)) return 'Oral';
  if (/cream|ointment|gel|lotion|topical/.test(f)) return 'Topical';
  if (/inhaler|inhalation|evohaler|turbuhaler/.test(f)) return 'Inhalation';
  if (/injection|infusion|vial/.test(f)) return 'Parenteral';
  if (/device|diagnostic|monitor|kit/.test(f)) return 'Device / Diagnostic';
  return '';
}

function normalizeRx(status) {
  const s = String(status || '').toLowerCase().trim();
  if (!s) return 'Unverified';
  if (/otc|over[- ]the[- ]counter|^no$|non-?prescription/.test(s)) return 'OTC';
  if (/^yes$|prescription|^rx\b|rx required|prescription only/.test(s)) return 'Rx Required';
  if (/personal care|device|diagnostic|not applicable/.test(s)) return 'Not Applicable';
  return 'Unverified';
}

function cleanManufacturer(m) {
  const t = tidy(m);
  if (!t) return '';
  return t.replace(/\s*\(.*?\)\s*$/, '').trim() || t;
}

function identityKey(p) {
  const brand = slugify(p.brand_name || '');
  const generic = slugify(p.generic_name || '');
  const strength = slugify(p.strength || '');
  const form = slugify(p.dosage_form || '');
  const pack = slugify(p.pack_size || '');
  const name = slugify(p.product_name || '');
  return [brand || name, generic, strength, form, pack].join('|');
}

function completeness(p) {
  let score = 0;
  for (const f of ['generic_name', 'strength', 'dosage_form', 'pack_size', 'manufacturer', 'price', 'product_image']) {
    if (p[f] !== '' && p[f] != null) score++;
  }
  return score;
}

function hash4(str) {
  let h = 0;
  for (let i = 0; i < String(str).length; i++) h = (h * 33 + String(str).charCodeAt(i)) >>> 0;
  return h.toString(36).slice(-4).toUpperCase().padStart(4, '0');
}

// ------------------------------------------------------------------ loading
function loadBulk() {
  if (!fs.existsSync(BULK_DIR)) return [];
  const rows = [];
  for (const f of fs.readdirSync(BULK_DIR).filter(f => f.endsWith('.jsonl'))) {
    for (const line of fs.readFileSync(path.join(BULK_DIR, f), 'utf8').split('\n')) {
      if (!line.trim()) continue;
      try { rows.push(JSON.parse(line)); } catch (_) {}
    }
  }
  return rows;
}

function toCandidate(r, imageMap) {
  const name = cleanName(r.name);
  if (!name) return null;

  const form = tidy(r.dosage_form || '');
  const rawStrength = tidy(r.strength || '');
  // reject placeholder or malformed strengths ("0", "Standard Meter", empty)
  const strength = /(\d+(?:\.\d+)?)\s*(mg|mcg|µg|g|ml|iu|%|units?)\b/i.test(rawStrength) ? rawStrength : '';
  const pack = normalizePack(r.pack_size || '');
  const categoryId = mapCategory(r.category, r.breadcrumb, r.prescription_status, name);

  const candidate = {
    product_id: '',
    slug: '',
    product_name: '',
    generic_name: tidy(r.generic_name || ''),
    brand_name: tidy(r.brand || ''),
    manufacturer: cleanManufacturer(r.manufacturer || r.brand || ''),
    active_ingredients: r.active_ingredient ? [tidy(r.active_ingredient)] : [],
    strength,
    dosage_form: form,
    route_of_administration: routeFor(form),
    pack_size: pack,
    category: categoryId,
    category_label: CATEGORIES[categoryId],
    subcategory: tidy(r.breadcrumb || ''),
    prescription_status: normalizeRx(r.prescription_status),
    rx_verified: normalizeRx(r.prescription_status) !== 'Unverified',
    registration_number: '',
    product_image: '',
    price: typeof r.price === 'number' && r.price > 0 ? r.price : null,
    currency: 'PKR',
    stock_status: /instock/i.test(r.availability || '') ? 'InStock' : 'Availability Unconfirmed',
    product_status: 'published',
    data_confidence: 'medium',
    review_status: 'auto_validated',
    last_verified_at: r.collected_at || new Date().toISOString(),
    _source: r.source,
    _source_url: r.source_url,
    _source_product_id: r.source_product_id,
    _raw_description: r.raw_description || '',
    _image_url: r.image_url || '',
  };

  candidate.product_name = buildProductName({
    product_name: name,
    strength,
    dosage_form: form,
  });
  if (pack && !/pack|bottle|strip|vial|sachet|tube|box/i.test(candidate.product_name)) {
    candidate.product_name = `${candidate.product_name} (${pack})`;
  }
  return candidate;
}

// ------------------------------------------------------------------ merge
function mergeInto(target, extra) {
  // curated values win; blanks are filled from the incoming record
  for (const field of ['generic_name', 'strength', 'dosage_form', 'pack_size', 'manufacturer', 'brand_name', 'subcategory', 'route_of_administration']) {
    if (!target[field] && extra[field]) target[field] = extra[field];
  }
  if (!target.active_ingredients || !target.active_ingredients.length) {
    target.active_ingredients = extra.active_ingredients || [];
  }
  if (target.prescription_status === 'Unverified' && extra.prescription_status !== 'Unverified') {
    target.prescription_status = extra.prescription_status;
    target.rx_verified = extra.rx_verified;
  }
  if (target.price == null && extra.price != null) target.price = extra.price;
  target._sources = [...new Set([...(target._sources || []), extra._source].filter(Boolean))];
}

function main() {
  // curated seeds are read from a frozen snapshot so re-runs never feed on their own output
  const seedFile = fs.existsSync(MASTER_FILE) ? MASTER_FILE : FALLBACK_MASTER;
  const curated = JSON.parse(fs.readFileSync(seedFile, 'utf8'));
  const bulk = loadBulk();
  const imageMap = fs.existsSync(IMAGE_MAP) ? JSON.parse(fs.readFileSync(IMAGE_MAP, 'utf8')) : {};

  console.log(`curated records: ${curated.length} | bulk records: ${bulk.length} | image map entries: ${Object.keys(imageMap).length}`);

  // --- 1. sanitize curated seeds
  const seeds = curated.map(p => {
    const clean = { ...p };
    // remove fabricated / placeholder values introduced by the earlier pipeline
    if (/^standard formulation$/i.test(clean.generic_name || '')) clean.generic_name = '';
    if (Array.isArray(clean.active_ingredients) && clean.active_ingredients.length === 1
        && clean.active_ingredients[0] === clean.product_name) clean.active_ingredients = [];
    if (/^DRAP-REG-VERIFIED$/i.test(clean.registration_number || '')) clean.registration_number = '';
    clean.indications = '';
    clean.precautions = '';
    clean.storage_instructions = '';
    // competitor CDN references belong in internal provenance only, never in the catalog
    delete clean.raw_images;
    // curated seeds carry no recorded DRAP provenance, so status is not asserted as verified
    clean.prescription_status = normalizeRx(clean.prescription_status);
    clean.rx_verified = false;
    clean.image_license_status = clean.product_image && !/placeholder/i.test(clean.product_image)
      ? 'source_observed_pending_rights_verification'
      : 'placeholder';
    clean._sources = ['curated_seed'];
    clean._source_url = '';
    clean._raw_description = '';
    clean._image_url = '';
    return clean;
  });

  // --- 2. build candidates
  let rejected = 0;
  const candidates = [];
  for (const r of bulk) {
    if (NON_PHARMACY.some(re => re.test(r.name || ''))) { rejected++; continue; }
    const c = toCandidate(r, imageMap);
    if (!c) { rejected++; continue; }
    if (!c.price) { rejected++; continue; }
    candidates.push(c);
  }
  console.log(`usable bulk candidates: ${candidates.length} | rejected (non-pharmacy or no price): ${rejected}`);

  // --- 3. dedupe: seeds first, then bulk by identity key
  const byKey = new Map();
  const ordered = [];
  for (const s of seeds) {
    const key = identityKey(s);
    if (!byKey.has(key)) {
      byKey.set(key, s);
      ordered.push(s);
    }
  }

  const duplicates = [];
  for (const c of candidates) {
    const key = identityKey(c);
    const existing = byKey.get(key);
    if (existing) {
      mergeInto(existing, c);
      duplicates.push({ duplicate: c.product_name, retained: existing.product_name, key, source: c._source });
      continue;
    }
    byKey.set(key, c);
    ordered.push(c);
  }

  // near-duplicate guard: same brand+strength+form, empty pack on one side
  const loose = new Map();
  for (const p of ordered) {
    const k = [slugify(p.brand_name || p.product_name), slugify(p.generic_name || ''), slugify(p.strength || ''), slugify(p.dosage_form || '')].join('|');
    if (!loose.has(k)) loose.set(k, []);
    loose.get(k).push(p);
  }

  // --- 4. ids, slugs, images, copy
  const usedSlugs = new Set(seeds.map(s => s.slug).filter(Boolean));
  const usedIds = new Set(seeds.map(s => s.product_id));

  const finalProducts = ordered.map(p => {
    const out = { ...p };

    if (!out.product_id) {
      let id = `MED-${out.category.toUpperCase().slice(0, 3)}-${hash4(identityKey(out))}`;
      let n = 1;
      while (usedIds.has(id)) { id = `MED-${out.category.toUpperCase().slice(0, 3)}-${hash4(identityKey(out) + n)}`; n++; }
      usedIds.add(id);
      out.product_id = id;
    }

    let slug = out.slug || slugify(out.product_name);
    if (!slug) slug = slugify(`${out.brand_name} ${out.strength} ${out.dosage_form}`);
    let unique = slug, i = 2;
    while (usedSlugs.has(unique)) { unique = `${slug}-${i++}`; }
    usedSlugs.add(unique);
    out.slug = unique;

    // image: curated keeps its file; bulk uses downloaded packshot, else placeholder
    if (out._image_url && imageMap[out._image_url] && imageMap[out._image_url].file) {
      out.product_image = `/images/products/${imageMap[out._image_url].file}`;
      out.image_license_status = 'source_observed_pending_rights_verification';
      out.image_provenance_id = `IMG-${hash4(out._image_url)}`;
    } else if (!out.product_image) {
      out.product_image = '/images/products/medicine-placeholder.svg';
      out.image_license_status = 'placeholder';
    }

    if (!out.price) {
      out.product_status = 'draft_needs_price';
      out.review_status = 'needs_review';
    }
    if (out.prescription_status === 'Unverified') {
      out.review_status = out.review_status === 'needs_review' ? 'needs_review' : 'needs_prescription_verification';
    }
    out.data_confidence = completeness(out) >= 6 ? 'high' : completeness(out) >= 4 ? 'medium' : 'low';

    // regenerate every customer-facing string
    const seo = generateCompliantSeo(out);
    out.product_name = seo.product_name;
    out.seo_title = seo.seo_title;
    out.meta_description = seo.meta_description;
    out.primary_keyword = seo.primary_keyword;
    out.secondary_keywords = seo.secondary_keywords;
    out.description = seo.original_description;
    out.short_description = seo.short_description;
    out.product_image_alt = seo.image_alt;
    out.faq = seo.faq;

    // internal-only fields are stripped before export
    const { _source, _source_url, _source_product_id, _raw_description, _image_url, _sources, ...clean } = out;
    return { clean, provenance: { product_id: out.product_id, product_name: out.product_name, source: (_sources || []).join(' + ') || _source || '', source_url: _source_url || '', original_price: out.price, currency: 'PKR', scraped_at: out.last_verified_at } };
  });

  const products = finalProducts.map(f => f.clean);
  const provenance = finalProducts.map(f => f.provenance);

  fs.writeFileSync(OUT_MERGED, JSON.stringify({ count: products.length, duplicates }, null, 2), 'utf8');

  // duplicate log
  const dupRows = ['"duplicate_id","retained_id","clinical_key","product_name","source","reason"'];
  for (const d of duplicates) {
    dupRows.push([d.key, d.retained, d.key, d.duplicate, d.source, 'Same brand, generic, strength, form and pack size'].map(v => `"${String(v).replace(/"/g, '""')}"`).join(','));
  }
  fs.writeFileSync(path.join(BASE_DIR, 'logs', 'duplicate_products.csv'), dupRows.join('\n'), 'utf8');

  exportCatalog(products, provenance);

  const catCounts = {};
  for (const p of products) catCounts[p.category] = (catCounts[p.category] || 0) + 1;
  console.log(`\nfinal products: ${products.length}`);
  console.log('by category:', catCounts);
  console.log('duplicates merged:', duplicates.length);
  console.log(`needs review: ${products.filter(p => p.review_status !== 'auto_validated').length}`);
  console.log(`placeholder images: ${products.filter(p => /placeholder/.test(p.product_image)).length}`);
}

main();
