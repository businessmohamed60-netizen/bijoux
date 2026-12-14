/*
# Create orders table for quote/order requests

1. New Tables
- `orders`: one row per order request submitted from the cart drawer.
  - `id` (uuid, primary key, auto-generated)
  - `reference` (text, unique, not null): human-readable reference shown to the customer (e.g. DV-XXXXXX).
  - `full_name` (text, not null): customer name.
  - `email` (text, not null): customer email for the advisor reply.
  - `phone` (text, nullable): optional phone/WhatsApp.
  - `message` (text, nullable): optional note from the customer.
  - `items` (jsonb, not null): snapshot of cart items (stock_id, name, carat, price_eur) at submission time.
  - `total_eur` (integer, not null): total price in euros at submission time.
  - `status` (text, not null, default 'new'): workflow status (new, contacted, closed).
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `orders`.
- The site has no customer sign-in: visitors submit orders anonymously.
- Grant INSERT on `orders` to `anon, authenticated` (column-restricted), plus SELECT/USAGE on nothing else.
- INSERT policy allows anyone to create an order (customer-submitted data, validated in the form).
- No SELECT policy: order contents (personal data) cannot be read back through the public Data API; staff read them with elevated access.
*/

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference text UNIQUE NOT NULL,
  full_name text NOT NULL,
  email text NOT NULL,
  phone text,
  message text,
  items jsonb NOT NULL,
  total_eur integer NOT NULL,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

GRANT INSERT (full_name, email, phone, message, items, total_eur, reference) ON orders TO anon, authenticated;

DROP POLICY IF EXISTS "anon_can_submit_order" ON orders;
CREATE POLICY "anon_can_submit_order"
ON orders FOR INSERT
TO anon, authenticated
WITH CHECK (true);
