/*
# Admin access control for diamond catalog management (fixed trigger typo)

1. New Tables
- `admin_users`: administrator accounts (user_id uuid PK referencing auth.users,
  email text, created_at).

2. New Functions (created BEFORE the policies that reference them)
- `is_current_user_admin()` (SECURITY DEFINER, stable): true if caller's auth.uid()
  is in admin_users. EXECUTE revoked from PUBLIC/anon, granted to authenticated.
- `promote_admin(p_email)`: admin promotes an existing account by email.
- `remove_admin(p_user_id)`: admin removes another admin; cannot remove self.
- `bootstrap_first_admin()` + trigger on auth.users: first registered account
  becomes admin automatically.

3. Security changes
- RLS enabled on admin_users; SELECT = self or admin.
- diamonds: public read kept; INSERT/UPDATE/DELETE added for admins only.
- All privileged functions: SET search_path, EXECUTE revoked from PUBLIC/anon.

4. Notes
- Safe to re-run: idempotent drops/creations. No passwords seeded.
*/

CREATE TABLE IF NOT EXISTS admin_users (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON admin_users TO authenticated;

-- Helper first, so later statements can reference it
CREATE OR REPLACE FUNCTION is_current_user_admin()
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid());
$$;

REVOKE EXECUTE ON FUNCTION is_current_user_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION is_current_user_admin() TO authenticated;

DROP POLICY IF EXISTS "Admins can list admins" ON admin_users;
CREATE POLICY "Admins can list admins"
ON admin_users FOR SELECT
TO authenticated
USING (user_id = auth.uid() OR is_current_user_admin());

-- diamonds: admin-only writes, public read unchanged
GRANT INSERT, UPDATE, DELETE ON diamonds TO authenticated;

DROP POLICY IF EXISTS "Admins can add diamonds" ON diamonds;
CREATE POLICY "Admins can add diamonds"
ON diamonds FOR INSERT
TO authenticated
WITH CHECK (is_current_user_admin());

DROP POLICY IF EXISTS "Admins can edit diamonds" ON diamonds;
CREATE POLICY "Admins can edit diamonds"
ON diamonds FOR UPDATE
TO authenticated
USING (is_current_user_admin())
WITH CHECK (is_current_user_admin());

DROP POLICY IF EXISTS "Admins can remove diamonds" ON diamonds;
CREATE POLICY "Admins can remove diamonds"
ON diamonds FOR DELETE
TO authenticated
USING (is_current_user_admin());

CREATE OR REPLACE FUNCTION promote_admin(p_email text)
RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  v_user_id uuid;
BEGIN
  IF NOT is_current_user_admin() THEN
    RAISE EXCEPTION 'Not authorized';
  END IF;
  SELECT id INTO v_user_id FROM auth.users WHERE lower(email) = lower(trim(p_email));
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'User not found';
  END IF;
  INSERT INTO admin_users (user_id, email) VALUES (v_user_id, trim(p_email))
  ON CONFLICT (user_id) DO NOTHING;
END;
$$;

CREATE OR REPLACE FUNCTION remove_admin(p_user_id uuid)
RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  IF NOT is_current_user_admin() THEN
    RAISE EXCEPTION 'Not authorized';
  END IF;
  IF p_user_id = auth.uid() THEN
    RAISE EXCEPTION 'Cannot remove yourself';
  END IF;
  DELETE FROM admin_users WHERE user_id = p_user_id;
END;
$$;

REVOKE EXECUTE ON FUNCTION promote_admin(text) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION remove_admin(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION promote_admin(text) TO authenticated;
GRANT EXECUTE ON FUNCTION remove_admin(uuid) TO authenticated;

-- Bootstrap: the very first registered account becomes admin
CREATE OR REPLACE FUNCTION bootstrap_first_admin()
RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM admin_users) THEN
    INSERT INTO admin_users (user_id, email) VALUES (NEW.id, NEW.email);
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION bootstrap_first_admin();
