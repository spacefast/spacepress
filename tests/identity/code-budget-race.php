<?php
// Wrong codes guessed at once on two challenges of one failure budget are counted in turn: the
// guess that arrives while the budget's tenth failure is uncommitted waits, then is refused.
declare(strict_types=1);
require __DIR__ . '/bootstrap.php';
use Zero\Identity\Plugin;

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
