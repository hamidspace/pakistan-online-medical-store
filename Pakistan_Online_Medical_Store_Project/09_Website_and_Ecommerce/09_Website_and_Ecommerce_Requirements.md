# E-Commerce Website & Technical Requirements Specification

## Architecture Overview
The technical architecture must support an initial centralized Lahore fulfillment operation with seamless expansion to other Pakistani cities. 

### Platform Recommendation: WooCommerce (Custom PWA) for Phase 1 & 2
* **Total Cost of Ownership:** Zero recurring transaction commissions; low server hosting cost on dedicated VPS (Cloudways / DigitalOcean in Singapore / Bahrain edge for lowest Pakistan latency).
* **Pakistani Gateway Integrations:** Official, maintained plugins for **PayFast**, **Safepay**, and **JazzCash**.
* **Courier Shipping APIs:** Direct webhook and REST API integrations for **Trax**, **PostEx**, and **TCS** generating automated air waybills (AWBs) and live tracking codes.
* **Data Sovereignty & Health Privacy:** Direct ownership of MySQL database; no customer health records stored on third-party SaaS servers.

---

## Mandatory Functional Modules
1. **Prescription Handling Engine:**
   * Drag-and-drop file upload on homepage, product pages, and checkout.
   * Auto-encryption of prescription image (AES-256) stored in non-public storage.
   * Admin portal for duty pharmacist to accept, reject, or request doctor clarification with automated WhatsApp notification.
2. **Dynamic City & Zone Fulfillment Selector:**
   * Header city selector configuring available delivery tiers:
     - Lahore: 2-Hour Express (In-house fleet) vs Same-Day.
     - Punjab Intercity (Rawalpindi, Islamabad, Faisalabad): 24-48 Hour Overland Courier.
   * Dynamic delivery fee calculation: Lahore PKR 95 (Free over PKR 2,000); Intercity PKR 220.
3. **Batch & Expiry Date Management:**
   * Backend tracking of pharmaceutical lot numbers and expiry dates per inventory batch.
   * FEFO (First-Expired, First-Out) dispatch allocation logic.
4. **Automated WhatsApp Order Updates:**
   * Integration with WhatsApp Business API (via Gupshup / Twilio) sending instant dispatch updates, rider tracking URLs, and prescription review status.
