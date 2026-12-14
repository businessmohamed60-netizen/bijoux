-- ============================================================
-- DIAM FERO — Schéma MySQL (à importer dans phpMyAdmin)
-- Créez d'abord une base dans cPanel (Base de données MySQL),
-- notez le nom complet, l'utilisateur et le mot de passe, puis
-- importez ce fichier, puis seed.sql.
-- ============================================================

SET NAMES utf8mb4;

-- Catalogue des diamants
CREATE TABLE IF NOT EXISTS diamonds (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  stock_id VARCHAR(64) NOT NULL UNIQUE,
  name VARCHAR(255) NOT NULL,
  name_en VARCHAR(255) DEFAULT NULL,
  shape VARCHAR(32) NOT NULL,
  carat DECIMAL(5,2) NOT NULL,
  color VARCHAR(32) NOT NULL,
  overtone VARCHAR(64) DEFAULT NULL,
  intensity VARCHAR(32) NOT NULL,
  clarity VARCHAR(16) NOT NULL,
  cut VARCHAR(32) NOT NULL,
  polish VARCHAR(32) NOT NULL DEFAULT 'Excellent',
  symmetry VARCHAR(32) NOT NULL DEFAULT 'Excellent',
  fluorescence VARCHAR(32) NOT NULL DEFAULT 'None',
  certificate_lab VARCHAR(32) NOT NULL DEFAULT 'IGI',
  certificate_number VARCHAR(64) NOT NULL UNIQUE,
  measurements VARCHAR(64) DEFAULT NULL,
  origin VARCHAR(32) NOT NULL DEFAULT 'Lab Grown',
  price_eur INT UNSIGNED NOT NULL,
  image_url TEXT DEFAULT NULL,
  image_url_2 TEXT DEFAULT NULL,
  description TEXT DEFAULT NULL,
  description_en TEXT DEFAULT NULL,
  status VARCHAR(16) NOT NULL DEFAULT 'available',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_price (price_eur),
  INDEX idx_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Comptes (administrateurs uniquement en pratique)
CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(190) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Rôles administrateur (le premier compte créé devient admin automatiquement)
CREATE TABLE IF NOT EXISTS admin_users (
  user_id INT UNSIGNED NOT NULL PRIMARY KEY,
  CONSTRAINT fk_admin_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Sessions de connexion (jetons)
CREATE TABLE IF NOT EXISTS sessions (
  token VARCHAR(64) NOT NULL PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  CONSTRAINT fk_session_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
