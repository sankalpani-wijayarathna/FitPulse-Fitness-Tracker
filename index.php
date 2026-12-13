<?php
require __DIR__ . '/db.php';
$in = json_decode(file_get_contents('php://input'), true) ?: [];
$a = $_GET['a'] ?? '';
$uid = $_SESSION['uid'] ?? null;
$g = fn($k, $d = '') => $in[$k] ?? $d;

function streak($days) {
    $n = 0; $d = new DateTime('today');
    if (!in_array($d->format('Y-m-d'), $days)) $d->modify('-1 day');
    while (in_array($d->format('Y-m-d'), $days)) { $n++; $d->modify('-1 day'); }
    return $n;
}
function days($table, $id) {
    return q("SELECT DISTINCT day FROM $table WHERE user_id=? AND day>=DATE_SUB(CURDATE(),INTERVAL 90 DAY)", [$id])->fetchAll(PDO::FETCH_COLUMN);
}
// Everything the frontend needs for one user, in one response.
function state($id) {
    $u = q('SELECT name,email,height,age,goal_weight goalWeight,step_goal stepGoal,water_goal waterGoal FROM users WHERE id=?', [$id])->fetch();
    foreach (['height', 'age', 'goalWeight', 'stepGoal', 'waterGoal'] as $k) $u[$k] = +$u[$k];
    $u['steps'] = (int)q('SELECT steps FROM steps_log WHERE user_id=? AND day=CURDATE()', [$id])->fetchColumn();
    $u['water'] = (int)q('SELECT COALESCE(SUM(ml),0) FROM water_logs WHERE user_id=? AND day=CURDATE()', [$id])->fetchColumn();
    $today = date('Y-m-d');
    $u['workouts'] = array_map(fn($w) => ['id' => +$w['id'], 'n' => $w['name'], 'c' => $w['category'], 'd' => +$w['minutes'], 'k' => +$w['calories'], 't' => $w['day'] === $today ? 'Today' : $w['day']],
        q('SELECT * FROM workouts WHERE user_id=? ORDER BY day DESC,id DESC LIMIT 30', [$id])->fetchAll());
    $u['foods'] = array_map(fn($f) => ['id' => +$f['id'], 'n' => $f['name'], 'k' => +$f['calories']],
        q('SELECT * FROM foods WHERE user_id=? AND day=CURDATE() ORDER BY id', [$id])->fetchAll());
    $u['plans'] = array_map(fn($p) => ['id' => +$p['id'], 'n' => $p['name'], 'items' => json_decode($p['items'], true) ?: []],
        q('SELECT * FROM plans WHERE user_id=? ORDER BY id', [$id])->fetchAll());
    $w = q('SELECT id,weight v,DATE_FORMAT(day,"%e %b") l FROM weight_logs WHERE user_id=? ORDER BY day DESC LIMIT 12', [$id])->fetchAll();
    $u['weights'] = $w ? array_map(fn($r) => ['id' => +$r['id'], 'l' => $r['l'], 'v' => (float)$r['v']], array_reverse($w)) : [['id' => 0, 'l' => 'Now', 'v' => 70]];
    $wk = array_fill(0, 7, 0); $lw = array_fill(0, 7, 0);
    $rows = q('SELECT WEEKDAY(day) d, YEARWEEK(day,1)=YEARWEEK(CURDATE(),1) cur, SUM(minutes) m FROM workouts WHERE user_id=? AND YEARWEEK(day,1)>=YEARWEEK(DATE_SUB(CURDATE(),INTERVAL 7 DAY),1) GROUP BY day', [$id])->fetchAll();
    foreach ($rows as $r) { if ($r['cur']) $wk[$r['d']] = +$r['m']; else $lw[$r['d']] = +$r['m']; }
    $u['week'] = $wk; $u['lastWeek'] = $lw;
    $mo = [0, 0, 0, 0];
    foreach (q('SELECT FLOOR(DATEDIFF(CURDATE(),day)/7) w, SUM(minutes) m FROM workouts WHERE user_id=? AND day>DATE_SUB(CURDATE(),INTERVAL 28 DAY) GROUP BY w', [$id])->fetchAll() as $r) $mo[3 - $r['w']] = +$r['m'];
    $u['month'] = $mo;
    $u['streaks'] = ['workout' => streak(days('workouts', $id)), 'food' => streak(days('foods', $id)), 'water' => streak(days('water_logs', $id))];
    return $u;
}

