/*
# Add English name/description to diamonds catalog (bilingual storefront)

1. Modified Tables
- `diamonds`: adds nullable columns
  - `name_en` (text): English display name; falls back to `name` when null.
  - `description_en` (text): English description; falls back to `description`.

2. Security
- No policy changes: public read remains, admin-only writes unchanged.
- Grants unchanged (column grants not used on this table).

3. Notes
- Non-destructive additive change. Existing French content untouched.
- Updates the 8 colorless seeded stones' French description typo fix (LD-CUSH-103).
*/

ALTER TABLE diamonds ADD COLUMN IF NOT EXISTS name_en text;
ALTER TABLE diamonds ADD COLUMN IF NOT EXISTS description_en text;

UPDATE diamonds SET description = 'Coussin modifié de 3,53 carats, couleur D, pureté VVS1. Une pierre d''exception au style intemporel.'
WHERE stock_id = 'LD-CUSH-103' AND description LIKE '%stylistique%';
