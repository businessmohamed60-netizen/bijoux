<?php
$host = preg_replace('/[^a-z0-9.\-]/i', '', $_SERVER['HTTP_HOST'] ?? '');
$base = 'https://' . $host;
if (isset($_GET['robots'])) {
    header('Content-Type: text/plain; charset=utf-8');
    echo "User-agent: *\nDisallow: /admin\nSitemap: $base/sitemap.xml\n";
    exit;
}
require __DIR__ . '/api/config.php';
header('Content-Type: application/xml; charset=utf-8');
$urls = ['/', '/collection', '/creer-votre-bijou', '/guide', '/journal', '/philosophie', '/faq', '/contact'];
foreach ($mysqli->query("SELECT stock_id FROM diamonds WHERE status <> 'sold'") as $r) {
    $urls[] = '/diamond/' . rawurlencode($r['stock_id']);
}
echo '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';
foreach ($urls as $u) echo '<url><loc>' . $base . $u . '</loc></url>';
echo '</urlset>';
