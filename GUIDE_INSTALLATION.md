<?php
// ============================================================
// Configuration de la base de données — à adapter à cPanel
// Les valeurs exactes vous sont fournies par cPanel quand vous
// créez la base MySQL (voir GUIDE_INSTALLATION.md).
// ============================================================

define('DB_HOST', 'localhost');
define('DB_NAME', 'cpaneluser_diamfero');   // remplacez par le nom réel
define('DB_USER', 'cpaneluser_diamfero');   // remplacez par l'utilisateur réel
define('DB_PASS', 'MOT_DE_PASSE_A_CHANGER');

define('SESSION_TTL', 60 * 60 * 24 * 7); // 7 jours

mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

try {
    $mysqli = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME, null, null, MYSQLI_CLIENT_UTF8MB4);
    $mysqli->set_charset('utf8mb4');
} catch (mysqli_sql_exception $e) {
    http_response_code(500);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['error' => 'db_connect_failed']);
    exit;
}
