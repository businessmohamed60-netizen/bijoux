/*
# Create products table for jewelry store

1. New Tables
- `products`
  - `id` (uuid, primary key)
  - `name` (text, not null) — product display name
  - `category` (text, not null) — ring, necklace, bracelet, earrings
  - `shape` (text) — gemstone/diamond shape (brillant, ovale, poire, princesse, émeraude, coussin)
  - `carat` (numeric) — gemstone carat weight
  - `metal` (text) — or blanc, or jaune, or rose, platine
  - `price` (numeric, not null) — price in EUR
  - `description` (text) — long description
  - `image_url` (text) — main product photo (Supabase Storage public URL)
  - `certified` (boolean, default false) — has gemstone certificate
  - `stock` (integer, default 1)
  - `featured` (boolean, default false) — shown on homepage
  - `created_at` (timestamp)

2. Security
- Enable RLS on `products`.
- Public (anon + authenticated) can READ products (storefront is public).
- Only authenticated users (admin signed in) can INSERT / UPDATE / DELETE.
- Grant SELECT to anon + authenticated; INSERT/UPDATE/DELETE to authenticated only.

3. Notes
- Single-tenant storefront with an admin panel protected by sign-in.
- Products are readable by everyone; only signed-in admins can manage them.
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
