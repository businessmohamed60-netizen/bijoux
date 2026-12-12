# Project memory

## Product intent & audience

- Imported repo "bijoux": bilingual (FR/EN) e-commerce store for lab-grown diamonds, built with React + Supabase.
- Pages: homepage, collection catalog with filters, diamond detail pages, cart, custom jewelry creation, journal, guide, FAQ, contact.
- Admin panel manages the diamond catalog; the first registered account becomes the administrator.
- Audience: shoppers browsing/creating custom lab-grown diamond jewelry; admins manage inventory.

## Brand personality & voice

- Luxury jewelry brand; bilingual FR/EN copy throughout.
- "Le mot du bijoutier" homepage section — jeweler's editorial voice, first-person expert persona with quote, humanizing the Maison's craftsmanship.

## Visual design & UX direction

- Aesthetic: elegant luxury jewelry presentation with product imagery, catalog filtering, and detail pages.
- "Le mot du bijoutier" section sits between the custom-creation block and the Maison values on the homepage; premium editorial portrait layout, responsive on mobile/desktop.
- User-supplied jeweler photo (`1797095355002.png`) is now used in that section, with vertical framing adapted to the image's aspect ratio while keeping the premium style.

## Decisions, constraints & rationale

- Extra dependency from the repo was installed; otherwise the `.bolt/prompt` package constraints apply.
- Database migrations from the repo were applied; DB fully synced with 32 seeded diamonds (24 fancy color + 8 colorless).
- App reads `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` from env (keep in secure env config, never commit).
- Placeholder editorial portrait was replaced by the user-provided photo; build/typecheck validated after the change.

## Open questions & assumptions

- Cart is client-side only (no persistence across reloads/devices); user was offered DB-backed cart persistence — awaiting decision.
- Assumed Supabase auth/admin bootstrap (first registered user = admin) is intended behavior; may need confirmation.