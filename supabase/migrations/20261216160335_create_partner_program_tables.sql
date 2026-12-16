/*
# Partner program core tables

1. New Tables
- `partner_requests`: partner applications from the /partenaires page
  (company, contact, email, phone, country, city, business_type,
  investment_amount, product_types jsonb, message, consent, simulation jsonb,
  status nouvelle|en étude|approuvée|refusée, admin notes, created_at).
- `discount_tiers`: public partner discount tiers for the simulator
  (name, min_amount, discount_pct, active, sort). Seeded with
  Argent 2 000 € / 8 %, Or 10 000 € / 15 %, Platine 30 000 € / 22 %.
- `pricing_rules`: margin rules (scope global|category|carat|product,
  category loose|jewelry, carat_min, carat_max, stock_id, margin_pct,
  min_margin_pct floor, active). Most specific rule wins.
- `stone_costs`: purchase cost per stone (stock_id, cost_eur) — NEVER exposed.
- `admin_emails`: emails allowed to administer business features.

2. Security
- RLS enabled on all tables.
- partner_requests: INSERT for anon/authenticated (column-restricted);
  SELECT/UPDATE(status, notes) admin-only via is_admin_email().
- discount_tiers: public SELECT; writes admin-only.
- pricing_rules / stone_costs: NO anon grants at all — cost/margin data
  never reaches a visitor's browser; admin-only via is_admin_email().
- This migration creates tables and grants only; policies referencing
  is_admin_email() are applied by the next migration, after the function exists.
*/

CREATE TABLE IF NOT EXISTS partner_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company text NOT NULL,
  contact_name text NOT NULL,
  email text NOT NULL,
  phone text,
  country text NOT NULL,
  city text,
  business_type text NOT NULL,
  investment_amount integer NOT NULL,
  product_types jsonb NOT NULL DEFAULT '[]'::jsonb,
  message text,
  consent boolean NOT NULL DEFAULT false,
  simulation jsonb,
  status text NOT NULL DEFAULT 'nouvelle',
  notes text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE partner_requests ENABLE ROW LEVEL SECURITY;

GRANT INSERT (company, contact_name, email, phone, country, city, business_type, investment_amount, product_types, message, consent, simulation) ON partner_requests TO anon, authenticated;
GRANT SELECT ON partner_requests TO authenticated;
GRANT UPDATE (status, notes) ON partner_requests TO authenticated;

CREATE TABLE IF NOT EXISTS discount_tiers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  min_amount integer NOT NULL,
  discount_pct numeric(5,2) NOT NULL,
  active boolean NOT NULL DEFAULT true,
  sort integer NOT NULL DEFAULT 0
);

ALTER TABLE discount_tiers ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON discount_tiers TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON discount_tiers TO authenticated;

INSERT INTO discount_tiers (name, min_amount, discount_pct, sort)
SELECT v.name, v.min_amount, v.pct, v.sort FROM (VALUES
  ('Argent', 2000, 8.0, 1),
  ('Or', 10000, 15.0, 2),
  ('Platine', 30000, 22.0, 3)
) AS v(name, min_amount, pct, sort)
WHERE NOT EXISTS (SELECT 1 FROM discount_tiers WHERE name = v.name);

CREATE TABLE IF NOT EXISTS pricing_rules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  scope text NOT NULL DEFAULT 'global',
  category text,
  carat_min numeric,
  carat_max numeric,
  stock_id text,
  margin_pct numeric(5,2) NOT NULL,
  min_margin_pct numeric(5,2),
  active boolean NOT NULL DEFAULT true
);

ALTER TABLE pricing_rules ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON pricing_rules TO authenticated;

CREATE TABLE IF NOT EXISTS stone_costs (
  stock_id text PRIMARY KEY,
  cost_eur integer NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE stone_costs ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON stone_costs TO authenticated;
GRANT INSERT (stock_id, cost_eur) ON stone_costs TO authenticated;
GRANT UPDATE (cost_eur) ON stone_costs TO authenticated;

CREATE TABLE IF NOT EXISTS admin_emails (
  email text PRIMARY KEY
);

ALTER TABLE admin_emails ENABLE ROW LEVEL SECURITY;
