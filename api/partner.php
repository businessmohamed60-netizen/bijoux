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
    foreach (['company' => 160, 'contact_name' => 120, 'email' => 190, 'phone' => 40, 'country' => 80, 'address' => 255, 'city' => 120] as $k => $max) {
        $v[$k] = mb_substr(trim((string)($body[$k] ?? '')), 0, $max);
        if ($v[$k] === '') json_response(['error' => 'invalid_fields'], 400);
    }
    if (!filter_var($v['email'], FILTER_VALIDATE_EMAIL)) json_response(['error' => 'invalid_email'], 400);
    $amount = max(0, min(100000000, (float)($body['investment'] ?? 0)));
    // Réponses du questionnaire : seules les clés prévues sont conservées
    $allowed = ['legal_status', 'registration_no', 'markets', 'zone', 'segments', 'monthly_volume', 'sales_points', 'team_size',
        'customer_base', 'channels', 'experience', 'level_4c', 'level_lab', 'level_cert', 'prior_trade', 'languages', 'financing', 'start_date', 'how_found'];
    $details = [];
    $src = is_array($body['details'] ?? null) ? $body['details'] : [];
    foreach ($allowed as $k) {
        if (!isset($src[$k])) continue;
        if (is_array($src[$k])) {
            $details[$k] = array_values(array_map(fn($x) => mb_substr(trim((string)$x), 0, 80), array_slice($src[$k], 0, 12)));
        } else {
            $details[$k] = mb_substr(trim((string)$src[$k]), 0, 500);
        }
    }
    $recent = fetch_one('SELECT COUNT(*) AS n FROM partner_requests WHERE email = ? AND created_at > NOW() - INTERVAL 1 HOUR', [$v['email']]);
    if ((int)$recent['n'] >= 3) json_response(['error' => 'too_many'], 429);
    execute('INSERT INTO partner_requests (company, contact_name, email, phone, country, address, city, investment, message, details) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [$v['company'], $v['contact_name'], $v['email'], $v['phone'], $v['country'], $v['address'], $v['city'], $amount,
         mb_substr((string)($body['message'] ?? ''), 0, 2000), json_encode($details, JSON_UNESCAPED_UNICODE)]);
    $lines = '';
    foreach ($details as $k => $val) $lines .= "- $k : " . (is_array($val) ? implode(', ', $val) : $val) . "\n";
    notify_contact('[Devenir marchand] ' . $v['company'] . ' (' . $v['country'] . ')',
        "Nouvelle demande de partenariat marchand\n\nSociété : {$v['company']}\nContact : {$v['contact_name']}\nE-mail : {$v['email']}\nTéléphone : {$v['phone']}\nAdresse : {$v['address']}, {$v['city']}, {$v['country']}\nBudget d'investissement : $amount\n\nQuestionnaire :\n$lines\nMessage :\n" . mb_substr((string)($body['message'] ?? ''), 0, 2000) . "\n", $v['email']);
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
