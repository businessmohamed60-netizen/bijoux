CREATE TABLE IF NOT EXISTS partner_requests (
  id INT AUTO_INCREMENT PRIMARY KEY, company VARCHAR(160) NOT NULL, contact_name VARCHAR(120) NOT NULL,
  email VARCHAR(190) NOT NULL, phone VARCHAR(40) NOT NULL, country VARCHAR(80) NOT NULL,
  investment DECIMAL(12,2) NOT NULL, message TEXT,
  status ENUM('new','review','approved','rejected') NOT NULL DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) DEFAULT CHARSET=utf8mb4;
CREATE TABLE IF NOT EXISTS discount_tiers (
  id INT PRIMARY KEY, name VARCHAR(40) NOT NULL, min_amount DECIMAL(12,2) NOT NULL, discount_pct DECIMAL(5,2) NOT NULL
) DEFAULT CHARSET=utf8mb4;
INSERT IGNORE INTO discount_tiers VALUES (1,'Argent',2000,8),(2,'Or',10000,15),(3,'Platine',30000,22);
