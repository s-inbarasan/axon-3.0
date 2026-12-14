# Axon environment configuration

Axon uses a browser client for Supabase authentication and a server-side Express endpoint for Gemini requests.

## Variables

| Variable | Runtime | Purpose |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | Browser and server | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Browser and server | Supabase public anon key; access must be restricted by correctly configured Row Level Security |
| `GOOGLE_API_KEY` | Server only | Gemini API credential used by `/api/ai/generate` |
| `PORT` | Server only, optional | HTTP port; defaults to `3000` |

## Local setup

1. Copy `.env.example` to `.env`.
2. Set the Supabase URL and anon key for the project.
3. Set `GOOGLE_API_KEY` in the server environment.
4. Start the combined Express/Vite development server with `npm run dev`.

## Secret handling

- Never rename `GOOGLE_API_KEY` to a `VITE_*` variable. Vite-prefixed values are exposed to browser code.
- The browser sends its Supabase access token to the AI endpoint. The server validates the token with Supabase before calling Gemini.
- The AI endpoint applies a basic per-user in-memory limit of 30 requests per minute. This is a process-local safeguard, not a durable distributed quota system.
- The Supabase anon key is designed to be public, but it is not an authorisation system. Review Row Level Security policies before deployment.
- Do not add a client-side encryption key. Axon does not currently implement application-level encryption for patient data.

## Data safety

Axon remains a prototype. Do not upload real patient records or other sensitive health information. Server-side AI key handling does not make the application's patient-data storage compliant, encrypted or production-ready.