// ---------- Authentication ----------
if ($a === 'register') {
    $name = trim($g('name')); $email = strtolower(trim($g('email'))); $pass = (string)$g('pass');
    if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($pass) < 6) out(['error' => 'Enter your name, a valid email and a password of 6+ characters.']);
    if (q('SELECT id FROM users WHERE email=?', [$email])->fetch()) out(['error' => 'That email is already registered.']);
    $h = num($g('height', 170) ?: 170, 50, 260); $w = num($g('weight', 70) ?: 70, 20, 400);
    q('INSERT INTO users(name,email,pass_hash,height,goal_weight) VALUES(?,?,?,?,?)', [substr($name, 0, 80), $email, password_hash($pass, PASSWORD_DEFAULT), $h, $w]);
    $id = (int)$pdo->lastInsertId();
    q('INSERT INTO weight_logs(user_id,weight,day) VALUES(?,?,CURDATE())', [$id, $w]);
    session_regenerate_id(true); $_SESSION['uid'] = $id;
    out(['state' => state($id)]);
}
if ($a === 'login') {
    $u = q('SELECT id,pass_hash FROM users WHERE email=?', [strtolower(trim($g('email')))])->fetch();
    if (!$u || !password_verify((string)$g('pass'), $u['pass_hash'])) out(['error' => 'Invalid email or password.']);
    session_regenerate_id(true); $_SESSION['uid'] = (int)$u['id'];
    out(['state' => state($u['id'])]);
}
if ($a === 'me') out(['state' => $uid ? state($uid) : null]);
if ($a === 'logout') { session_destroy(); out(['ok' => 1]); }
if (!$uid) { http_response_code(401); out(['error' => 'Please log in.']); }

// ---------- CRUD (all scoped to the logged-in user) ----------
switch ($a) {
    case 'workout_add':
        q('INSERT INTO workouts(user_id,name,category,minutes,calories,day) VALUES(?,?,?,?,?,CURDATE())',
          [$uid, substr($g('n'), 0, 60), substr($g('c'), 0, 30), (int)num($g('d', 1), 1, 600), (int)num($g('k', 0), 0, 5000)]); break;
    case 'workout_del': q('DELETE FROM workouts WHERE id=? AND user_id=?', [(int)$g('id'), $uid]); break;
    case 'plan_add':
        q('INSERT INTO plans(user_id,name,items) VALUES(?,?,?)', [$uid, substr($g('n'), 0, 60), json_encode(array_values((array)$g('items', [])))]); break;
    case 'plan_del': q('DELETE FROM plans WHERE id=? AND user_id=?', [(int)$g('id'), $uid]); break;
    case 'food_add':
        q('INSERT INTO foods(user_id,name,calories,day) VALUES(?,?,?,CURDATE())', [$uid, substr($g('n'), 0, 80), (int)num($g('k', 0), 0, 9000)]); break;
    case 'food_del': q('DELETE FROM foods WHERE id=? AND user_id=?', [(int)$g('id'), $uid]); break;
    case 'water_add': q('INSERT INTO water_logs(user_id,ml,day) VALUES(?,?,CURDATE())', [$uid, (int)num($g('ml', 0), 1, 5000)]); break;
    case 'water_reset': q('DELETE FROM water_logs WHERE user_id=? AND day=CURDATE()', [$uid]); break;
    case 'weight_add':
        q('INSERT INTO weight_logs(user_id,weight,day) VALUES(?,?,CURDATE()) ON DUPLICATE KEY UPDATE weight=VALUES(weight)', [$uid, num($g('v', 70), 20, 400)]); break;
    case 'steps_set':
        q('INSERT INTO steps_log(user_id,day,steps) VALUES(?,CURDATE(),?) ON DUPLICATE KEY UPDATE steps=VALUES(steps)', [$uid, (int)num($g('steps', 0), 0, 200000)]); break;
    case 'goal_set':
        if (isset($in['waterGoal'])) q('UPDATE users SET water_goal=? WHERE id=?', [(int)num($in['waterGoal'], 0, 20000), $uid]);
        if (isset($in['stepGoal'])) q('UPDATE users SET step_goal=? WHERE id=?', [(int)num($in['stepGoal'], 0, 100000), $uid]); break;
    case 'profile_update':
        q('UPDATE users SET name=?,height=?,age=?,goal_weight=? WHERE id=?',
          [substr(trim($g('name')) ?: 'User', 0, 80), num($g('height', 170), 50, 260), (int)num($g('age', 25), 5, 120), num($g('goalWeight', 65), 20, 400), $uid]); break;
    case 'password_change':
        $h = q('SELECT pass_hash FROM users WHERE id=?', [$uid])->fetchColumn();
        if (!password_verify((string)$g('a'), $h)) out(['error' => 'Current password is incorrect.']);
        if (strlen((string)$g('b')) < 6) out(['error' => 'New password needs 6+ characters.']);
        q('UPDATE users SET pass_hash=? WHERE id=?', [password_hash((string)$g('b'), PASSWORD_DEFAULT), $uid]); break;
    default: http_response_code(404); out(['error' => 'Unknown action.']);
}
out(['state' => state($uid)]);
