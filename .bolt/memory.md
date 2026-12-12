# Project memory

## Product intent & audience

- Bijoux : e-commerce jewelry site with a bilingual (FR/EN) catalog of lab-grown diamonds, backed by a live Supabase stock database.
- Current focus: "Créez votre bijou" page (clone of a reference competitor listing for lab-grown colored diamonds: `https://exquisitelabdiamonds.com/en/pages/diamants-de-laboratoire-de-couleur`).
- Audience: French/English-speaking buyers of certified lab-grown diamonds; shipping guarantee framed for the EU.

## Brand personality & voice

- Tone follows the reference site: expert, reassuring, gemmological authority (certification, expertise).
- All user-facing copy is bilingual FR/EN via translation keys.

## Visual design & UX direction

- Page structure mirrors the reference, top to bottom:
  - Large hero title + intro paragraphs with inline links to guides (Les 4C, Certification, Carat, Couleur, Pureté, Taille).
  - Sticky filter/sort bar (sort by recommended, price, carat); mobile: button opening a filter panel.
  - Filterable diamond catalog: carat range (slider + min/max), shapes, fancy colors with swatches, overtones; results come from the in-stock diamonds database.
  - Dark-background guarantees banner: certified diamond, gemmological expertise, free secure EU shipping, 14-day returns.
  - "Besoin d'un conseil ?" block linking to the contact page.
  - Collapsible FAQ, then newsletter at the bottom.
- Reuses existing site components: cart, diamond card, existing translation system and assets.

## Decisions, constraints & rationale

- Project imported from GitHub; Supabase credentials live in `.env` but Vite only reads env vars at server startup, which caused a boot crash after import. Fix: Supabase client code now includes fallback connection values (public anon URL/key only — never store secrets in code or memory) so the app boots even if `.env` isn't reloaded. Restart/reload of the preview may still be needed.
- Faithful clone of the reference page per user request.
- All copy routed through translation keys; avoid adding duplicate keys — duplicates in the translations file break the build.
- Removed inline literal links in favor of existing keys when a requested key (e.g. `guide`) doesn't exist; used `guideKicker` instead.
- Build verification after each structural change is part of the workflow.
- Global instructions exist in `.bolt/prompt` (stack, tooling, path alias) — referenced, not restated here.

## Open questions & assumptions

- User may want adjustments to section order, colors, or texts — pending feedback.
- Preview may need a reload/restart if the database connection error reappears, since the fix is in code fallbacks.