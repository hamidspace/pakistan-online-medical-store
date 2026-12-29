# Competitor Data Collection Limitations & Boundary Analysis

## Executive Summary
This document provides a technical and compliance assessment of the 10 target Pakistani online pharmacy websites assessed during the product catalog research phase for `medicalstore.web.app`.

In strict adherence to ethical scraping practices, DRAP (Drug Regulatory Authority of Pakistan) guidelines, website `robots.txt` directives, and computer misuse boundaries, all extraction was performed solely on public-facing endpoints without bypassing anti-bot controls or generating intrusive load.

---

## Competitor-by-Competitor Technical Findings

### 1. DVAGO (dvago.pk)
- **Architecture:** Next.js / React single-page application with backend catalog endpoints.
- **Sitemap:** Fully accessible at `https://www.dvago.pk/sitemap.xml` containing 24,147 product URLs formatted as `https://www.dvago.pk/p/<slug>`.
- **Structured Data:** Full Schema.org `Product` JSON-LD embedded on product detail pages.
- **Image CDN:** AWS S3 (`https://dvago-assets.s3.ap-southeast-1.amazonaws.com/dvago-products-images/...`) serving clean WebP product packaging images.
- **Collection Status:** Accessible. Excellent source for standard Pakistani brand names and packaging specifications.

### 2. Dawaai (dawaai.pk)
- **Architecture:** Custom PHP/Laravel e-commerce storefront.
- **Sitemap:** Sitemap index available; product catalog URLs follow pattern `/medicine/<slug>-<id>.html`.
- **Structured Data:** Highly structured Schema.org `Product` and `Drug` entities including `active_ingredients`, `dosageForm`, `manufacturer`, `brand`, and `prescriptionStatus`.
- **Image CDN:** Dedicated image host `https://product.dawaai.pk/800/<sku>_<timestamp>_1.webp` with high-resolution packshots.
- **Collection Status:** Accessible with rate limiting (2.0s delay).

### 3. Servaid (servaid.com.pk)
- **Architecture:** WooCommerce / WordPress based online storefront.
- **Sitemap:** Accessible at `https://www.servaid.com.pk/sitemap.xml` with 4,819 product URLs formatted as `/product/<slug>-<id>`.
- **Structured Data:** Schema.org `Product` JSON-LD present with `offers` and `brand`.
- **Collection Status:** Accessible with standard 1.0s crawl-delay.

### 4. Ailaaj (ailaaj.com)
- **Architecture:** Headless storefront with modern React frontend.
- **Sitemap:** Sitemap index available; categories structured under `/category/<name>`.
- **Structured Data:** Schema.org `Product` JSON-LD and rich `FAQPage` nodes.
- **Collection Status:** Accessible; product detail URLs follow `/product/<slug>-<hash>`.

### 5. Medlife (medlife.pk)
- **Architecture:** WordPress / WooCommerce with active REST API (`/wp-json/wp/v2/product`).
- **Sitemap:** 1,200 product URLs available in XML sitemap.
- **Structured Data:** JSON-LD and direct JSON REST endpoints.
- **Collection Status:** Accessible with 2.0s delay.

### 6. Healthwire Pharmacy (healthwire.pk/pharmacy)
- **Architecture:** Custom portal with combined clinical booking and pharmacy store.
- **Sitemap:** 10,331 general URLs; product pages follow `/pharmacy/medicine/<slug>`.
- **Structured Data:** Schema.org `Product` and `Drug` nodes with non-proprietary generic names.
- **Collection Status:** Cloudflare protected on rapid requests; accessible under conservative rate limiting.

### 7. D. Watson (dwatson.pk)
- **Architecture:** Magento 2 e-commerce platform.
- **Robots.txt:** Strict `Crawl-delay: 5` seconds.
- **Structured Data:** Microdata and Magento catalog layout.
- **Collection Status:** Accessible with strict 5-second inter-request delay to honor robots.txt.

### 8. Mr. Medicine Mart (mrmedicinemart.com)
- **Architecture:** Odoo ERP web shop.
- **Sitemap:** 9,018 URLs; collection pages available under `/shop/category/...`.
- **Collection Status:** Accessible for category and basic product discovery.

### 9. Clinix (clinix.com.pk)
- **Architecture:** Modern responsive portal with Cloudflare CDN.
- **Findings:** Public e-commerce endpoints (`/shop/`, `/product/`, `/medicines`) returned HTTP 404 or empty wrappers during audit. Store operations currently focus on prescription upload and WhatsApp coordination rather than an open web catalog.
- **Collection Status:** Product extraction excluded due to absence of public catalog pages; physical chain verified.

### 10. Chughtai Pharmacy (chughtailab.com/chughtai-pharmacy)
- **Architecture:** WordPress / Cloudflare.
- **Findings:** Web property is an informational landing page for the diagnostic chain's retail pharmacy network; no browsable online SKU catalog exists on this domain.
- **Collection Status:** Excluded from automated catalog extraction; corporate profile benchmarked.

---

## Data Sanitization & Compliance Safeguards
1. **Zero Competitor Branding in Storefront:** All competitor store names (e.g. DVAGO, Dawaai, Servaid, Ailaaj, Medlife, D. Watson, Healthwire), specific competitor promotion texts, discount badges, and competitor URLs were programmatically stripped.
2. **Preservation of Authentic Drug Identity:** Legitimate pharmaceutical brand names (e.g., Panadol, Augmentin, Glucophage, Nexum) and manufacturers (GSK, Abbott, Getz Pharma, Searle, Martin Dow, Sanofi, Bosch) were retained and normalized.
3. **No Anti-Bot Bypass:** No CAPTCHAs were bypassed; no IP proxies or headless browser evasions were used.
4. **Internal Provenance Isolation:** All source URLs and original competitor observations are stored exclusively in internal audit files (`data/internal_source_provenance.csv` and `data/restricted_market_prices.csv`) which are excluded from public deployment.
