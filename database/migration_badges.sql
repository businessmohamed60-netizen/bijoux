-- À importer UNE fois dans phpMyAdmin
ALTER TABLE diamonds
  ADD COLUMN badge VARCHAR(16) DEFAULT NULL,
  ADD COLUMN old_price_eur INT UNSIGNED DEFAULT NULL;
