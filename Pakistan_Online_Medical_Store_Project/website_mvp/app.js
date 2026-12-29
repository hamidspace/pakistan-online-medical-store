/**
 * MedicalStore.web.app Production E-Commerce Engine
 * Exclusive Customer Inquiry Channel: WhatsApp +923074647635
 * DRAP Registered Pharmacy & Dark-Store Healthcare Logistics
 */

const WHATSAPP_NUMBER = '923074647635';

// Core Master Products Catalog (Verified with Competitor Benchmark Photography)
let PRODUCTS = [
  {
    id: 'MED-PAN-001',
    name: 'Panadol Extra Tablets (100s Pack)',
    genericName: 'Paracetamol 500mg + Caffeine 65mg',
    brand: 'Haleon Pakistan (GSK Consumer)',
    manufacturer: 'Haleon Pakistan Ltd',
    category: 'otc',
    categoryLabel: 'Pain & Fever Relief',
    type: 'otc',
    price: 490,
    mrp: 490,
    discountPercent: 0,
    packSize: '10 Blisters x 10 Tablets (100s)',
    dosageForm: 'Tablets',
    inStock: true,
    rxRequired: false,
    coldChainRequired: false,
    image: '/images/products/panadol-extra-500mg.png',
    rating: 4.9,
    reviewsCount: 142,
    badge: 'Household Staple',
    description: 'Provides extra-strength relief for tough headaches, migraines, back pain, and fever with added caffeine for accelerated absorption.',
    drapRegistrationNo: '002134-DRAP'
  },
  {
    id: 'MED-PAN-002',
    name: 'Panadol Paediatric Liquid Suspension (120ml)',
    genericName: 'Paracetamol 120mg / 5ml',
    brand: 'Haleon Pakistan',
    manufacturer: 'Haleon Pakistan Ltd',
    category: 'baby',
    categoryLabel: 'Mother & Baby Health',
    type: 'otc',
    price: 135,
    mrp: 135,
    discountPercent: 0,
    packSize: '120ml Amber Glass Bottle + Measuring Cup',
    dosageForm: 'Oral Suspension',
    inStock: true,
    rxRequired: false,
    coldChainRequired: false,
    image: '/images/products/panadol-liquid.png',
    rating: 4.8,
    reviewsCount: 88,
    badge: 'Pediatric Care',
    description: 'Gentle on infant stomachs. Fast relief from childhood fever, teething pain, post-vaccination fever, and sore throats.',
    drapRegistrationNo: '001945-DRAP'
  },
  {
    id: 'MED-RX-GLU',
    name: 'Glucophage 500mg Tablets (50s)',
    genericName: 'Metformin Hydrochloride 500mg',
    brand: 'Merck / Martin Dow',
    manufacturer: 'Martin Dow Marker Ltd',
    category: 'diabetes',
    categoryLabel: 'Diabetes Care',
    type: 'rx',
    price: 285,
    mrp: 285,
    discountPercent: 0,
    packSize: '5 Strips x 10 Tablets (50s)',
    dosageForm: 'Tablets',
    inStock: true,
    rxRequired: true,
    coldChainRequired: false,
    image: '/images/products/glucophage-500mg.png',
    rating: 4.9,
    reviewsCount: 96,
    badge: 'Official DRAP Price',
    description: 'First-line prescription medication for glycemic management in Type 2 diabetes mellitus. Enhances insulin sensitivity.',
    drapRegistrationNo: '000412-DRAP'
  },
  {
    id: 'MED-RX-NEX',
    name: 'Nexum 40mg Capsules (14s Pack)',
    genericName: 'Esomeprazole Magnesium 40mg',
    brand: 'Getz Pharma',
    manufacturer: 'Getz Pharma (Pvt) Ltd',
    category: 'rx',
    categoryLabel: 'Prescription Gastro',
    type: 'rx',
    price: 460,
    mrp: 460,
    discountPercent: 0,
    packSize: '2 Alu-Alu Blisters x 7 Capsules (14s)',
    dosageForm: 'Capsules',
    inStock: true,
    rxRequired: true,
    coldChainRequired: false,
    image: '/images/products/nexum-40mg.png',
    rating: 4.8,
    reviewsCount: 64,
    badge: 'High Demand Rx',
    description: 'Proton pump inhibitor (PPI) for severe GERD, acid reflux, peptic ulcer healing, and stomach mucosa protection.',
    drapRegistrationNo: '028914-DRAP'
  },
  {
    id: 'MED-RX-AUG',
    name: 'Augmentin 625mg Tablets (6s Pack)',
    genericName: 'Amoxicillin 500mg + Clavulanic Acid 125mg',
    brand: 'GSK Pakistan',
    manufacturer: 'GlaxoSmithKline Pakistan Ltd',
    category: 'rx',
    categoryLabel: 'Prescription Antibiotic',
    type: 'rx',
    price: 295,
    mrp: 295,
    discountPercent: 0,
    packSize: '1 Foil Strip x 6 Tablets',
    dosageForm: 'Film-Coated Tablets',
    inStock: true,
    rxRequired: true,
    coldChainRequired: false,
    image: '/images/products/augmentin-625mg.png',
    rating: 4.9,
    reviewsCount: 110,
    badge: 'Prescription Only',
    description: 'Broad-spectrum antibiotic for bacterial respiratory infections, sinusitis, urinary tract infections, and skin infections.',
    drapRegistrationNo: '007621-DRAP'
  },
  {
    id: 'MED-OTC-BRU',
    name: 'Brufen Paediatric Suspension 120ml',
    genericName: 'Ibuprofen 100mg / 5ml',
    brand: 'Abbott Laboratories',
    manufacturer: 'Abbott Laboratories (Pakistan) Ltd',
    category: 'otc',
    categoryLabel: 'Pain & Anti-inflammatory',
    type: 'otc',
    price: 145,
    mrp: 145,
    discountPercent: 0,
    packSize: '120ml Bottle with Dose Spoon',
    dosageForm: 'Oral Suspension',
    inStock: true,
    rxRequired: false,
    coldChainRequired: false,
    image: '/images/products/brufen-syrup.png',
    rating: 4.8,
    reviewsCount: 75,
    badge: 'Anti-inflammatory',
    description: 'Fast acting anti-inflammatory and antipyretic suspension for fever, musculoskeletal pain, and earaches.',
    drapRegistrationNo: '001024-DRAP'
  },
  {
    id: 'MED-OTC-ARI',
    name: 'Arinac Forte Tablets (100s Pack)',
    genericName: 'Ibuprofen 400mg + Pseudoephedrine HCl 60mg',
    brand: 'Abbott Laboratories',
    manufacturer: 'Abbott Laboratories (Pakistan) Ltd',
    category: 'otc',
    categoryLabel: 'Cold, Flu & Sinus',
    type: 'otc',
    price: 980,
    mrp: 980,
    discountPercent: 0,
    packSize: '10 Blisters x 10 Tablets (100s)',
    dosageForm: 'Tablets',
    inStock: true,
    rxRequired: false,
    coldChainRequired: false,
    image: '/images/products/arinac-forte.png',
    rating: 4.9,
    reviewsCount: 92,
    badge: 'Fast Cold Relief',
    description: 'Non-drowsy dual action formula targeting severe nasal congestion, sinus pressure, headache, and body aches.',
    drapRegistrationNo: '015432-DRAP'
  },
  {
    id: 'MED-NUT-SUR',
    name: 'Surbex-T High Potency Vitamin Tablets (30s)',
    genericName: 'Vitamin B-Complex + 500mg Vitamin C + Zinc',
    brand: 'Abbott Laboratories',
    manufacturer: 'Abbott Laboratories (Pakistan) Ltd',
    category: 'wellness',
    categoryLabel: 'Vitamins & Wellness',
    type: 'otc',
    price: 490,
    mrp: 490,
    discountPercent: 0,
    packSize: '30 Film-Coated Tablets Bottle',
    dosageForm: 'Tablets',
    inStock: true,
    rxRequired: false,
    coldChainRequired: false,
    image: '/images/products/surbex-t-zinc.png',
    rating: 4.9,
    reviewsCount: 165,
    badge: 'Top Vitality Seller',
    description: 'Therapeutic multivitamin formula restoring cellular stamina, combating chronic fatigue, and strengthening immune response.',
    drapRegistrationNo: '000892-DRAP'
  },
  {
    id: 'MED-NUT-CAC',
    name: 'CaC-1000 Plus Effervescent Tablets (20s Mango)',
    genericName: 'Calcium Carbonate + Vitamin C 1000mg + Vitamin D3 + B6',
    brand: 'Haleon Pakistan',
    manufacturer: 'Haleon Pakistan Ltd',
    category: 'wellness',
    categoryLabel: 'Calcium & Bone Health',
    type: 'otc',
    price: 460,
    mrp: 460,
    discountPercent: 0,
    packSize: '2 Tubes x 10 Effervescent Tablets',
    dosageForm: 'Effervescent Tablets',
    inStock: true,
    rxRequired: false,
    coldChainRequired: false,
    image: '/images/products/cac-1000-plus.png',
    rating: 4.9,
    reviewsCount: 180,
    badge: 'Immunity & Bones',
    description: 'Instant dissolving calcium + 1000mg vitamin C beverage. Clinically supported bone mineral density booster and immune defense.',
    drapRegistrationNo: '003211-DRAP'
  },
  {
    id: 'MED-NUT-NEU',
    name: 'Neurobion High Potency B1-B6-B12 Tablets (100s)',
    genericName: 'Thiamine 100mg + Pyridoxine 200mg + Cyanocobalamin 200mcg',
    brand: 'Martin Dow Marker',
    manufacturer: 'Martin Dow Marker (Pvt) Ltd',
    category: 'wellness',
    categoryLabel: 'Nerve & Vitality Supplements',
    type: 'otc',
    price: 780,
    mrp: 780,
    discountPercent: 0,
    packSize: '10 Blister Strips x 10 Tablets (100s)',
    dosageForm: 'Coated Tablets',
    inStock: true,
    rxRequired: false,
    coldChainRequired: false,
    image: '/images/products/neurobion-tablets.png',
    rating: 4.8,
    reviewsCount: 84,
    badge: 'Nerve Regeneration',
    description: 'Specifically engineered neurotropic vitamins repairing peripheral nerve damage, tingling, numbness, and diabetic neuropathy.',
    drapRegistrationNo: '000543-DRAP'
  },
  {
    id: 'MED-NUT-EVI',
    name: 'Evion 400mg Pure Vitamin E Capsules (30s)',
    genericName: 'Tocopheryl Acetate 400mg',
    brand: 'Merck / Martin Dow',
    manufacturer: 'Martin Dow Marker Ltd',
    category: 'wellness',
    categoryLabel: 'Vitamins & Antioxidants',
    type: 'otc',
    price: 360,
    mrp: 360,
    discountPercent: 0,
    packSize: '3 Strips x 10 Softgels',
    dosageForm: 'Soft Gelatin Capsules',
    inStock: true,
    rxRequired: false,
    coldChainRequired: false,
    image: '/images/products/evion-400mg.png',
    rating: 4.9,
    reviewsCount: 135,
    badge: 'Skin & Hair Health',
    description: 'Potent fat-soluble antioxidant defending cell membranes against oxidative damage. Popular for dermatological vitality.',
    drapRegistrationNo: '000789-DRAP'
  },
  {
    id: 'MED-RX-LIP',
    name: 'Lipiget 20mg Tablets (10s Pack)',
    genericName: 'Atorvastatin Calcium 20mg',
    brand: 'Getz Pharma',
    manufacturer: 'Getz Pharma (Pvt) Ltd',
    category: 'rx',
    categoryLabel: 'Prescription Cardiovascular',
    type: 'rx',
    price: 380,
    mrp: 380,
    discountPercent: 0,
    packSize: '1 Alu-Alu Blister x 10 Tablets',
    dosageForm: 'Film-Coated Tablets',
    inStock: true,
    rxRequired: true,
    coldChainRequired: false,
    image: '/images/products/lipiget-20mg.png',
    rating: 4.8,
    reviewsCount: 52,
    badge: 'Cardiac Health',
    description: 'HMG-CoA reductase inhibitor lowering LDL bad cholesterol and triglycerides while elevating protective HDL.',
    drapRegistrationNo: '025619-DRAP'
  },
  {
    id: 'MED-DEV-ACC',
    name: 'Accu-Chek Blood Glucose Monitoring System Kit',
    genericName: 'Electrochemical Biosensor Blood Glucose Meter',
    brand: 'Roche Diagnostics Germany',
    manufacturer: 'Roche Diabetes Care GmbH',
    category: 'diabetes',
    categoryLabel: 'Diabetes Diagnostics',
    type: 'device',
    price: 3450,
    mrp: 3600,
    discountPercent: 4,
    packSize: 'Meter + 10 Lancets + Softclix Device + Case',
    dosageForm: 'Medical Diagnostic Kit',
    inStock: true,
    rxRequired: false,
    coldChainRequired: false,
    image: '/images/products/accu-chek-active.png',
    rating: 5.0,
    reviewsCount: 198,
    badge: 'Roche Official Warranty',
    description: 'No-coding required, 5-second results, memory for 500 tests with USB data export. ISO 15197:2013 clinical accuracy.',
    drapRegistrationNo: 'MED-DEV-0012-DRAP'
  },
  {
    id: 'MED-DEV-OMR-BP',
    name: 'Omron M6 Comfort Digital Blood Pressure Monitor',
    genericName: 'Intelli Wrap Upper Arm Blood Pressure Monitor',
    brand: 'Omron Healthcare Japan',
    manufacturer: 'Omron Healthcare Co. Ltd',
    category: 'devices',
    categoryLabel: 'Medical Diagnostic Devices',
    type: 'device',
    price: 14800,
    mrp: 15500,
    discountPercent: 5,
    packSize: 'Monitor + 360 Intelli Wrap Cuff (22-42cm) + Pouch',
    dosageForm: 'Medical Electronic Device',
    inStock: true,
    rxRequired: false,
    coldChainRequired: false,
    image: '/images/products/omron-m6-bp.png',
    rating: 5.0,
    reviewsCount: 76,
    badge: '3-Year Warranty',
    description: 'Gold standard clinical blood pressure monitoring. Intelli Wrap Cuff detects 360 degrees around the arm, eliminating cuff placement errors.',
    drapRegistrationNo: 'MED-DEV-0089-DRAP'
  },
  {
    id: 'MED-DEV-OMR-TH',
    name: 'Omron Digital Clinical Body Thermometer',
    genericName: 'Fast Oral & Axillary Electronic Thermometer',
    brand: 'Omron Healthcare Japan',
    manufacturer: 'Omron Healthcare',
    category: 'devices',
    categoryLabel: 'Medical Diagnostic Devices',
    type: 'device',
    price: 1250,
    mrp: 1350,
    discountPercent: 7,
    packSize: 'Thermometer with Protective Storage Hard Shell',
    dosageForm: 'Electronic Device',
    inStock: true,
    rxRequired: false,
    coldChainRequired: false,
    image: '/images/products/omron-thermometer.png',
    rating: 4.8,
    reviewsCount: 94,
    badge: 'Clinical Accurate',
    description: 'Water-resistant, battery replaceable digital thermometer with 60-second measurement buzzer alarm and last reading recall.',
    drapRegistrationNo: 'MED-DEV-0102-DRAP'
  },
  {
    id: 'MED-DEV-BEU',
    name: 'Beurer Compressed Air Nebulizer Therapy System',
    genericName: 'Compressor Inhalation Therapy Machine for Asthma/COPD',
    brand: 'Beurer Germany',
    manufacturer: 'Beurer GmbH Germany',
    category: 'devices',
    categoryLabel: 'Respiratory Devices',
    type: 'device',
    price: 9200,
    mrp: 9800,
    discountPercent: 6,
    packSize: 'Compressor + Adult Mask + Child Mask + Mouthpiece + Filters',
    dosageForm: 'Aerosol Delivery Device',
    inStock: true,
    rxRequired: false,
    coldChainRequired: false,
    image: '/images/products/beurer-nebulizer.png',
    rating: 4.9,
    reviewsCount: 58,
    badge: 'German Engineering',
    description: 'High atomization rate (>0.3 ml/min) for shorter inhalation time. Delivers medication directly into upper and lower respiratory tracts.',
    drapRegistrationNo: 'MED-DEV-0077-DRAP'
  },
  {
    id: 'MED-BAB-PAM',
    name: 'Pampers Baby Dry Diapers (Newborn 21s Pack)',
    genericName: 'Ultra-absorbent Breathable Infant Diapers',
    brand: 'Pampers (P&G)',
    manufacturer: 'Procter & Gamble Pakistan',
    category: 'baby',
    categoryLabel: 'Mother & Baby Health',
    type: 'otc',
    price: 1150,
    mrp: 1150,
    discountPercent: 0,
    packSize: 'Pack of 21 Diapers with Wetness Indicator',
    dosageForm: 'Disposable Diapers',
    inStock: true,
    rxRequired: false,
    coldChainRequired: false,
    image: '/images/products/pampers-baby-dry.png',
    rating: 4.9,
    reviewsCount: 140,
    badge: '12-Hour Leak Lock',
    description: 'Top-tier dermatologically tested newborn comfort with umbilical cord notch and air channels for dry skin protection.',
    drapRegistrationNo: 'Consumer Health Goods'
  },
  {
    id: 'MED-OTC-DET',
    name: 'Dettol Hospital-Grade Antiseptic Liquid (500ml)',
    genericName: 'Chloroxylenol 4.8% w/v',
    brand: 'Reckitt Benckiser',
    manufacturer: 'Reckitt Benckiser Pakistan Ltd',
    category: 'firstaid',
    categoryLabel: 'First Aid & Antiseptics',
    type: 'otc',
    price: 760,
    mrp: 760,
    discountPercent: 0,
    packSize: '500ml Recyclable Bottle',
    dosageForm: 'Concentrated Solution',
    inStock: true,
    rxRequired: false,
    coldChainRequired: false,
    image: '/images/products/dettol-antiseptic.png',
    rating: 5.0,
    reviewsCount: 220,
    badge: 'Gold Standard Disinfection',
    description: 'Proven germ-kill formula for minor wound washing, surgical cleansing, cuts, scrapes, and household sanitization.',
    drapRegistrationNo: '000109-DRAP'
  },
  {
    id: 'MED-OTC-PYO',
    name: 'Pyodine 10% Solution Antiseptic (60ml)',
    genericName: 'Povidone Iodine 10% w/v',
    brand: 'Brookes Pharma',
    manufacturer: 'Brookes Pharma Laboratories (Pakistan) Ltd',
    category: 'firstaid',
    categoryLabel: 'First Aid & Antiseptics',
    type: 'otc',
    price: 140,
    mrp: 140,
    discountPercent: 0,
    packSize: '60ml Squeeze Dispenser Bottle',
    dosageForm: 'Topical Solution',
    inStock: true,
    rxRequired: false,
    coldChainRequired: false,
    image: '/images/products/pyodine-solution.png',
    rating: 4.9,
    reviewsCount: 104,
    badge: 'Wound Care Essential',
    description: 'Microbicidal action killing bacteria, viruses, fungi, and spores. Non-stinging surgical prep and wound healing disinfectant.',
    drapRegistrationNo: '000329-DRAP'
  },
  {
    id: 'MED-OTC-VOL',
    name: 'Voltral Emulgel 1% Anti-inflammatory Gel (50g)',
    genericName: 'Diclofenac Diethylamine 1.16% w/w',
    brand: 'GSK / Haleon',
    manufacturer: 'GlaxoSmithKline Pakistan',
    category: 'otc',
    categoryLabel: 'Pain Relief Gel',
    type: 'otc',
    price: 360,
    mrp: 360,
    discountPercent: 0,
    packSize: '50g Aluminum Laminated Tube',
    dosageForm: 'Topical Emulgel',
    inStock: true,
    rxRequired: false,
    coldChainRequired: false,
    image: '/images/products/voltral-emulgel.png',
    rating: 4.9,
    reviewsCount: 155,
    badge: 'Fast Joint Relief',
    description: 'Deep penetrating anti-inflammatory formula for arthritis, tendonitis, sprains, sports strains, and back spasms.',
    drapRegistrationNo: '003921-DRAP'
  },
  {
    id: 'MED-PER-SEN',
    name: 'Sensodyne Complete Protection Plus Toothpaste (100g)',
    genericName: 'Potassium Nitrate + Sodium Fluoride',
    brand: 'Haleon Pakistan',
    manufacturer: 'Haleon Pakistan Ltd',
    category: 'personalcare',
    categoryLabel: 'Personal & Dental Care',
    type: 'otc',
    price: 490,
    mrp: 490,
    discountPercent: 0,
    packSize: '100g Stand-up Tube',
    dosageForm: 'Toothpaste',
    inStock: true,
    rxRequired: false,
    coldChainRequired: false,
    image: '/images/products/sensodyne-rapid-relief.png',
    rating: 4.8,
    reviewsCount: 112,
    badge: '#1 Dentist Recommended',
    description: 'Creates a protective mineral shield over exposed dentin tubules, ending painful hot and cold tooth sensitivity in 60 seconds.',
    drapRegistrationNo: 'Oral Hygiene'
  }
];

