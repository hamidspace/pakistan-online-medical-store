// scripts/data_normalizer/index.js
// Standardizes pharmaceutical data fields and cleans competitor branding

const fs = require('fs');
const path = require('path');

const SEED_FILE = path.resolve(__dirname, '..', 'catalog_collector', 'seed_products.json');
let benchmarkMap = new Map();
if (fs.existsSync(SEED_FILE)) {
  try {
    const seeds = JSON.parse(fs.readFileSync(SEED_FILE, 'utf8'));
    benchmarkMap = new Map(seeds.map(s => [s.id, s.benchmark_price]));
  } catch (e) {}
}

const COMPETITOR_PATTERNS = [
  /dvago/gi,
  /dawaai(?:\.pk)?/gi,
  /servaid/gi,
  /ailaaj/gi,
  /medlife(?:\.pk)?/gi,
  /d\.?\s*watson/gi,
  /clinix/gi,
  /chughtai(?:\s*lab|\s*pharmacy)?/gi,
  /mrmedicinemart/gi,
  /healthwire(?:\.pk)?/gi,
  /buy online at [a-z0-9\s]+/gi,
  /order online at [a-z0-9\s]+/gi,
  /available exclusively at [a-z0-9\s]+/gi,
  /https?:\/\/[^\s]+/gi
];

function sanitizeCompetitorText(text) {
  if (!text || typeof text !== 'string') return '';
  let cleaned = text;
  for (const pat of COMPETITOR_PATTERNS) {
    cleaned = cleaned.replace(pat, '');
  }
  // Clean dangling phrases and excessive whitespace
  cleaned = cleaned.replace(/\s{2,}/g, ' ')
                   .replace(/only from\s*/gi, '')
                   .replace(/delivered at your door step only from\s*/gi, 'delivered reliably across Pakistan ')
                   .trim();
  return cleaned;
}

function normalizeDosageForm(formStr) {
  if (!formStr) return '';
  const s = formStr.toLowerCase();
  if (s.includes('tab')) return 'Tablets';
  if (s.includes('cap')) return 'Capsules';
  if (s.includes('susp')) return 'Suspension';
  if (s.includes('syp') || s.includes('syrup')) return 'Syrup';
  if (s.includes('drop')) return 'Drops';
  if (s.includes('cream')) return 'Cream';
  if (s.includes('oint')) return 'Ointment';
  if (s.includes('gel')) return 'Gel';
  if (s.includes('inhal') || s.includes('evohaler') || s.includes('turbuhaler')) return 'Inhaler';
  if (s.includes('effervesc')) return 'Effervescent Tablets';
  if (s.includes('strip')) return 'Diagnostic Strips';
  if (s.includes('pen') || s.includes('inject')) return 'Injection Pen';
  if (s.includes('husk') || s.includes('ispaghol')) return 'Husk';
  if (s.includes('gumm')) return 'Gummies';
  if (s.includes('meter') || s.includes('monitor') || s.includes('device') || s.includes('nebulizer') || s.includes('splint') || s.includes('thermometer') || s.includes('diaper')) return 'Device';
  if (s.includes('diaper') || s.includes('pants')) return 'Diaper';
  if (s.includes('toothpaste')) return 'Toothpaste';
  return formStr.trim();
}

function normalizeCategory(catStr, subcatStr) {
  const s = ((catStr || '') + ' ' + (subcatStr || '')).toLowerCase();
  if (s.includes('diabetes') || s.includes('glucose') || s.includes('glucometer') || s.includes('insulin')) return { id: 'diabetes', label: 'Diabetes Care' };
  if (s.includes('cardio') || s.includes('blood pressure') || s.includes('hypertension') || s.includes('cholesterol') || s.includes('statin')) return { id: 'cardio', label: 'Cardiovascular & Blood Pressure' };
  if (s.includes('gastro') || s.includes('stomach') || s.includes('acid') || s.includes('reflux') || s.includes('digestion') || s.includes('husk')) return { id: 'gastro', label: 'Gastrointestinal & Digestion' };
  if (s.includes('respir') || s.includes('asthma') || s.includes('cough') || s.includes('cold') || s.includes('allergy') || s.includes('inhal')) return { id: 'respiratory', label: 'Respiratory & Allergy' };
  if (s.includes('vitamin') || s.includes('supplement') || s.includes('nutrition') || s.includes('mineral') || s.includes('calcium') || s.includes('immunity')) return { id: 'wellness', label: 'Vitamins & Supplements' };
  if (s.includes('derma') || s.includes('skin') || s.includes('fungal') || s.includes('cream') || s.includes('ointment')) return { id: 'dermatology', label: 'Dermatology & Skin Care' };
  if (s.includes('device') || s.includes('monitor') || s.includes('nebul') || s.includes('thermometer') || s.includes('splint')) return { id: 'devices', label: 'Medical Devices & Equipment' };
  if (s.includes('baby') || s.includes('infant') || s.includes('diaper') || s.includes('colic') || s.includes('pediatric')) return { id: 'baby', label: 'Mother & Baby Care' };
  if (s.includes('firstaid') || s.includes('antiseptic') || s.includes('wound') || s.includes('iodine') || s.includes('dettol')) return { id: 'firstaid', label: 'First Aid & Antiseptics' };
  if (s.includes('personal') || s.includes('oral') || s.includes('tooth') || s.includes('sensodyne')) return { id: 'personalcare', label: 'Personal & Oral Care' };
  if (s.includes('rx') || s.includes('antibiotic') || s.includes('infective')) return { id: 'rx', label: 'Prescription Medicines' };
  return { id: 'otc', label: 'Pain & Fever Relief' };
}

