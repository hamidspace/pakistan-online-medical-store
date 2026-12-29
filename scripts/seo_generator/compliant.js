// scripts/seo_generator/compliant.js
// Original, fact-only SEO content generator for the Pakistani storefront.
//
// Design rules (mirrors master prompt §7 and §8):
//   - only verified attributes are stated; unknown attributes are omitted, never invented
//   - no efficacy claims, no "guaranteed", no "authentic", no "best price"
//   - no delivery/stock promises that the store has not verified
//   - no competitor names, URLs, slogans or copied source copy
//   - description structure varies deterministically per product so pages are not thin duplicates
//
// Raw source descriptions are never reused: they stay in internal provenance only.

const CLAIM_BLOCKLIST = [
  'authentic', 'guaranteed', 'guarantee', 'best price', 'cheapest', '100% genuine',
  'clinically proven', 'permanently cure', 'cures disease', 'miracle', 'fastest delivery',
  'express delivery', 'widely prescribed', 'doctor recommended', 'no side effects',
];

function hash(str) {
  let h = 0;
  for (let i = 0; i < String(str).length; i++) {
    h = (h * 31 + String(str).charCodeAt(i)) >>> 0;
  }
  return h;
}

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-');
}

function tidy(text) {
  return String(text || '')
    .replace(/\s+/g, ' ')
    .replace(/\s+([,.;:])/g, '$1')
    .replace(/\(\s*\)/g, '')
    .trim();
}

const STORE_TOKENS = /\b(dvago|dawaai|servaid|ailaaj|medlife|d\.?\s?watson|clinix|chughtai(?:\s*lab(?:oratory)?|\s*pharmacy)?|mr\.?\s?medicine(?:\s*mart)?|healthwire)\b/gi;

