/*
# Create contact messages table

1. New Tables
- `messages`
  - `id` (uuid, primary key)
  - `name` (text, not null) — sender name
  - `email` (text, not null) — sender email
  - `subject` (text) — message subject
  - `body` (text, not null) — message content
  - `read` (boolean, default false) — read flag for the admin
  - `created_at` (timestamp)

2. Security
- Enable RLS on `messages`.
- Anyone (anon + authenticated) can INSERT a message (public contact form).
- Only authenticated admins can SELECT / UPDATE (mark read) / DELETE messages.
- Grants: INSERT to anon + authenticated; SELECT/UPDATE/DELETE to authenticated.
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
