# Disaster Recovery, Backup & Business Continuity Plan

## Backup Schedule & Recovery Objectives
* **Recovery Point Objective (RPO):** Maximum 6 hours of transactional data.
* **Recovery Time Objective (RTO):** Full e-commerce restoration within 2 hours.
* **Snapshot Cadence:** Automated database dumps executed every 6 hours; full server file snapshots executed daily at 03:00 PKT.
* **Offsite Geo-Replication:** Encrypted daily backups replicated to an isolated cloud storage bucket in a secondary geographic region (AWS Bahrain / Wasabi EU).
* **Weekly Drill:** Weekly automated restoration drill on an isolated staging server verifying database consistency and zero corruption.
