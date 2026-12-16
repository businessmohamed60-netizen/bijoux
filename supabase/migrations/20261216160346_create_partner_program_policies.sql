/*
# RLS policies for partner program tables + is_admin_email() function

1. New Function
- `is_admin_email()` (SECURITY DEFINER, STABLE): true while `admin_emails`
  is empty (bootstrap so the first admin can sign up), otherwise true only
  when the caller's auth.email() is listed. EXECUTE revoked from PUBLIC/anon.

2. Security (policies)
- partner_requests: anon/authenticated INSERT (any row, column grants
  restrict what can be written); SELECT/UPDATE restricted to admins.
- discount_tiers: public SELECT; INSERT/UPDATE/DELETE admin-only.
- pricing_rules / stone_costs: all four verbs admin-only; no anon grants,
  so cost and margin data never reaches a visitor's browser.
*/

CREATE OR REPLACE FUNCTION is_admin_email()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    CASE
      WHEN NOT EXISTS (SELECT 1 FROM admin_emails) THEN true
      ELSE EXISTS (
        SELECT 1 FROM admin_emails
        WHERE lower(email) = lower(coalesce(auth.email(), ''))
      )
    END
$$;

REVOKE EXECUTE ON FUNCTION is_admin_email() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION is_admin_email() TO authenticated;

-- partner_requests
DROP POLICY IF EXISTS "partner_requests_insert" ON partner_requests;
CREATE POLICY "partner_requests_insert"
ON partner_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "partner_requests_admin_select" ON partner_requests;
CREATE POLICY "partner_requests_admin_select"
ON partner_requests FOR SELECT
TO authenticated
USING (is_admin_email());

DROP POLICY IF EXISTS "partner_requests_admin_update" ON partner_requests;
CREATE POLICY "partner_requests_admin_update"
ON partner_requests FOR UPDATE
TO authenticated
USING (is_admin_email())
WITH CHECK (is_admin_email());

-- discount_tiers
DROP POLICY IF EXISTS "discount_tiers_public_select" ON discount_tiers;
CREATE POLICY "discount_tiers_public_select"
ON discount_tiers FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "discount_tiers_admin_write" ON discount_tiers;
CREATE POLICY "discount_tiers_admin_write"
ON discount_tiers FOR INSERT
TO authenticated
WITH CHECK (is_admin_email());

DROP POLICY IF EXISTS "discount_tiers_admin_update" ON discount_tiers;
CREATE POLICY "discount_tiers_admin_update"
ON discount_tiers FOR UPDATE
TO authenticated
USING (is_admin_email())
WITH CHECK (is_admin_email());

DROP POLICY IF EXISTS "discount_tiers_admin_delete" ON discount_tiers;
CREATE POLICY "discount_tiers_admin_delete"
ON discount_tiers FOR DELETE
TO authenticated
USING (is_admin_email());

-- pricing_rules
DROP POLICY IF EXISTS "pricing_rules_admin_select" ON pricing_rules;
CREATE POLICY "pricing_rules_admin_select"
ON pricing_rules FOR SELECT
TO authenticated
USING (is_admin_email());

DROP POLICY IF EXISTS "pricing_rules_admin_insert" ON pricing_rules;
CREATE POLICY "pricing_rules_admin_insert"
ON pricing_rules FOR INSERT
TO authenticated
WITH CHECK (is_admin_email());

DROP POLICY IF EXISTS "pricing_rules_admin_update" ON pricing_rules;
CREATE POLICY "pricing_rules_admin_update"
ON pricing_rules FOR UPDATE
TO authenticated
USING (is_admin_email())
WITH CHECK (is_admin_email());

DROP POLICY IF EXISTS "pricing_rules_admin_delete" ON pricing_rules;
CREATE POLICY "pricing_rules_admin_delete"
ON pricing_rules FOR DELETE
TO authenticated
USING (is_admin_email());

-- stone_costs
DROP POLICY IF EXISTS "stone_costs_admin_select" ON stone_costs;
CREATE POLICY "stone_costs_admin_select"
ON stone_costs FOR SELECT
TO authenticated
USING (is_admin_email());

DROP POLICY IF EXISTS "stone_costs_admin_insert" ON stone_costs;
CREATE POLICY "stone_costs_admin_insert"
ON stone_costs FOR INSERT
TO authenticated
WITH CHECK (is_admin_email());

DROP POLICY IF EXISTS "stone_costs_admin_update" ON stone_costs;
CREATE POLICY "stone_costs_admin_update"
ON stone_costs FOR UPDATE
TO authenticated
USING (is_admin_email())
WITH CHECK (is_admin_email());
