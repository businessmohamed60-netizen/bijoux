<?php
$host = preg_replace('/[^a-z0-9.\-]/i', '', $_SERVER['HTTP_HOST'] ?? '');
$base = 'https://' . $host;
if (isset($_GET['robots'])) {
    header('Content-Type: text/plain; charset=utf-8');
    echo "User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /commander\nDisallow: /api/\nSitemap: $base/sitemap.xml\n";
    exit;
}
require __DIR__ . '/api/config.php';
header('Content-Type: application/xml; charset=utf-8');
$today = date('Y-m-d');
$pages = [
    '/' => ['1.0', 'weekly'], '/collection' => ['0.9', 'daily'], '/creer-votre-bijou' => ['0.8', 'monthly'], '/studio' => ['0.8', 'monthly'],
    '/guide' => ['0.7', 'monthly'], '/journal' => ['0.6', 'weekly'], '/philosophie' => ['0.5', 'yearly'],
    '/devenir-marchand' => ['0.7', 'monthly'], '/faq' => ['0.6', 'monthly'], '/contact' => ['0.5', 'yearly'],
];
$out = '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">';
foreach ($pages as $u => [$prio, $freq]) {
    $out .= '<url><loc>' . $base . $u . '</loc><lastmod>' . $today . '</lastmod><changefreq>' . $freq . '</changefreq><priority>' . $prio . '</priority></url>';
}
foreach ($mysqli->query("SELECT stock_id, image_url FROM diamonds WHERE status <> 'sold'") as $r) {
    $out .= '<url><loc>' . $base . '/diamond/' . rawurlencode($r['stock_id']) . '</loc><changefreq>weekly</changefreq><priority>0.7</priority>';
    if (!empty($r['image_url'])) {
        $img = preg_match('#^https?://#i', $r['image_url']) ? $r['image_url'] : $base . '/' . ltrim($r['image_url'], '/');
        $out .= '<image:image><image:loc>' . htmlspecialchars($img, ENT_XML1, 'UTF-8') . '</image:loc></image:image>';
    }
    $out .= '</url>';
}
echo $out . '</urlset>';