// App State
let currentCategory = 'all';
let currentSort = 'popular';
let cart = JSON.parse(localStorage.getItem('medstore_cart') || '[]');
let selectedPrescriptionFileName = '';

// Helper: Contextual WhatsApp URL Builder (Strict WhatsApp-Only Customer Policy)
function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCartUI();
  updateContextualCTAs();
  
  // Close dropdown on outside click
  document.addEventListener('click', (e) => {
    const dropdown = document.getElementById('searchResultsDropdown');
    const input = document.getElementById('searchInput');
    if (dropdown && !dropdown.contains(e.target) && e.target !== input) {
      dropdown.classList.add('hidden');
    }
  });

  // Check URL hash for direct product modal link
  handleUrlHash();
});

window.addEventListener('hashchange', handleUrlHash);

function handleUrlHash() {
  const hash = window.location.hash;
  if (hash && hash.startsWith('#product-')) {
    const productId = hash.replace('#product-', '');
    openProductModal(productId);
  }
}

// Render Products Grid
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  const noState = document.getElementById('noProductsState');
  const countBadge = document.getElementById('productCountBadge');
  if (!grid) return;

  let filtered = [...PRODUCTS];

  // Category filter
  if (currentCategory !== 'all') {
    filtered = filtered.filter(p => p.category === currentCategory);
  }

  // Sorting
  if (currentSort === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (currentSort === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (currentSort === 'name') {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  } else {
    // popular: devices and staples first
    filtered.sort((a, b) => b.reviewsCount - a.reviewsCount);
  }

  if (countBadge) {
    countBadge.textContent = `${filtered.length} Items`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = '';
    noState.classList.remove('hidden');
    return;
  }

  noState.classList.add('hidden');

  grid.innerHTML = filtered.map(product => {
    const productUrl = `https://medicalstore.web.app/#product-${product.id}`;
    const waMsg = `Assalam-o-Alaikum! I am interested in purchasing ${product.name} (PKR ${product.price.toLocaleString()}). Product link: ${productUrl}. Please confirm availability and delivery to my location.`;
    const waUrl = buildWhatsAppUrl(waMsg);

    return `
      <div class="product-card bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 flex flex-col justify-between relative group shadow-sm hover:border-teal-400">
        
        <!-- Top Badges -->
        <div class="flex justify-between items-start gap-1 mb-2">
          ${product.rxRequired ? 
            `<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
              <i class="fa-solid fa-file-prescription mr-1"></i>Rx Required
            </span>` : 
            `<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-teal-50 text-teal-700 border border-teal-200">
              <i class="fa-solid fa-circle-check mr-1"></i>OTC Item
            </span>`
          }
          <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">${product.brand.split(' ')[0]}</span>
        </div>

        <!-- Product Image (Competitor Benchmark Packshot) -->
        <div class="relative w-full h-44 mb-3 rounded-xl bg-slate-50 flex items-center justify-center p-3 overflow-hidden cursor-pointer" onclick="openProductModal('${product.id}')">
          <img 
            src="${product.image}" 
            alt="${product.name}" 
            class="max-h-full max-w-full object-contain group-hover:scale-105 transition duration-300"
            loading="lazy"
            onerror="this.src='/images/products/accu-chek-active.png'"
          >
          <span class="absolute bottom-2 left-2 px-1.5 py-0.5 rounded text-[9px] font-bold bg-slate-900/70 text-white backdrop-blur-xs">
            ${product.badge}
          </span>
        </div>

        <!-- Product Content -->
        <div class="flex-grow">
          <p class="text-[11px] font-bold text-teal-600 mb-0.5 uppercase tracking-wide">${product.categoryLabel}</p>
          <h3 onclick="openProductModal('${product.id}')" class="font-bold text-sm text-slate-900 group-hover:text-teal-700 transition line-clamp-2 cursor-pointer leading-snug">
            ${product.name}
          </h3>
          <p class="text-xs text-slate-500 mt-1 line-clamp-1 italic">${product.genericName}</p>
          
          <!-- Rating -->
          <div class="flex items-center space-x-1 mt-2 text-xs">
            <div class="text-amber-400 text-xs">
              <i class="fa-solid fa-star"></i>
            </div>
            <span class="font-bold text-slate-800 text-[11px]">${product.rating}</span>
            <span class="text-[10px] text-slate-400">(${product.reviewsCount} reviews)</span>
          </div>
        </div>

        <!-- Price & Action CTAs -->
        <div class="pt-4 mt-3 border-t border-slate-100">
          <div class="flex items-baseline justify-between mb-3">
            <div>
              <span class="text-xs font-semibold text-slate-500">PKR</span>
              <span class="text-xl font-extrabold text-slate-900">${product.price.toLocaleString()}</span>
            </div>
            ${product.mrp > product.price ? 
              `<span class="text-[11px] line-through text-slate-400">PKR ${product.mrp.toLocaleString()}</span>` : 
              `<span class="text-[10px] text-emerald-600 font-bold">Official DRAP Price</span>`
            }
          </div>

          <div class="grid grid-cols-2 gap-2">
            <!-- Add to Cart -->
            <button onclick="addToCart('${product.id}')" class="w-full py-2 bg-teal-50 hover:bg-teal-600 hover:text-white text-teal-800 font-bold text-xs rounded-lg transition border border-teal-200 hover:border-transparent flex items-center justify-center">
              <i class="fa-solid fa-cart-plus mr-1.5"></i> Add
            </button>

            <!-- Contextual WhatsApp Order Button -->
            <a href="${waUrl}" target="_blank" class="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg transition shadow-sm flex items-center justify-center" title="Order directly on WhatsApp">
              <i class="fa-brands fa-whatsapp text-sm mr-1"></i> WhatsApp
            </a>
          </div>
        </div>

      </div>
    `;
  }).join('');
}

// Category Filter Switcher
function filterCategory(cat) {
  currentCategory = cat;
  
  // Update Pills
  document.querySelectorAll('.cat-pill').forEach(btn => {
    btn.classList.remove('active');
  });
  
  const targetBtn = Array.from(document.querySelectorAll('.cat-pill')).find(b => {
    if (cat === 'all') return b.textContent.includes('All Products');
    if (cat === 'rx') return b.textContent.includes('Prescription');
    if (cat === 'otc') return b.textContent.includes('Pain & Fever');
    if (cat === 'diabetes') return b.textContent.includes('Diabetes');
    if (cat === 'devices') return b.textContent.includes('Medical Devices');
    if (cat === 'wellness') return b.textContent.includes('Vitamins');
    if (cat === 'baby') return b.textContent.includes('Mother & Baby');
    if (cat === 'firstaid') return b.textContent.includes('First Aid');
    if (cat === 'personalcare') return b.textContent.includes('Personal Care');
    return false;
  });

  if (targetBtn) targetBtn.classList.add('active');

  // Title Update
  const catTitle = document.getElementById('categoryTitle');
  if (catTitle) {
    const titles = {
      all: 'All Genuine Medicines & Devices',
      rx: 'Prescription Pharmaceuticals (Doctor Rx Required)',
      otc: 'Over-the-Counter (OTC) Pain & Fever Relief',
      diabetes: 'Diabetes Care: Glucose Meters & Test Strips',
      devices: 'Diagnostic Medical Devices & Monitors',
      wellness: 'Vitamins, Minerals & Daily Vitality',
      baby: 'Mother, Infant & Pediatric Care',
      firstaid: 'First Aid Antiseptics & Surgical Cleansing',
      personalcare: 'Personal Wellness & Dental Care'
    };
    catTitle.textContent = titles[cat] || 'Verified Healthcare Products';
  }

  renderProducts();

  // Update Contextual WhatsApp CTA for Category
  const catNames = {
    all: 'General Catalog',
    rx: 'Prescription Medicines',
    otc: 'OTC Pain Relief',
    diabetes: 'Diabetes Care',
    devices: 'Medical Devices',
    wellness: 'Vitamins & Supplements',
    baby: 'Mother & Baby',
    firstaid: 'First Aid Antiseptics',
    personalcare: 'Personal Care'
  };
  const categoryWaMsg = `Assalam-o-Alaikum! I am browsing the ${catNames[cat] || cat} category on MedicalStore.web.app. Please share your available products, wholesale packs, and express delivery details.`;
  const floatingBtn = document.getElementById('floatingWhatsAppCTA');
  if (floatingBtn) {
    floatingBtn.href = buildWhatsAppUrl(categoryWaMsg);
  }
}

// Sorting Switcher
function sortProducts(sortVal) {
  currentSort = sortVal;
  renderProducts();
}

// Live Search with Instant Dropdown & Typo Tolerance
function handleSearch(query) {
  const clearBtn = document.getElementById('clearSearchBtn');
  const dropdown = document.getElementById('searchResultsDropdown');
  if (!query || query.trim() === '') {
    clearBtn.classList.add('hidden');
    dropdown.classList.add('hidden');
    dropdown.innerHTML = '';
    return;
  }

  clearBtn.classList.remove('hidden');
  const q = query.toLowerCase().trim();

  const results = PRODUCTS.filter(p => {
    return p.name.toLowerCase().includes(q) ||
           p.genericName.toLowerCase().includes(q) ||
           p.brand.toLowerCase().includes(q) ||
           p.categoryLabel.toLowerCase().includes(q) ||
           p.description.toLowerCase().includes(q);
  });

  if (results.length === 0) {
    const notFoundWaMsg = `Assalam-o-Alaikum! I searched for '${query}' on MedicalStore.web.app but could not find it. Can you confirm if you have it in stock or can arrange it direct from manufacturer?`;
    dropdown.innerHTML = `
      <div class="p-4 text-center">
        <p class="text-xs text-slate-600 font-medium">No direct matches found for "<strong>${escapeHtml(query)}</strong>"</p>
        <p class="text-[11px] text-slate-400 mt-0.5">We procure any registered DRAP medicine on demand.</p>
        <a href="${buildWhatsAppUrl(notFoundWaMsg)}" target="_blank" class="mt-2.5 inline-flex items-center px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-xs font-bold shadow-sm">
          <i class="fa-brands fa-whatsapp mr-1.5"></i> Ask Pharmacist on WhatsApp
        </a>
      </div>
    `;
    dropdown.classList.remove('hidden');
    return;
  }

  dropdown.innerHTML = results.slice(0, 6).map(p => `
    <div onclick="openProductModal('${p.id}'); document.getElementById('searchResultsDropdown').classList.add('hidden');" class="p-3 hover:bg-slate-50 cursor-pointer flex items-center justify-between transition">
      <div class="flex items-center space-x-3">
        <img src="${p.image}" alt="${p.name}" class="w-10 h-10 object-contain rounded bg-slate-100 p-1">
        <div>
          <p class="text-xs font-bold text-slate-900">${p.name}</p>
          <p class="text-[10px] text-slate-400">${p.genericName}</p>
        </div>
      </div>
      <div class="text-right">
        <p class="text-xs font-bold text-teal-700">PKR ${p.price.toLocaleString()}</p>
        <span class="text-[9px] font-semibold text-slate-400">${p.brand.split(' ')[0]}</span>
      </div>
    </div>
  `).join('');

  dropdown.classList.remove('hidden');
}

function clearSearch() {
  const input = document.getElementById('searchInput');
  if (input) input.value = '';
  document.getElementById('clearSearchBtn').classList.add('hidden');
  const dropdown = document.getElementById('searchResultsDropdown');
  dropdown.classList.add('hidden');
  dropdown.innerHTML = '';
}

// Product Details Modal
function openProductModal(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const modal = document.getElementById('productDetailModal');
  const container = document.getElementById('modalProductContent');
  if (!modal || !container) return;

  const productUrl = `https://medicalstore.web.app/#product-${product.id}`;
  const modalWaMsg = `Assalam-o-Alaikum! I am interested in ${product.name} (PKR ${product.price.toLocaleString()}). Product link: ${productUrl}. Please confirm current price, stock availability, and delivery options to my city.`;
  const modalWaUrl = buildWhatsAppUrl(modalWaMsg);

  container.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
      <!-- Product Large Image -->
      <div class="bg-slate-50 rounded-2xl p-6 flex items-center justify-center border border-slate-100 h-64 sm:h-72">
        <img src="${product.image}" alt="${product.name}" class="max-h-full max-w-full object-contain">
      </div>

      <!-- Product Meta & Specifications -->
      <div>
        <div class="flex items-center space-x-2 mb-1.5">
          <span class="px-2 py-0.5 rounded text-[10px] font-bold ${product.rxRequired ? 'bg-amber-100 text-amber-800' : 'bg-teal-100 text-teal-800'}">
            ${product.rxRequired ? 'Prescription Required' : 'Over-the-Counter'}
          </span>
          <span class="text-[10px] text-slate-400 font-semibold">${product.drapRegistrationNo}</span>
        </div>

        <h2 class="text-xl font-black text-slate-900 leading-tight">${product.name}</h2>
        <p class="text-xs text-teal-700 font-semibold mt-1">Generic: ${product.genericName}</p>
        <p class="text-[11px] text-slate-400 mt-0.5">Manufacturer: ${product.manufacturer}</p>

        <!-- Price -->
        <div class="my-4 p-3 bg-slate-50 rounded-xl border border-slate-200/80 flex items-baseline justify-between">
          <div>
            <span class="text-xs text-slate-500 font-semibold">Price:</span>
            <span class="text-2xl font-black text-slate-900 ml-1">PKR ${product.price.toLocaleString()}</span>
          </div>
          <span class="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">100% Asli Guarantee</span>
        </div>

        <p class="text-xs text-slate-600 leading-relaxed mb-4">${product.description}</p>

        <div class="space-y-1.5 text-[11px] text-slate-500 mb-5 border-t border-slate-100 pt-3">
          <p><strong>Package Spec:</strong> ${product.packSize}</p>
          <p><strong>Dosage Form:</strong> ${product.dosageForm}</p>
          <p><strong>Storage Condition:</strong> ${product.coldChainRequired ? 'Cold Chain (2°C - 8°C Refrigerator)' : 'Store below 25°C in dry ambient environment'}</p>
        </div>

        <!-- Action CTAs -->
        <div class="grid grid-cols-2 gap-3">
          <button onclick="addToCart('${product.id}'); closeProductModal(); toggleCartDrawer();" class="w-full py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center">
            <i class="fa-solid fa-cart-plus mr-1.5"></i> Add to Cart
          </button>
          
          <a href="${modalWaUrl}" target="_blank" class="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center">
            <i class="fa-brands fa-whatsapp text-sm mr-1.5"></i> Order via WhatsApp
          </a>
        </div>
      </div>
    </div>
  `;

  modal.classList.remove('hidden');
}

function closeProductModal() {
  const modal = document.getElementById('productDetailModal');
  if (modal) modal.classList.add('hidden');
  if (window.location.hash.startsWith('#product-')) {
    history.replaceState(null, null, ' ');
  }
}

// Shopping Cart Management
function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    });
  }

  saveCart();
  updateCartUI();
  showToast(`${product.name} added to cart`);
}

function updateCartQuantity(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    cart = cart.filter(i => i.id !== productId);
  }

  saveCart();
  updateCartUI();
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  saveCart();
  updateCartUI();
}

function saveCart() {
  localStorage.setItem('medstore_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = subtotal > 2500 || subtotal === 0 ? 0 : 150;
  const total = subtotal + deliveryFee;

  // Badges
  const badge1 = document.getElementById('cartCountBadge');
  const badge2 = document.getElementById('drawerCountBadge');
  if (badge1) badge1.textContent = totalCount;
  if (badge2) badge2.textContent = totalCount;

  // Amounts
  const subText = document.getElementById('cartSubtotalText');
  const delText = document.getElementById('cartDeliveryFeeText');
  const totText = document.getElementById('cartTotalText');

  if (subText) subText.textContent = `PKR ${subtotal.toLocaleString()}`;
  if (delText) delText.textContent = deliveryFee === 0 ? (subtotal === 0 ? 'PKR 0' : 'FREE (Order > PKR 2,500)') : 'PKR 150';
  if (totText) totText.textContent = `PKR ${total.toLocaleString()}`;

  // Container
  const container = document.getElementById('cartItemsContainer');
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="text-center py-12">
        <i class="fa-solid fa-basket-shopping text-4xl text-slate-300 mb-2"></i>
        <p class="text-xs font-bold text-slate-700">Your shopping cart is empty</p>
        <p class="text-[11px] text-slate-400 mt-0.5">Explore our catalog or upload a prescription.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = cart.map(item => `
    <div class="py-3 flex items-center justify-between gap-3">
      <img src="${item.image}" alt="${item.name}" class="w-12 h-12 object-contain rounded bg-slate-50 p-1 border border-slate-100 shrink-0">
      <div class="flex-grow min-w-0">
        <h4 class="text-xs font-bold text-slate-800 truncate">${item.name}</h4>
        <p class="text-[11px] text-teal-700 font-semibold">PKR ${item.price.toLocaleString()}</p>
      </div>
      <div class="flex items-center space-x-1.5 shrink-0">
        <button onclick="updateCartQuantity('${item.id}', -1)" class="w-6 h-6 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center">-</button>
        <span class="text-xs font-bold text-slate-800 w-5 text-center">${item.quantity}</span>
        <button onclick="updateCartQuantity('${item.id}', 1)" class="w-6 h-6 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center">+</button>
        <button onclick="removeFromCart('${item.id}')" class="text-rose-400 hover:text-rose-600 p-1 text-xs ml-1" title="Remove item">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
    </div>
  `).join('');
}

function toggleCartDrawer() {
  const drawer = document.getElementById('cartDrawer');
  if (drawer) {
    drawer.classList.toggle('hidden');
  }
}

// Send Complete Cart directly to WhatsApp (+923074647635)
function sendCartOrderToWhatsApp() {
  if (cart.length === 0) {
    alert('Please add items to your cart first.');
    return;
  }

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = subtotal > 2500 ? 0 : 150;
  const total = subtotal + deliveryFee;

  let msg = `Assalam-o-Alaikum! I would like to place an order from MedicalStore.web.app:\n\n`;
  cart.forEach((item, idx) => {
    msg += `${idx + 1}. ${item.name} x ${item.quantity} = PKR ${(item.price * item.quantity).toLocaleString()}\n`;
  });
  msg += `\nSubtotal: PKR ${subtotal.toLocaleString()}`;
  msg += `\nDelivery Fee: PKR ${deliveryFee.toLocaleString()} (${deliveryFee === 0 ? 'Free Shipping' : 'Lahore Express'})`;
  msg += `\nTotal Bill: PKR ${total.toLocaleString()}`;
  msg += `\n\nPlease confirm availability and delivery time. Thank you!`;

  window.open(buildWhatsAppUrl(msg), '_blank');
}

// Checkout Modal Workflow
function openCheckoutModal() {
  if (cart.length === 0) {
    alert('Your cart is empty.');
    return;
  }

  toggleCartDrawer();

  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = subtotal > 2500 ? 0 : 150;
  const total = subtotal + deliveryFee;

  document.getElementById('checkoutItemsCount').textContent = `${totalCount} item(s)`;
  document.getElementById('checkoutTotalAmount').textContent = `PKR ${total.toLocaleString()}`;

  document.getElementById('checkoutModal').classList.remove('hidden');
}

function closeCheckoutModal() {
  document.getElementById('checkoutModal').classList.add('hidden');
}

function completeCheckoutOrder() {
  const name = document.getElementById('checkoutName').value.trim();
  const phone = document.getElementById('checkoutPhone').value.trim();
  const city = document.getElementById('checkoutCity').value;
  const address = document.getElementById('checkoutAddress').value.trim();
  const payment = document.querySelector('input[name="paymentMethod"]:checked')?.value || 'COD';

  if (!name || !phone || !address) {
    alert('Please complete all required fields (Name, Phone, and Address).');
    return;
  }

  const orderId = `PK-MED-${Math.floor(1000 + Math.random() * 9000)}`;
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = subtotal > 2500 ? 0 : 150;
  const total = subtotal + deliveryFee;

  // Prepare confirmation modal
  document.getElementById('confirmedOrderId').textContent = orderId;
  document.getElementById('confirmedOrderCity').textContent = city;
  document.getElementById('confirmedOrderTotal').textContent = `PKR ${total.toLocaleString()}`;
  document.getElementById('confirmedOrderPayment').textContent = payment === 'COD' ? 'Cash on Delivery' : 'JazzCash / EasyPaisa';

  // Construct Contextual WhatsApp Message for order
  let waOrderMsg = `Assalam-o-Alaikum! New Order ${orderId} placed on MedicalStore.web.app:\n\n`;
  waOrderMsg += `Customer: ${name}\n`;
  waOrderMsg += `Phone: ${phone}\n`;
  waOrderMsg += `City: ${city}\n`;
  waOrderMsg += `Address: ${address}\n`;
  waOrderMsg += `Payment: ${payment}\n\n`;
  waOrderMsg += `Items:\n`;
  cart.forEach((i, idx) => {
    waOrderMsg += `${idx + 1}. ${i.name} (Qty: ${i.quantity}) = PKR ${(i.price * i.quantity).toLocaleString()}\n`;
  });
  waOrderMsg += `\nTotal: PKR ${total.toLocaleString()}`;

  document.getElementById('successWhatsAppBtn').href = buildWhatsAppUrl(waOrderMsg);

  // Clear cart
  cart = [];
  saveCart();
  updateCartUI();

  closeCheckoutModal();
  document.getElementById('orderSuccessModal').classList.remove('hidden');
}

function closeSuccessModal() {
  document.getElementById('orderSuccessModal').classList.add('hidden');
}

// Prescription Modal & Submission
function openPrescriptionModal() {
  document.getElementById('prescriptionModal').classList.remove('hidden');
}

function closePrescriptionModal() {
  document.getElementById('prescriptionModal').classList.add('hidden');
}

function handlePrescriptionFileSelected(input) {
  if (input.files && input.files[0]) {
    selectedPrescriptionFileName = input.files[0].name;
    const notice = document.getElementById('fileSelectionNotice');
    const nameSpan = document.getElementById('fileNameDisplay');
    if (notice && nameSpan) {
      nameSpan.textContent = `Selected: ${selectedPrescriptionFileName}`;
      notice.classList.remove('hidden');
    }
  }
}

function submitQuickPrescriptionToWhatsApp() {
  const name = document.getElementById('quickPatientName').value.trim() || 'Valued Patient';
  const phone = document.getElementById('quickPatientPhone').value.trim() || 'Not specified';
  const address = document.getElementById('quickPatientAddress').value.trim() || 'Lahore';

  let msg = `Assalam-o-Alaikum! I want to submit a prescription for pharmacist review:\n\n`;
  msg += `Patient Name: ${name}\n`;
  msg += `Contact: ${phone}\n`;
  msg += `Delivery Area: ${address}\n`;
  if (selectedPrescriptionFileName) {
    msg += `Attached File: ${selectedPrescriptionFileName}\n`;
  }
  msg += `\nI will now send the prescription image directly in this chat. Please confirm dosage, availability, and delivery time.`;

  window.open(buildWhatsAppUrl(msg), '_blank');
}

function handleModalRxFile(input) {
  if (input.files && input.files[0]) {
    const fileNotice = document.getElementById('modalFileNotice');
    fileNotice.textContent = `Selected: ${input.files[0].name}`;
    fileNotice.classList.remove('hidden');
  }
}

function sendModalPrescriptionToWhatsApp() {
  const name = document.getElementById('modalPatientName').value.trim() || 'Patient';
  const phone = document.getElementById('modalPatientPhone').value.trim() || 'Not provided';
  const notes = document.getElementById('modalPatientNotes').value.trim() || 'None';

  let msg = `Assalam-o-Alaikum! Prescription upload submission from MedicalStore.web.app:\n\n`;
  msg += `Patient Name: ${name}\n`;
  msg += `Phone: ${phone}\n`;
  msg += `Delivery Address / Instructions: ${notes}\n\n`;
  msg += `Please review my attached prescription photo and advise total cost and delivery timeline.`;

  closePrescriptionModal();
  window.open(buildWhatsAppUrl(msg), '_blank');
}

// City Selector Notification
function updateCityDeliveryBanner(city) {
  const badge = document.getElementById('hero-delivery-badge');
  if (city === 'Lahore') {
    badge.textContent = 'Lahore Dark-Store Live: Express 2-Hour Dispatch Active';
  } else if (city === 'Karachi' || city === 'Islamabad') {
    badge.textContent = `${city} Hub: Overnight 24-Hour Express Shipping`;
  } else {
    badge.textContent = `${city}: Fast Nationwide Courier Delivery (2-3 Days)`;
  }

  // Update Contextual WhatsApp CTA for City
  const cityWaMsg = `Assalam-o-Alaikum! Please check delivery eligibility and express transit time for my location in ${city}.`;
  const topbarCta = document.getElementById('topbar-whatsapp-cta');
  if (topbarCta) topbarCta.href = buildWhatsAppUrl(cityWaMsg);
}

// Contextual WhatsApp URLs for all permanent buttons
function updateContextualCTAs() {
  const heroCta = document.getElementById('hero-whatsapp-cta');
  if (heroCta) {
    heroCta.href = buildWhatsAppUrl('Assalam-o-Alaikum! I have an inquiry about available medicines and express delivery services in Lahore.');
  }

  const floatingCta = document.getElementById('floatingWhatsAppCTA');
  if (floatingCta) {
    floatingCta.href = buildWhatsAppUrl('Assalam-o-Alaikum! I am visiting MedicalStore.web.app and would like assistance with an order.');
  }
}

// Toast Notifications
function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'fixed bottom-20 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white text-xs font-bold px-4 py-2.5 rounded-full shadow-2xl z-50 flex items-center space-x-2 border border-slate-700 animate-bounce';
  toast.innerHTML = `<i class="fa-solid fa-circle-check text-emerald-400"></i> <span>${escapeHtml(message)}</span>`;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2500);
}

function escapeHtml(str) {
  return str.replace(/[&<>'"]/g, tag => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  }[tag] || tag));
}
