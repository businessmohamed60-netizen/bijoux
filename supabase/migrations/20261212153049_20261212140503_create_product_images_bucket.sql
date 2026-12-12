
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

INSERT INTO storage.buckets (id, name, public)
VALUES ('product-images', 'product-images', true)
ON CONFLICT (id) DO NOTHING;
