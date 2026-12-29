# Website Information Architecture & User Journeys

## Complete Website Sitemap

```
├── Homepage (/)
│   ├── Quick Prescription Upload Widget
│   ├── 2-Hour Express Delivery Zone Banner
│   ├── Featured Chronic Care Categories
│   ├── Sourcing & Authenticity Guarantee (Form 2-A)
│   └── Trust Signals & Licensed Pharmacist Verification
│
├── Shop Catalog (/shop)
│   ├── Diabetes Care (/category/diabetes)
│   ├── Home Diagnostic Devices (/category/devices)
│   ├── Vitamins & Wellness (/category/wellness)
│   ├── OTC Analgesics & First Aid (/category/first-aid)
│   ├── Mother & Baby Care (/category/baby)
│   └── Prescription Medicines (/category/prescription)
│
├── Product Detail Pages (/product/:sku-slug)
│   ├── Official DRAP MRP & Batch Expiry Info
│   ├── Clinical Usage, Warnings & Drug Interactions
│   ├── Prescription Upload Button (if Schedule G)
│   └── Add to Cart & Monthly Refill Toggle
│
├── Checkout & Cart
│   ├── Slide-out Cart Drawer
│   ├── One-Page Frictionless Checkout (/checkout)
│   └── Order Confirmation & Live Tracking (/order-tracking/:id)
│
├── Customer Service & Trust
│   ├── About Our Licensed Pharmacy (/about)
│   ├── Doctor Prescription Guidelines (/prescription-policy)
│   ├── 2-Hour Lahore Delivery Coverage (/lahore-delivery)
│   ├── Returns & 24-Hour Refund Policy (/refund-policy)
│   └── Contact & Pharmacist Helpline (/contact)
```

---

## Core Customer User Journeys

### Journey 1: Urgent Acute Medication Order (e.g., Panadol / First Aid in Lahore)
`Visit Site -> City Selected (Lahore) -> Search "Panadol" -> Add to Cart -> Click Checkout -> Enter Name, Address, Phone -> Select Cash on Delivery -> Click Place Order -> Order confirmed (DD-LHR-XXXXX) -> WhatsApp confirmation dispatched -> Rider delivers within 2 hours.`

### Journey 2: Chronic Prescription Refill with Doctor Script
`Visit Site -> Click "Upload Rx" -> Select Camera / Photo of Doctor Script -> Enter Patient Name & WhatsApp -> Submit -> Duty Pharmacist reviews script within 10 minutes -> Pharmacist calls customer to confirm dosage and adds Glucophage & Concor to cart -> WhatsApp payment link sent -> Customer confirms COD -> Sealed, temperature-monitored package dispatched.`
