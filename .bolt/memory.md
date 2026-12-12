# Project memory

## Product intent & audience

- E-commerce de diamants de couleur Fancy (Lab Grown / Naturels), inspiré fonctionnellement du site du distributeur exquisitelabdiamonds.com — sans copier logo, images ni marque.
- Marque fictive actuelle : « Maison Lumière » (à personnaliser par le client, ainsi que coordonnées et prix).
- Audience : acheteurs de pierres de haute qualité (carats 2–10), recherche par caractéristiques techniques précises.

## Brand personality & voice

- Luxe joaillier haut de gamme : ton élégant, expertise, confiance.
- Contenu français avec libellés techniques anglais du secteur (Lab Grown, Fancy, overtones).
- Nom de marque et coordonnées (email, téléphone, adresse) sont des placeholders à remplacer.

## Visual design & UX direction

- Esthétique luxe : police serif élégante ajoutée pour les titres, palette sobre et raffinée.
- Lucide React pour les icônes (dont logo) ; photos libres de droits uniquement.
- Pages : accueil (bannière, bandeau de réassurance : certificat, expertise, livraison offerte UE, 14 jours retour ; collections par couleur ; newsletter), collection, détail, FAQ (3 sections), contact.
- Catalogue : onglets Lab Grown/Naturels, filtres carats (2–10), formes (coussin, ronde, ovale, poire…), couleurs fancy avec pastilles, overtones, tri prix/carat. État des filtres reflété dans l'URL (query params), comme le site de référence.
- Fiche produit : galerie photos, tableau de caractéristiques (carat, pureté, taille, polissage, symétrie, mesures, certificat IGI avec numéro), CTA « Ajouter à ma sélection ».
- Panier : tiroir coulissant persistant (localStorage), orienté demande de devis plutôt que paiement direct.

## Decisions, constraints & rationale

- Stack : Vite + React + Tailwind, routeur ajouté, alias `@/` (voir `.bolt/prompt` pour les instructions globales).
- Données du catalogue (24 diamants) stockées dans Supabase : schéma + seed via migration SQL.
- Contenu et images originaux (libres de droits) : impératif légal de non-copie du distributeur.
- Chemin de données : contexte React (panier) + hooks dédiés pour Supabase.
- Build TypeScript vérifié, passes.

## Open questions & assumptions

- Nom définitif de la marque, coordonnées, prix réels et visuels propriétaires restent à fournir.
- Hypothèse : pas de paiement en ligne pour l'instant — sélection avec demande de devis ; à confirmer.
- Authentification non requise à ce stade ; sécuriser les clés Supabase via variables d'environnement si de nouvelles intégrations arrivent.
- Version bilingue (FR/EN) évoquée par l'URL du distributeur — pas encore implémentée, à confirmer.