function normalizeProduct(rawRecord) {
  const cleanDesc = sanitizeCompetitorText(rawRecord.raw_description || rawRecord.description || '');
  const dosageForm = normalizeDosageForm(rawRecord.dosage_form);
  const catObj = normalizeCategory(rawRecord.category, rawRecord.subcategory);

  const prodId = rawRecord.target_id || rawRecord.id || rawRecord.product_id;
  const rawPrice = parseFloat(rawRecord.price);
  const benchmarkPrice = benchmarkMap.get(prodId) || parseFloat(rawRecord.benchmark_price || 0);

  // Price handling: keep the observed price as a market reference only.
  // Never silently replace it with a benchmark or invent a fallback price.
  // Benchmark deviation is recorded as a flag, not used to rewrite the value.
  let priceVal = rawPrice && rawPrice > 0 ? rawPrice : null;
  let priceAuditNote = '';
  if (benchmarkPrice > 0 && rawPrice && rawPrice > 0) {
    if (rawPrice < benchmarkPrice * 0.4 || rawPrice > benchmarkPrice * 2.5) {
      priceAuditNote = 'Price deviates from benchmark >60%; verify against source listing before setting store price.';
    }
  }

  return {
    product_id: prodId,
    slug: (rawRecord.slug || rawRecord.name || '').toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, ''),
    product_name: rawRecord.name,
    // Never invent generic names; leave blank when unknown (verified later by pharmacist).
    generic_name: rawRecord.generic_name || rawRecord.genericName || '',
    brand_name: rawRecord.brand || rawRecord.brand_name || '',
    manufacturer: rawRecord.manufacturer || rawRecord.brand || '',
    active_ingredients: rawRecord.active_ingredients || [],
    strength: rawRecord.strength || '',
    dosage_form: dosageForm,
    route_of_administration: dosageForm.includes('Cream') || dosageForm.includes('Gel') || dosageForm.includes('Ointment') ? 'Topical' :
                             dosageForm.includes('Inhaler') ? 'Inhalation' :
                             dosageForm.includes('Device') ? 'Diagnostic / External' :
                             dosageForm.includes('Drops') ? 'Oral Drops' :
                             dosageForm.includes('Diaper') || dosageForm.includes('Toothpaste') ? 'External' : 'Oral',
    pack_size: rawRecord.pack_size || rawRecord.packSize || '',
    category: catObj.id,
    category_label: catObj.label,
    subcategory: rawRecord.subcategory || catObj.label,
    description: cleanDesc,
    short_description: cleanDesc.slice(0, 160),
    ingredients: rawRecord.generic_name || rawRecord.name,
    // Clinical text: factual, no invented regulatory claims.
    indications: 'Use only as directed by a qualified healthcare professional. This listing provides product information; it does not replace medical advice.',
    precautions: 'Keep out of reach of children. Read the patient information leaflet before use. Consult a pharmacist or physician if symptoms persist.',
    storage_instructions: rawRecord.storage_instructions || 'Store in a cool, dry place, away from direct sunlight.',
    prescription_status: rawRecord.prescription_status || (catObj.id === 'rx' ? 'Rx Required' : 'OTC'),
    // Registration number is never guessed; blank until verified.
    registration_number: rawRecord.registration_number || '',
    product_image: rawRecord.product_image || '',
    raw_images: rawRecord.raw_images || (rawRecord.image ? [rawRecord.image] : []),
    // Observed price kept as market reference only; NOT the store's selling price.
    price: priceVal > 0 ? priceVal : null,
    price_type: 'source_observed_market',
    price_verified: false,
    price_note: priceAuditNote || 'Observed on competitor listing; market reference only, not a store selling price.',
    currency: 'PKR',
    // Availability is an observation, not an inventory claim.
    stock_status: rawRecord.availability || 'Unknown',
    stock_verified: false,
    product_status: 'active',
    data_confidence: 'medium',
    review_status: 'pending_pharmacist_review',
    last_verified_at: new Date().toISOString()
  };
}

module.exports = {
  sanitizeCompetitorText,
  normalizeDosageForm,
  normalizeCategory,
  normalizeProduct
};
