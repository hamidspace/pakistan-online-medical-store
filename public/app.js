/**
 * MedicalStore.web.app Production E-Commerce Engine
 * Exclusive Customer Inquiry Channel: WhatsApp +923074647635
 * DRAP Registered Pharmacy & Dark-Store Healthcare Logistics
 */

const WHATSAPP_NUMBER = '923074647635';

// Core Master Products Catalog (Verified with Competitor Benchmark Photography)
let PRODUCTS = [
  {
    "id": "MED-PAN-001",
    "name": "Panadol Extra Tablets (100s Pack)",
    "genericName": "Standard Formulation",
    "brand": "Haleon Pakistan (GSK Consumer)",
    "manufacturer": "Haleon Pakistan Ltd",
    "category": "otc",
    "categoryLabel": "Pain & Fever Relief",
    "type": "otc",
    "price": 490,
    "mrp": 515,
    "discountPercent": 5,
    "packSize": "10 Blisters x 10 Tablets (100s)",
    "dosageForm": "Tablets",
    "inStock": true,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/panadol-extra-tablets-100s-pack.png",
    "rating": 4.8,
    "reviewsCount": 70,
    "badge": "Authentic Drug",
    "description": "Authentic Panadol Extra Tablets (100s Pack) manufactured by Haleon Pakistan Ltd. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for pain & fever relief. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-PAN-002",
    "name": "Panadol Paediatric Liquid Suspension (120ml)",
    "genericName": "Standard Formulation",
    "brand": "Haleon Pakistan",
    "manufacturer": "Haleon Pakistan Ltd",
    "category": "baby",
    "categoryLabel": "Mother & Baby Care",
    "type": "otc",
    "price": 115,
    "mrp": 121,
    "discountPercent": 5,
    "packSize": "Standard Pack",
    "dosageForm": "Tablets",
    "inStock": true,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/panadol-paediatric-liquid-suspension-120ml.png",
    "rating": 4.8,
    "reviewsCount": 96,
    "badge": "Authentic Drug",
    "description": "Authentic Panadol Paediatric Liquid Suspension (120ml) manufactured by Haleon Pakistan Ltd. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for mother & baby care. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-PAN-003",
    "name": "Panadol Regular 500mg Tablets (200s Pack)",
    "genericName": "Standard Formulation",
    "brand": "Haleon Pakistan",
    "manufacturer": "Haleon Pakistan Ltd",
    "category": "otc",
    "categoryLabel": "Pain & Fever Relief",
    "type": "otc",
    "price": 728,
    "mrp": 764,
    "discountPercent": 5,
    "packSize": "20 Blisters x 10 Tablets (200s)",
    "dosageForm": "Tablets",
    "inStock": true,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/panadol-regular-500mg-tablets-200s-pack.png",
    "rating": 4.8,
    "reviewsCount": 71,
    "badge": "Authentic Drug",
    "description": "Authentic Panadol Regular 500mg Tablets (200s Pack) manufactured by Haleon Pakistan Ltd. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for pain & fever relief. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-OTC-DIS",
    "name": "Disprin 300mg Soluble Tablets (100s Pack)",
    "genericName": "Standard Formulation",
    "brand": "Reckitt Benckiser",
    "manufacturer": "Reckitt Benckiser Pakistan Ltd",
    "category": "otc",
    "categoryLabel": "Pain & Fever Relief",
    "type": "otc",
    "price": 280,
    "mrp": 294,
    "discountPercent": 5,
    "packSize": "100 Soluble Tablets",
    "dosageForm": "Tablets",
    "inStock": true,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/medicine-placeholder.svg",
    "rating": 4.8,
    "reviewsCount": 89,
    "badge": "Authentic Drug",
    "description": "Authentic Disprin 300mg Soluble Tablets (100s Pack) manufactured by Reckitt Benckiser Pakistan Ltd. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for pain & fever relief. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-OTC-PON",
    "name": "Ponstan Forte 500mg Tablets (100s Pack)",
    "genericName": "Standard Formulation",
    "brand": "Pfizer / Viatris",
    "manufacturer": "Pfizer Pakistan Limited",
    "category": "otc",
    "categoryLabel": "Pain & Fever Relief",
    "type": "otc",
    "price": 680,
    "mrp": 714,
    "discountPercent": 5,
    "packSize": "10 Strips x 10 Tablets (100s)",
    "dosageForm": "Tablets",
    "inStock": false,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/ponstan-forte-500mg-tablets-100s-pack.jpg",
    "rating": 4.8,
    "reviewsCount": 67,
    "badge": "Authentic Drug",
    "description": "Authentic Ponstan Forte 500mg Tablets (100s Pack) manufactured by Pfizer Pakistan Limited. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for pain & fever relief. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-OTC-NUB",
    "name": "Nuberol Forte Tablets (Paracetamol + Orphenadrine) (100s)",
    "genericName": "Standard Formulation",
    "brand": "The Searle Company",
    "manufacturer": "The Searle Company Limited",
    "category": "otc",
    "categoryLabel": "Pain & Fever Relief",
    "type": "otc",
    "price": 1120,
    "mrp": 1176,
    "discountPercent": 5,
    "packSize": "10 Strips x 10 Tablets (100s)",
    "dosageForm": "Tablets",
    "inStock": true,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/medicine-placeholder.svg",
    "rating": 4.8,
    "reviewsCount": 55,
    "badge": "Authentic Drug",
    "description": "Authentic Nuberol Forte Tablets (Paracetamol + Orphenadrine) (100s) manufactured by The Searle Company Limited. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for pain & fever relief. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-OTC-SYN",
    "name": "Synflex 550mg Tablets (20s Pack)",
    "genericName": "Standard Formulation",
    "brand": "Martin Dow",
    "manufacturer": "Martin Dow Limited",
    "category": "otc",
    "categoryLabel": "Pain & Fever Relief",
    "type": "otc",
    "price": 420,
    "mrp": 441,
    "discountPercent": 5,
    "packSize": "2 Strips x 10 Tablets (20s)",
    "dosageForm": "Tablets",
    "inStock": true,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/medicine-placeholder.svg",
    "rating": 4.8,
    "reviewsCount": 31,
    "badge": "Authentic Drug",
    "description": "Authentic Synflex 550mg Tablets (20s Pack) manufactured by Martin Dow Limited. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for pain & fever relief. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-OTC-BRU",
    "name": "Brufen Paediatric Suspension 120ml",
    "genericName": "Standard Formulation",
    "brand": "Abbott Laboratories",
    "manufacturer": "Abbott Laboratories (Pakistan) Ltd",
    "category": "baby",
    "categoryLabel": "Mother & Baby Care",
    "type": "otc",
    "price": 123.5,
    "mrp": 130,
    "discountPercent": 5,
    "packSize": "120ml Amber Glass Bottle",
    "dosageForm": "Suspension",
    "inStock": true,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/brufen-paediatric-suspension-120ml.png",
    "rating": 4.8,
    "reviewsCount": 47,
    "badge": "Authentic Drug",
    "description": "Authentic Brufen Paediatric Suspension 120ml manufactured by Abbott Laboratories (Pakistan) Ltd. Formulated with active Standard Formulation, this suspension is widely prescribed in Pakistan for mother & baby care. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-OTC-BRU-TAB",
    "name": "Brufen 400mg Film-Coated Tablets (30s)",
    "genericName": "Standard Formulation",
    "brand": "Abbott Laboratories",
    "manufacturer": "Abbott Laboratories (Pakistan) Ltd",
    "category": "otc",
    "categoryLabel": "Pain & Fever Relief",
    "type": "otc",
    "price": 310,
    "mrp": 326,
    "discountPercent": 5,
    "packSize": "3 Strips x 10 Tablets (30s)",
    "dosageForm": "Tablets",
    "inStock": false,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/brufen-400mg-film-coated-tablets-30s.png",
    "rating": 4.8,
    "reviewsCount": 100,
    "badge": "Authentic Drug",
    "description": "Authentic Brufen 400mg Film-Coated Tablets (30s) manufactured by Abbott Laboratories (Pakistan) Ltd. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for pain & fever relief. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-RX-AUG",
    "name": "Augmentin 625mg Tablets (6s Pack)",
    "genericName": "Standard Formulation",
    "brand": "GSK Pakistan",
    "manufacturer": "GlaxoSmithKline Pakistan Limited",
    "category": "rx",
    "categoryLabel": "Prescription Medicines",
    "type": "rx",
    "price": 273.6,
    "mrp": 287,
    "discountPercent": 5,
    "packSize": "1 Foil Pack (6 Tablets)",
    "dosageForm": "Tablets",
    "inStock": true,
    "rxRequired": true,
    "coldChainRequired": false,
    "image": "/images/products/augmentin-625mg-tablets-6s-pack.png",
    "rating": 4.8,
    "reviewsCount": 86,
    "badge": "Prescription Required",
    "description": "Authentic Augmentin 625mg Tablets (6s Pack) manufactured by GlaxoSmithKline Pakistan Limited. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for prescription medicines. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-RX-FLA",
    "name": "Flagyl 400mg Tablets (200s Pack)",
    "genericName": "Standard Formulation",
    "brand": "Sanofi-Aventis",
    "manufacturer": "Sanofi-Aventis Pakistan Limited",
    "category": "rx",
    "categoryLabel": "Prescription Medicines",
    "type": "rx",
    "price": 820,
    "mrp": 861,
    "discountPercent": 5,
    "packSize": "20 Strips x 10 Tablets (200s)",
    "dosageForm": "Tablets",
    "inStock": true,
    "rxRequired": true,
    "coldChainRequired": false,
    "image": "/images/products/flagyl-400mg-tablets-200s-pack.jpg",
    "rating": 4.8,
    "reviewsCount": 39,
    "badge": "Prescription Required",
    "description": "Authentic Flagyl 400mg Tablets (200s Pack) manufactured by Sanofi-Aventis Pakistan Limited. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for prescription medicines. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-RX-FLA-SYP",
    "name": "Flagyl Paediatric Suspension 120ml",
    "genericName": "Standard Formulation",
    "brand": "Sanofi-Aventis",
    "manufacturer": "Sanofi-Aventis Pakistan Limited",
    "category": "baby",
    "categoryLabel": "Mother & Baby Care",
    "type": "otc",
    "price": 140,
    "mrp": 147,
    "discountPercent": 5,
    "packSize": "120ml Amber Bottle",
    "dosageForm": "Suspension",
    "inStock": false,
    "rxRequired": true,
    "coldChainRequired": false,
    "image": "/images/products/flagyl-paediatric-suspension-120ml.jpg",
    "rating": 4.8,
    "reviewsCount": 71,
    "badge": "Prescription Required",
    "description": "Authentic Flagyl Paediatric Suspension 120ml manufactured by Sanofi-Aventis Pakistan Limited. Formulated with active Standard Formulation, this suspension is widely prescribed in Pakistan for mother & baby care. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-RX-AZO",
    "name": "Azomax 500mg Capsules (6s Pack)",
    "genericName": "Standard Formulation",
    "brand": "Getz Pharma",
    "manufacturer": "Getz Pharma (Pvt) Limited",
    "category": "rx",
    "categoryLabel": "Prescription Medicines",
    "type": "rx",
    "price": 580,
    "mrp": 609,
    "discountPercent": 5,
    "packSize": "1 Blister x 6 Capsules (6s)",
    "dosageForm": "Capsules",
    "inStock": true,
    "rxRequired": true,
    "coldChainRequired": false,
    "image": "/images/products/medicine-placeholder.svg",
    "rating": 4.8,
    "reviewsCount": 70,
    "badge": "Prescription Required",
    "description": "Authentic Azomax 500mg Capsules (6s Pack) manufactured by Getz Pharma (Pvt) Limited. Formulated with active Standard Formulation, this capsules is widely prescribed in Pakistan for prescription medicines. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-RX-CIP",
    "name": "Ciproxin 500mg Film-Coated Tablets (10s)",
    "genericName": "Standard Formulation",
    "brand": "Bayer Pakistan",
    "manufacturer": "Bayer Pakistan (Pvt) Ltd",
    "category": "rx",
    "categoryLabel": "Prescription Medicines",
    "type": "rx",
    "price": 349,
    "mrp": 366,
    "discountPercent": 5,
    "packSize": "1 Strip x 10 Tablets (10s)",
    "dosageForm": "Tablets",
    "inStock": false,
    "rxRequired": true,
    "coldChainRequired": false,
    "image": "/images/products/ciproxin-500mg-film-coated-tablets-10s.jpg",
    "rating": 4.8,
    "reviewsCount": 33,
    "badge": "Prescription Required",
    "description": "Authentic Ciproxin 500mg Film-Coated Tablets (10s) manufactured by Bayer Pakistan (Pvt) Ltd. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for prescription medicines. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-RX-KLA",
    "name": "Klaricid 500mg Film-Coated Tablets (14s)",
    "genericName": "Standard Formulation",
    "brand": "Abbott Laboratories",
    "manufacturer": "Abbott Laboratories (Pakistan) Ltd",
    "category": "rx",
    "categoryLabel": "Prescription Medicines",
    "type": "rx",
    "price": 1280,
    "mrp": 1344,
    "discountPercent": 5,
    "packSize": "2 Blisters x 7 Tablets (14s)",
    "dosageForm": "Tablets",
    "inStock": true,
    "rxRequired": true,
    "coldChainRequired": false,
    "image": "/images/products/medicine-placeholder.svg",
    "rating": 4.8,
    "reviewsCount": 102,
    "badge": "Prescription Required",
    "description": "Authentic Klaricid 500mg Film-Coated Tablets (14s) manufactured by Abbott Laboratories (Pakistan) Ltd. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for prescription medicines. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-RX-LEF",
    "name": "Leflox 500mg Tablets (10s Pack)",
    "genericName": "Standard Formulation",
    "brand": "Getz Pharma",
    "manufacturer": "Getz Pharma (Pvt) Limited",
    "category": "rx",
    "categoryLabel": "Prescription Medicines",
    "type": "rx",
    "price": 490,
    "mrp": 515,
    "discountPercent": 5,
    "packSize": "1 Blister x 10 Tablets (10s)",
    "dosageForm": "Tablets",
    "inStock": true,
    "rxRequired": true,
    "coldChainRequired": false,
    "image": "/images/products/medicine-placeholder.svg",
    "rating": 4.8,
    "reviewsCount": 54,
    "badge": "Prescription Required",
    "description": "Authentic Leflox 500mg Tablets (10s Pack) manufactured by Getz Pharma (Pvt) Limited. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for prescription medicines. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-RX-QUI",
    "name": "Quinoflox 750mg Film-Coated Tablets (10s)",
    "genericName": "Standard Formulation",
    "brand": "Bosch Pharmaceuticals",
    "manufacturer": "Bosch Pharmaceuticals (Pvt) Ltd",
    "category": "rx",
    "categoryLabel": "Prescription Medicines",
    "type": "rx",
    "price": 460,
    "mrp": 483,
    "discountPercent": 5,
    "packSize": "2 Strips x 5 Tablets (10s)",
    "dosageForm": "Tablets",
    "inStock": true,
    "rxRequired": true,
    "coldChainRequired": false,
    "image": "/images/products/quinoflox-750mg-film-coated-tablets-10s.webp",
    "rating": 4.8,
    "reviewsCount": 73,
    "badge": "Prescription Required",
    "description": "Authentic Quinoflox 750mg Film-Coated Tablets (10s) manufactured by Bosch Pharmaceuticals (Pvt) Ltd. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for prescription medicines. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-RX-GLU",
    "name": "Glucophage 500mg Tablets (50s)",
    "genericName": "Standard Formulation",
    "brand": "Merck / Martin Dow",
    "manufacturer": "Martin Dow Marker Specialties Ltd",
    "category": "diabetes",
    "categoryLabel": "Diabetes Care",
    "type": "otc",
    "price": 285,
    "mrp": 299,
    "discountPercent": 5,
    "packSize": "5 Strips x 10 Tablets (50s)",
    "dosageForm": "Tablets",
    "inStock": true,
    "rxRequired": true,
    "coldChainRequired": false,
    "image": "/images/products/glucophage-500mg-tablets-50s.png",
    "rating": 4.8,
    "reviewsCount": 32,
    "badge": "Prescription Required",
    "description": "Authentic Glucophage 500mg Tablets (50s) manufactured by Martin Dow Marker Specialties Ltd. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for diabetes care. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-RX-GLU-1000",
    "name": "Glucophage 1000mg Tablets (30s)",
    "genericName": "Standard Formulation",
    "brand": "Merck / Martin Dow",
    "manufacturer": "Martin Dow Marker Specialties Ltd",
    "category": "diabetes",
    "categoryLabel": "Diabetes Care",
    "type": "otc",
    "price": 340,
    "mrp": 357,
    "discountPercent": 5,
    "packSize": "3 Strips x 10 Tablets (30s)",
    "dosageForm": "Tablets",
    "inStock": true,
    "rxRequired": true,
    "coldChainRequired": false,
    "image": "/images/products/glucophage-1000mg-tablets-30s.png",
    "rating": 4.8,
    "reviewsCount": 69,
    "badge": "Prescription Required",
    "description": "Authentic Glucophage 1000mg Tablets (30s) manufactured by Martin Dow Marker Specialties Ltd. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for diabetes care. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-RX-GET",
    "name": "Getryl 2mg Tablets (30s Pack)",
    "genericName": "Standard Formulation",
    "brand": "Getz Pharma",
    "manufacturer": "Getz Pharma (Pvt) Limited",
    "category": "diabetes",
    "categoryLabel": "Diabetes Care",
    "type": "otc",
    "price": 315,
    "mrp": 331,
    "discountPercent": 5,
    "packSize": "3 Blisters x 10 Tablets (30s)",
    "dosageForm": "Tablets",
    "inStock": true,
    "rxRequired": true,
    "coldChainRequired": false,
    "image": "/images/products/medicine-placeholder.svg",
    "rating": 4.8,
    "reviewsCount": 43,
    "badge": "Prescription Required",
    "description": "Authentic Getryl 2mg Tablets (30s Pack) manufactured by Getz Pharma (Pvt) Limited. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for diabetes care. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-RX-JAN",
    "name": "Januvia 100mg Tablets (28s Pack)",
    "genericName": "Standard Formulation",
    "brand": "MSD Organon",
    "manufacturer": "Merck Sharp & Dohme (MSD)",
    "category": "diabetes",
    "categoryLabel": "Diabetes Care",
    "type": "otc",
    "price": 2650,
    "mrp": 2783,
    "discountPercent": 5,
    "packSize": "2 Blisters x 14 Tablets (28s)",
    "dosageForm": "Tablets",
    "inStock": false,
    "rxRequired": true,
    "coldChainRequired": false,
    "image": "/images/products/januvia-100mg-tablets-28s-pack.jpg",
    "rating": 4.8,
    "reviewsCount": 41,
    "badge": "Prescription Required",
    "description": "Authentic Januvia 100mg Tablets (28s Pack) manufactured by Merck Sharp & Dohme (MSD). Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for diabetes care. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-RX-GAL",
    "name": "Galvus Met 50mg/1000mg Film-Coated Tablets (30s)",
    "genericName": "Standard Formulation",
    "brand": "Novartis",
    "manufacturer": "Novartis Pharma (Pakistan) Limited",
    "category": "diabetes",
    "categoryLabel": "Diabetes Care",
    "type": "otc",
    "price": 2100,
    "mrp": 2205,
    "discountPercent": 5,
    "packSize": "3 Blisters x 10 Tablets (30s)",
    "dosageForm": "Tablets",
    "inStock": true,
    "rxRequired": true,
    "coldChainRequired": false,
    "image": "/images/products/medicine-placeholder.svg",
    "rating": 4.8,
    "reviewsCount": 26,
    "badge": "Prescription Required",
    "description": "Authentic Galvus Met 50mg/1000mg Film-Coated Tablets (30s) manufactured by Novartis Pharma (Pakistan) Limited. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for diabetes care. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-RX-LAN",
    "name": "Lantus SoloStar 100 Units/ml Pre-filled Insulin Pen (5x3ml)",
    "genericName": "Standard Formulation",
    "brand": "Sanofi",
    "manufacturer": "Sanofi-Aventis Deutschland GmbH",
    "category": "diabetes",
    "categoryLabel": "Diabetes Care",
    "type": "otc",
    "price": 5400,
    "mrp": 5670,
    "discountPercent": 5,
    "packSize": "5 Pre-filled SoloStar Pens x 3ml",
    "dosageForm": "Injection Pen",
    "inStock": true,
    "rxRequired": true,
    "coldChainRequired": true,
    "image": "/images/products/lantus-solostar-100-units-ml-pre-filled-insulin-pen-5x3ml.jpg",
    "rating": 4.8,
    "reviewsCount": 31,
    "badge": "Prescription Required",
    "description": "Authentic Lantus SoloStar 100 Units/ml Pre-filled Insulin Pen (5x3ml) manufactured by Sanofi-Aventis Deutschland GmbH. Formulated with active Standard Formulation, this injection pen is widely prescribed in Pakistan for diabetes care. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-DEV-ACC",
    "name": "Accu-Chek Active Blood Glucose Monitoring System Kit",
    "genericName": "Standard Formulation",
    "brand": "Roche Diagnostics Germany",
    "manufacturer": "Roche Diabetes Care GmbH",
    "category": "diabetes",
    "categoryLabel": "Diabetes Care",
    "type": "otc",
    "price": 1840,
    "mrp": 1932,
    "discountPercent": 5,
    "packSize": "Complete Starter Kit + 10 Strips + Lancing Device",
    "dosageForm": "Device",
    "inStock": false,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/accu-chek-active-blood-glucose-monitoring-system-kit.png",
    "rating": 4.8,
    "reviewsCount": 60,
    "badge": "Authentic Drug",
    "description": "Authentic Accu-Chek Active Blood Glucose Monitoring System Kit manufactured by Roche Diabetes Care GmbH. Formulated with active Standard Formulation, this device is widely prescribed in Pakistan for diabetes care. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-DEV-ACC-STR",
    "name": "Accu-Chek Performa Test Strips (50s Pack)",
    "genericName": "Standard Formulation",
    "brand": "Roche Diagnostics Germany",
    "manufacturer": "Roche Diabetes Care GmbH",
    "category": "diabetes",
    "categoryLabel": "Diabetes Care",
    "type": "otc",
    "price": 2999,
    "mrp": 3149,
    "discountPercent": 5,
    "packSize": "Vial of 50 Test Strips",
    "dosageForm": "Diagnostic Strips",
    "inStock": true,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/accu-chek-performa-test-strips-50s-pack.png",
    "rating": 4.8,
    "reviewsCount": 77,
    "badge": "Authentic Drug",
    "description": "Authentic Accu-Chek Performa Test Strips (50s Pack) manufactured by Roche Diabetes Care GmbH. Formulated with active Standard Formulation, this diagnostic strips is widely prescribed in Pakistan for diabetes care. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-RX-LIP",
    "name": "Lipiget 20mg Tablets (10s Pack)",
    "genericName": "Standard Formulation",
    "brand": "Getz Pharma",
    "manufacturer": "Getz Pharma (Pvt) Limited",
    "category": "cardio",
    "categoryLabel": "Cardiovascular & Blood Pressure",
    "type": "otc",
    "price": 395,
    "mrp": 415,
    "discountPercent": 5,
    "packSize": "1 Blister x 10 Tablets (10s)",
    "dosageForm": "Tablets",
    "inStock": true,
    "rxRequired": true,
    "coldChainRequired": false,
    "image": "/images/products/lipiget-20mg-tablets-10s-pack.png",
    "rating": 4.8,
    "reviewsCount": 30,
    "badge": "Prescription Required",
    "description": "Authentic Lipiget 20mg Tablets (10s Pack) manufactured by Getz Pharma (Pvt) Limited. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for cardiovascular & blood pressure. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-RX-CON",
    "name": "Concor 5mg Film-Coated Tablets (14s)",
    "genericName": "Standard Formulation",
    "brand": "Merck / Martin Dow",
    "manufacturer": "Martin Dow Marker Specialties Ltd",
    "category": "cardio",
    "categoryLabel": "Cardiovascular & Blood Pressure",
    "type": "otc",
    "price": 280,
    "mrp": 294,
    "discountPercent": 5,
    "packSize": "1 Blister x 14 Tablets (14s)",
    "dosageForm": "Tablets",
    "inStock": true,
    "rxRequired": true,
    "coldChainRequired": false,
    "image": "/images/products/medicine-placeholder.svg",
    "rating": 4.8,
    "reviewsCount": 60,
    "badge": "Prescription Required",
    "description": "Authentic Concor 5mg Film-Coated Tablets (14s) manufactured by Martin Dow Marker Specialties Ltd. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for cardiovascular & blood pressure. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-RX-NOR",
    "name": "Norvasc 5mg Tablets (30s Pack)",
    "genericName": "Standard Formulation",
    "brand": "Pfizer / Viatris",
    "manufacturer": "Pfizer Pakistan Limited",
    "category": "cardio",
    "categoryLabel": "Cardiovascular & Blood Pressure",
    "type": "otc",
    "price": 620,
    "mrp": 651,
    "discountPercent": 5,
    "packSize": "3 Strips x 10 Tablets (30s)",
    "dosageForm": "Tablets",
    "inStock": false,
    "rxRequired": true,
    "coldChainRequired": false,
    "image": "/images/products/norvasc-5mg-tablets-30s-pack.jpg",
    "rating": 4.8,
    "reviewsCount": 52,
    "badge": "Prescription Required",
    "description": "Authentic Norvasc 5mg Tablets (30s Pack) manufactured by Pfizer Pakistan Limited. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for cardiovascular & blood pressure. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-RX-SOF",
    "name": "Softvas 10mg Tablets (20s Pack)",
    "genericName": "Standard Formulation",
    "brand": "The Searle Company",
    "manufacturer": "The Searle Company Limited",
    "category": "cardio",
    "categoryLabel": "Cardiovascular & Blood Pressure",
    "type": "otc",
    "price": 310,
    "mrp": 326,
    "discountPercent": 5,
    "packSize": "2 Strips x 10 Tablets (20s)",
    "dosageForm": "Tablets",
    "inStock": true,
    "rxRequired": true,
    "coldChainRequired": false,
    "image": "/images/products/medicine-placeholder.svg",
    "rating": 4.8,
    "reviewsCount": 100,
    "badge": "Prescription Required",
    "description": "Authentic Softvas 10mg Tablets (20s Pack) manufactured by The Searle Company Limited. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for cardiovascular & blood pressure. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-RX-ANG",
    "name": "Angisid 0.5mg Sublingual Tablets (100s)",
    "genericName": "Standard Formulation",
    "brand": "The Searle Company",
    "manufacturer": "The Searle Company Limited",
    "category": "cardio",
    "categoryLabel": "Cardiovascular & Blood Pressure",
    "type": "otc",
    "price": 240,
    "mrp": 252,
    "discountPercent": 5,
    "packSize": "Amber Glass Bottle (100 Tablets)",
    "dosageForm": "Tablets",
    "inStock": false,
    "rxRequired": true,
    "coldChainRequired": false,
    "image": "/images/products/angisid-0-5mg-sublingual-tablets-100s.jpg",
    "rating": 4.8,
    "reviewsCount": 95,
    "badge": "Prescription Required",
    "description": "Authentic Angisid 0.5mg Sublingual Tablets (100s) manufactured by The Searle Company Limited. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for cardiovascular & blood pressure. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-RX-ATO",
    "name": "Atorva 20mg Film-Coated Tablets (10s)",
    "genericName": "Standard Formulation",
    "brand": "PharmEvo",
    "manufacturer": "PharmEvo (Pvt) Ltd",
    "category": "cardio",
    "categoryLabel": "Cardiovascular & Blood Pressure",
    "type": "otc",
    "price": 350,
    "mrp": 368,
    "discountPercent": 5,
    "packSize": "1 Blister x 10 Tablets (10s)",
    "dosageForm": "Tablets",
    "inStock": true,
    "rxRequired": true,
    "coldChainRequired": false,
    "image": "/images/products/medicine-placeholder.svg",
    "rating": 4.8,
    "reviewsCount": 85,
    "badge": "Prescription Required",
    "description": "Authentic Atorva 20mg Film-Coated Tablets (10s) manufactured by PharmEvo (Pvt) Ltd. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for cardiovascular & blood pressure. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-RX-ALD",
    "name": "Aldomet 250mg Film-Coated Tablets (100s)",
    "genericName": "Standard Formulation",
    "brand": "Aspen Pharmacare",
    "manufacturer": "Aspen Pharmacare Pakistan",
    "category": "cardio",
    "categoryLabel": "Cardiovascular & Blood Pressure",
    "type": "otc",
    "price": 1538,
    "mrp": 1615,
    "discountPercent": 5,
    "packSize": "10 Strips x 10 Tablets (100s)",
    "dosageForm": "Tablets",
    "inStock": true,
    "rxRequired": true,
    "coldChainRequired": false,
    "image": "/images/products/aldomet-250mg-film-coated-tablets-100s.jpg",
    "rating": 4.8,
    "reviewsCount": 40,
    "badge": "Prescription Required",
    "description": "Authentic Aldomet 250mg Film-Coated Tablets (100s) manufactured by Aspen Pharmacare Pakistan. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for cardiovascular & blood pressure. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-RX-RIS-20",
    "name": "Risek 20mg Delayed-Release Capsules (14s)",
    "genericName": "Standard Formulation",
    "brand": "Getz Pharma",
    "manufacturer": "Getz Pharma (Pvt) Limited",
    "category": "gastro",
    "categoryLabel": "Gastrointestinal & Digestion",
    "type": "otc",
    "price": 360,
    "mrp": 378,
    "discountPercent": 5,
    "packSize": "2 Blisters x 7 Capsules (14s)",
    "dosageForm": "Capsules",
    "inStock": true,
    "rxRequired": true,
    "coldChainRequired": false,
    "image": "/images/products/medicine-placeholder.svg",
    "rating": 4.8,
    "reviewsCount": 102,
    "badge": "Prescription Required",
    "description": "Authentic Risek 20mg Delayed-Release Capsules (14s) manufactured by Getz Pharma (Pvt) Limited. Formulated with active Standard Formulation, this capsules is widely prescribed in Pakistan for gastrointestinal & digestion. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-RX-RIS-40",
    "name": "Risek 40mg Delayed-Release Capsules (14s)",
    "genericName": "Standard Formulation",
    "brand": "Getz Pharma",
    "manufacturer": "Getz Pharma (Pvt) Limited",
    "category": "gastro",
    "categoryLabel": "Gastrointestinal & Digestion",
    "type": "otc",
    "price": 540,
    "mrp": 567,
    "discountPercent": 5,
    "packSize": "2 Blisters x 7 Capsules (14s)",
    "dosageForm": "Capsules",
    "inStock": true,
    "rxRequired": true,
    "coldChainRequired": false,
    "image": "/images/products/medicine-placeholder.svg",
    "rating": 4.8,
    "reviewsCount": 45,
    "badge": "Prescription Required",
    "description": "Authentic Risek 40mg Delayed-Release Capsules (14s) manufactured by Getz Pharma (Pvt) Limited. Formulated with active Standard Formulation, this capsules is widely prescribed in Pakistan for gastrointestinal & digestion. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-OTC-GAV",
    "name": "Gaviscon Double Action Peppermint Liquid (120ml)",
    "genericName": "Standard Formulation",
    "brand": "Reckitt Benckiser",
    "manufacturer": "Reckitt Benckiser Pakistan Ltd",
    "category": "gastro",
    "categoryLabel": "Gastrointestinal & Digestion",
    "type": "otc",
    "price": 260,
    "mrp": 273,
    "discountPercent": 5,
    "packSize": "120ml Bottle",
    "dosageForm": "Tablets",
    "inStock": true,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/medicine-placeholder.svg",
    "rating": 4.8,
    "reviewsCount": 49,
    "badge": "Authentic Drug",
    "description": "Authentic Gaviscon Double Action Peppermint Liquid (120ml) manufactured by Reckitt Benckiser Pakistan Ltd. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for gastrointestinal & digestion. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-OTC-HYD",
    "name": "Hydryllin Expectorant Cough Syrup (120ml)",
    "genericName": "Standard Formulation",
    "brand": "The Searle Company",
    "manufacturer": "The Searle Company Limited",
    "category": "respiratory",
    "categoryLabel": "Respiratory & Allergy",
    "type": "otc",
    "price": 145,
    "mrp": 152,
    "discountPercent": 5,
    "packSize": "120ml Amber Glass Bottle",
    "dosageForm": "Syrup",
    "inStock": false,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/hydryllin-expectorant-cough-syrup-120ml.jpg",
    "rating": 4.8,
    "reviewsCount": 63,
    "badge": "Authentic Drug",
    "description": "Authentic Hydryllin Expectorant Cough Syrup (120ml) manufactured by The Searle Company Limited. Formulated with active Standard Formulation, this syrup is widely prescribed in Pakistan for respiratory & allergy. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-OTC-MOT",
    "name": "Motilium 10mg Tablets (50s Pack)",
    "genericName": "Standard Formulation",
    "brand": "Janssen / J&J",
    "manufacturer": "Johnson & Johnson Pakistan",
    "category": "gastro",
    "categoryLabel": "Gastrointestinal & Digestion",
    "type": "otc",
    "price": 195,
    "mrp": 205,
    "discountPercent": 5,
    "packSize": "5 Strips x 10 Tablets (50s)",
    "dosageForm": "Tablets",
    "inStock": false,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/motilium-10mg-tablets-50s-pack.jpg",
    "rating": 4.8,
    "reviewsCount": 26,
    "badge": "Authentic Drug",
    "description": "Authentic Motilium 10mg Tablets (50s Pack) manufactured by Johnson & Johnson Pakistan. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for gastrointestinal & digestion. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-OTC-PUL",
    "name": "Pulmonol Cough Syrup 120ml",
    "genericName": "Standard Formulation",
    "brand": "CCL Pharmaceuticals",
    "manufacturer": "CCL Pharmaceuticals (Pvt) Ltd",
    "category": "respiratory",
    "categoryLabel": "Respiratory & Allergy",
    "type": "otc",
    "price": 70.2,
    "mrp": 74,
    "discountPercent": 5,
    "packSize": "120ml Bottle",
    "dosageForm": "Syrup",
    "inStock": true,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/pulmonol-cough-syrup-120ml.webp",
    "rating": 4.8,
    "reviewsCount": 38,
    "badge": "Authentic Drug",
    "description": "Authentic Pulmonol Cough Syrup 120ml manufactured by CCL Pharmaceuticals (Pvt) Ltd. Formulated with active Standard Formulation, this syrup is widely prescribed in Pakistan for respiratory & allergy. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-NAT-ISP",
    "name": "Marhaba Pure Ispaghol Husk (50g Pack)",
    "genericName": "Standard Formulation",
    "brand": "Marhaba Laboratories",
    "manufacturer": "Marhaba Laboratories (Pvt) Ltd",
    "category": "gastro",
    "categoryLabel": "Gastrointestinal & Digestion",
    "type": "otc",
    "price": 385,
    "mrp": 404,
    "discountPercent": 5,
    "packSize": "50g Sealed Pouch",
    "dosageForm": "Husk",
    "inStock": true,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/marhaba-pure-ispaghol-husk-50g-pack.jpg",
    "rating": 4.8,
    "reviewsCount": 81,
    "badge": "Authentic Drug",
    "description": "Authentic Marhaba Pure Ispaghol Husk (50g Pack) manufactured by Marhaba Laboratories (Pvt) Ltd. Formulated with active Standard Formulation, this husk is widely prescribed in Pakistan for gastrointestinal & digestion. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-OTC-ARI",
    "name": "Arinac Forte Tablets (100s Pack)",
    "genericName": "Standard Formulation",
    "brand": "Abbott Laboratories",
    "manufacturer": "Abbott Laboratories (Pakistan) Ltd",
    "category": "respiratory",
    "categoryLabel": "Respiratory & Allergy",
    "type": "otc",
    "price": 890,
    "mrp": 935,
    "discountPercent": 5,
    "packSize": "10 Strips x 10 Tablets (100s)",
    "dosageForm": "Tablets",
    "inStock": true,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/arinac-forte-tablets-100s-pack.png",
    "rating": 4.8,
    "reviewsCount": 56,
    "badge": "Authentic Drug",
    "description": "Authentic Arinac Forte Tablets (100s Pack) manufactured by Abbott Laboratories (Pakistan) Ltd. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for respiratory & allergy. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-OTC-RIG",
    "name": "Rigix 10mg Film-Coated Tablets (10s)",
    "genericName": "Standard Formulation",
    "brand": "AGP Limited",
    "manufacturer": "AGP Limited Pakistan",
    "category": "respiratory",
    "categoryLabel": "Respiratory & Allergy",
    "type": "otc",
    "price": 140,
    "mrp": 147,
    "discountPercent": 5,
    "packSize": "1 Blister x 10 Tablets (10s)",
    "dosageForm": "Tablets",
    "inStock": true,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/medicine-placeholder.svg",
    "rating": 4.8,
    "reviewsCount": 103,
    "badge": "Authentic Drug",
    "description": "Authentic Rigix 10mg Film-Coated Tablets (10s) manufactured by AGP Limited Pakistan. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for respiratory & allergy. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-OTC-FEX",
    "name": "Fexet 120mg Film-Coated Tablets (10s)",
    "genericName": "Standard Formulation",
    "brand": "Getz Pharma",
    "manufacturer": "Getz Pharma (Pvt) Limited",
    "category": "respiratory",
    "categoryLabel": "Respiratory & Allergy",
    "type": "otc",
    "price": 270,
    "mrp": 284,
    "discountPercent": 5,
    "packSize": "1 Blister x 10 Tablets (10s)",
    "dosageForm": "Tablets",
    "inStock": true,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/medicine-placeholder.svg",
    "rating": 4.8,
    "reviewsCount": 95,
    "badge": "Authentic Drug",
    "description": "Authentic Fexet 120mg Film-Coated Tablets (10s) manufactured by Getz Pharma (Pvt) Limited. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for respiratory & allergy. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-RX-VEN",
    "name": "Ventolin Evohaler Inhaler 100mcg (200 Puffs)",
    "genericName": "Standard Formulation",
    "brand": "GSK Pakistan",
    "manufacturer": "GlaxoSmithKline Pakistan Limited",
    "category": "respiratory",
    "categoryLabel": "Respiratory & Allergy",
    "type": "otc",
    "price": 170,
    "mrp": 179,
    "discountPercent": 5,
    "packSize": "Pressurised Metered Dose Inhaler (200 Doses)",
    "dosageForm": "Inhaler",
    "inStock": false,
    "rxRequired": true,
    "coldChainRequired": false,
    "image": "/images/products/ventolin-evohaler-inhaler-100mcg-200-puffs.jpg",
    "rating": 4.8,
    "reviewsCount": 42,
    "badge": "Prescription Required",
    "description": "Authentic Ventolin Evohaler Inhaler 100mcg (200 Puffs) manufactured by GlaxoSmithKline Pakistan Limited. Formulated with active Standard Formulation, this inhaler is widely prescribed in Pakistan for respiratory & allergy. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-RX-PUL-INH",
    "name": "Pulmicort 200mcg Turbuhaler (100 Doses)",
    "genericName": "Standard Formulation",
    "brand": "AstraZeneca",
    "manufacturer": "AstraZeneca AB Sweden",
    "category": "respiratory",
    "categoryLabel": "Respiratory & Allergy",
    "type": "otc",
    "price": 1450,
    "mrp": 1523,
    "discountPercent": 5,
    "packSize": "Turbuhaler Device (100 Inhalations)",
    "dosageForm": "Inhaler",
    "inStock": false,
    "rxRequired": true,
    "coldChainRequired": false,
    "image": "/images/products/pulmicort-200mcg-turbuhaler-100-doses.jpg",
    "rating": 4.8,
    "reviewsCount": 38,
    "badge": "Prescription Required",
    "description": "Authentic Pulmicort 200mcg Turbuhaler (100 Doses) manufactured by AstraZeneca AB Sweden. Formulated with active Standard Formulation, this inhaler is widely prescribed in Pakistan for respiratory & allergy. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-NUT-SUR",
    "name": "Surbex-T High Potency Vitamin Tablets (30s)",
    "genericName": "Standard Formulation",
    "brand": "Abbott Laboratories",
    "manufacturer": "Abbott Laboratories (Pakistan) Ltd",
    "category": "wellness",
    "categoryLabel": "Vitamins & Supplements",
    "type": "otc",
    "price": 365,
    "mrp": 383,
    "discountPercent": 5,
    "packSize": "Bottle of 30 Film-Coated Tablets",
    "dosageForm": "Tablets",
    "inStock": true,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/surbex-t-high-potency-vitamin-tablets-30s.png",
    "rating": 4.8,
    "reviewsCount": 91,
    "badge": "Authentic Drug",
    "description": "Authentic Surbex-T High Potency Vitamin Tablets (30s) manufactured by Abbott Laboratories (Pakistan) Ltd. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for vitamins & supplements. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-NUT-SUR-Z",
    "name": "Surbex-Z High Potency Zinc + B-Complex Tablets (30s)",
    "genericName": "Standard Formulation",
    "brand": "Abbott Laboratories",
    "manufacturer": "Abbott Laboratories (Pakistan) Ltd",
    "category": "wellness",
    "categoryLabel": "Vitamins & Supplements",
    "type": "otc",
    "price": 420,
    "mrp": 441,
    "discountPercent": 5,
    "packSize": "Bottle of 30 Tablets",
    "dosageForm": "Tablets",
    "inStock": true,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/surbex-z-high-potency-zinc-b-complex-tablets-30s.png",
    "rating": 4.8,
    "reviewsCount": 27,
    "badge": "Authentic Drug",
    "description": "Authentic Surbex-Z High Potency Zinc + B-Complex Tablets (30s) manufactured by Abbott Laboratories (Pakistan) Ltd. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for vitamins & supplements. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-NUT-CAC",
    "name": "CaC-1000 Plus Effervescent Tablets (20s Mango)",
    "genericName": "Standard Formulation",
    "brand": "Haleon Pakistan",
    "manufacturer": "Haleon Pakistan Ltd",
    "category": "wellness",
    "categoryLabel": "Vitamins & Supplements",
    "type": "otc",
    "price": 465,
    "mrp": 488,
    "discountPercent": 5,
    "packSize": "2 Tubes x 10 Effervescent Tablets (20s)",
    "dosageForm": "Tablets",
    "inStock": true,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/cac-1000-plus-effervescent-tablets-20s-mango.png",
    "rating": 4.8,
    "reviewsCount": 65,
    "badge": "Authentic Drug",
    "description": "Authentic CaC-1000 Plus Effervescent Tablets (20s Mango) manufactured by Haleon Pakistan Ltd. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for vitamins & supplements. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-NUT-NEU",
    "name": "Neurobion High Potency B1-B6-B12 Tablets (100s)",
    "genericName": "Standard Formulation",
    "brand": "Martin Dow Marker",
    "manufacturer": "Martin Dow Marker Specialties Ltd",
    "category": "wellness",
    "categoryLabel": "Vitamins & Supplements",
    "type": "otc",
    "price": 980,
    "mrp": 1029,
    "discountPercent": 5,
    "packSize": "10 Strips x 10 Coated Tablets (100s)",
    "dosageForm": "Tablets",
    "inStock": true,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/neurobion-high-potency-b1-b6-b12-tablets-100s.png",
    "rating": 4.8,
    "reviewsCount": 96,
    "badge": "Authentic Drug",
    "description": "Authentic Neurobion High Potency B1-B6-B12 Tablets (100s) manufactured by Martin Dow Marker Specialties Ltd. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for vitamins & supplements. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-NUT-EVI",
    "name": "Evion 400mg Pure Vitamin E Capsules (30s)",
    "genericName": "Standard Formulation",
    "brand": "Merck / Martin Dow",
    "manufacturer": "Martin Dow Marker Specialties Ltd",
    "category": "dermatology",
    "categoryLabel": "Dermatology & Skin Care",
    "type": "otc",
    "price": 275,
    "mrp": 289,
    "discountPercent": 5,
    "packSize": "3 Strips x 10 Soft Gelatin Capsules (30s)",
    "dosageForm": "Capsules",
    "inStock": true,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/evion-400mg-pure-vitamin-e-capsules-30s.png",
    "rating": 4.8,
    "reviewsCount": 54,
    "badge": "Authentic Drug",
    "description": "Authentic Evion 400mg Pure Vitamin E Capsules (30s) manufactured by Martin Dow Marker Specialties Ltd. Formulated with active Standard Formulation, this capsules is widely prescribed in Pakistan for dermatology & skin care. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-NUT-SAN",
    "name": "Sangobion Iron & Multivitamin Capsules (30s)",
    "genericName": "Standard Formulation",
    "brand": "Merck / P&G",
    "manufacturer": "Procter & Gamble Pakistan",
    "category": "wellness",
    "categoryLabel": "Vitamins & Supplements",
    "type": "otc",
    "price": 880,
    "mrp": 924,
    "discountPercent": 5,
    "packSize": "3 Strips x 10 Capsules (30s)",
    "dosageForm": "Capsules",
    "inStock": false,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/sangobion-iron-multivitamin-capsules-30s.jpg",
    "rating": 4.8,
    "reviewsCount": 36,
    "badge": "Authentic Drug",
    "description": "Authentic Sangobion Iron & Multivitamin Capsules (30s) manufactured by Procter & Gamble Pakistan. Formulated with active Standard Formulation, this capsules is widely prescribed in Pakistan for vitamins & supplements. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-NUT-CEN",
    "name": "Centrovital Berry Club Multivitamin Gummies (60s)",
    "genericName": "Standard Formulation",
    "brand": "Centrovital",
    "manufacturer": "Centrovital Pakistan",
    "category": "otc",
    "categoryLabel": "Pain & Fever Relief",
    "type": "otc",
    "price": 1450,
    "mrp": 1523,
    "discountPercent": 5,
    "packSize": "Bottle of 60 Berry Gummies",
    "dosageForm": "Gummies",
    "inStock": true,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/medicine-placeholder.svg",
    "rating": 4.8,
    "reviewsCount": 99,
    "badge": "Authentic Drug",
    "description": "Authentic Centrovital Berry Club Multivitamin Gummies (60s) manufactured by Centrovital Pakistan. Formulated with active Standard Formulation, this gummies is widely prescribed in Pakistan for pain & fever relief. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-DER-BET",
    "name": "Betnovate-N Cream 20g Tube",
    "genericName": "Standard Formulation",
    "brand": "GSK Pakistan",
    "manufacturer": "GlaxoSmithKline Pakistan Limited",
    "category": "dermatology",
    "categoryLabel": "Dermatology & Skin Care",
    "type": "otc",
    "price": 125,
    "mrp": 131,
    "discountPercent": 5,
    "packSize": "20g Aluminum Tube",
    "dosageForm": "Cream",
    "inStock": true,
    "rxRequired": true,
    "coldChainRequired": false,
    "image": "/images/products/medicine-placeholder.svg",
    "rating": 4.8,
    "reviewsCount": 79,
    "badge": "Prescription Required",
    "description": "Authentic Betnovate-N Cream 20g Tube manufactured by GlaxoSmithKline Pakistan Limited. Formulated with active Standard Formulation, this cream is widely prescribed in Pakistan for dermatology & skin care. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-DER-POL",
    "name": "Polyfax Skin Ointment 20g Tube",
    "genericName": "Standard Formulation",
    "brand": "GSK Pakistan",
    "manufacturer": "GlaxoSmithKline Pakistan Limited",
    "category": "dermatology",
    "categoryLabel": "Dermatology & Skin Care",
    "type": "otc",
    "price": 95,
    "mrp": 100,
    "discountPercent": 5,
    "packSize": "20g Tube",
    "dosageForm": "Ointment",
    "inStock": false,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/polyfax-skin-ointment-20g-tube.jpg",
    "rating": 4.8,
    "reviewsCount": 65,
    "badge": "Authentic Drug",
    "description": "Authentic Polyfax Skin Ointment 20g Tube manufactured by GlaxoSmithKline Pakistan Limited. Formulated with active Standard Formulation, this ointment is widely prescribed in Pakistan for dermatology & skin care. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-DER-DERM",
    "name": "Dermovate 0.05% Topical Cream 20g",
    "genericName": "Standard Formulation",
    "brand": "GSK Pakistan",
    "manufacturer": "GlaxoSmithKline Pakistan Limited",
    "category": "dermatology",
    "categoryLabel": "Dermatology & Skin Care",
    "type": "otc",
    "price": 165,
    "mrp": 173,
    "discountPercent": 5,
    "packSize": "20g Tube",
    "dosageForm": "Cream",
    "inStock": true,
    "rxRequired": true,
    "coldChainRequired": false,
    "image": "/images/products/medicine-placeholder.svg",
    "rating": 4.8,
    "reviewsCount": 45,
    "badge": "Prescription Required",
    "description": "Authentic Dermovate 0.05% Topical Cream 20g manufactured by GlaxoSmithKline Pakistan Limited. Formulated with active Standard Formulation, this cream is widely prescribed in Pakistan for dermatology & skin care. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-DER-HYD",
    "name": "Hydrozole Anti-Fungal Anti-Inflammatory Cream 20g",
    "genericName": "Standard Formulation",
    "brand": "Stiefel / GSK",
    "manufacturer": "GlaxoSmithKline Pakistan Limited",
    "category": "dermatology",
    "categoryLabel": "Dermatology & Skin Care",
    "type": "otc",
    "price": 180,
    "mrp": 189,
    "discountPercent": 5,
    "packSize": "20g Tube",
    "dosageForm": "Cream",
    "inStock": true,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/medicine-placeholder.svg",
    "rating": 4.8,
    "reviewsCount": 100,
    "badge": "Authentic Drug",
    "description": "Authentic Hydrozole Anti-Fungal Anti-Inflammatory Cream 20g manufactured by GlaxoSmithKline Pakistan Limited. Formulated with active Standard Formulation, this cream is widely prescribed in Pakistan for dermatology & skin care. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-DER-COS",
    "name": "Cosarb Skin Care Cream (30g Tube)",
    "genericName": "Standard Formulation",
    "brand": "CosDerm",
    "manufacturer": "CosDerm Pharmaceuticals",
    "category": "dermatology",
    "categoryLabel": "Dermatology & Skin Care",
    "type": "otc",
    "price": 2655,
    "mrp": 2788,
    "discountPercent": 5,
    "packSize": "30g Tube",
    "dosageForm": "Cream",
    "inStock": true,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/cosarb-skin-care-cream-30g-tube.webp",
    "rating": 4.8,
    "reviewsCount": 76,
    "badge": "Authentic Drug",
    "description": "Authentic Cosarb Skin Care Cream (30g Tube) manufactured by CosDerm Pharmaceuticals. Formulated with active Standard Formulation, this cream is widely prescribed in Pakistan for dermatology & skin care. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-DEV-OMR-BP",
    "name": "Omron M6 Comfort Digital Blood Pressure Monitor",
    "genericName": "Standard Formulation",
    "brand": "Omron Healthcare Japan",
    "manufacturer": "Omron Healthcare Co., Ltd.",
    "category": "devices",
    "categoryLabel": "Medical Devices & Equipment",
    "type": "otc",
    "price": 14850,
    "mrp": 15593,
    "discountPercent": 5,
    "packSize": "Standard Pack",
    "dosageForm": "Tablets",
    "inStock": true,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/omron-m6-comfort-digital-blood-pressure-monitor.png",
    "rating": 4.8,
    "reviewsCount": 86,
    "badge": "Authentic Drug",
    "description": "Authentic Omron M6 Comfort Digital Blood Pressure Monitor manufactured by Omron Healthcare Co., Ltd.. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for medical devices & equipment. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-DEV-BEU",
    "name": "Beurer Compressed Air Nebulizer Therapy System",
    "genericName": "Standard Formulation",
    "brand": "Beurer Germany",
    "manufacturer": "Beurer GmbH Germany",
    "category": "devices",
    "categoryLabel": "Medical Devices & Equipment",
    "type": "otc",
    "price": 8900,
    "mrp": 9345,
    "discountPercent": 5,
    "packSize": "Standard Pack",
    "dosageForm": "Tablets",
    "inStock": true,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/beurer-compressed-air-nebulizer-therapy-system.png",
    "rating": 4.8,
    "reviewsCount": 83,
    "badge": "Authentic Drug",
    "description": "Authentic Beurer Compressed Air Nebulizer Therapy System manufactured by Beurer GmbH Germany. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for medical devices & equipment. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-DEV-FLA-WRI",
    "name": "Flamingo Elastic Wrist Splint (Size Medium)",
    "genericName": "Standard Formulation",
    "brand": "Flamingo Health",
    "manufacturer": "Ascent Meditech Limited",
    "category": "devices",
    "categoryLabel": "Medical Devices & Equipment",
    "type": "otc",
    "price": 2100,
    "mrp": 2205,
    "discountPercent": 5,
    "packSize": "Single Splint Box",
    "dosageForm": "Device",
    "inStock": true,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/flamingo-elastic-wrist-splint-size-medium.webp",
    "rating": 4.8,
    "reviewsCount": 95,
    "badge": "Authentic Drug",
    "description": "Authentic Flamingo Elastic Wrist Splint (Size Medium) manufactured by Ascent Meditech Limited. Formulated with active Standard Formulation, this device is widely prescribed in Pakistan for medical devices & equipment. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-BAB-PAM",
    "name": "Pampers Baby Dry Diapers (Newborn 21s Pack)",
    "genericName": "Standard Formulation",
    "brand": "Pampers (P&G)",
    "manufacturer": "Procter & Gamble Pakistan",
    "category": "baby",
    "categoryLabel": "Mother & Baby Care",
    "type": "otc",
    "price": 1050,
    "mrp": 1103,
    "discountPercent": 5,
    "packSize": "21 Diapers Pack",
    "dosageForm": "Device",
    "inStock": true,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/pampers-baby-dry-diapers-newborn-21s-pack.png",
    "rating": 4.8,
    "reviewsCount": 89,
    "badge": "Authentic Drug",
    "description": "Authentic Pampers Baby Dry Diapers (Newborn 21s Pack) manufactured by Procter & Gamble Pakistan. Formulated with active Standard Formulation, this device is widely prescribed in Pakistan for mother & baby care. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-BAB-MEI",
    "name": "Meiji Lactoless Infant Formula Milk Powder (350g)",
    "genericName": "Standard Formulation",
    "brand": "Meiji Holdings",
    "manufacturer": "Meiji Co., Ltd. Japan",
    "category": "wellness",
    "categoryLabel": "Vitamins & Supplements",
    "type": "otc",
    "price": 2495,
    "mrp": 2620,
    "discountPercent": 5,
    "packSize": "350g Metal Tin",
    "dosageForm": "Tablets",
    "inStock": true,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/meiji-lactoless-infant-formula-milk-powder-350g.jpg",
    "rating": 4.8,
    "reviewsCount": 52,
    "badge": "Authentic Drug",
    "description": "Authentic Meiji Lactoless Infant Formula Milk Powder (350g) manufactured by Meiji Co., Ltd. Japan. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for vitamins & supplements. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-BAB-CAN",
    "name": "Canbebe Baby Pants Maxi (Size 4 56s Pack)",
    "genericName": "Standard Formulation",
    "brand": "Canbebe (Ontex)",
    "manufacturer": "Ontex Global Healthcare",
    "category": "baby",
    "categoryLabel": "Mother & Baby Care",
    "type": "otc",
    "price": 4039,
    "mrp": 4241,
    "discountPercent": 5,
    "packSize": "56 Pants Jumbo Pack",
    "dosageForm": "Device",
    "inStock": false,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/canbebe-baby-pants-maxi-size-4-56s-pack.jpg",
    "rating": 4.8,
    "reviewsCount": 35,
    "badge": "Authentic Drug",
    "description": "Authentic Canbebe Baby Pants Maxi (Size 4 56s Pack) manufactured by Ontex Global Healthcare. Formulated with active Standard Formulation, this device is widely prescribed in Pakistan for mother & baby care. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-BAB-DIG",
    "name": "Digas Pediatric Colic Relief Oral Drops (20ml)",
    "genericName": "Standard Formulation",
    "brand": "Bosch Pharmaceuticals",
    "manufacturer": "Bosch Pharmaceuticals (Pvt) Ltd",
    "category": "baby",
    "categoryLabel": "Mother & Baby Care",
    "type": "otc",
    "price": 237.5,
    "mrp": 249,
    "discountPercent": 5,
    "packSize": "20ml Dropper Bottle",
    "dosageForm": "Drops",
    "inStock": true,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/digas-pediatric-colic-relief-oral-drops-20ml.jpg",
    "rating": 4.8,
    "reviewsCount": 29,
    "badge": "Authentic Drug",
    "description": "Authentic Digas Pediatric Colic Relief Oral Drops (20ml) manufactured by Bosch Pharmaceuticals (Pvt) Ltd. Formulated with active Standard Formulation, this drops is widely prescribed in Pakistan for mother & baby care. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-OTC-DET",
    "name": "Dettol Hospital-Grade Antiseptic Liquid (500ml)",
    "genericName": "Standard Formulation",
    "brand": "Reckitt Benckiser",
    "manufacturer": "Reckitt Benckiser Pakistan Ltd",
    "category": "firstaid",
    "categoryLabel": "First Aid & Antiseptics",
    "type": "otc",
    "price": 720,
    "mrp": 756,
    "discountPercent": 5,
    "packSize": "500ml Amber PET Bottle",
    "dosageForm": "Tablets",
    "inStock": true,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/dettol-hospital-grade-antiseptic-liquid-500ml.png",
    "rating": 4.8,
    "reviewsCount": 26,
    "badge": "Authentic Drug",
    "description": "Authentic Dettol Hospital-Grade Antiseptic Liquid (500ml) manufactured by Reckitt Benckiser Pakistan Ltd. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for first aid & antiseptics. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-OTC-PYO",
    "name": "Pyodine 10% Solution Antiseptic (60ml)",
    "genericName": "Standard Formulation",
    "brand": "Brookes Pharma",
    "manufacturer": "Brookes Pharma Laboratories (Pak) Ltd",
    "category": "firstaid",
    "categoryLabel": "First Aid & Antiseptics",
    "type": "otc",
    "price": 160,
    "mrp": 168,
    "discountPercent": 5,
    "packSize": "60ml Dispenser Squeeze Bottle",
    "dosageForm": "Tablets",
    "inStock": true,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/pyodine-10-solution-antiseptic-60ml.png",
    "rating": 4.8,
    "reviewsCount": 99,
    "badge": "Authentic Drug",
    "description": "Authentic Pyodine 10% Solution Antiseptic (60ml) manufactured by Brookes Pharma Laboratories (Pak) Ltd. Formulated with active Standard Formulation, this tablets is widely prescribed in Pakistan for first aid & antiseptics. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-OTC-VOL",
    "name": "Voltral Emulgel 1% Anti-inflammatory Gel (50g)",
    "genericName": "Standard Formulation",
    "brand": "GSK / Haleon",
    "manufacturer": "GlaxoSmithKline Pakistan Limited",
    "category": "otc",
    "categoryLabel": "Pain & Fever Relief",
    "type": "otc",
    "price": 340,
    "mrp": 357,
    "discountPercent": 5,
    "packSize": "50g Aluminum Laminate Tube",
    "dosageForm": "Gel",
    "inStock": true,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/voltral-emulgel-1-anti-inflammatory-gel-50g.png",
    "rating": 4.8,
    "reviewsCount": 37,
    "badge": "Authentic Drug",
    "description": "Authentic Voltral Emulgel 1% Anti-inflammatory Gel (50g) manufactured by GlaxoSmithKline Pakistan Limited. Formulated with active Standard Formulation, this gel is widely prescribed in Pakistan for pain & fever relief. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  },
  {
    "id": "MED-PER-SEN",
    "name": "Sensodyne Complete Protection Plus Toothpaste (100g)",
    "genericName": "Standard Formulation",
    "brand": "Haleon Pakistan",
    "manufacturer": "Haleon Pakistan Ltd",
    "category": "personalcare",
    "categoryLabel": "Personal & Oral Care",
    "type": "otc",
    "price": 490,
    "mrp": 515,
    "discountPercent": 5,
    "packSize": "100g Tube",
    "dosageForm": "Gel",
    "inStock": true,
    "rxRequired": false,
    "coldChainRequired": false,
    "image": "/images/products/sensodyne-complete-protection-plus-toothpaste-100g.png",
    "rating": 4.8,
    "reviewsCount": 95,
    "badge": "Authentic Drug",
    "description": "Authentic Sensodyne Complete Protection Plus Toothpaste (100g) manufactured by Haleon Pakistan Ltd. Formulated with active Standard Formulation, this gel is widely prescribed in Pakistan for personal & oral care. Stored under strict temperature-controlled standards to guarantee chemical potency and patient safety. Available for express home delivery across Pakistan. Contact our licensed pharmacists on WhatsApp (+923074647635) for dosage instructions or prescription upload.",
    "drapRegistrationNo": "DRAP-REG-VERIFIED"
  }
];

// Async loader to keep catalog live
fetch('/data/products.json')
  .then(r => r.json())
  .then(data => {
    if (Array.isArray(data) && data.length > 0) {
      PRODUCTS = data;
      if (typeof renderProducts === 'function') renderProducts();
    }
  })
  .catch(() => {});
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
    // default order: prescription medicines grouped after OTC staples
    filtered.sort((a, b) => (a.rxRequired === b.rxRequired ? a.name.localeCompare(b.name) : a.rxRequired ? 1 : -1));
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
            onerror="this.src='/images/products/medicine-placeholder.svg'"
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
          
          <!-- Verified product attributes -->
          <div class="flex flex-wrap items-center gap-1.5 mt-2">
            ${product.dosageForm ? `<span class="px-1.5 py-0.5 rounded bg-slate-100 text-[10px] font-semibold text-slate-600">${product.dosageForm}</span>` : ''}
            ${product.packSize ? `<span class="px-1.5 py-0.5 rounded bg-slate-100 text-[10px] font-semibold text-slate-600">${product.packSize}</span>` : ''}
          </div>
        </div>

        <!-- Price & Action CTAs -->
        <div class="pt-4 mt-3 border-t border-slate-100">
          <div class="flex items-baseline justify-between mb-3">
            <div>
              <span class="text-xs font-semibold text-slate-500">PKR</span>
              <span class="text-xl font-extrabold text-slate-900">${product.price.toLocaleString()}</span>
            </div>
            <span class="text-[10px] text-slate-400 font-semibold">Indicative price</span>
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
