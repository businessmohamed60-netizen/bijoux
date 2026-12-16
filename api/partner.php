<?php
// Programme marchands. Inclus par index.php (les actions non publiques exigent déjà un admin).
if ($action === 'partner_tiers') {
    $rows = fetch_all('SELECT * FROM discount_tiers ORDER BY min_amount');
    json_response(array_map(fn($r) => ['id' => (string)$r['id'], 'name' => $r['name'], 'min_amount' => (float)$r['min_amount'],
        'discount_pct' => (float)$r['discount_pct'], 'active' => true, 'sort' => (int)$r['id']], $rows));
}
if ($action === 'partner_request' && $method === 'POST') {
    if (!empty($body['website'])) json_response(['ok' => true]); // piège anti-robot
    $v = [];
    foreach (['company' => 160, 'contact_name' => 120, 'email' => 190, 'phone' => 40, 'country' => 80] as $k => $max) {
        $v[$k] = mb_substr(trim((string)($body[$k] ?? '')), 0, $max);
        if ($v[$k] === '') json_response(['error' => 'invalid_fields'], 400);
    }
    if (!filter_var($v['email'], FILTER_VALIDATE_EMAIL)) json_response(['error' => 'invalid_email'], 400);
    $amount = max(0, min(100000000, (float)($body['investment'] ?? 0)));
    $recent = fetch_one('SELECT COUNT(*) AS n FROM partner_requests WHERE email = ? AND created_at > NOW() - INTERVAL 1 HOUR', [$v['email']]);
    if ((int)$recent['n'] >= 3) json_response(['error' => 'too_many'], 429);
    execute('INSERT INTO partner_requests (company, contact_name, email, phone, country, investment, message) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [...array_values($v), $amount, mb_substr((string)($body['message'] ?? ''), 0, 2000)]);
    json_response(['ok' => true], 201);
}
if ($action === 'partner_list') json_response(fetch_all('SELECT * FROM partner_requests ORDER BY created_at DESC LIMIT 500'));
if ($action === 'partner_status' && $method === 'POST') {
    if (!in_array($body['status'] ?? '', ['new', 'review', 'approved', 'rejected'], true)) json_response(['error' => 'invalid_fields'], 400);
    execute('UPDATE partner_requests SET status = ? WHERE id = ?', [$body['status'], (int)($body['id'] ?? 0)]);
    json_response(['ok' => true]);
}
if ($action === 'partner_tier_save' && $method === 'POST') {
    $min = (float)($body['min_amount'] ?? -1); $pct = (float)($body['discount_pct'] ?? -1);
    if ($min < 0 || $pct < 0 || $pct > 90) json_response(['error' => 'invalid_fields'], 400);
    execute('UPDATE discount_tiers SET min_amount = ?, discount_pct = ? WHERE id = ?', [$min, $pct, (int)($body['id'] ?? 0)]);
    json_response(['ok' => true]);
}
