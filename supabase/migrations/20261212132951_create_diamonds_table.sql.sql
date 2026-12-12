/*
# Create diamonds table + seed colored lab-grown diamond catalog

1. New Tables
- `diamonds`: catalog of colored lab-grown diamonds
  - `id` (uuid, pk), `stock_id` (text, unique), `name`, `shape`, `carat`, `color`,
    `overtone`, `intensity`, `clarity`, `cut`, `polish`, `symmetry`, `fluorescence`,
    `certificate_lab`, `certificate_number`, `measurements`, `origin`,
    `price_eur`, `image_url`, `image_url_2`, `description`, `status`, `created_at`

2. Security
- RLS enabled; public read-only catalog (no sign-in in this app).
- SELECT policies TO anon, authenticated; no public writes.
- Grants: SELECT to anon + authenticated + service_role.

3. Notes
- Seed rows use stable stock_ids, safe to re-run in a fresh database.
*/

CREATE TABLE IF NOT EXISTS diamonds (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  stock_id text UNIQUE NOT NULL,
  name text NOT NULL,
  shape text NOT NULL,
  carat numeric(5,2) NOT NULL,
  color text NOT NULL,
  overtone text,
  intensity text NOT NULL,
  clarity text NOT NULL,
  cut text NOT NULL,
  polish text NOT NULL DEFAULT 'Excellent',
  symmetry text NOT NULL DEFAULT 'Excellent',
  fluorescence text NOT NULL DEFAULT 'None',
  certificate_lab text NOT NULL DEFAULT 'IGI',
  certificate_number text UNIQUE NOT NULL,
  measurements text,
  origin text NOT NULL DEFAULT 'Lab Grown',
  price_eur integer NOT NULL,
  image_url text,
  image_url_2 text,
  description text,
  status text NOT NULL DEFAULT 'available',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE diamonds ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON diamonds TO anon, authenticated;
GRANT SELECT ON diamonds TO service_role;

DROP POLICY IF EXISTS "Public can view diamonds" ON diamonds;
CREATE POLICY "Public can view diamonds"
ON diamonds FOR SELECT
TO anon, authenticated
USING (true);

INSERT INTO diamonds (stock_id, name, shape, carat, color, overtone, intensity, clarity, cut, polish, symmetry, fluorescence, certificate_lab, certificate_number, measurements, origin, price_eur, image_url, image_url_2, description, status) VALUES
('LD-CUSH-201', 'Diamant de synthèse Cushion Fancy Intense Yellow', 'cushion', 2.51, 'Yellow', NULL, 'Fancy Intense', 'VVS2', 'Excellent', 'Excellent', 'Excellent', 'None', 'IGI', 'LG654201101', '7.32 × 7.25 × 4.98 mm', 'Lab Grown', 4850,
 'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=900',
 'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg?auto=compress&cs=tinysrgb&w=900',
 'Superbe diamant de synthèse de forme coussin, d''une couleur jaune intense et éclatante. Taillé avec précision pour maximiser la brillance, il est accompagné de son certificat IGI attestant de sa qualité exceptionnelle.', 'available'),
('LD-CUSH-202', 'Diamant de synthèse Cushion Fancy Brown', 'cushion', 3.04, 'Brown', 'Yellowish', 'Fancy', 'VS1', 'Excellent', 'Excellent', 'Very Good', 'None', 'IGI', 'LG654202102', '8.10 × 8.02 × 5.31 mm', 'Lab Grown', 3260,
 'https://images.pexels.com/photos/691046/pexels-photo-691046.jpeg?auto=compress&cs=tinysrgb&w=900',
 'https://images.pexels.com/photos/1721937/pexels-photo-1721937.jpeg?auto=compress&cs=tinysrgb&w=900',
 'Diamant de laboratoire de forme coussin aux reflets brun chocolat chaleureux. Une pierre rare et raffinée, parfaite pour une création joaillière unique.', 'available'),
('LD-CUSH-203', 'Diamant de synthèse Cushion Fancy Vivid Yellow', 'cushion', 4.12, 'Yellow', NULL, 'Fancy Vivid', 'VS1', 'Excellent', 'Excellent', 'Excellent', 'None', 'IGI', 'LG654203103', '9.05 × 8.98 × 5.86 mm', 'Lab Grown', 9870,
 'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg?auto=compress&cs=tinysrgb&w=900',
 'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=900',
 'Pierre d''exception : un coussin de plus de 4 carats d''un jaune vif éblouissant. Saturation maximale, pureté remarquable, certificat IGI inclus.', 'available'),
('LD-CUSH-204', 'Diamant de synthèse Cushion Fancy Deep Brown', 'cushion', 5.36, 'Brown', 'Orangish', 'Fancy Deep', 'VS2', 'Very Good', 'Excellent', 'Very Good', 'None', 'IGI', 'LG654204104', '10.21 × 10.12 × 6.44 mm', 'Lab Grown', 6420,
 'https://images.pexels.com/photos/1721937/pexels-photo-1721937.jpeg?auto=compress&cs=tinysrgb&w=900',
 'https://images.pexels.com/photos/691046/pexels-photo-691046.jpeg?auto=compress&cs=tinysrgb&w=900',
 'Grand coussin au brun profond aux nuances orangées. Une pierre de caractère au tombé majestueux, idéale pour une pièce statement.', 'available'),
('LD-CUSH-205', 'Diamant de synthèse Cushion Fancy Light Yellow', 'cushion', 2.18, 'Yellow', NULL, 'Fancy Light', 'VVS1', 'Excellent', 'Excellent', 'Excellent', 'None', 'IGI', 'LG654205105', '6.87 × 6.80 × 4.52 mm', 'Lab Grown', 2950,
 'https://images.pexels.com/photos/1236625/pexels-photo-1236625.jpeg?auto=compress&cs=tinysrgb&w=900',
 'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=900',
 'Diamant de laboratoire coussin au jaune délicat et lumineux. Idéal pour une bague solitaire élégante et discrète.', 'available'),
('LD-CUSH-206', 'Diamant de synthèse Cushion Fancy Black', 'cushion', 2.87, 'Black', NULL, 'Fancy', 'VVS2', 'Excellent', 'Excellent', 'Excellent', 'None', 'IGI', 'LG654206106', '7.55 × 7.48 × 5.02 mm', 'Lab Grown', 3890,
 'https://images.pexels.com/photos/266662/pexels-photo-266662.jpeg?auto=compress&cs=tinysrgb&w=900',
 'https://images.pexels.com/photos/1236625/pexels-photo-1236625.jpeg?auto=compress&cs=tinysrgb&w=900',
 'Coussin noir fascinant et mystérieux, d''une profondeur remarquable. Une pierre de caractère pour une joaillerie audacieuse.', 'available'),
('LD-OVAL-207', 'Diamant de synthèse Oval Fancy Intense Pink', 'oval', 2.05, 'Pink', NULL, 'Fancy Intense', 'VS1', 'Excellent', 'Excellent', 'Excellent', 'None', 'IGI', 'LG654207107', '9.12 × 6.44 × 3.98 mm', 'Lab Grown', 12400,
 'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=900',
 'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg?auto=compress&cs=tinysrgb&w=900',
 'Ovale d''un rose intense magnétique. L''une des couleurs les plus recherchées en diamant de synthèse, livrée avec son certificat IGI.', 'available'),
('LD-PEAR-208', 'Diamant de synthèse Pear Fancy Intense Yellow', 'pear', 3.42, 'Yellow', NULL, 'Fancy Intense', 'VVS2', 'Excellent', 'Excellent', 'Excellent', 'None', 'IGI', 'LG654208108', '11.02 × 7.31 × 4.55 mm', 'Lab Grown', 6890,
 'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg?auto=compress&cs=tinysrgb&w=900',
 'https://images.pexels.com/photos/691046/pexels-photo-691046.jpeg?auto=compress&cs=tinysrgb&w=900',
 'Poire jaune intense au profil élancé et élégant. Brillance hors norme et pureté VVS2.', 'available'),
('LD-RND-209', 'Diamant de synthèse Round Fancy Brown Greenish', 'round', 2.66, 'Brown', 'Greenish', 'Fancy', 'VS2', 'Excellent', 'Excellent', 'Excellent', 'None', 'IGI', 'LG654209109', '8.22 × 8.18 × 5.12 mm', 'Lab Grown', 4180,
 'https://images.pexels.com/photos/691046/pexels-photo-691046.jpeg?auto=compress&cs=tinysrgb&w=900',
 'https://images.pexels.com/photos/1721937/pexels-photo-1721937.jpeg?auto=compress&cs=tinysrgb&w=900',
 'Ronde aux reflets brun-vert uniques, entre chocolat et olive. Une pierre de caractère pour un bijou hors des sentiers battus.', 'available'),
('LD-EMER-210', 'Diamant de synthèse Emerald Fancy Intense Yellow', 'emerald', 3.11, 'Yellow', NULL, 'Fancy Intense', 'VVS2', 'Excellent', 'Excellent', 'Excellent', 'None', 'IGI', 'LG654210110', '8.85 × 6.51 × 4.28 mm', 'Lab Grown', 5940,
 'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=900',
 'https://images.pexels.com/photos/1236625/pexels-photo-1236625.jpeg?auto=compress&cs=tinysrgb&w=900',
 'Taille émeraude au jaune intense, lignes architecturales pures et effet hall of mirrors captivant.', 'available'),
('LD-RAD-211', 'Diamant de synthèse Radiant Fancy Vivid Yellow', 'radiant', 5.02, 'Yellow', NULL, 'Fancy Vivid', 'VS1', 'Excellent', 'Excellent', 'Excellent', 'None', 'IGI', 'LG654211111', '9.88 × 9.80 × 6.21 mm', 'Lab Grown', 11500,
 'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg?auto=compress&cs=tinysrgb&w=900',
 'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=900',
 'Radiant de 5 carats au jaune vif spectaculaire, facettes croisées pour une brillance maximale.', 'available'),
('LD-PRIN-212', 'Diamant de synthèse Princess Fancy Brown', 'princess', 2.33, 'Brown', NULL, 'Fancy', 'SI1', 'Very Good', 'Very Good', 'Very Good', 'None', 'IGI', 'LG654212112', '6.61 × 6.55 × 4.41 mm', 'Lab Grown', 2760,
 'https://images.pexels.com/photos/1236625/pexels-photo-1236625.jpeg?auto=compress&cs=tinysrgb&w=900',
 'https://images.pexels.com/photos/691046/pexels-photo-691046.jpeg?auto=compress&cs=tinysrgb&w=900',
 'Princesse au brun gourmand, lignes nettes et modernes. Un excellent rapport qualité-prix pour un premier diamant de couleur.', 'available'),
('LD-MARQ-213', 'Diamant de synthèse Marquise Fancy Vivid Yellow', 'marquise', 2.75, 'Yellow', NULL, 'Fancy Vivid', 'VS2', 'Excellent', 'Excellent', 'Excellent', 'None', 'IGI', 'LG654213113', '10.44 × 5.82 × 3.61 mm', 'Lab Grown', 8240,
 'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg?auto=compress&cs=tinysrgb&w=900',
 'https://images.pexels.com/photos/1236625/pexels-photo-1236625.jpeg?auto=compress&cs=tinysrgb&w=900',
 'Marquise au jaune vif éclatant, allure rétro et port majestueux à la main.', 'available'),
('LD-CUSH-214', 'Diamant de synthèse Cushion Fancy Brown Yellowish', 'cushion', 6.15, 'Brown', 'Yellowish', 'Fancy', 'VS1', 'Excellent', 'Excellent', 'Excellent', 'None', 'IGI', 'LG654214114', '11.02 × 10.95 × 7.02 mm', 'Lab Grown', 7850,
 'https://images.pexels.com/photos/1721937/pexels-photo-1721937.jpeg?auto=compress&cs=tinysrgb&w=900',
 'https://images.pexels.com/photos/691046/pexels-photo-691046.jpeg?auto=compress&cs=tinysrgb&w=900',
 'Magnifique coussin de plus de 6 carats aux tons champagne doré. Une présence rare, certifiée IGI.', 'available'),
('LD-CUSH-215', 'Diamant de synthèse Cushion Fancy Intense Yellow', 'cushion', 7.24, 'Yellow', NULL, 'Fancy Intense', 'VS2', 'Excellent', 'Excellent', 'Excellent', 'None', 'IGI', 'LG654215115', '11.85 × 11.78 × 7.55 mm', 'Lab Grown', 16400,
 'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=900',
 'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg?auto=compress&cs=tinysrgb&w=900',
 'Pièce maîtresse : coussin de plus de 7 carats au jaune intense pur. L''une des pierres les plus impressionnantes de notre collection.', 'available'),
('LD-CUSH-216', 'Diamant de synthèse Cushion Fancy Brown Greenish', 'cushion', 2.42, 'Brown', 'Greenish', 'Fancy', 'VS2', 'Excellent', 'Excellent', 'Excellent', 'None', 'IGI', 'LG654216116', '7.11 × 7.04 × 4.66 mm', 'Lab Grown', 3480,
 'https://images.pexels.com/photos/691046/pexels-photo-691046.jpeg?auto=compress&cs=tinysrgb&w=900',
 'https://images.pexels.com/photos/1721937/pexels-photo-1721937.jpeg?auto=compress&cs=tinysrgb&w=900',
 'Coussin aux reflets brun-vert sauge, subtils et sophistiqués. Une couleur rare et côte à côte discrète.', 'available'),
('LD-CUSH-217', 'Diamant de synthèse Cushion Fancy Black', 'cushion', 4.58, 'Black', NULL, 'Fancy', 'VVS1', 'Excellent', 'Excellent', 'Excellent', 'None', 'IGI', 'LG654217117', '9.12 × 9.05 × 6.02 mm', 'Lab Grown', 6270,
 'https://images.pexels.com/photos/266662/pexels-photo-266662.jpeg?auto=compress&cs=tinysrgb&w=900',
 'https://images.pexels.com/photos/1236625/pexels-photo-1236625.jpeg?auto=compress&cs=tinysrgb&w=900',
 'Grand coussin noir d''une pureté exceptionnelle. Puissant, graphique, inimitable.', 'available'),
('LD-CUSH-218', 'Diamant de synthèse Cushion Fancy Brown', 'cushion', 8.31, 'Brown', 'Orangish', 'Fancy', 'VS2', 'Very Good', 'Very Good', 'Very Good', 'None', 'IGI', 'LG654218118', '12.40 × 12.31 × 7.88 mm', 'Lab Grown', 9950,
 'https://images.pexels.com/photos/1721937/pexels-photo-1721937.jpeg?auto=compress&cs=tinysrgb&w=900',
 'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg?auto=compress&cs=tinysrgb&w=900',
 'Coussin spectaculaire de plus de 8 carats au brun ambré profond. La plus grande pierre de notre sélection coussin.', 'available'),
('LD-OVAL-219', 'Diamant de synthèse Oval Fancy Light Pink', 'oval', 2.14, 'Pink', NULL, 'Fancy Light', 'VS1', 'Excellent', 'Excellent', 'Excellent', 'None', 'IGI', 'LG654219119', '9.31 × 6.62 × 4.05 mm', 'Lab Grown', 7850,
 'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=900',
 'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg?auto=compress&cs=tinysrgb&w=900',
 'Ovale au rose pâle romantique et lumineux. Délicat et raffiné, parfait pour une bague de fiançailles.', 'available'),
('LD-PEAR-220', 'Diamant de synthèse Pear Fancy Deep Brown', 'pear', 2.58, 'Brown', 'Yellowish', 'Fancy Deep', 'VS1', 'Excellent', 'Excellent', 'Excellent', 'None', 'IIGI', 'LG654220120', '9.88 × 6.44 × 3.92 mm', 'Lab Grown', 3290,
 'https://images.pexels.com/photos/691046/pexels-photo-691046.jpeg?auto=compress&cs=tinysrgb&w=900',
 'https://images.pexels.com/photos/1721937/pexels-photo-1721937.jpeg?auto=compress&cs=tinysrgb&w=900',
 'Poire au brun profond chaleureux, silhouette élancée et élégance discrète.', 'available'),
('LD-RAD-221', 'Diamant de synthèse Radiant Fancy Intense Yellow', 'radiant', 2.95, 'Yellow', NULL, 'Fancy Intense', 'VVS2', 'Excellent', 'Excellent', 'Excellent', 'None', 'IGI', 'LG654221121', '7.44 × 7.38 × 4.71 mm', 'Lab Grown', 6120,
 'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg?auto=compress&cs=tinysrgb&w=900',
 'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=900',
 'Radiant au jaune intense et à la pureté VVS2. Une valeur sûre de la collection fancy color.', 'available'),
('LD-RND-222', 'Diamant de synthèse Round Fancy Yellow', 'round', 2.02, 'Yellow', NULL, 'Fancy', 'VS1', 'Excellent', 'Excellent', 'Excellent', 'None', 'IGI', 'LG654222122', '8.02 × 7.98 × 5.01 mm', 'Lab Grown', 4530,
 'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=900',
 'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg?auto=compress&cs=tinysrgb&w=900',
 'Ronde intemporelle au jaune classique. Le bon équilibre entre couleur, taille et prix.', 'available'),
('LD-EMER-223', 'Diamant de synthèse Emerald Fancy Brown', 'emerald', 3.58, 'Brown', NULL, 'Fancy', 'VS1', 'Excellent', 'Excellent', 'Excellent', 'None', 'IGI', 'LG654223123', '9.21 × 6.78 × 4.44 mm', 'Lab Grown', 4720,
 'https://images.pexels.com/photos/691046/pexels-photo-691046.jpeg?auto=compress&cs=tinysrgb&w=900',
 'https://images.pexels.com/photos/1721937/pexels-photo-1721937.jpeg?auto=compress&cs=tinysrgb&w=900',
 'Émeraude au brun chocolat profond, très graphique. Une pierre d''architecture pure.', 'available'),
('LD-CUSH-224', 'Diamant de synthèse Cushion Fancy Vivid Yellow', 'cushion', 3.66, 'Yellow', NULL, 'Fancy Vivid', 'VVS2', 'Excellent', 'Excellent', 'Excellent', 'None', 'IGI', 'LG654224124', '8.31 × 8.24 × 5.41 mm', 'Lab Grown', 13200,
 'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg?auto=compress&cs=tinysrgb&w=900',
 'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=900',
 'Coussin de 3.66 carats au jaune vif et à la pureté VVS2. Le sommet de la gamme, certifié IGI.', 'available');
