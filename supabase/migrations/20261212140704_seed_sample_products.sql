/*
# Seed sample jewelry products

1. Modified Tables
- `products`: inserts 8 sample pieces (rings, necklaces, earrings, bracelets)
  using public Pexels photos. Only runs if the table is empty, so it is safe
  to re-run and never duplicates or overwrites admin-created products.

2. Security
- No changes: RLS policies from earlier migrations apply unchanged.
*/

INSERT INTO products (name, category, shape, carat, metal, price, description, image_url, certified, stock, featured)
SELECT * FROM (VALUES
  ('Solitaire Éclat Royal', 'bague', 'Brillant', 1.50, 'Or blanc', 4890.00,
   'Solitaire intemporel serti d''un diamant brillant de 1,50 carat, éclat exceptionnel sur une monture en or blanc 18 carats.',
   'https://images.pexels.com/photos/11504786/pexels-photo-11504786.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', true, 1, true),
  ('Bague Poire Nuit d''Orient', 'bague', 'Poire', 2.10, 'Platine', 7450.00,
   'Un diamant taille poire de 2,10 carats serti sur platine massif. Une pièce rare au caractère affirmé.',
   'https://images.pexels.com/photos/31459470/pexels-photo-31459470.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', true, 1, true),
  ('Bague Rosée dorée', 'bague', 'Ovale', 0.90, 'Or rose', 2190.00,
   'Diamant ovale délicatement posé sur un anneau en or rose 18 carats. Élégance douce au quotidien.',
   'https://images.pexels.com/photos/10475789/pexels-photo-10475789.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', false, 3, false),
  ('Collier Chaîne d''Or', 'collier', NULL, NULL, 'Or jaune', 1290.00,
   'Collier en or jaune 18 carats à maillons fins, porté en ligne avec un pendentif discret. Un classique du vestiaire.',
   'https://images.pexels.com/photos/17059617/pexels-photo-17059617.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', false, 5, true),
  ('Parure Feuille d''Or', 'collier', NULL, NULL, 'Or jaune', 1890.00,
   'Ensemble collier, bracelet et boucles d''oreilles inspiré des feuilles de ginkgo, en or jaune travaillé à la main.',
   'https://images.pexels.com/photos/29503018/pexels-photo-29503018.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', false, 2, false),
  ('Boucles Émeraude Impériale', 'boucles', 'Émeraude', 3.20, 'Or blanc', 5690.00,
   'Paire de boucles d''oreilles serties d''émeraudes naturelles encadrées de diamants. Un éclat profond et envoûtant.',
   'https://images.pexels.com/photos/7258925/pexels-photo-7258925.png?auto=compress&cs=tinysrgb&h=650&w=940', true, 1, true),
  ('Boucles Créoles Diamant', 'boucles', 'Brillant', 1.10, 'Or blanc', 2790.00,
   'Créoles serties de diamants ronds sur toute la longueur. Lumière garantie à chaque mouvement.',
   'https://images.pexels.com/photos/20943476/pexels-photo-20943476.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', true, 4, false),
  ('Bracelet Rivière Étoilée', 'bracelet', 'Brillant', 2.80, 'Or blanc', 6290.00,
   'Bracelet rivière pavé de diamants brillants sur or blanc. Une pluie d''étoiles autour du poignet.',
   'https://images.pexels.com/photos/8306528/pexels-photo-8306528.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', true, 1, true)
) AS seed(name, category, shape, carat, metal, price, description, image_url, certified, stock, featured)
WHERE NOT EXISTS (SELECT 1 FROM products);
