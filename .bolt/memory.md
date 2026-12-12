# Project memory

## Product intent & audience

- E-commerce jewelry store imported from `github.com/businessmohamed60-netizen/bijoux`.
- Brand identity: **CASA D'ORO — Italian Luxury Jewelry**; positioned as a true luxury maison.
- Bilingual French/English audience and interface copy (user communicates in French).
- Features: collection browsing, jewelry detail pages, shopping cart, custom jewelry creation, journal, FAQ, contact, and an admin area for inventory management.

## Brand personality & voice

- Italian luxury maison: refined, editorial, heritage-driven tone; elegant bilingual copy throughout.
- Brand mentions updated across header, footer, editorial texts, and site metadata; no trace of prior identity remains.

## Visual design & UX direction

- Palette: emerald green and champagne gold, jewel-box ("écrin") luxury ambiance on the homepage.
- Editorial typography aligned with luxury maison identity; typographic logo for CASA D'ORO.
- User supplied the actual homepage photo; it is now used directly as the homepage hero image, unmodified (no placeholder or improvisation). The filename contains accents and is confirmed to work in the app.

## Decisions, constraints & rationale

- Git unavailable in this environment; repo imported by direct file download.
- Supabase project pre-seeded (32 jewelry listings) — no DB setup needed; assumed production backend.
- Production build passes; bundle ~529 kB. Code splitting offered as optional optimization, not yet done.
- Rebranding done across UI only, preserving existing features and user flows.
- Do not improvise or substitute user-provided visual assets — use the exact files supplied.
- Admin credentials, if any, live in secure storage/Supabase — never in memory or code.

## Open questions & assumptions

- Awaiting user decision on bundle splitting for faster initial load.
- Fine-grained design tokens (exact hex values, font families) not yet inspected/documented.