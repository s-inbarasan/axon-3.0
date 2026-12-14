# Security policy

## Important scope note

Axon is a prototype healthcare application. It has not been independently validated for clinical, privacy, security or regulatory compliance. Do not use it to store or process real patient records.

## Reporting

Do not publish credentials, personal health information or exploit details in a public issue. Contact the repository owner through the GitHub profile with a concise report and safe reproduction steps using synthetic data.

## Areas requiring review before real-world use

- Supabase Row Level Security and storage access policies.
- Server-side authorisation for patient and doctor roles.
- Access-code entropy, expiry, revocation and replay protection.
- Implementing and independently reviewing server-side encryption at rest and key management before any real patient data is handled.
- Audit-log integrity and tamper resistance.
- Gemini request handling, authenticated AI proxy access and removal of sensitive information.
- Data retention, deletion, backups and incident response.

The previous `src/lib/encryption.ts` used a hard-coded fallback key and was not referenced by the current patient-record data paths; it has been removed. Axon does not currently implement application-level encryption for patient data. Gemini credentials are kept server-side, and the AI proxy validates the caller's Supabase access token and applies a per-user in-memory request limit. A client-side route guard is not an authorisation boundary. A UI label or database column name is not evidence of encryption. Do not claim HIPAA compliance or end-to-end encryption without a formal assessment and evidence.
