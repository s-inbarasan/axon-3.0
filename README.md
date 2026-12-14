<div align="center">

# Axon 3.0

**A patient-and-provider portal concept for organising health records and controlled access.**

[Upstream project](https://github.com/Kathir-star/axon-3.0) · [This fork](https://github.com/s-inbarasan/axon-3.0) · [Portfolio](https://cook-inbarasan.vercel.app/)

</div>

> This repository is a fork of [Kathir-star/axon-3.0](https://github.com/Kathir-star/axon-3.0). The upstream project and its original author retain their attribution. This copy should not be presented as an independently authored product.

---

## Project overview

Axon is a healthcare application concept organised around patient-owned records and a separate provider-access flow. The current source includes patient-facing pages for a dashboard, record vault, access control, audit history, profile and AI insights, plus a doctor portal protected by role-aware route components.

The application is a software project and prototype. It is **not a certified medical record system, a medical device, or a validated clinical decision-support product**.

## What the codebase contains

### Patient portal

- Patient dashboard.
- Record vault interface.
- Provider access controls.
- Audit trail view.
- Profile and account views.
- AI insights page.

### Provider portal

- Separate doctor access route.
- Role-aware protected routes.
- Provider-facing access workflow.

### Supporting application features

- Supabase authentication context.
- React Router route structure.
- Database setup page.
- Gemini-backed API endpoint.
- Architecture overview page.

The exact behaviour of data access, access-code expiry, audit logging and AI analysis depends on the current backend configuration and database policies. Review the implementation before using any of these flows with real records.

## Technology

| Area | Technology |
| --- | --- |
| Frontend | React, TypeScript, Vite |
| Routing | React Router |
| Styling | Tailwind CSS |
| Icons and notifications | Lucide React, React Hot Toast |
| Backend integration | Supabase |
| AI integration | Google GenAI SDK |
| API server | Express |

## Run locally

### Requirements

- Node.js
- npm
- A Supabase project for authentication and database-backed features
- A Gemini API key for AI-backed functionality

### Setup

```bash
git clone https://github.com/s-inbarasan/axon-3.0.git
cd axon-3.0
npm install
```

Create a local `.env` file based on [`.env.example`](./.env.example). Configure the Supabase values and the server-side Gemini key before testing integrations.

Start the Vite development server:

```bash
npm run dev
```

### Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Builds the frontend and bundles the Express API entry point |
| `npm run preview` | Previews the Vite build |
| `npm run lint` | Runs TypeScript validation |
| `npm run clean` | Removes generated build output |

## Repository structure

```text
axon-3.0/
├── api/
│   └── index.ts            # Express API and Gemini endpoint
├── src/
│   ├── components/         # Navigation, protected routes and shared UI
│   ├── context/            # Authentication context
│   ├── lib/                # Supabase and shared helpers
│   ├── pages/
│   │   ├── patient/        # Patient dashboard, vault, access and audit pages
│   │   └── doctor/         # Doctor portal
│   ├── services/           # AI service integration
│   ├── App.tsx             # Route composition
│   └── types.ts            # Shared application types
├── supabase/               # Database-related assets
├── .env.example            # Local environment template
├── server.ts               # Server entry point
└── vite.config.ts
```

## Environment configuration

See [`.env.example`](./.env.example). Important:

- `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are browser-exposed client configuration.
- `GOOGLE_API_KEY` should be kept server-side and must never use a `VITE_` prefix.
- The former `VITE_AXON_ENCRYPTION_KEY` was browser-exposed and the associated AES helper was unused by the patient-record flows. Both have been removed. No application-level encryption is currently implemented for patient data; do not use real patient records.

## Privacy, safety and limitations

Healthcare information is highly sensitive. Do not upload real patient records, medical reports, identity documents or personal health information to an unreviewed deployment.

Before any real-world use, independently assess:

- Supabase Row Level Security and storage policies.
- Patient/doctor role enforcement on the server, not only in the UI.
- Access-code generation, entropy, expiry and replay resistance.
- Encryption and key management for uploaded records.
- Audit-log integrity and access restrictions.
- Data retention, deletion and backup procedures.
- AI-generated summaries for accuracy, traceability and clinical safety.

Do not rely on the original README's claims of end-to-end encryption, HIPAA readiness or production readiness without an independent technical, legal and compliance assessment.

## Project documentation

- [Environment setup](./ENVIRONMENT.md)
- [Architecture overview](./ARCHITECTURE.md)
- [Security policy and limitations](./SECURITY.md)
- [Fork notes and attribution](./FORK_NOTES.md)

## Fork attribution

This repository is based on [Kathir-star/axon-3.0](https://github.com/Kathir-star/axon-3.0). Refer to the upstream project for original authorship, project history and licensing terms. This fork currently does not include a root `LICENSE` file, so do not assume that a particular open-source licence applies to this copy.

See [FORK_NOTES.md](./FORK_NOTES.md) for the fork boundary and maintenance notes.

---

<div align="center">

Maintained as a fork by **Inbarasan** · [Portfolio](https://cook-inbarasan.vercel.app/)

<a href="https://buymeacoffee.com/inbarasan"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="48" /></a>

</div>
