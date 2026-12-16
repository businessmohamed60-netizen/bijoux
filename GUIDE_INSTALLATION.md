# Guide d'installation — DIAM FERO sur cPanel avec MySQL

Ce guide explique comment installer votre boutique sur un hébergement cPanel avec une base de données MySQL.

## Comment le site fonctionne maintenant

- **Base de données MySQL** créée dans cPanel : elle stocke les diamants et le compte administrateur.
- **Passerelle PHP** (dossier `api/`) : petit programme qui fait le lien entre le site et MySQL. cPanel exécute PHP nativement, aucun réglage supplémentaire n'est nécessaire.
- **Fichiers du site** (dossier `dist` après compilation) : les pages, le design, le panier.

Le panier est mémorisé dans le navigateur du visiteur : aucune table MySQL n'est nécessaire pour lui.

---

## Étape 1 — Prérequis

- Un hébergement cPanel avec **PHP 8.0 ou plus récent** et **MySQL** (standard sur tous les hébergements mutualisés).
- Node.js 18+ sur votre ordinateur, uniquement pour préparer les fichiers (nodejs.org).
- Les identifiants cPanel fournis par votre hébergeur.

## Étape 2 — Créer la base de données MySQL dans cPanel

1. Dans cPanel, ouvrez **Assistant de base de données MySQL** (MySQL Database Wizard).
2. **Créer la base** : donnez un nom, par exemple `diamfero`. cPanel ajoute un préfixe (ex. `moncompte_diamfero`). Notez ce nom complet.
3. **Créer l'utilisateur** : choisissez un nom (ex. `moncompte_diamfero`) et un **mot de passe solide**. Notez-les.
4. **Permissions** : cochez **ALL PRIVILEGES** (tous les privilèges) pour cet utilisateur sur cette base.

## Étape 3 — Créer les tables et importer le catalogue

1. Dans cPanel, ouvrez **phpMyAdmin**.
2. Sélectionnez votre base dans la colonne de gauche.
3. Onglet **Importer** → choisissez le fichier `database/schema.sql` du projet → **Exécuter**. Les 4 tables sont créées.
4. Onglet **Importer** → choisissez `database/seed.sql` → **Exécuter**. Les 32 diamants du catalogue sont ajoutés.

## Étape 4 — Configurer la passerelle PHP

1. Ouvrez le fichier `api/config.php` du projet dans un éditeur de texte.
2. Remplacez les valeurs par celles notées à l'Étape 2 :

   ```php
   define('DB_NAME', 'moncompte_diamfero');
   define('DB_USER', 'moncompte_diamfero');
   define('DB_PASS', 'votre_mot_de_passe');
   ```

   (`DB_HOST` reste `localhost` dans la grande majorité des cas.)

## Étape 5 — Préparer et téléverser les fichiers du site

1. Sur votre ordinateur, dans le dossier du projet : `npm install` puis `npm run build`.
2. Un dossier `dist/` apparaît avec le site compilé.
3. Dans **cPanel → Gestionnaire de fichiers → public_html** :
   - Téléversez le **contenu** de `dist` (pas le dossier lui-même) : `index.html` doit être à la racine de `public_html`.
   - Créez un dossier `api` dans `public_html` et téléversez-y **les deux fichiers** `api/index.php` et `api/config.php`.
4. Vérifiez que `public_html` contient bien : `index.html`, le dossier `assets`, le dossier `api`, et le fichier `.htaccess` (étape suivante).

## Étape 6 — Activer la navigation entre les pages

Dans le **Gestionnaire de fichiers**, créez (ou complétez) un fichier nommé `.htaccess` à la racine de `public_html` :

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_URI} !^/api/
  RewriteRule . /index.html [L]
</IfModule>
```

Sans ce fichier, rafraîchir une page interne (fiche diamant, FAQ, etc.) afficherait une erreur 404.

## Étape 7 — Créer le compte administrateur

1. Sur le site, allez sur la page d'administration (`/admin`).
2. Cliquez sur **« Créer le premier compte administrateur »**, renseignez votre e-mail et un mot de passe (6 caractères minimum).
3. **Important** : dès que ce premier compte existe, la création de comptes est automatiquement fermée — personne d'autre ne pourra s'enregistrer. Ce compte a tous les droits sur le catalogue.

## Étape 8 — Activer le HTTPS (cadenas sécurisé)

1. cPanel → **SSL/TLS Status** → sélectionnez votre domaine → **Run AutoSSL** (certificat Let's Encrypt gratuit).
2. Visitez `https://votre-domaine.com` : le cadenas doit apparaître. La connexion administrateur envoie un cookie sécurisé qui exige HTTPS.

## Étape 9 — Vérifier le site

- La page d'accueil et les 32 diamants s'affichent dans la Collection.
- Une fiche diamant s'ouvre, y compris après un rafraîchissement de la page (test du `.htaccess`).
- Le panier s'ouvre et se remplit.
- Connectez-vous sur `/admin` : le catalogue se charge, vous pouvez ajouter, modifier et supprimer un diamant.

## Mise à jour du site (plus tard)

1. `npm run build` sur votre ordinateur.
2. Remplacez dans `public_html` : les fichiers de `dist` (sauf `api/` et `.htaccess` qu'on ne touche pas).
3. La passerelle `api/` ne change que si vous modifiez ces fichiers dans le projet.

## Dépannage rapide

| Problème | Cause probable | Solution |
|---|---|---|
| Page blanche | `index.html` dans un sous-dossier | Le contenu de `dist` doit être à la racine de `public_html` |
| Catalogue vide, message d'erreur | Passerelle PHP injoignable ou base mal configurée | Vérifiez `api/config.php` (Étape 4) et que `api/index.php` est téléversé |
| Erreur « db_connect_failed » | Identifiants MySQL incorrects | Revérifiez le nom de base, l'utilisateur et le mot de passe (Étapes 2 et 4) |
| Erreur 404 en rafraîchissant une page | `.htaccess` absent ou incomplet | Voir Étape 6 |
| « La création de compte est fermée » | Un compte administrateur existe déjà | Comportement voulu : il n'y a qu'un compte admin |
| Avertissement « non sécurisé » | HTTPS non activé | Étape 8 |


## Éditeur visuel du site (CMS)

L'espace `/admin` > **Éditeur visuel du site** permet de personnaliser les pages principales avec un éditeur de blocs gratuit intégré (aucun abonnement à un constructeur externe).

- Choisissez une page existante (Accueil, Collection, Philosophie, Guide, Journal, Créer votre bijou, FAQ, Contact ou Devenir marchand).
- Le bloc vert **Contenu actuel du site** conserve le contenu d'origine et ses fonctionnalités (catalogue, formulaires, etc.). Il peut être déplacé ou supprimé.
- Faites glisser un bloc depuis la colonne de gauche vers l'aperçu, ou cliquez dessus pour l'ajouter. Les blocs existants se déplacent à la souris ; les flèches permettent aussi de les réordonner.
- Sélectionnez un bloc pour modifier son titre, son texte, ses images, ses liens, ses couleurs et ses cartes.
- Enregistrez en brouillon, prévisualisez, puis publiez pour remplacer la page en ligne.
- Pour garder le contenu original, conservez le bloc **Contenu actuel du site**. Si vous le supprimez, la page est reconstruite avec les blocs CMS que vous avez créés.

La migration `database/migration_cms.sql` doit être importée une seule fois après `database/schema.sql` si la table `site_pages` n'existe pas encore. Les pages personnalisées sont enregistrées dans `site_pages`.
