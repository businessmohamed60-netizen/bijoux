<?php
// Contenu éditable de l'accueil, messages de contact, newsletter.
// Inclus par index.php : les actions non listées dans $PUBLIC_ACTIONS exigent déjà un administrateur.

$HOME_KEYS = ['home.announcements', 'home.journal', 'home.faq', 'home.cities'];

if ($action === 'site_content') {
    $out = [];
    foreach (fetch_all('SELECT content_key, content FROM site_content') as $r) {
        $v = json_decode($r['content'], true);
        if ($v !== null) $out[$r['content_key']] = $v;
    }
    json_response($out); // {} vide = [] : le front traite les deux pareil
}
if ($action === 'site_content_save' && $method === 'POST') {
    $key = (string)($body['key'] ?? '');
    if (!in_array($key, $HOME_KEYS, true) || !array_key_exists('content', $body)) json_response(['error' => 'invalid_fields'], 400);
    if (!is_array($body['content'])) json_response(['error' => 'invalid_fields'], 400);
    $json = json_encode(array_slice($body['content'], 0, 100), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    if (strlen($json) > 400000) json_response(['error' => 'too_large'], 413);
    execute('INSERT INTO site_content (content_key, content) VALUES (?, ?) ON DUPLICATE KEY UPDATE content = VALUES(content)', [$key, $json]);
    json_response(['ok' => true]);
}
if ($action === 'site_content_reset' && $method === 'POST') {
    $key = (string)($body['key'] ?? '');
    if (!in_array($key, $HOME_KEYS, true)) json_response(['error' => 'invalid_fields'], 400);
    execute('DELETE FROM site_content WHERE content_key = ?', [$key]);
    json_response(['ok' => true]);
}

if ($action === 'contact_send' && $method === 'POST') {
    if (!empty($body['website'])) json_response(['ok' => true]); // piège anti-robot
    $source = ($body['source'] ?? 'form') === 'advisor' ? 'advisor' : 'form';
    $name = mb_substr(trim((string)($body['name'] ?? '')), 0, 120);
    $email = mb_substr(trim((string)($body['email'] ?? '')), 0, 190);
    $subject = mb_substr(trim((string)($body['subject'] ?? '')), 0, 160);
    $message = mb_substr(trim((string)($body['message'] ?? '')), 0, 3000);
    if ($name === '' || $message === '') json_response(['error' => 'invalid_fields'], 400);
    if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) json_response(['error' => 'invalid_email'], 400);
    if ($source === 'form' && $email === '') json_response(['error' => 'invalid_email'], 400);
    // Limite simple : 20 messages par heure pour la même signature nom+e-mail
    $recent = fetch_one('SELECT COUNT(*) AS n FROM contact_messages WHERE name = ? AND email = ? AND created_at > NOW() - INTERVAL 1 HOUR', [$name, $email]);
    if ((int)$recent['n'] >= 20) json_response(['error' => 'too_many'], 429);
    execute('INSERT INTO contact_messages (source, name, email, subject, message) VALUES (?, ?, ?, ?, ?)', [$source, $name, $email, $subject, $message]);
    notify_contact(($source === 'advisor' ? '[Chat conseiller] ' : '[Contact] ') . ($subject ?: 'Nouveau message'),
        "Nouveau message depuis diamvero.com\n\nNom : $name\nE-mail : " . ($email ?: '(non renseigné)') . "\nSujet : $subject\nOrigine : " . ($source === 'advisor' ? 'chat conseiller' : 'formulaire de contact') . "\n\n$message\n", $email);
    json_response(['ok' => true], 201);
}
if ($action === 'contact_list') {
    json_response(fetch_all('SELECT id, source, name, email, subject, message, status, created_at FROM contact_messages ORDER BY created_at DESC LIMIT 300'));
}
if ($action === 'contact_status' && $method === 'POST') {
    if (!in_array($body['status'] ?? '', ['new', 'read', 'done'], true)) json_response(['error' => 'invalid_fields'], 400);
    execute('UPDATE contact_messages SET status = ? WHERE id = ?', [$body['status'], (int)($body['id'] ?? 0)]);
    json_response(['ok' => true]);
}

if ($action === 'newsletter_subscribe' && $method === 'POST') {
    if (!empty($body['website'])) json_response(['ok' => true]);
    $email = strtolower(mb_substr(trim((string)($body['email'] ?? '')), 0, 190));
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) json_response(['error' => 'invalid_email'], 400);
    execute('INSERT IGNORE INTO newsletter_subscribers (email) VALUES (?)', [$email]);
    json_response(['ok' => true], 201);
}
if ($action === 'newsletter_list') {
    json_response(fetch_all('SELECT id, email, created_at FROM newsletter_subscribers ORDER BY created_at DESC LIMIT 1000'));
}
