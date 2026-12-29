/**
 * Automated Verification & Compliance Test Suite for MedicalStore.web.app
 */

const fs = require('fs');
const path = require('path');

const MANDATORY_PHONE = '923074647635';
const PUBLIC_DIR = path.resolve(__dirname, '..', 'public');

let passed = 0;
let failed = 0;

function assert(condition, testName) {
  if (condition) {
    console.log(`[PASS] ${testName}`);
    passed++;
  } else {
    console.error(`[FAIL] ${testName}`);
    failed++;
  }
}

console.log('=== RUNNING AUTOMATED COMPLIANCE & INTEGRITY TESTS ===\n');

// Test 1: Check prohibited contact links in index.html
const indexHtml = fs.readFileSync(path.join(PUBLIC_DIR, 'index.html'), 'utf8');
const hasTel = /href=["']tel:/i.test(indexHtml);
const hasMailto = /href=["']mailto:/i.test(indexHtml);
const hasSms = /href=["']sms:/i.test(indexHtml);
const hasTg = /t\.me\//i.test(indexHtml);

assert(!hasTel, 'Zero tel: links in index.html');
assert(!hasMailto, 'Zero mailto: links in index.html');
assert(!hasSms, 'Zero sms: links in index.html');
assert(!hasTg, 'Zero telegram links in index.html');

// Test 2: Check WhatsApp number strictly matches 923074647635
const appJs = fs.readFileSync(path.join(PUBLIC_DIR, 'app.js'), 'utf8');
const waNumberInJs = appJs.includes(`const WHATSAPP_NUMBER = '${MANDATORY_PHONE}';`);
assert(waNumberInJs, `app.js uses exact mandatory WhatsApp number: ${MANDATORY_PHONE}`);

const waMatchesInHtml = indexHtml.match(/wa\.me\/([0-9]+)/g) || [];
let allHtmlWaCorrect = true;
waMatchesInHtml.forEach(m => {
  if (!m.includes(MANDATORY_PHONE)) allHtmlWaCorrect = false;
});
assert(allHtmlWaCorrect && waMatchesInHtml.length > 0, `All HTML WhatsApp URLs (${waMatchesInHtml.length}) target +${MANDATORY_PHONE}`);

// Test 3: Catalog and Image Integrity
const productsJson = JSON.parse(fs.readFileSync(path.join(PUBLIC_DIR, 'data', 'products.json'), 'utf8'));
assert(productsJson.length >= 20, `Products catalog has ${productsJson.length} items (expected >= 20)`);

let allImagesExist = true;
let missingImages = [];
productsJson.forEach(p => {
  const relPath = p.image.replace(/^\//, '');
  const fullPath = path.join(PUBLIC_DIR, relPath);
  if (!fs.existsSync(fullPath)) {
    allImagesExist = false;
    missingImages.push(relPath);
  }
});
assert(allImagesExist, `All ${productsJson.length} product images physically exist on disk (Missing: ${missingImages.join(', ') || 'None'})`);

// Test 4: Pricing and DRAP Registration
// Compliance rule: never fabricate registration numbers. A product either has a
// verified registration number or is explicitly flagged pending verification.
let allValidPricing = true;
let allHaveDrapOrPending = true;
let drapPendingCount = 0;
productsJson.forEach(p => {
  if (typeof p.price !== 'number' || p.price <= 0) allValidPricing = false;
  if (!p.drapRegistrationNo && p.registrationStatus !== 'pending_pharmacist_verification') allHaveDrapOrPending = false;
  if (p.registrationStatus === 'pending_pharmacist_verification') drapPendingCount++;
});
assert(allValidPricing, 'All products have positive PKR market-reference pricing');
assert(allHaveDrapOrPending, `All products have DRAP registration numbers or are explicitly flagged pending verification (${drapPendingCount} pending)`);

// Test 5: SEO and Structured Data
const hasJsonLd = indexHtml.includes('application/ld+json') && indexHtml.includes('"@type": "Pharmacy"');
const hasCanonical = indexHtml.includes('rel="canonical" href="https://medicalstore.web.app/"');
const hasOg = indexHtml.includes('og:title') && indexHtml.includes('og:image');

assert(hasJsonLd, 'Valid Schema.org Pharmacy JSON-LD structured data');
assert(hasCanonical, 'Valid Canonical URL tag to https://medicalstore.web.app/');
assert(hasOg, 'Valid OpenGraph metadata');

console.log(`\n=== TEST RESULTS: ${passed} PASSED, ${failed} FAILED ===`);
if (failed > 0) process.exit(1);
