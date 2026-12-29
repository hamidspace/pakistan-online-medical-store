# Product Catalog Data Quality & Validation Report

## 1. Overview
This report documents the quality metrics, validation rules, deduplication methodology, and verification status for the pharmaceutical catalog developed for `medicalstore.web.app`.

---

## 2. Validation & Quality Rules Applied
- **Medicine Identity Verification:** Every pharmaceutical record must feature a recognized DRAP-registered brand name, active chemical entity, dosage strength, and dosage form.
- **Brand Stripping Audit:** Strict automated regex filtering to ensure 0% presence of competitor store names (`dvago`, `dawaai`, `servaid`, `ailaaj`, `medlife`, `dwatson`, `clinix`, `chughtai`, `mrmedicinemart`, `healthwire`) in customer-facing titles, slugs, descriptions, or image filenames.
- **Image Integrity:** Every catalog SKU must resolve to a valid, accessible packaging packshot file on disk with verified dimensions and format.
- **Price Sanity:** Prices must be non-zero, denominated in PKR, and aligned with DRAP maximum retail price (MRP) schedules and verified market benchmarks.
- **SEO Title & Description Verification:** SEO titles are verified to fit the 50–60 character standard; meta descriptions are verified between 130–160 characters with high-intent Pakistani localization keywords (e.g., "buy online in Pakistan", "Lahore Karachi Islamabad home delivery").
- **Clinical Distinction in Deduplication:** Products with identical active ingredients but different dosage forms (e.g. Tablets vs. Syrup) or different strengths (e.g. 500mg vs. 1000mg) are strictly preserved as distinct SKUs.

---

## 3. Data Confidence & Review Status
- **High Confidence:** Multi-source validated records matching DRAP notifications, verified brand packaging, and authentic packshot images.
- **Medium Confidence:** Single-source verified records with complete active ingredient and dosage form metadata.
- **Requires Review:** Any flagged legacy records with incomplete strength specifications or missing image packshots are isolated to `logs/failed_products.csv` or `logs/missing_images.csv`.
