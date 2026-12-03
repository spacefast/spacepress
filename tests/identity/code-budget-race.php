<?php
// Wrong codes guessed at once on two challenges of one failure budget are counted in turn: the
// guess that arrives while the budget's tenth failure is uncommitted waits, then is refused. A new
// code voids the browser's earlier one only once it is delivered, and of two codes issued at once
// exactly one stays live.
declare(strict_types=1);
require __DIR__ . '/bootstrap.php';
use Zero\Identity\{Plugin, Security};

ob_start();
$db = Plugin::$db;
$security = Plugin::$security;
$uid = Plugin::$accounts->emailLogin('race-code-' . bin2hex(random_bytes(4)) . '@example.test');
$budget = 'reverify:' . $uid;
// Each session holds its own live code, so the budget's challenges don't void one another.
$code = function () use ($security, $uid, $budget): array {
    $session = bin2hex(random_bytes(16));
    return [$security->challenge('reverify', $uid, $session, [], '123456', 300, $budget), $session];
};
$miss = function (array $c, int $times) use ($security): void {
    for ($i = 0; $i < $times; $i++) {
        rejects(fn () => $security->consume($c[0], 'reverify', '000000', $c[1]), 'invalid_challenge');
    }
};
$miss($code(), 5);
$miss($code(), 4);
[$first, $second] = [$code(), $code()];
$db->run('START TRANSACTION');
$miss($first, 1); // the tenth wrong code, not yet committed
$worker = worker('code-budget-worker.php', ['challenge' => $second[0], 'session' => $second[1]]);
$thread = (int) trim(fgets($worker[1][1]));
$deadline = microtime(true) + 10;
while (!str_contains((string) ($db->row("SELECT INFO FROM information_schema.PROCESSLIST WHERE ID=%d AND COMMAND='Query'", $thread)['INFO'] ?? ''), $db->prefix . 'limits')) {
    if (microtime(true) > $deadline) {
        throw new RuntimeException('FAIL the concurrent guess never waited on the budget');
    }
}
$db->run('COMMIT');
[$output, $errors] = finish_worker($worker);
check($output === 'rate_limited', "the concurrent guess is refused once the tenth failure commits ($output$errors)");
check($db->row("SELECT attempts FROM {$db->prefix}challenges WHERE id=%s", $second[0])['attempts'] === '0', 'and is not counted as an attempt');

// A code request whose email fails leaves the browser's earlier code usable.
$api = function (string $op, array $body): array {
    $r = new WP_REST_Request('POST');
    $r->set_url_params(['operation' => $op]);
    $r->set_header('Origin', untrailingslashit(home_url()));
    $r->set_body_params($body);
    return Plugin::$api->dispatch($r)->get_data();
};
$email = 'resend-' . bin2hex(random_bytes(4)) . '@example.test';
$mailed = null;
$deliver = function ($short, $atts) use (&$mailed) {
    preg_match('/Your code is (\d{6})/', $atts['message'], $m);
    $mailed = $m[1];
    return true;
};
$_COOKIE['zi_signin'] = Security::token();
add_filter('pre_wp_mail', $deliver, 10, 2);
$earlier = $api('sign-in/email', ['email' => $email])['data']['challenge_id'];
remove_filter('pre_wp_mail', $deliver, 10);
add_filter('pre_wp_mail', '__return_false');
$failed = $api('sign-in/email', ['email' => $email]);
remove_filter('pre_wp_mail', '__return_false');
check(($failed['error']['code'] ?? null) === 'email_delivery_failed', 'the second code request fails to deliver');
check(($api('sign-in/verify', ['challenge_id' => $earlier, 'code' => $mailed])['data']['kind'] ?? null) === 'signed_in', "so the browser's earlier code still signs in");

// Two codes issued at once for one session: whichever is superseded first stays live, the other is void.
$session = bin2hex(random_bytes(16));
$fresh = 'reverify:' . Plugin::$accounts->emailLogin('race-pair-' . bin2hex(random_bytes(4)) . '@example.test');
[$a, $b] = [
    $security->challenge('reverify', 0, $session, [], '111111', 300, $fresh),
    $security->challenge('reverify', 0, $session, [], '222222', 300, $fresh),
];
$security->supersede($b);
$security->supersede($a);
rejects(fn () => $security->consume($a, 'reverify', '111111', $session), 'invalid_challenge', 'the code superseded second was already void');
check(is_array($security->consume($b, 'reverify', '222222', $session)), 'the code superseded first stays live');
