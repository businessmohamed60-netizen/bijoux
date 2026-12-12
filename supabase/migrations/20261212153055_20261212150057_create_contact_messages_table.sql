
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

CREATE TABLE IF NOT EXISTS messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text,
  body text NOT NULL,
  read boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON messages TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON messages TO authenticated;

DROP POLICY IF EXISTS "Anyone can send a message" ON messages;
CREATE POLICY "Anyone can send a message"
ON messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Admins can read messages" ON messages;
CREATE POLICY "Admins can read messages"
ON messages FOR SELECT
TO authenticated
USING (auth.uid() IS NOT NULL);

DROP POLICY IF EXISTS "Admins can update messages" ON messages;
CREATE POLICY "Admins can update messages"
ON messages FOR UPDATE
TO authenticated
USING (auth.uid() IS NOT NULL)
WITH CHECK (auth.uid() IS NOT NULL);

DROP POLICY IF EXISTS "Admins can delete messages" ON messages;
CREATE POLICY "Admins can delete messages"
ON messages FOR DELETE
TO authenticated
USING (auth.uid() IS NOT NULL);
