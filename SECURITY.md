# Security policy

## Important scope note

Axon is a prototype healthcare application. It has not been independently validated for clinical, privacy, security or regulatory compliance. Do not use it to store or process real patient records.

## Reporting

Do not publish credentials, personal health information or exploit details in a public issue. Contact the repository owner through the GitHub profile with a concise report and safe reproduction steps using synthetic data.

## Areas requiring review before real-world use

- Supabase Row Level Security and storage access policies.
- Server-side authorisation for patient and doctor roles.
- Access-code entropy, expiry, revocation and replay protection.
- Encryption at rest and key management.
- Audit-log integrity and tamper resistance.
- Gemini request handling and removal of sensitive information.
- Data retention, deletion, backups and incident response.

A client-side route guard is not an authorisation boundary. A UI label or database column name is not evidence of encryption. Do not claim HIPAA compliance or end-to-end encryption without a formal assessment and evidence.
