// scripts/catalog_validator/index.js
// Validates schema conformance, competitor sanitization, image existence, and price sanity

const fs = require('fs');
const path = require('path');

const BASE_DIR = path.resolve(__dirname, '..', '..');
const PUBLIC_IMG = path.join(BASE_DIR, 'public', 'images', 'products');
const LOGS_DIR = path.join(BASE_DIR, 'logs');

const FORBIDDEN_COMPETITOR_TERMS = [
  'dvago',
  'dawaai',
  'servaid',
  'ailaaj',
  'medlife',
  'dwatson',
  'clinix',
  'chughtai',
  'mrmedicinemart',
  'healthwire'
];

function validateProduct(product) {
  const errors = [];

  // Required fields check
  const required = ['product_id', 'slug', 'product_name', 'brand_name', 'manufacturer', 'dosage_form', 'pack_size', 'category', 'description', 'price', 'product_image'];
  for (const f of required) {
    if (!product[f] && product[f] !== 0) {
      errors.push(`Missing required field: ${f}`);
    }
  }

  // Price validation
  if (typeof product.price !== 'number' || isNaN(product.price) || product.price <= 0) {
    errors.push(`Invalid price: ${product.price}`);
  }

  // Competitor sanitization audit
  const publicTexts = [
    product.product_name,
    product.slug,
    product.description,
    product.short_description,
    product.seo_title,
    product.meta_description,
    product.product_image
  ].filter(Boolean).join(' ').toLowerCase();

  for (const term of FORBIDDEN_COMPETITOR_TERMS) {
    if (publicTexts.includes(term)) {
      errors.push(`Forbidden competitor brand token detected in public data: "${term}"`);
    }
  }

  // Image existence check
  if (product.product_image) {
    const localImgRel = product.product_image.replace(/^\/images\/products\//, '');
    const localImgPath = path.join(PUBLIC_IMG, localImgRel);
    if (!fs.existsSync(localImgPath)) {
      errors.push(`Referenced image file does not exist on disk: ${localImgPath}`);
    }
  }

  return errors;
}

function validateCatalog(products) {
  const validationErrors = [['product_id', 'product_name', 'error_type', 'details', 'timestamp']];
  let passedCount = 0;

  for (const prod of products) {
    const errs = validateProduct(prod);
    if (errs.length > 0) {
      for (const err of errs) {
        validationErrors.push([prod.product_id, prod.product_name, 'Validation Failure', err, new Date().toISOString()]);
      }
    } else {
      passedCount++;
    }
  }

  // Write logs/validation_errors.csv
  const csvContent = validationErrors.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
  fs.writeFileSync(path.join(LOGS_DIR, 'validation_errors.csv'), csvContent, 'utf8');

  return {
    total: products.length,
    passed: passedCount,
    failed: products.length - passedCount,
    errorCount: validationErrors.length - 1
  };
}

module.exports = { validateProduct, validateCatalog };
