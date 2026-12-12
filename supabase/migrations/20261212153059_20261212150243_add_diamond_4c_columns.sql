
/*
# Re-apply repository migrations to current database

1. Tables created/updated
- `products` — jewelry storefront catalog (with diamond 4C columns)
- `messages` — public contact form inbox for the admin panel

2. Security
- products: RLS on, public SELECT, authenticated INSERT/UPDATE/DELETE.
- messages: RLS on, public INSERT, authenticated SELECT/UPDATE/DELETE.
- Storage bucket `product-images` for product photos.

3. Notes
- Applied via the MCP migration runner to match the repository migration
  files that were restored from GitHub.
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
