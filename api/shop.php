<?php
// Commandes et téléversement. Inclus par index.php (les droits admin y sont déjà vérifiés).
if (!isset($mysqli)) exit;

if ($action === 'create_order') {
    $name = trim((string)($body['full_name'] ?? ''));
    $email = strtolower(trim((string)($body['email'] ?? '')));
    $ref = (string)($body['reference'] ?? '');
    $ids = array_unique(array_map('strval', array_column((array)($body['items'] ?? []), 'stock_id')));
    if (!$name || !filter_var($email, FILTER_VALIDATE_EMAIL) || !preg_match('/^DV-[A-Z0-9]{6}$/', $ref) || !$ids || count($ids) > 20) json_response(['error' => 'invalid_fields'], 400);
    $n = fetch_one('SELECT COUNT(*) AS n FROM orders WHERE email=? AND created_at > NOW() - INTERVAL 1 HOUR', [$email]);
    if ($n['n'] >= 5) json_response(['error' => 'too_many'], 429);
    $items = []; $total = 0;
    foreach ($ids as $id) { // les prix viennent toujours de la base, jamais du navigateur
        $d = fetch_one("SELECT stock_id,name,carat,price_eur FROM diamonds WHERE stock_id=? AND status='available'", [$id]);
        if (!$d) json_response(['error' => 'unavailable'], 409);
        $d['carat'] = (float)$d['carat']; $d['price_eur'] = (int)$d['price_eur'];
        $items[] = $d; $total += $d['price_eur'];
    }
    execute('INSERT INTO orders (reference,full_name,email,phone,message,items,total_eur) VALUES (?,?,?,?,?,?,?)',
        [$ref, mb_substr($name, 0, 120), $email, mb_substr((string)($body['phone'] ?? ''), 0, 40), mb_substr((string)($body['message'] ?? ''), 0, 2000), json_encode($items, JSON_UNESCAPED_UNICODE), $total]);
    notify_contact("[Commande] $ref — $total USD", "Nouvelle demande de commande $ref\n\nClient : $name\nE-mail : $email\nTéléphone : " . (string)($body['phone'] ?? '') . "\nTotal : $total USD\n\nMessage :\n" . (string)($body['message'] ?? '') . "\n", $email);
    json_response(['ok' => true], 201);
}

if ($action === 'orders') {
    $rows = fetch_all('SELECT * FROM orders ORDER BY created_at DESC, id DESC');
    foreach ($rows as &$r) { $r['id'] = (int)$r['id']; $r['total_eur'] = (int)$r['total_eur']; $r['items'] = json_decode($r['items'], true); }
    json_response($rows);
}

if ($action === 'update_order') {
    $id = (int)($body['id'] ?? 0);
    $status = (string)($body['status'] ?? '');
    $stone = ['new' => 'available', 'confirmed' => 'reserved', 'paid' => 'sold', 'shipped' => 'sold', 'delivered' => 'sold', 'cancelled' => 'available'];
    $mysqli->begin_transaction();
    $o = fetch_one('SELECT items FROM orders WHERE id=? FOR UPDATE', [$id]);
    if (!$o || !isset($stone[$status])) { $mysqli->rollback(); json_response(['error' => 'invalid'], 400); }
    foreach (json_decode($o['items'], true) as $it) {
        $d = fetch_one('SELECT status,held_order_id FROM diamonds WHERE stock_id=? FOR UPDATE', [$it['stock_id']]);
        $mine = $d && (int)$d['held_order_id'] === $id;
        if ($stone[$status] === 'available') {
            if ($mine) execute("UPDATE diamonds SET status='available', held_order_id=NULL WHERE stock_id=?", [$it['stock_id']]);
        } elseif ($d && ($mine || $d['status'] === 'available')) {
            execute('UPDATE diamonds SET status=?, held_order_id=? WHERE stock_id=?', [$stone[$status], $id, $it['stock_id']]);
        } else { $mysqli->rollback(); json_response(['error' => 'stone_taken'], 409); }
    }
    execute('UPDATE orders SET status=?, note=? WHERE id=?', [$status, mb_substr((string)($body['note'] ?? ''), 0, 2000), $id]);
    $mysqli->commit();
    json_response(['ok' => true]);
}

if ($action === 'upload') {
    $f = $_FILES['file'] ?? null;
    if (!$f || $f['error'] !== UPLOAD_ERR_OK || $f['size'] > 2000000) json_response(['error' => 'invalid_file'], 400);
    $ext = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp'][mime_content_type($f['tmp_name'])] ?? null;
    if (!$ext) json_response(['error' => 'invalid_type'], 400);
    $dir = __DIR__ . '/../uploads';
    if (!is_dir($dir)) mkdir($dir, 0755, true);
    $file = bin2hex(random_bytes(12)) . ".$ext";
    if (!move_uploaded_file($f['tmp_name'], "$dir/$file")) json_response(['error' => 'write_failed'], 500);
    json_response(['url' => "/uploads/$file"]);
}
json_response(['error' => 'unknown_action'], 404);
