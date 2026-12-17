-- Formulaire marchand détaillé (à importer une seule fois, après migration_partners.sql)
ALTER TABLE partner_requests
  ADD COLUMN address VARCHAR(255) NOT NULL DEFAULT '' AFTER country,
  ADD COLUMN city VARCHAR(120) NOT NULL DEFAULT '' AFTER address,
  ADD COLUMN details MEDIUMTEXT NULL AFTER message;
