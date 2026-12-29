// scripts/product_deduplicator/index.js
// Clinical deduplication preserving distinct formulations and strengths

const fs = require('fs');
const path = require('path');

function generateClinicalKey(item) {
  const brand = (item.brand_name || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const form = (item.dosage_form || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const strength = (item.strength || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const pack = (item.pack_size || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  return `${brand}_${form}_${strength}_${pack}`;
}

function deduplicateCatalog(products) {
  const seen = new Map();
  const uniqueList = [];
  const duplicateLog = [];
  const provenanceRecords = [];

  for (const prod of products) {
    const key = generateClinicalKey(prod);

    // Track provenance record
    provenanceRecords.push({
      product_id: prod.product_id,
      product_name: prod.product_name,
      source: prod.source || 'Competitor Benchmark',
      source_url: prod.source_url || 'Internal Repository',
      original_price: prod.price,
      currency: prod.currency || 'PKR',
      scraped_at: prod.scraped_at || new Date().toISOString()
    });

    if (seen.has(key)) {
      const existing = seen.get(key);
      duplicateLog.push({
        duplicate_id: prod.product_id,
        retained_id: existing.product_id,
        clinical_key: key,
        product_name: prod.product_name,
        source: prod.source || 'Unknown',
        reason: 'Identical brand, formulation, strength, and pack size'
      });
      // Optionally merge raw image URLs if existing does not have image
      if ((!existing.raw_images || existing.raw_images.length === 0) && prod.raw_images && prod.raw_images.length > 0) {
        existing.raw_images = prod.raw_images;
      }
    } else {
      seen.set(key, prod);
      uniqueList.push(prod);
    }
  }

  return {
    uniqueProducts: uniqueList,
    duplicates: duplicateLog,
    provenance: provenanceRecords
  };
}

module.exports = {
  generateClinicalKey,
  deduplicateCatalog
};
