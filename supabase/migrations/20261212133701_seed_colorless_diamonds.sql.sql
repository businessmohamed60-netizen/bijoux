/*
# Seed colorless lab-grown diamonds (signature collection)

1. Modified Tables
- `diamonds`: adds 8 colorless lab-grown stones (color 'Colorless', grades D/E/F,
  shapes: oval, emerald, cushion, round, radiant, pear, princess, marquise).
  No schema change.

2. Security
- No change: table already has RLS with public read policy.

3. Notes
- Stable stock_ids; safe to re-run on a fresh database.
*/

INSERT INTO diamonds (stock_id, name, shape, carat, color, overtone, intensity, clarity, cut, polish, symmetry, fluorescence, certificate_lab, certificate_number, measurements, origin, price_eur, image_url, image_url_2, description, status) VALUES
('LD-OVAL-101', 'Diamant de laboratoire Ovale 2,05 ct E VVS2', 'oval', 2.05, 'Colorless', NULL, 'Colorless', 'VVS2', 'Excellent', 'Excellent', 'Excellent', 'None', 'IGI', 'LG641201101', '9.05 × 6.12 × 3.85 mm', 'Lab Grown', 9400,
 'https://images.pexels.com/photos/5362404/pexels-photo-5362404.jpeg?auto=compress&cs=tinysrgb&w=900',
 'https://images.pexels.com/photos/7568017/pexels-photo-7568017.jpeg?auto=compress&cs=tinysrgb&w=900',
 'Diamant de laboratoire taille ovale d''un blanc éclatant (couleur E) et d''une pureté VVS2. Les plus blancs et les plus purs, certifiés IGI.', 'available'),
('LD-EMER-102', 'Diamant de laboratoire Émeraude 4,06 ct D VVS2', 'emerald', 4.06, 'Colorless', NULL, 'Colorless', 'VVS2', 'Excellent', 'Excellent', 'Excellent', 'None', 'IGI', 'LG641202102', '10.85 × 7.71 × 5.12 mm', 'Lab Grown', 21500,
 'https://images.pexels.com/photos/7568017/pexels-photo-7568017.jpeg?auto=compress&cs=tinysrgb&w=900',
 'https://images.pexels.com/photos/5362404/pexels-photo-5362404.jpeg?auto=compress&cs=tinysrgb&w=900',
 'Taille émeraude majestueuse de 4 carats, couleur D (blanc absolu), pureté VVS2. Les grandes facettes de cette taille exigent une pureté irréprochable.', 'available'),
('LD-CUSH-103', 'Diamant de laboratoire Coussin 3,53 ct D VVS1', 'cushion', 3.53, 'Colorless', NULL, 'Colorless', 'VVS1', 'Excellent', 'Excellent', 'Excellent', 'None', 'IGI', 'LG641203103', '9.44 × 9.21 × 6.05 mm', 'Lab Grown', 16800,
 'https://images.pexels.com/photos/7568017/pexels-photo-7568017.jpeg?auto=compress&cs=tinysrgb&w=900',
 'https://images.pexels.com/photos/5362404/pexels-photo-5362404.jpeg?auto=compress&cs=tinysrgb&w=900',
 'Coussin modifié de 3,53 carats, couleur D, pureté VVS1. Une pierre d''exception au style intemporel.', 'available'),
('LD-RND-104', 'Diamant de laboratoire Ronde 2,13 ct D VVS1', 'round', 2.13, 'Colorless', NULL, 'Colorless', 'VVS1', 'Excellent', 'Excellent', 'Excellent', 'None', 'IGI', 'LG641204104', '8.24 × 8.20 × 5.08 mm', 'Lab Grown', 14200,
 'https://images.pexels.com/photos/5362404/pexels-photo-5362404.jpeg?auto=compress&cs=tinysrgb&w=900',
 'https://images.pexels.com/photos/7568017/pexels-photo-7568017.jpeg?auto=compress&cs=tinysrgb&w=900',
 'Taille brillante ronde, référence absolue de la brillance. Couleur D, pureté VVS1, certificat IGI.', 'available'),
('LD-PEAR-105', 'Diamant de laboratoire Poire 2,48 ct E VVS2', 'pear', 2.48, 'Colorless', NULL, 'Colorless', 'VVS2', 'Excellent', 'Excellent', 'Excellent', 'None', 'IGI', 'LG641205105', '10.12 × 6.44 × 3.94 mm', 'Lab Grown', 10850,
 'https://images.pexels.com/photos/7568017/pexels-photo-7568017.jpeg?auto=compress&cs=tinysrgb&w=900',
 'https://images.pexels.com/photos/5362404/pexels-photo-5362404.jpeg?auto=compress&cs=tinysrgb&w=900',
 'Poire élancée au blanc lumineux (E, VVS2). Silhouette élégante, très prisée pour les bagues de fiançailles.', 'available'),
('LD-RAD-106', 'Diamant de laboratoire Radiant 3,21 ct E VVS2', 'radiant', 3.21, 'Colorless', NULL, 'Colorless', 'VVS2', 'Excellent', 'Excellent', 'Excellent', 'None', 'IGI', 'LG641206106', '9.12 × 8.85 × 5.74 mm', 'Lab Grown', 15400,
 'https://images.pexels.com/photos/5362404/pexels-photo-5362404.jpeg?auto=compress&cs=tinysrgb&w=900',
 'https://images.pexels.com/photos/7568017/pexels-photo-7568017.jpeg?auto=compress&cs=tinysrgb&w=900',
 'Radiant aux facettes croisées, blanc éclatant (E, VVS2). Alliance parfaite entre brillance et modernité.', 'available'),
('LD-PRIN-107', 'Diamant de laboratoire Princesse 2,02 ct F VS1', 'princess', 2.02, 'Colorless', NULL, 'Colorless', 'VS1', 'Excellent', 'Excellent', 'Excellent', 'None', 'IGI', 'LG641207107', '6.85 × 6.81 × 4.62 mm', 'Lab Grown', 7900,
 'https://images.pexels.com/photos/7568017/pexels-photo-7568017.jpeg?auto=compress&cs=tinysrgb&w=900',
 'https://images.pexels.com/photos/5362404/pexels-photo-5362404.jpeg?auto=compress&cs=tinysrgb&w=900',
 'Princesse au lignes graphiques, couleur F, pureté VS1. Un choix épuré et contemporain.', 'available'),
('LD-MARQ-108', 'Diamant de laboratoire Marquise 2,71 ct D VVS2', 'marquise', 2.71, 'Colorless', NULL, 'Colorless', 'VVS2', 'Excellent', 'Excellent', 'Excellent', 'None', 'IGI', 'LG641208108', '11.05 × 5.61 × 3.52 mm', 'Lab Grown', 13600,
 'https://images.pexels.com/photos/5362404/pexels-photo-5362404.jpeg?auto=compress&cs=tinysrgb&w=900',
 'https://images.pexels.com/photos/7568017/pexels-photo-7568017.jpeg?auto=compress&cs=tinysrgb&w=900',
 'Marquise de couleur D et pureté VVS2, allure majestueuse et rétro. Une pierre rare dans cette qualité.', 'available')
ON CONFLICT (stock_id) DO NOTHING;
