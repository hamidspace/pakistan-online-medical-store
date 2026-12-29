# Cybersecurity, Data Protection & Patient Privacy Plan

## Compliance with Pakistani Cyber Laws
The platform architecture complies with the **Prevention of Electronic Crimes Act (PECA) 2016** and the **Electronic Transactions Ordinance (ETO) 2002**:
1. **Health Data Confidentiality:** Prescription uploads, customer diagnosis records, and doctor consultations are classified as sensitive personal data. Files are encrypted at rest using **AES-256** in private cloud object storage with time-limited signed access URLs.
2. **Zero Plaintext Payment Storage:** Fully compliant with State Bank of Pakistan (SBP) Payment Systems Regulations. No credit/debit card numbers or CVVs are stored on DawaDirect servers. All digital payments are processed via tokenized iframes provided by SBP-licensed gateways (PayFast, Safepay).
3. **Infrastructure Defense:** Cloudflare Web Application Firewall (WAF) active against OWASP Top 10 vulnerabilities, automated brute-force protection, and DDoS mitigation.