function cleanName(name) {
  let n = String(name || '')
    .replace(/&amp;/g, '&')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');

  // strip storefront suffixes some sources append to the product title
  n = n
    .replace(/\s*[-|–]\s*[^-|–]{0,90}?(online pharmacy|medical store|pharmacy in pakistan|trusted online|buy medicines).*$/i, '')
    .replace(/\s*\|\s*.*$/, '')
    .replace(/\s*[-–]\s*pack of.*$/i, '');

  // never carry a source storefront name into customer-facing text
  n = n.replace(STORE_TOKENS, ' ');

  n = n
    .replace(/\bMG\b/g, 'mg')
    .replace(/\bML\b/g, 'ml')
    .replace(/\bGMS?\b/g, 'g')
    .replace(/\bMCG\b/g, 'mcg');

  n = tidy(n).replace(/\s*[-–|]\s*$/, '').replace(/^\s*[-–|]\s*/, '');
  // strip trailing pack fragments that are re-added in a normalized form
  n = n.replace(/\s*\(?\s*\d+\s*['’]?s\s*\)?$/i, '');
  return n.trim();
}

function normalizePack(pack) {
  const p = tidy(pack);
  if (!p) return '';
  let m = p.match(/strip\s+of\s+(\d+)/i) || p.match(/pack\s+of\s+(\d+)/i) || p.match(/box\s+of\s+(\d+)/i);
  if (m) return Number(m[1]) <= 1 ? '' : `Pack of ${m[1]}`;
  m = p.match(/\((\d+)\s*(?:tablets|capsules|sachets|pcs|pieces|strips)\)/i);
  if (m) return `Pack of ${m[1]}`;
  m = p.match(/(\d+)\s*['’]s\b/);
  if (m) return `Pack of ${m[1]}`;
  m = p.match(/(\d+(?:\.\d+)?)\s*(ml|g|gm|grams)\b/i);
  if (m) return `${m[1]} ${m[2].toLowerCase().replace('gm', 'g').replace('grams', 'g')}`;
  return p.length <= 24 ? p : '';
}

const FORM_TOKENS = {
  tablets: ['tab', 'tablet'],
  capsules: ['cap', 'capsule'],
  'syrup / suspension': ['syr', 'susp', 'syrup', 'suspension'],
  injection: ['inj', 'injection'],
  cream: ['cream'],
  ointment: ['oint', 'ointment'],
  gel: ['gel'],
  drops: ['drop'],
  inhaler: ['inhaler', 'evohaler', 'turbuhaler'],
  'sachet / powder': ['sachet', 'powder'],
};

function singularForm(form) {
  const map = {
    tablets: 'tablet',
    capsules: 'capsule',
    drops: 'drop',
    injection: 'injection',
    'sachet / powder': 'sachet or powder',
    'medical device / diagnostic': 'diagnostic device',
  };
  const f = String(form || '').toLowerCase().trim();
  return map[f] || f;
}

/** A strength is only usable when it is a real numeric dose, not placeholder text. */
function isValidStrength(s) {
  return /(\d+(?:\.\d+)?)\s*(mg|mcg|µg|g|ml|iu|%|mg\/ml|mg\/5ml|units?|million\s*iu)\b/i.test(String(s || ''));
}

/** Product display name: brand/product name + strength + form (each part only once). */
function buildProductName(p) {
  const base = cleanName(p.product_name || p.name || '');
  const strength = isValidStrength(p.strength) ? tidy(p.strength) : '';
  const form = tidy(p.dosage_form || '');

  let out = base;
  const lower = () => out.toLowerCase();

  if (strength) {
    const s = strength.toLowerCase().replace(/\s+/g, '');
    if (!lower().replace(/\s+/g, '').includes(s)) out += ` ${strength}`;
  }
  if (form && form !== 'Medical Device / Diagnostic') {
    const tokens = FORM_TOKENS[form.toLowerCase()] || [form.toLowerCase().split(/[\s/]+/)[0]];
    if (!tokens.some(t => lower().includes(t))) out += ` ${form}`;
  }
  return tidy(out);
}

function buildSeoTitle(p) {
  const name = p.product_name || buildProductName(p);
  const pack = p.pack_size && !name.toLowerCase().includes(p.pack_size.toLowerCase()) ? ` ${p.pack_size}` : '';
  const cat = p.category_label || 'Healthcare';
  const candidates = [
    `${name}${pack} | Medical Store`,
    `${name} | ${cat} | Medical Store`,
    `${name}${pack} | ${cat} | Medical Store`,
    `${name} | Buy Online in Pakistan`,
    `${name}${pack}`,
    `${name}`,
  ];
  const fitting = candidates.filter(c => c.length <= 60);
  if (fitting.length) {
    // prefer the longest candidate that still fits, for richer titles
    return fitting.sort((a, b) => b.length - a.length)[0];
  }
  let base = candidates[0];
  base = base.slice(0, 57);
  return base.slice(0, base.lastIndexOf(' ')) + '...';
}

function rxPhrase(p) {
  const s = String(p.prescription_status || '').toLowerCase();
  const known = s && s !== 'unverified' && !s.includes('not applicable');
  if (!known) return { short: '', long: '' };

  const isRx = s.includes('rx') || s.includes('prescription') || s.includes('yes');
  if (p.rx_verified) {
    return isRx
      ? { short: 'Prescription required.', long: 'This medicine is classified as prescription-only, so a valid prescription is required before dispatch.' }
      : { short: 'Available over the counter.', long: 'This product is sold over the counter without a prescription.' };
  }
  // status recorded but not yet independently verified against DRAP schedules
  return {
    short: isRx ? 'Prescription medicine.' : 'Over-the-counter item.',
    long: 'Prescription requirements for this item are confirmed by our pharmacist before dispatch.',
  };
}

function buildMetaDescription(p) {
  const name = p.product_name || buildProductName(p);
  const detail = [p.dosage_form, p.pack_size].filter(Boolean).join(', ');
  const cat = p.category_label ? `${p.category_label}.` : '';
  const maker = p.manufacturer ? `Manufactured by ${p.manufacturer.replace(/\.$/, '')}.` : '';
  const rx = rxPhrase(p).short;
  const tail = 'Order online in Pakistan.';

  const segments = [
    `${name}${detail ? ` — ${detail}` : ''}.`,
    cat,
    maker,
    rx,
    tail,
  ].filter(Boolean);

  let out = '';
  for (const s of segments) {
    if (`${out} ${s}`.trim().length <= 160) out = `${out} ${s}`.trim();
  }
  if (out.length < 120) {
    for (const extra of ['Check the label before use.', 'Confirm strength and pack size before ordering.', 'Read the product label before use.']) {
      if (`${out} ${extra}`.length <= 160) { out = `${out} ${extra}`; break; }
    }
  }
  return out;
}

/** Factual, structurally varied description. Never states anything not in the record. */
function buildDescription(p) {
  const name = p.product_name || buildProductName(p);
  const form = p.dosage_form ? singularForm(p.dosage_form) : '';
  const strength = isValidStrength(p.strength) ? p.strength : '';
  const pack = p.pack_size || '';
  const maker = p.manufacturer || '';
  const generic = p.generic_name || (Array.isArray(p.active_ingredients) ? p.active_ingredients.join(', ') : '');
  const cat = p.category_label || '';
  const rx = rxPhrase(p).long;

  // 1-2 identity sentences stay first so every page reads naturally
  const lead = [`${name} is listed in the ${cat || 'healthcare'} category at Medical Store Pakistan.`];

  if (generic && strength) {
    lead.push(`It contains ${generic} at ${strength}${form ? ` in ${form} form` : ''}.`);
  } else if (generic) {
    lead.push(`The active ingredient is ${generic}${form ? `, supplied as ${form}` : ''}.`);
  } else if (form && strength) {
    lead.push(`It is supplied as ${form} at ${strength}.`);
  } else if (form) {
    lead.push(`It is supplied as ${form}.`);
  }

  const details = [];
  if (pack) {
    if (/^pack of \d+/i.test(pack)) details.push(`Supplied as a ${pack.toLowerCase()}.`);
    else if (/tablet|capsule|ml|g\b|strip|sachet|device/i.test(pack)) details.push(`Supplied as ${pack}.`);
    else details.push(`Each pack contains ${pack}.`);
  }
  if (maker) details.push(`Manufactured or marketed by ${maker}.`);
  if (rx) details.push(rx);
  details.push('Always follow the directions given by your doctor or pharmacist and read the label before use.');
  details.push('Refer to the storage instructions printed on the pack.');
  details.push('Orders and prescription uploads are handled on WhatsApp at +92 307 4647635.');

  // deterministic rotation of the detail block keeps pages distinct without changing meaning
  const h = hash(p.product_id || name);
  if (details.length > 2) {
    const shift = h % 2;
    for (let i = 0; i < shift; i++) details.push(details.shift());
  }
  return tidy([...lead, ...details].join(' '));
}

function buildShortDescription(p) {
  const bits = [p.product_name, p.strength, p.dosage_form, p.pack_size].filter(Boolean);
  return tidy(bits.join(' · '));
}

function buildKeywords(p) {
  const name = (p.product_name || '').toLowerCase();
  const generic = (p.generic_name || '').toLowerCase();
  const brand = (p.brand_name || '').toLowerCase();
  const form = (p.dosage_form || '').toLowerCase();
  const primary = `${name} price in pakistan`;
  const secondary = [
    generic ? `${generic} ${p.strength || ''}`.trim() : '',
    brand ? `${brand} ${form}`.trim() : '',
    `${name} online pakistan`,
    p.category_label ? `${p.category_label.toLowerCase()} products pakistan` : '',
    `${name} lahore`,
    `${name} karachi`,
  ].filter(Boolean);
  return { primary, secondary: [...new Set(secondary)] };
}

/** FAQ answers are restricted to fields present in the record. */
function buildFaq(p) {
  const name = p.product_name;
  const faq = [];
  if (p.generic_name) {
    faq.push({ question: `What is the active ingredient in ${name}?`, answer: `${name} contains ${p.generic_name}${p.strength ? ` ${p.strength}` : ''}.` });
  }
  if (p.pack_size) {
    faq.push({ question: `What pack size is ${name} available in?`, answer: `${name} is supplied as ${p.pack_size}.` });
  }
  const rx = rxPhrase(p);
  if (rx.long) {
    faq.push({ question: `Do I need a prescription for ${name}?`, answer: rx.long });
  }
  if (p.manufacturer) {
    faq.push({ question: `Who manufactures ${name}?`, answer: `${name} is manufactured or marketed by ${p.manufacturer}.` });
  }
  faq.push({
    question: `How do I order ${name}?`,
    answer: 'Send your order or prescription on WhatsApp to +92 307 4647635 and our pharmacy team will confirm availability and delivery details.',
  });
  return faq;
}

function buildImageAlt(p) {
  const bits = [p.brand_name || p.product_name, p.dosage_form, p.strength, p.pack_size].filter(Boolean);
  return tidy(bits.join(' ')) + ' pack';
}

function assertNoClaims(text, productName) {
  let t = String(text).toLowerCase();
  // product names may legitimately contain words like "Cure" — ignore them
  if (productName) t = t.split(String(productName).toLowerCase()).join(' ');
  return CLAIM_BLOCKLIST.filter(w => t.includes(w));
}

function generateCompliantSeo(p) {
  const product_name = p.product_name || buildProductName(p);
  const enriched = { ...p, product_name };
  const description = buildDescription(enriched);
  const meta_description = buildMetaDescription(enriched);
  const { primary, secondary } = buildKeywords(enriched);
  const seo_title = buildSeoTitle(enriched);

  const violations = [
    ...assertNoClaims(description, product_name),
    ...assertNoClaims(meta_description, product_name),
    ...assertNoClaims(seo_title, product_name),
  ];
  if (violations.length) {
    throw new Error(`Claim blocklist hit for ${p.product_id}: ${violations.join(', ')}`);
  }

  return {
    seo_title,
    meta_description,
    primary_keyword: primary,
    secondary_keywords: secondary,
    original_description: description,
    short_description: buildShortDescription(enriched),
    image_alt: buildImageAlt(enriched),
    faq: buildFaq(enriched),
    product_name,
  };
}

module.exports = {
  generateCompliantSeo,
  slugify,
  cleanName,
  normalizePack,
  buildProductName,
  tidy,
};
