# Éditeur visuel Diamvero

L'administration contient désormais un onglet **Éditeur de pages**. L'éditeur est développé directement dans le projet avec les API natives du navigateur : aucun abonnement, aucune licence, aucune dépendance commerciale et aucun service externe ne sont nécessaires.

## Fonctions
- Création de pages personnalisées avec URL (`/page/nom-de-page`).
- Blocs Bannière, Texte, Image, Bouton et Espace.
- Réorganisation des blocs par glisser-déposer ou avec les flèches.
- Réglages du titre, texte, URL d'image, lien, alignement, hauteur et couleur de bannière.
- Prévisualisation bureau/mobile, brouillon et publication.
- Sauvegarde MySQL côté serveur, protégée par la session administrateur.
- En mode développement Vite, sauvegarde locale dans le navigateur pour tester l'éditeur sans PHP.

## Installation en production
1. Sauvegarder la base de données et les fichiers actuels.
2. Importer `database/migration_cms.sql` dans la base MySQL du site.
3. Déployer les fichiers du projet, notamment `src/pages/AdminCms.tsx`, `src/pages/AdminPage.tsx`, `src/App.tsx` et `api/index.php`.
4. Compiler le front-end avec `npm install` puis `npm run build`.
5. Ouvrir `/admin`, se connecter avec le compte administrateur, puis choisir **Éditeur de pages**.
6. Créer une page, enregistrer, puis publier. La page sera accessible à `/page/slug`.

## Limite actuelle
L'éditeur crée et gère des pages CMS indépendantes. Les pages historiques codées directement en React (accueil, collection, philosophie, etc.) ne sont pas encore converties en blocs modifiables par cet éditeur. Les commandes, le catalogue et les autres écrans administratifs restent inchangés.
