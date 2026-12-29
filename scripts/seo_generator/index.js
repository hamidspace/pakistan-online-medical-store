// scripts/seo_generator/index.js
// Generates factual Pakistani e-commerce SEO titles, meta descriptions, keywords & FAQs.
// Compliance rules:
//  - NO invented claims: no "authentic", "guaranteed genuine", "express/same-day delivery",
//    "DRAP approved", "100%", "best price" unless independently verified.
//  - Prices are market observations; store selling price remains to be confirmed.
//  - Prescription items are clearly flagged.

function normalizeForm(form) {
  return String(form || 'product').toLowerCase();
}

function cleanName(name) {
  return String(name || '').split('(')[0].trim();
}

function generateSeoForProduct(prod) {
  const name = prod.product_name || '';
  const shortName = cleanName(name);
  const generic = prod.generic_name || '';
  const form = normalizeForm(prod.dosage_form);
  const category = prod.category_label || 'Healthcare';
  const rx = prod.prescription_status === 'Rx Required';
  const rxLabel = rx ? 'Prescription Medicine' : 'Over-the-Counter';
  const manufacturer = prod.manufacturer || '';

  // 1. SEO Title (50 - 60 chars target) - factual, no price claim
  let titleCandidate = `${shortName} ${form} in Pakistan - ${rxLabel}`;
  if (titleCandidate.length > 60) {
    titleCandidate = `${shortName} ${form} - Medical Store`;
  }
  if (titleCandidate.length < 40) {
    titleCandidate = `${shortName} ${form} in Pakistan - Medical Store`;
  }
  const seo_title = titleCandidate.slice(0, 60);

  // 2. Meta Description (140 - 160 chars) - factual composition and category
  let descParts = [`${name}: ${form}`];
  if (generic) descParts.push(generic);
  if (prod.pack_size) descParts.push(prod.pack_size.split('(')[0].trim());
  descParts.push(`${category}. ${rxLabel}.`);
  let meta_description = descParts.join(' | ');
  if (meta_description.length > 160) {
    meta_description = `${shortName}: ${generic || form}. ${category}. ${rxLabel}.`;
  }
  meta_description = meta_description.slice(0, 157) + (meta_description.length > 157 ? '...' : '');

  // 3. Keywords - Pakistan search intent without fabricated claims
  const baseKw = shortName.toLowerCase();
  const primary_keyword = `${baseKw} pakistan`;
  const secondary_keywords = [
    `${baseKw} price in pakistan`,
    `${baseKw} online`,
    `${baseKw} ${form.toLowerCase()} pakistan`,
    `${category.toLowerCase()} medicine pakistan`
  ].filter((v, i, a) => a.indexOf(v) === i).slice(0, 4);

  // 4. Factual description - no authenticity/delivery/regulatory claims
  const originalDescription = [
    `${name} is listed in the ${category} category.`,
    generic ? `It contains ${generic}.` : '',
    `Presentation: ${form}${prod.strength ? `, strength ${prod.strength}` : ''}${prod.pack_size ? `, pack ${prod.pack_size}` : ''}.`,
    manufacturer ? `Manufactured or marketed by ${manufacturer}.` : '',
    rx ? 'This is a prescription medicine. A valid prescription from a qualified healthcare professional is required before purchase.'
       : 'Always read the label and follow the instructions. If symptoms persist, consult a healthcare professional.'
  ].filter(Boolean).join(' ');

  // 5. FAQs - honest, no invented guarantees
  const faq = [
    {
      question: `What is ${name}?`,
      answer: `${name} belongs to the ${category} category.${generic ? ` Its active composition includes ${generic}.` : ''} Refer to the manufacturer patient information leaflet for complete details.`
    },
    {
      question: 'How can I order this product?',
      answer: 'Contact us on WhatsApp (+923074647635) for availability confirmation and order details. Prescription medicines require a valid prescription.'
    },
    {
      question: rx ? 'Is a prescription required for this product?' : 'Is this product safe to use without a prescription?',
      answer: rx
        ? `${name} is a prescription medicine. It must be used only under the supervision of a qualified healthcare professional with a valid prescription.`
        : `${name} is an over-the-counter product. Follow the label instructions and consult a pharmacist or doctor if you have concerns or if symptoms persist.`
    }
  ];

  return {
    seo_title,
    meta_description,
    primary_keyword,
    secondary_keywords,
    original_description: originalDescription,
    faq
  };
}

module.exports = {
  generateSeoForProduct
};
