<?php
// Fiches diamant : balises lisibles par les moteurs et les réseaux sociaux sans JavaScript
require __DIR__ . '/api/config.php';
header('Content-Type: text/html; charset=utf-8');
$html = file_get_contents(__DIR__ . '/index.html');
$id = (string)($_GET['id'] ?? '');
$stmt = $mysqli->prepare('SELECT * FROM diamonds WHERE stock_id = ?');
$stmt->bind_param('s', $id);
$stmt->execute();
$d = $stmt->get_result()->fetch_assoc();
if (!$d) {
    http_response_code(404);
    echo str_replace('</head>', '<meta name="robots" content="noindex"></head>', $html);
    exit;
}
$host = preg_replace('/[^a-z0-9.\-]/i', '', $_SERVER['HTTP_HOST'] ?? '');
$url = 'https://' . $host . '/diamond/' . rawurlencode($d['stock_id']);
$e = fn($v) => htmlspecialchars((string)$v, ENT_QUOTES, 'UTF-8');
$title = $e($d['name']) . " | DIAM'VERO";
$desc = $e(mb_substr($d['description'] ?: $d['name'], 0, 155));
$ld = [
    '@context' => 'https://schema.org', '@type' => 'Product',
    'name' => $d['name'], 'sku' => $d['stock_id'], 'description' => $d['description'],
    'image' => $d['image_url'], 'brand' => ['@type' => 'Brand', 'name' => "DIAM'VERO"],
    'offers' => ['@type' => 'Offer', 'url' => $url, 'priceCurrency' => 'EUR', 'price' => (int)$d['price_eur'],
        'availability' => 'https://schema.org/' . ($d['status'] === 'available' ? 'InStock' : 'OutOfStock')],
];
$meta = '<title>' . $title . '</title><meta name="description" content="' . $desc . '">'
    . '<link rel="canonical" href="' . $e($url) . '">'
    . '<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:site_name" content="DIAM’VERO"><meta property="og:url" content="' . $e($url) . '"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="' . $title . '"><meta name="twitter:description" content="' . $desc . '"><meta name="twitter:image" content="' . $e($d['image_url']) . '"><meta property="og:type" content="product"><meta property="og:title" content="' . $title . '">'
    . '<meta property="og:description" content="' . $desc . '"><meta property="og:image" content="' . $e($d['image_url']) . '">'
    . '<script type="application/ld+json">' . json_encode($ld, JSON_HEX_TAG | JSON_UNESCAPED_UNICODE) . '</script>';
$html = preg_replace('#<title>.*?</title>|<meta name="description"[^>]*>|<meta (property="og:[a-z:_]+"|name="(twitter:[a-z]+|robots)")[^>]*>#s', '', $html);
$parts = explode('</head>', $html, 2);
echo $parts[0] . $meta . '</head>' . $parts[1];
