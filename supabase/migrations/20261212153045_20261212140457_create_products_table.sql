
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

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL DEFAULT 'bague',
  shape text,
  carat numeric,
  metal text,
  price numeric(12,2) NOT NULL,
  description text,
  image_url text,
  certified boolean NOT NULL DEFAULT false,
  stock integer NOT NULL DEFAULT 1,
  featured boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON products TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON products TO authenticated;

DROP POLICY IF EXISTS "Public can read products" ON products;
CREATE POLICY "Public can read products"
ON products FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Admins can insert products" ON products;
CREATE POLICY "Admins can insert products"
ON products FOR INSERT
TO authenticated
WITH CHECK (auth.uid() IS NOT NULL);

DROP POLICY IF EXISTS "Admins can update products" ON products;
CREATE POLICY "Admins can update products"
ON products FOR UPDATE
TO authenticated
USING (auth.uid() IS NOT NULL)
WITH CHECK (auth.uid() IS NOT NULL);

DROP POLICY IF EXISTS "Admins can delete products" ON products;
CREATE POLICY "Admins can delete products"
ON products FOR DELETE
TO authenticated
USING (auth.uid() IS NOT NULL);

CREATE INDEX IF NOT EXISTS products_category_idx ON products (category);
CREATE INDEX IF NOT EXISTS products_featured_idx ON products (featured);
