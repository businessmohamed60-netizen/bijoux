/*
# Add diamond 4C attributes (color, clarity, cut grade) to products

1. Modified Tables
- `products`: adds three nullable text columns used by the diamond search page:
  - `color` — color grade (D to H, or Fancy descriptors)
  - `clarity` — clarity grade (FL, VVS1, VVS2, VS1, VS2, SI1)
  - `cut_grade` — cut quality (Excellent, Très bonne, Bonne)

2. Security
- No policy changes: existing RLS applies. Existing SELECT/UPDATE grants cover
  new columns automatically (table-level grants).

3. Notes
- Additive change only: no data is removed or altered.
- Backfills the sample seed products with plausible grades so the diamond
  search page filters work immediately.
*/

ALTER TABLE products ADD COLUMN IF NOT EXISTS color text;
ALTER TABLE products ADD COLUMN IF NOT EXISTS clarity text;
ALTER TABLE products ADD COLUMN IF NOT EXISTS cut_grade text;

UPDATE products SET
  color = CASE
    WHEN name LIKE 'Solitaire Éclat%' THEN 'F'
    WHEN name LIKE 'Bague Poire%' THEN 'D'
    WHEN name LIKE 'Bague Rosée%' THEN 'G'
    WHEN name LIKE 'Boucles Émeraude%' THEN 'E'
    WHEN name LIKE 'Boucles Créoles%' THEN 'F'
    WHEN name LIKE 'Bracelet Rivière%' THEN 'E'
    ELSE NULL END,
  clarity = CASE
    WHEN name LIKE 'Solitaire Éclat%' THEN 'VS1'
    WHEN name LIKE 'Bague Poire%' THEN 'VVS2'
    WHEN name LIKE 'Bague Rosée%' THEN 'VS2'
    WHEN name LIKE 'Boucles Émeraude%' THEN 'VVS1'
    WHEN name LIKE 'Boucles Créoles%' THEN 'VS1'
    WHEN name LIKE 'Bracelet Rivière%' THEN 'VVS2'
    ELSE NULL END,
  cut_grade = CASE
    WHEN shape IS NOT NULL THEN 'Excellent'
    ELSE NULL END
WHERE category = 'bague';
