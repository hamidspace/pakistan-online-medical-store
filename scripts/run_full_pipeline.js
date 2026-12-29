// scripts/run_full_pipeline.js
// Master pipeline coordinator for Pakistani pharmaceutical catalog
const fs = require('fs');
const path = require('path');

const { normalizeProduct } = require('./data_normalizer');
const { deduplicateCatalog } = require('./product_deduplicator');
const { generateSeoForProduct } = require('./seo_generator');
const { processImagesForCatalog } = require('./image_processor');
const { exportCatalog } = require('./catalog_exporter');
const { validateCatalog } = require('./catalog_validator');

const BASE_DIR = path.resolve(__dirname, '..');
const RAW_SUMMARY = path.join(BASE_DIR, 'data', 'raw', 'batch_collected_summary.json');
const LOGS_DIR = path.join(BASE_DIR, 'logs');

async function run() {
  console.log('====================================================');
  console.log('STARTING MASTER PHARMACEUTICAL CATALOG PIPELINE');
  console.log('====================================================');

  if (!fs.existsSync(RAW_SUMMARY)) {
    console.error('Raw batch collection not found at:', RAW_SUMMARY);
    process.exit(1);
  }

  const rawRecords = JSON.parse(fs.readFileSync(RAW_SUMMARY, 'utf8'));
  console.log(`[Step 1] Ingested ${rawRecords.length} raw scraped records.`);

  // Step 2: Normalize data & sanitize competitor mentions
  console.log('\n[Step 2] Normalizing products and stripping competitor branding...');
  const normalized = rawRecords.map(r => normalizeProduct(r));
  console.log(`Normalized ${normalized.length} products.`);

  // Step 3: Clinical Deduplication
  console.log('\n[Step 3] Running clinical deduplication...');
  const { uniqueProducts, duplicates, provenance } = deduplicateCatalog(normalized);
  console.log(`Unique products after clinical deduplication: ${uniqueProducts.length} (Duplicates removed: ${duplicates.length})`);

  // Write duplicate products log
  const dupCsv = [
    ['duplicate_id', 'retained_id', 'clinical_key', 'product_name', 'source', 'reason']
  ];
  for (const d of duplicates) {
    dupCsv.push([d.duplicate_id, d.retained_id, d.clinical_key, d.product_name, d.source, d.reason]);
  }
  const dupContent = dupCsv.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
  fs.writeFileSync(path.join(LOGS_DIR, 'duplicate_products.csv'), dupContent, 'utf8');

  // Step 4: Generate Original Pakistani SEO & Clinical Content
  console.log('\n[Step 4] Generating original Pakistani SEO titles, meta descriptions, keywords & FAQs...');
  for (const prod of uniqueProducts) {
    const seo = generateSeoForProduct(prod);
    prod.seo_title = seo.seo_title;
    prod.meta_description = seo.meta_description;
    prod.primary_keyword = seo.primary_keyword;
    prod.secondary_keywords = seo.secondary_keywords;
    prod.description = seo.original_description;
    prod.short_description = seo.original_description.slice(0, 160);
    prod.faq = seo.faq;
  }

  // Step 5: Process Images (Download packshots, map existing, generate placeholders)
  console.log('\n[Step 5] Processing and verifying packaging images...');
  const { products: catalogWithImages, manifest } = await processImagesForCatalog(uniqueProducts);
  console.log(`Processed packshots for ${catalogWithImages.length} items.`);

  // Step 6: Export all required deliverables (CSV & JSON)
  console.log('\n[Step 6] Exporting master and public catalog deliverables...');
  exportCatalog(catalogWithImages, provenance);

  // Step 7: Catalog Validation
  console.log('\n[Step 7] Running comprehensive catalog validator...');
  const valResult = validateCatalog(catalogWithImages);
  console.log('Validation Summary:', JSON.stringify(valResult, null, 2));

  // Write collection log
  const collectionLog = `[${new Date().toISOString()}] PIPELINE EXECUTION SUCCESSFUL
Total Scraped Records: ${rawRecords.length}
Unique Products: ${uniqueProducts.length}
Duplicates Filtered: ${duplicates.length}
Image Packshots Processed: ${manifest.length}
Validation Status: ${valResult.passed}/${valResult.total} passed (${valResult.errorCount} errors)
Deliverables Generated:
- data/products_master.csv & json
- data/products_import_ready.csv & json
- data/categories.csv
- data/brands_and_manufacturers.csv
- data/product_variants.csv
- data/product_keywords.csv
- data/product_faqs.csv
- data/internal_source_provenance.csv
- data/restricted_market_prices.csv
- public/data/products.json
`;
  fs.writeFileSync(path.join(LOGS_DIR, 'collection.log'), collectionLog, 'utf8');

  console.log('\n====================================================');
  console.log('PIPELINE COMPLETED SUCCESSFULLY!');
  console.log('====================================================');
}

run().catch(err => {
  console.error('Pipeline failed:', err);
  process.exit(1);
});
