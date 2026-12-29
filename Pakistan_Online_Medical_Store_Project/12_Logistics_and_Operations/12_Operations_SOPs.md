# Standard Operating Procedures (SOPs): Warehouse & Dispensing

## SOP-01: Order Ingestion & Prescription Verification
1. Order arrives via website/app. If the basket contains a Schedule G medicine, the system places the order in `Awaiting Pharmacist Verification` status.
2. The duty Category A Pharmacist reviews the attached prescription file:
   - Verifies prescribing doctor's PMDC / PMC registration number.
   - Checks prescription issuance date (<6 months old).
   - Validates dosage strength and patient instructions.
3. Upon approval, the pharmacist digitally signs the order and releases it to the packing queue.

## SOP-02: Picking, FEFO & Expiry Checking
1. The fulfillment picker retrieves items using a mobile barcode scanner.
2. The system enforces **First-Expired, First-Out (FEFO)** picking.
3. Any SKU with less than 6 months remaining shelf-life is physically blocked from assignment.

## SOP-03: Security Packaging & Tamper-Evident Sealing
1. Items are placed inside a bubble-padded interior sleeve.
2. The order is placed inside a branded DawaDirect polyethylene security mailer.
3. The tamper-evident adhesive strip is sealed. The unique numeric security seal number is printed on the airway bill. If the seal is broken or tampered, the customer is instructed not to accept delivery.
