// scripts/catalog_exporter/index.js
// Exports master and import-ready catalogs, categories, brands, variants, keywords, FAQs, and internal provenance

const fs = require('fs');
const path = require('path');

const BASE_DIR = path.resolve(__dirname, '..', '..');
const DATA_DIR = path.join(BASE_DIR, 'data');
const PUBLIC_DATA = path.join(BASE_DIR, 'public', 'data');

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(PUBLIC_DATA)) fs.mkdirSync(PUBLIC_DATA, { recursive: true });

function toCsvRow(items) {
  return items.map(val => {
    if (val === null || val === undefined) return '""';
    const s = String(val).replace(/"/g, '""');
    return `"${s}"`;
  }).join(',');
}

function exportCatalog(products, provenanceRecords) {
  console.log(`Exporting deliverables for ${products.length} products...`);

  // 1. data/products_master.json & products_master.csv
  const masterJsonPath = path.join(DATA_DIR, 'products_master.json');
  fs.writeFileSync(masterJsonPath, JSON.stringify(products, null, 2), 'utf8');

  const masterHeaders = [
    'product_id', 'slug', 'product_name', 'generic_name', 'brand_name', 'manufacturer',
    'active_ingredients', 'strength', 'dosage_form', 'route_of_administration', 'pack_size',
    'category', 'subcategory', 'description', 'short_description', 'indications', 'precautions',
    'storage_instructions', 'prescription_status', 'registration_number', 'product_image',
    'product_image_alt', 'image_license_status', 'seo_title', 'meta_description',
    'primary_keyword', 'price', 'currency', 'stock_status', 'product_status', 'data_confidence'
  ];

  const masterRows = [toCsvRow(masterHeaders)];
  for (const p of products) {
    masterRows.push(toCsvRow([
      p.product_id, p.slug, p.product_name, p.generic_name, p.brand_name, p.manufacturer,
      Array.isArray(p.active_ingredients) ? p.active_ingredients.join('; ') : p.active_ingredients,
      p.strength, p.dosage_form, p.route_of_administration, p.pack_size,
      p.category, p.subcategory, p.description, p.short_description, p.indications, p.precautions,
      p.storage_instructions, p.prescription_status, p.registration_number, p.product_image,
      p.product_image_alt, p.image_license_status, p.seo_title, p.meta_description,
      p.primary_keyword, p.price, p.currency, p.stock_status, p.product_status, p.data_confidence
    ]));
  }
  fs.writeFileSync(path.join(DATA_DIR, 'products_master.csv'), masterRows.join('\n'), 'utf8');

  // 2. data/products_import_ready.json & products_import_ready.csv (cleaned, e-commerce ready)
  const importReady = products.map(p => ({
    id: p.product_id,
    sku: p.product_id,
    name: p.product_name,
    slug: p.slug,
    brand: p.brand_name,
    manufacturer: p.manufacturer,
    category: p.category,
    category_label: p.category_label || p.category,
    price: p.price,
    currency: p.currency || 'PKR',
    stock_status: p.stock_status,
    in_stock: p.stock_status === 'InStock',
    prescription_status: p.prescription_status,
    rx_required: p.prescription_status === 'Rx Required',
    dosage_form: p.dosage_form,
    strength: p.strength,
    pack_size: p.pack_size,
    image: p.product_image,
    image_alt: p.product_image_alt,
    description: p.description,
    short_description: p.short_description,
    seo_title: p.seo_title,
    meta_description: p.meta_description,
    primary_keyword: p.primary_keyword,
    drap_registration_no: p.registration_number,
    price_status: p.price == null ? 'unknown' : 'proposed_from_market_observation',
    price_approved: false
  }));

  fs.writeFileSync(path.join(DATA_DIR, 'products_import_ready.json'), JSON.stringify(importReady, null, 2), 'utf8');

  const importHeaders = ['id', 'sku', 'name', 'slug', 'brand', 'manufacturer', 'category', 'category_label', 'price', 'currency', 'stock_status', 'prescription_status', 'dosage_form', 'pack_size', 'image', 'short_description', 'seo_title', 'meta_description'];
  const importRows = [toCsvRow(importHeaders)];
  for (const item of importReady) {
    importRows.push(toCsvRow([
      item.id, item.sku, item.name, item.slug, item.brand, item.manufacturer, item.category, item.category_label,
      item.price, item.currency, item.stock_status, item.prescription_status, item.dosage_form, item.pack_size,
      item.image, item.short_description, item.seo_title, item.meta_description
    ]));
  }
  fs.writeFileSync(path.join(DATA_DIR, 'products_import_ready.csv'), importRows.join('\n'), 'utf8');

  // 3. public/data/products.json (Web storefront format)
  // Stripped of all competitor mentions, strictly customer-facing.
  // No invented ratings, reviews, MRPs, discounts or authenticity claims.
  const publicCatalog = products.map(p => ({
    id: p.product_id,
    name: p.product_name,
    genericName: p.generic_name,
    brand: p.brand_name,
    manufacturer: p.manufacturer,
    category: p.category,
    categoryLabel: p.category_label || p.category,
    type: p.category === 'rx' ? 'rx' : 'otc',
    price: p.price,
    priceStatus: p.price == null ? 'unknown' : 'proposed',
    packSize: p.pack_size,
    dosageForm: p.dosage_form,
    inStock: p.stock_status === 'InStock',
    stockStatus: p.stock_status,
    rxRequired: p.prescription_status === 'Rx Required',
    prescriptionStatus: p.prescription_status,
    coldChainRequired: /insulin|lantus|vaccine|biologic/i.test(p.product_name || ''),
    image: p.product_image,
    imageAlt: p.product_image_alt,
    badge: p.prescription_status === 'Rx Required' ? 'Prescription Required'
      : p.prescription_status === 'OTC' ? 'Over the Counter'
      : 'Status to be confirmed',
    description: p.description,
    seoTitle: p.seo_title,
    metaDescription: p.meta_description,
    drapRegistrationNo: p.registration_number || null
  }));
  fs.writeFileSync(path.join(PUBLIC_DATA, 'products.json'), JSON.stringify(publicCatalog, null, 2), 'utf8');

  // 4. data/categories.csv
  const catSet = new Map();
  for (const p of products) {
    if (!catSet.has(p.category)) {
      catSet.set(p.category, { id: p.category, label: p.category_label || p.category, count: 0 });
    }
    catSet.get(p.category).count++;
  }
  const catRows = [toCsvRow(['category_id', 'category_name', 'sku_count'])];
  for (const c of catSet.values()) {
    catRows.push(toCsvRow([c.id, c.label, c.count]));
  }
  fs.writeFileSync(path.join(DATA_DIR, 'categories.csv'), catRows.join('\n'), 'utf8');

  // 5. data/brands_and_manufacturers.csv
  const brandSet = new Map();
  for (const p of products) {
    const b = p.brand_name || 'Generic';
    if (!brandSet.has(b)) {
      brandSet.set(b, { brand: b, manufacturer: p.manufacturer || b, count: 0 });
    }
    brandSet.get(b).count++;
  }
  const brandRows = [toCsvRow(['brand_name', 'manufacturer', 'product_count'])];
  for (const b of brandSet.values()) {
    brandRows.push(toCsvRow([b.brand, b.manufacturer, b.count]));
  }
  fs.writeFileSync(path.join(DATA_DIR, 'brands_and_manufacturers.csv'), brandRows.join('\n'), 'utf8');

  // 6. data/product_variants.csv
  const variantRows = [toCsvRow(['parent_product_id', 'variant_id', 'variant_name', 'pack_size', 'price', 'in_stock'])];
  for (const p of products) {
    variantRows.push(toCsvRow([p.product_id, `${p.product_id}-V1`, p.pack_size, p.pack_size, p.price, p.stock_status === 'InStock']));
  }
  fs.writeFileSync(path.join(DATA_DIR, 'product_variants.csv'), variantRows.join('\n'), 'utf8');

  // 7. data/product_keywords.csv
  const kwRows = [toCsvRow(['product_id', 'product_name', 'primary_keyword', 'secondary_keywords'])];
  for (const p of products) {
    kwRows.push(toCsvRow([p.product_id, p.product_name, p.primary_keyword, Array.isArray(p.secondary_keywords) ? p.secondary_keywords.join(' | ') : p.secondary_keywords]));
  }
  fs.writeFileSync(path.join(DATA_DIR, 'product_keywords.csv'), kwRows.join('\n'), 'utf8');

  // 8. data/product_faqs.csv
  const faqRows = [toCsvRow(['product_id', 'product_name', 'question', 'answer'])];
  for (const p of products) {
    if (Array.isArray(p.faq)) {
      for (const f of p.faq) {
        faqRows.push(toCsvRow([p.product_id, p.product_name, f.question, f.answer]));
      }
    }
  }
  fs.writeFileSync(path.join(DATA_DIR, 'product_faqs.csv'), faqRows.join('\n'), 'utf8');

  // 9. data/internal_source_provenance.csv (Strictly internal audit)
  const provRows = [toCsvRow(['product_id', 'product_name', 'benchmark_source', 'source_url', 'original_price', 'currency', 'scraped_at'])];
  for (const r of provenanceRecords) {
    provRows.push(toCsvRow([r.product_id, r.product_name, r.source, r.source_url, r.original_price, r.currency, r.scraped_at]));
  }
  fs.writeFileSync(path.join(DATA_DIR, 'internal_source_provenance.csv'), provRows.join('\n'), 'utf8');

  // 10. data/restricted_market_prices.csv (observed market prices — internal only)
  const priceRows = [toCsvRow(['product_id', 'product_name', 'observed_source', 'observed_price_pkr', 'currency', 'observed_at', 'status'])];
  for (const r of provenanceRecords) {
    if (r.original_price == null) continue;
    priceRows.push(toCsvRow([
      r.product_id,
      r.product_name,
      r.source || 'unspecified',
      r.original_price,
      r.currency || 'PKR',
      r.scraped_at || '',
      'observed_market_price_not_selling_price'
    ]));
  }
  fs.writeFileSync(path.join(DATA_DIR, 'restricted_market_prices.csv'), priceRows.join('\n'), 'utf8');

  console.log('Successfully generated all master and import-ready deliverables!');
}

module.exports = { exportCatalog };
