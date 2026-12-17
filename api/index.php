<?php
// ============================================================
// DIAM FERO — Passerelle API PHP/MySQL (pour hébergement cPanel)
// À téléverser dans public_html/api/ avec config.php
// ============================================================
require __DIR__ . '/config.php';
require_once __DIR__ . '/mail.php';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$method = $_SERVER['REQUEST_METHOD'];
$action = isset($_GET['action']) ? $_GET['action'] : '';
$body = json_decode(file_get_contents('php://input'), true);
if (!is_array($body)) $body = [];

$PUBLIC_ACTIONS = ['diamonds', 'diamond', 'login', 'me', 'signup', 'create_order', 'partner_tiers', 'partner_request', 'cms_pages', 'site_content', 'contact_send', 'newsletter_subscribe'];

try {
    if ($action !== 'signup' && !in_array($action, $PUBLIC_ACTIONS, true)) {
        // Toutes les actions d'écriture exigent une session admin
        $user = get_authenticated_user($mysqli);
        if (!$user || !is_admin((int)$user['id'])) {
            json_response(['error' => 'unauthorized'], 401);
        }
    }

    require __DIR__ . '/partner.php';
    require __DIR__ . '/home.php';

    switch ($action) {
        case 'diamonds':
            $order = isset($_GET['order']) ? $_GET['order'] : 'price_eur:asc';
            $allowed = ['price_eur' => ['asc', 'desc'], 'created_at' => ['asc', 'desc'], 'carat' => ['asc', 'desc']];
            [$col, $dir] = array_pad(explode(':', $order), 2, 'asc');
            if (!isset($allowed[$col]) || !in_array($dir, ['asc', 'desc'], true)) {
                json_response(['error' => 'invalid_order'], 400);
            }
            $rows = fetch_all("SELECT * FROM diamonds ORDER BY `$col` $dir");
            json_response(array_map('cast_diamond_row', $rows));
            break;

        case 'diamond':
            $stockId = isset($_GET['stock_id']) ? $_GET['stock_id'] : '';
            $row = fetch_one('SELECT * FROM diamonds WHERE stock_id = ?', [$stockId]);
            if (!$row) json_response(['error' => 'not_found'], 404);
            json_response(cast_diamond_row($row));
            break;

        case 'login':
            $email = trim(isset($body['email']) ? (string)$body['email'] : '');
            $password = isset($body['password']) ? (string)$body['password'] : '';
            if (!$email || !$password) json_response(['error' => 'missing_fields'], 400);
            $user = fetch_one('SELECT * FROM users WHERE email = ?', [strtolower($email)]);
            if (!$user || !password_verify($password, $user['password_hash'])) {
                json_response(['error' => 'invalid_credentials'], 401);
            }
            $token = bin2hex(random_bytes(32));
            $expires = date('Y-m-d H:i:s', time() + SESSION_TTL);
            execute('INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)', [$token, (int)$user['id'], $expires]);
            setcookie('df_session', $token, [
                'expires' => time() + SESSION_TTL,
                'path' => '/',
                'secure' => !empty($_SERVER['HTTPS']),
                'httponly' => true,
                'samesite' => 'Lax',
            ]);
            json_response(['id' => (int)$user['id'], 'email' => $user['email']]);
            break;

        case 'signup':
            $email = trim(isset($body['email']) ? (string)$body['email'] : '');
            $password = isset($body['password']) ? (string)$body['password'] : '';
            if (!$email || strlen($password) < 6) json_response(['error' => 'invalid_fields'], 400);
            if (!filter_var($email, FILTER_VALIDATE_EMAIL)) json_response(['error' => 'invalid_email'], 400);

            $count = fetch_one('SELECT COUNT(*) AS n FROM users');
            if ((int)$count['n'] > 0) {
                // Création de comptes fermée une fois l'administrateur en place
                json_response(['error' => 'signup_closed'], 403);
            }
            $hash = password_hash($password, PASSWORD_DEFAULT);
            execute('INSERT INTO users (email, password_hash) VALUES (?, ?)', [strtolower($email), $hash]);
            $userId = (int)$mysqli->insert_id;
            execute('INSERT INTO admin_users (user_id) VALUES (?)', [$userId]);
            json_response(['ok' => true], 201);
            break;

        case 'me':
            $user = get_authenticated_user($mysqli);
            if (!$user) json_response(['user' => null]);
            $isAdmin = is_admin((int)$user['id']);
            json_response(['user' => ['id' => (int)$user['id'], 'email' => $user['email']], 'is_admin' => $isAdmin]);
            break;

        case 'logout':
            $token = isset($_COOKIE['df_session']) ? $_COOKIE['df_session'] : '';
            if ($token) execute('DELETE FROM sessions WHERE token = ?', [$token]);
            setcookie('df_session', '', ['expires' => time() - 3600, 'path' => '/']);
            json_response(['ok' => true]);
            break;

        case 'create_diamond':
            require_admin($mysqli);
            $p = validate_diamond_payload($body);
            execute(
                'INSERT INTO diamonds (stock_id, name, shape, carat, color, overtone, intensity, clarity, cut, polish, symmetry, fluorescence, certificate_lab, certificate_number, measurements, origin, price_eur, image_url, image_url_2, description, status)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
                [$p['stock_id'], $p['name'], $p['shape'], $p['carat'], $p['color'], $p['overtone'], $p['intensity'], $p['clarity'], $p['cut'], $p['polish'], $p['symmetry'], $p['fluorescence'], $p['certificate_lab'], $p['certificate_number'], $p['measurements'], $p['origin'], $p['price_eur'], $p['image_url'], $p['image_url_2'], $p['description'], $p['status']]
            );
            execute('UPDATE diamonds SET badge=?, old_price_eur=? WHERE stock_id=?', [$p['badge'], $p['old_price_eur'], $p['stock_id']]);
            if (isset($body['images_360']) && is_array($body['images_360'])) execute('UPDATE diamonds SET images_360=? WHERE stock_id=?', [json_encode(array_slice($body['images_360'], 0, 72)), $p['stock_id']]);
            json_response(['ok' => true], 201);
            break;

        case 'update_diamond':
            require_admin($mysqli);
            $stockId = isset($body['stock_id_original']) ? (string)$body['stock_id_original'] : '';
            if (!$stockId) json_response(['error' => 'missing_stock_id'], 400);
            $p = validate_diamond_payload($body);
            execute(
                'UPDATE diamonds SET stock_id=?, name=?, shape=?, carat=?, color=?, overtone=?, intensity=?, clarity=?, cut=?, polish=?, symmetry=?, fluorescence=?, certificate_lab=?, certificate_number=?, measurements=?, origin=?, price_eur=?, image_url=?, image_url_2=?, description=?, status=? WHERE stock_id=?',
                [$p['stock_id'], $p['name'], $p['shape'], $p['carat'], $p['color'], $p['overtone'], $p['intensity'], $p['clarity'], $p['cut'], $p['polish'], $p['symmetry'], $p['fluorescence'], $p['certificate_lab'], $p['certificate_number'], $p['measurements'], $p['origin'], $p['price_eur'], $p['image_url'], $p['image_url_2'], $p['description'], $p['status'], $stockId]
            );
            execute('UPDATE diamonds SET badge=?, old_price_eur=? WHERE stock_id=?', [$p['badge'], $p['old_price_eur'], $p['stock_id']]);
            if (isset($body['images_360']) && is_array($body['images_360'])) execute('UPDATE diamonds SET images_360=? WHERE stock_id=?', [json_encode(array_slice($body['images_360'], 0, 72)), $p['stock_id']]);
            json_response(['ok' => true]);
            break;

        case 'cms_pages':
            $slug = isset($_GET['slug']) ? trim((string)$_GET['slug']) : '';
            if ($slug !== '') {
                $rows = fetch_all("SELECT id,title,slug,status,blocks,updated_at FROM site_pages WHERE slug=? AND status='published' LIMIT 1", [$slug]);
            } else {
                require_admin($mysqli);
                $rows = fetch_all('SELECT id,title,slug,status,blocks,updated_at FROM site_pages ORDER BY updated_at DESC');
            }
            foreach ($rows as &$page) {
                $page['id'] = (int)$page['id'];
                $page['blocks'] = json_decode($page['blocks'], true) ?: [];
            }
            unset($page);
            json_response($rows);
            break;

        case 'cms_save_page':
            require_admin($mysqli);
            $title = trim((string)($body['title'] ?? ''));
            $slug = trim((string)($body['slug'] ?? ''));
            $status = (string)($body['status'] ?? 'draft');
            $blocks = $body['blocks'] ?? null;
            if ($title === '' || !preg_match('/^[a-z0-9]+(?:-[a-z0-9]+)*$/', $slug) || !is_array($blocks) || !in_array($status, ['draft','published'], true)) {
                json_response(['error' => 'invalid_page'], 400);
            }
            $json = json_encode(array_slice($blocks, 0, 100), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
            $id = (int)($body['id'] ?? 0);
            if ($id > 0) {
                execute('UPDATE site_pages SET title=?, slug=?, status=?, blocks=? WHERE id=?', [$title, $slug, $status, $json, $id]);
            } else {
                execute('INSERT INTO site_pages (title,slug,status,blocks) VALUES (?,?,?,?)', [$title, $slug, $status, $json]);
                global $mysqli;
                $id = (int)$mysqli->insert_id;
            }
            json_response(['ok' => true, 'id' => $id]);
            break;

        case 'delete_diamond':
            require_admin($mysqli);
            $stockId = isset($body['stock_id']) ? (string)$body['stock_id'] : '';
            if (!$stockId) json_response(['error' => 'missing_stock_id'], 400);
            execute('DELETE FROM diamonds WHERE stock_id = ?', [$stockId]);
            json_response(['ok' => true]);
            break;

        default:
            require __DIR__ . '/shop.php';
    }
} catch (mysqli_sql_exception $e) {
    if ((int)$e->getCode() === 1062) {
        json_response(['error' => 'duplicate', 'message' => 'Cette référence ou ce numéro de certificat existe déjà.'], 409);
    }
    error_log('API error: ' . $e->getMessage());
    json_response(['error' => 'server_error'], 500);
}

function cast_diamond_row(array $row): array {
    $row['id'] = (int)$row['id'];
    $row['carat'] = (float)$row['carat'];
    $row['price_eur'] = (int)$row['price_eur'];
    if (isset($row['old_price_eur'])) $row['old_price_eur'] = (int)$row['old_price_eur'];
    $row['images_360'] = json_decode($row['images_360'] ?? '[]', true) ?: [];
    return $row;
}

function json_response(array $data, int $status = 200): void {
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function fetch_all(string $sql, array $params = []): array {
    $stmt = bind_execute($sql, $params);
    $result = $stmt->get_result();
    $rows = [];
    while ($row = $result->fetch_assoc()) $rows[] = $row;
    $stmt->close();
    return $rows;
}

function fetch_one(string $sql, array $params = []): ?array {
    $rows = fetch_all($sql, $params);
    return $rows ? $rows[0] : null;
}

function bind_execute(string $sql, array $params): mysqli_stmt {
    global $mysqli;
    $stmt = $mysqli->prepare($sql);
    if (!$stmt) throw new mysqli_sql_exception($mysqli->error);
    if ($params) {
        $types = '';
        foreach ($params as $p) {
            if (is_int($p)) $types .= 'i';
            elseif (is_float($p)) $types .= 'd';
            else $types .= 's';
        }
        $stmt->bind_param($types, ...$params);
    }
    $stmt->execute();
    return $stmt;
}

function execute(string $sql, array $params = []): void {
    $stmt = bind_execute($sql, $params);
    $stmt->close();
}

function get_authenticated_user(mysqli $mysqli): ?array {
    $token = isset($_COOKIE['df_session']) ? $_COOKIE['df_session'] : '';
    if (!$token) return null;
    $row = fetch_one(
        'SELECT u.id, u.email FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token = ? AND s.expires_at > NOW()',
        [$token]
    );
    return $row ?: null;
}

function is_admin(int $userId): bool {
    return (bool)fetch_one('SELECT user_id FROM admin_users WHERE user_id = ?', [$userId]);
}

function require_admin(mysqli $mysqli): array {
    $user = get_authenticated_user($mysqli);
    if (!$user || !is_admin((int)$user['id'])) {
        json_response(['error' => 'unauthorized'], 401);
    }
    return $user;
}

function validate_diamond_payload(array $body): array {
    $required = ['stock_id', 'name', 'shape', 'carat', 'color', 'intensity', 'clarity', 'cut', 'certificate_number', 'origin', 'price_eur', 'status'];
    foreach ($required as $field) {
        if (!isset($body[$field]) || $body[$field] === '' || $body[$field] === null) {
            json_response(['error' => 'missing_field', 'field' => $field], 400);
        }
    }
    $carat = filter_var($body['carat'], FILTER_VALIDATE_FLOAT);
    $price = filter_var($body['price_eur'], FILTER_VALIDATE_INT);
    if ($carat === false || $carat <= 0 || $carat > 100 || $price === false || $price <= 0 || $price > 10000000) {
        json_response(['error' => 'invalid_values'], 400);
    }
    $status = (string)$body['status'];
    if (!in_array($status, ['available', 'reserved', 'sold'], true)) {
        json_response(['error' => 'invalid_status'], 400);
    }
    $str = function (string $k, int $max = 255) use ($body): ?string {
        $v = isset($body[$k]) ? trim((string)$body[$k]) : '';
        if ($v === '') return null;
        if (mb_strlen($v) > $max) json_response(['error' => 'field_too_long', 'field' => $k], 400);
        return $v;
    };
    $badge = $str('badge', 16);
    if ($badge !== null && !in_array($badge, ['bestseller', 'new', 'last'], true)) $badge = null;
    $old = (int)($body['old_price_eur'] ?? 0);
    return [
        'badge' => $badge,
        'old_price_eur' => ($old > $price && $old <= 10000000) ? $old : null,
        'stock_id' => mb_substr((string)$body['stock_id'], 0, 64),
        'name' => mb_substr((string)$body['name'], 0, 255),
        'shape' => mb_substr((string)$body['shape'], 0, 32),
        'carat' => $carat,
        'color' => mb_substr((string)$body['color'], 0, 32),
        'overtone' => $str('overtone', 64),
        'intensity' => mb_substr((string)$body['intensity'], 0, 32),
        'clarity' => mb_substr((string)$body['clarity'], 0, 16),
        'cut' => mb_substr((string)$body['cut'], 0, 32),
        'polish' => mb_substr((string)($body['polish'] ?? 'Excellent'), 0, 32),
        'symmetry' => mb_substr((string)($body['symmetry'] ?? 'Excellent'), 0, 32),
        'fluorescence' => mb_substr((string)($body['fluorescence'] ?? 'None'), 0, 32),
        'certificate_lab' => mb_substr((string)($body['certificate_lab'] ?? 'IGI'), 0, 32),
        'certificate_number' => mb_substr((string)$body['certificate_number'], 0, 64),
        'measurements' => $str('measurements', 64),
        'origin' => mb_substr((string)$body['origin'], 0, 32),
        'price_eur' => $price,
        'image_url' => $str('image_url', 1000),
        'image_url_2' => $str('image_url_2', 1000),
        'description' => $str('description', 5000),
        'status' => $status,
    ];
}
