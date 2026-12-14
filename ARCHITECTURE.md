# Axon architecture

This is a source-oriented overview of the current fork.

## Route structure

```text
React application
  │
  ├── Public routes
  │     ├── Home
  │     ├── Login
  │     ├── Architecture
  │     └── Database setup
  │
  ├── Patient portal
  │     ├── Dashboard
  │     ├── Vault
  │     ├── Access control
  │     ├── Audit trail
  │     ├── Profile
  │     └── AI insights
  │
  └── Doctor portal
        └── Provider access

Authentication context
  └── Role-aware route protection

API
  └── Express endpoint
        └── Google Gemini API
```

## Main source areas

| Path | Responsibility |
| --- | --- |
| `src/App.tsx` | Route composition and portal separation |
| `src/context/AuthContext.tsx` | Authentication and role context |
| `src/components/ProtectedRoute.tsx` | Client-side route gating |
| `src/pages/patient/` | Patient-facing portal pages |
| `src/pages/doctor/` | Doctor-facing portal |
| `src/services/axonAiAgent.ts` | AI service integration |
| `api/index.ts` | Express API and Gemini generation endpoint |
| `src/pages/DatabaseSetup.tsx` | Database setup interface |

## Trust boundaries

Client-side route guards improve navigation but do not replace server-side authorisation. Every database read and write involving patient records must be protected by backend checks and Supabase Row Level Security.

The AI endpoint accepts content from the client and forwards it to the configured Gemini provider. Do not send identifiable health information to a third-party model without a documented lawful basis, user notice and appropriate safeguards.
