# Project memory

## Product intent & audience

- Project: **Maison Lumière** — a French/English jewelry storefront for lab-grown diamonds, imported from GitHub repo `businessmohamed60-netizen/bijoux`.
- Audience: jewelry customers browsing a diamond catalog, requesting quotes; also an admin managing catalog stones.
- Pages: home, diamond collection (filters for shape, carat, color, price sorting), diamond detail pages, custom jewelry builder, buying guides, journal, FAQ, contact.
- Features: selection drawer (add/remove diamonds, request quote), FR/EN language toggle with persisted preference, admin area (add/edit/delete catalog stones).

## Brand personality & voice

- Elegant, luxury jewelry brand ("Maison Lumière"); bilingual French/English content throughout.

## Visual design & UX direction

- Vite + React + Tailwind, Lucide React icons (per `.bolt/prompt` conventions).
- Language toggle in the header; selection drawer pattern for quote requests.

## Decisions, constraints & rationale

- Stack: `react-router-dom` added as the only extra dependency from the repo.
- Data: app reads/writes Supabase tables for the diamond catalog (32 seeded diamonds); already wired to this project's Supabase.
- Admin sign-in uses email accounts; the first account created becomes administrator. Keep auth credentials in secure storage only.
- Fixed a bug from the source repo: header used a language hook without importing it.
- Uses `@/` path alias mapping to `src/`.

## Open questions & assumptions

- Assumed the seeded 32-diamond catalog is the intended production data.
- Admin account creation flow and role assignment (first user = admin) may need hardening for real deployment.