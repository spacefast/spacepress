<?php
// Accounts, emails, providers, sessions, challenges and the issuer's code + refresh grants.
declare(strict_types=1);
require __DIR__ . '/clock.php';
require __DIR__ . '/bootstrap.php';
use Zero\Identity\{Plugin, Schema, Security, OAuth, Keys, TestClock};

$db = Plugin::$db;
$accounts = Plugin::$accounts;
$sessions = Plugin::$sessions;
$security = Plugin::$security;
$tag = bin2hex(random_bytes(5));
$uid = wp_insert_user(['user_login' => 'test_' . $tag, 'user_pass' => Security::token(), 'user_email' => $tag . '@example.test', 'role' => 'editor']);
$accounts->ensure($uid);
$post = wp_insert_post(['post_title' => 'Identity preservation ' . $tag, 'post_status' => 'draft', 'post_author' => $uid]);
$id = $db->transaction(fn () => $accounts->claim($uid, $tag . '@example.test', 'test'));
$second = $db->transaction(fn () => $accounts->claim($uid, 'second_' . $tag . '@example.test', 'test'));
$accounts->primary($uid, $second);
check(get_post($post)->post_author === (string) $uid && get_userdata($uid)->roles === ['editor'], 'primary preserves authorship and roles');
check($accounts->owner(strtoupper('second_' . $tag . '@example.test')) === $uid, 'normalized secondary login resolves same account');
rejects(fn () => $accounts->removeEmail($uid, $second), 'primary_email_required');
$accounts->removeEmail($uid, $id);
$other = $accounts->emailLogin('other_' . $tag . '@example.test');
rejects(fn () => $db->transaction(fn () => $accounts->claim($other, 'second_' . $tag . '@example.test', 'test')), 'email_in_use');
rejects(fn () => $accounts->provider('https://issuer.test', 'unlinked-' . $tag, 'second_' . $tag . '@example.test', 'User'), 'link_required');
$created = $sessions->create($uid);
$session = $created['session'];
check($accounts->provider('https://issuer.test', 'linked-' . $tag, null, '', $uid, $session['id']) === $uid, 'explicit provider linking');
check($accounts->provider('https://issuer.test', 'linked-' . $tag, 'changed@example.test', '') === $uid, 'provider identity survives email changes');
$otherSession = $sessions->create($other)['session'];
rejects(fn () => $accounts->provider('https://issuer.test', 'linked-' . $tag, null, '', $other, $otherSession['id']), 'provider_in_use');
$sessions->revoke($uid, $session['id']);
check($sessions->find($created['secret']) === null, 'live session revocation');
rejects(fn () => $accounts->provider('https://issuer.test', 'revoked-' . $tag, null, '', $uid, $session['id']), 'link_session_invalid');
$c = $security->challenge('test', $uid, '', ['hello' => 'world'], '123456', 60);
rejects(fn () => $security->consume($c, 'test', 'wrong'), 'invalid_challenge', 'wrong challenge secret rejected');
check($security->consume($c, 'test', '123456')['payload']['hello'] === 'world', 'one-use challenge valid');
rejects(fn () => $security->consume($c, 'test', '123456'), 'invalid_challenge', 'used challenge rejected');
$c = $security->challenge('test', $uid, '', [], '123456', -1);
rejects(fn () => $security->consume($c, 'test', '123456'), 'invalid_challenge', 'expired challenge rejected');
// Emailed codes name a failure budget: a newer code voids the earlier one, and wrong codes count across
// challenges until even the right code is refused (the step-up reverify route uses this budget).
$bound = bin2hex(random_bytes(16));
// Each code is issued, then (once delivered) supersedes the session's earlier ones.
$issue = function (int $account, string $session, string $secret) use ($security): string {
    $id = $security->challenge('reverify', $account, $session, [], $secret, 300, 'reverify:' . $account);
    $security->supersede($id);
    return $id;
};
$code = fn (string $secret) => $issue($uid, $bound, $secret);
$older = $code('111111');
$newer = $code('222222');
rejects(fn () => $security->consume($older, 'reverify', '111111', $bound), 'invalid_challenge', 'a newer code voids the earlier one');
$miss = function (string $c) use ($security, $bound): void {
    for ($i = 0; $i < 5; $i++) {
        rejects(fn () => $security->consume($c, 'reverify', '000000', $bound), 'invalid_challenge');
    }
};
$miss($newer);
$miss($code('333333'));
$last = $code('444444');
rejects(fn () => $security->consume($last, 'reverify', '444444', $bound), 'rate_limited', 'a spent code budget refuses the right code');
check($security->consume($security->challenge('reverify', $other, $bound, [], '555555', 300, 'reverify:' . $other), 'reverify', '555555', $bound) !== [], "another account's budget is untouched");
// Another session's newer code leaves this one's alone: the budget, not voiding, bounds guessing.
$mine = $code('666666');
$issue($uid, bin2hex(random_bytes(16)), '777777');
rejects(fn () => $security->consume($mine, 'reverify', '666666', $bound), 'rate_limited', "another session's code leaves this one live, and still locked");
// The budget lapses only a full window after its last wrong code (here, that window has passed).
$db->run("UPDATE {$db->prefix}limits SET expires_at=%d WHERE id=%s", time(), Security::hash('code-failures:reverify:' . $uid));
check($security->consume($mine, 'reverify', '666666', $bound) !== [], 'a lapsed budget accepts the right code again');

// A fixed-window limit counts an attempt in the window it checks, even when that window ends mid-attempt.
$edge = (intdiv(time(), 300) + 1) * 300 - 1;
TestClock::$now = $edge;
for ($i = 0; $i < 5; $i++) {
    $security->limit('boundary:' . $tag, 5, 300);
}
TestClock::$reads = 1;
TestClock::$then = $edge + 1;
rejects(fn () => $security->limit('boundary:' . $tag, 5, 300), 'rate_limited', 'a sixth attempt that straddles a window edge is refused');
TestClock::$now = null;

// Revocation serializes before a concurrent provider link that already read the session.
$session = $sessions->create($uid)['session'];
$db->run('START TRANSACTION');
$db->lock($uid);
$db->run("UPDATE {$db->prefix}sessions SET revoked_at=%d WHERE id=%s", time(), $session['id']);
$link = worker('link-worker.php', ['uid' => $uid, 'session' => $session['id'], 'subject' => 'race-' . $tag]);
check(trim(fgets($link[1][1])) === 'READY', 'concurrent link worker reached transaction boundary');
$db->run('COMMIT');
[$output, , $exit] = finish_worker($link);
check($exit === 0 && $output === 'link_session_invalid', 'revocation serializes before concurrent provider link');
check(!$db->row("SELECT id FROM {$db->prefix}providers WHERE subject=%s", 'race-' . $tag), 'revoked race creates no permanent link');

// Authorization code + PKCE, refresh rotation, revocation and UserInfo.
$client = 'app_test_' . $tag;
$db->insert('applications', ['id' => $client, 'name' => 'Test app', 'redirects' => json_encode(['http://127.0.0.1:18181/callback']), 'origins' => json_encode(['http://127.0.0.1:18181'])]);
$verifier = Security::token(48);
$query = ['response_type' => 'code', 'client_id' => $client, 'redirect_uri' => 'http://127.0.0.1:18181/callback', 'scope' => 'openid email profile',
    'state' => Security::token(), 'nonce' => Security::token(), 'code_challenge_method' => 'S256', 'code_challenge' => rtrim(strtr(base64_encode(hash('sha256', $verifier, true)), '+/', '-_'), '=')];
$oauth = new OAuth($db, $accounts);
rejects(fn () => $oauth->authorize(['redirect_uri' => 'http://127.0.0.1:18181/other'] + $query, $sessions->create($uid)['session']), 'invalid_client', 'unregistered redirect never receives a code');
rejects(fn () => $oauth->authorize(['code_challenge_method' => 'plain'] + $query, $sessions->create($uid)['session']), 'invalid_authorization_request', 'plain PKCE rejected');
$session = $sessions->create($uid)['session'];
parse_str(parse_url($oauth->authorize($query, $session), PHP_URL_QUERY), $result);
check($result['state'] === $query['state'], 'authorization state round trip');
$body = ['grant_type' => 'authorization_code', 'client_id' => $client, 'redirect_uri' => $query['redirect_uri'], 'code' => $result['code'], 'code_verifier' => $verifier];
rejects(fn () => $oauth->token([...$body, 'code_verifier' => Security::token(48)]), 'invalid_grant', 'wrong PKCE verifier rejected');
$db->insert('applications', ['id' => $client . '_other', 'name' => 'Other app', 'redirects' => json_encode([$query['redirect_uri']]), 'origins' => '[]']);
rejects(fn () => $oauth->token([...$body, 'client_id' => $client . '_other']), 'invalid_grant', 'another client cannot redeem the code');
$tokens = $oauth->token($body);
check(isset($tokens['access_token']), 'requests without the code bindings leave the legitimate grant usable');
$info = $oauth->userinfo($tokens['access_token']);
check($info['sub'] === (string) $uid && $info['email'] === 'second_' . $tag . '@example.test', 'PKCE token and live UserInfo');
check($tokens['expires_in'] === 300 && preg_match('/^zr_[A-Za-z0-9_-]{43}$/D', $tokens['refresh_token']) === 1 && isset($tokens['id_token']), 'token response: 300 s JWT access, zr_ refresh, id_token');
$idToken = Keys::verify($tokens['id_token']);
check($idToken['nonce'] === $query['nonce'] && $idToken['aud'] === $client && $idToken['sid'] === $session['id'], 'ID token binds nonce, audience and session');
rejects(fn () => $oauth->token([...$body, 'client_id' => $client . '_other']), 'invalid_grant', 'a redeemed code replayed by another client is refused');
check($oauth->userinfo($tokens['access_token'])['sub'] === (string) $uid, "and cannot revoke the legitimate client's tokens");
rejects(fn () => $oauth->token($body), 'invalid_grant', 'authorization code replay rejected');
rejects(fn () => $oauth->userinfo($tokens['access_token']), 'invalid_token', 'code replay revokes the tokens it minted');

parse_str(parse_url($oauth->authorize($query, $session), PHP_URL_QUERY), $result);
$tokens = $oauth->token(['code' => $result['code']] + $body);
$rotated = $oauth->token(['grant_type' => 'refresh_token', 'client_id' => $client, 'refresh_token' => $tokens['refresh_token']]);
check($rotated['refresh_token'] !== $tokens['refresh_token'] && $oauth->userinfo($rotated['access_token'])['sub'] === (string) $uid, 'refresh rotates and the new access token works');
check($db->row("SELECT replaced_by FROM {$db->prefix}tokens WHERE id=%s", hash('sha256', $tokens['refresh_token']))['replaced_by'] === hash('sha256', $rotated['refresh_token']), 'the used refresh token records its replacement');
rejects(fn () => $oauth->token(['grant_type' => 'refresh_token', 'client_id' => $client, 'refresh_token' => $rotated['refresh_token'] . 'x']), 'invalid_grant', 'malformed refresh token rejected');
rejects(fn () => $oauth->token(['grant_type' => 'refresh_token', 'client_id' => 'app_other', 'refresh_token' => $rotated['refresh_token']]), 'invalid_client', 'unknown client rejected');
rejects(fn () => $oauth->token(['grant_type' => 'refresh_token', 'client_id' => $client, 'refresh_token' => $tokens['refresh_token']]), 'invalid_grant', 'reusing a rotated refresh token fails');
rejects(fn () => $oauth->userinfo($rotated['access_token']), 'invalid_token', 'refresh reuse revokes the whole family');
rejects(fn () => $oauth->token(['grant_type' => 'refresh_token', 'client_id' => $client, 'refresh_token' => $rotated['refresh_token']]), 'invalid_grant', 'refresh reuse revokes the newest refresh token too');

parse_str(parse_url($oauth->authorize($query, $session), PHP_URL_QUERY), $result);
$tokens = $oauth->token(['code' => $result['code']] + $body);
$oauth->revoke($tokens['access_token'], $client);
rejects(fn () => $oauth->userinfo($tokens['access_token']), 'invalid_token', 'revoking an access token ends that jti');
$fresh = $oauth->token(['grant_type' => 'refresh_token', 'client_id' => $client, 'refresh_token' => $tokens['refresh_token']]);
check($oauth->userinfo($fresh['access_token'])['sub'] === (string) $uid, 'access revocation leaves the refresh family usable');
$oauth->revoke($fresh['refresh_token'], 'app_someone_else');
check($oauth->userinfo($fresh['access_token'])['sub'] === (string) $uid, "another client cannot revoke this client's tokens");
$oauth->revoke($fresh['refresh_token'], $client);
rejects(fn () => $oauth->userinfo($fresh['access_token']), 'invalid_token', 'revoking a refresh token ends its family');

parse_str(parse_url($oauth->authorize($query, $session), PHP_URL_QUERY), $result);
$tokens = $oauth->token(['code' => $result['code']] + $body);
Keys::rotate();
check($oauth->userinfo($tokens['access_token'])['sub'] === (string) $uid, 'key rotation overlap');
$db->run("UPDATE {$db->prefix}applications SET enabled=0 WHERE id=%s", $client);
rejects(fn () => $oauth->userinfo($tokens['access_token']), 'invalid_token', 'disabled application ends its tokens');
$db->run("UPDATE {$db->prefix}applications SET enabled=1 WHERE id=%s", $client);
$target = $oauth->logout(['id_token_hint' => $tokens['id_token'], 'post_logout_redirect_uri' => 'http://127.0.0.1:18181/bye', 'state' => 'abc']);
check($target === 'http://127.0.0.1:18181/bye?state=abc', 'logout returns to a registered origin with state');
rejects(fn () => $oauth->userinfo($tokens['access_token']), 'invalid_token', 'logout revokes the identity session and its tokens');
rejects(fn () => $oauth->logout(['id_token_hint' => $tokens['id_token'], 'post_logout_redirect_uri' => 'https://evil.example/']), 'invalid_request', 'logout refuses an unregistered redirect');
$session = $sessions->create($uid)['session'];
parse_str(parse_url($oauth->authorize($query, $session), PHP_URL_QUERY), $result);
$tokens = $oauth->token(['code' => $result['code']] + $body);
$sessions->revoke($uid);
rejects(fn () => $oauth->userinfo($tokens['access_token']), 'invalid_token', 'global session revocation ends access');
rejects(fn () => $oauth->token(['grant_type' => 'refresh_token', 'client_id' => $client, 'refresh_token' => $tokens['refresh_token']]), 'invalid_grant', 'global session revocation ends refresh');
// Only a proven address names an account. An identity account's user_email can be rewritten
// without proof (core REST, the Zero data layer), so it never signs anyone else into that account.
$planter = $accounts->emailLogin('planter_' . $tag . '@example.test');
$planted = 'planted_' . $tag . '@example.test';
check(!is_wp_error(wp_update_user(['ID' => $planter, 'user_email' => $planted])), 'an unverified user_email lands on an identity account');
$owner = $accounts->emailLogin($planted);
clean_user_cache($planter);
check($owner !== $planter && $accounts->owner($planted) === $owner, 'signing in with that address makes a new account, not the one holding it unverified');
check(get_userdata($planter)->user_email === 'planter_' . $tag . '@example.test' && get_userdata($owner)->user_email === $planted, 'the proven address takes the unverified copy back to its own');
// A WordPress user identity never managed still signs in as itself, also after identity took it over.
$legacyEmail = 'legacy_' . $tag . '@example.test';
$legacy = wp_insert_user(['user_login' => 'legacy_' . $tag, 'user_pass' => Security::token(), 'user_email' => $legacyEmail, 'role' => 'author']);
check($accounts->emailLogin($legacyEmail) === $legacy, 'a WordPress user identity never managed signs in by its own address');
$adoptedEmail = 'adopted_' . $tag . '@example.test';
$adopted = wp_insert_user(['user_login' => 'adopted_' . $tag, 'user_pass' => Security::token(), 'user_email' => $adoptedEmail, 'role' => 'author']);
$accounts->ensure($adopted);
check($accounts->owner($adoptedEmail) === $adopted && $accounts->emailLogin($adoptedEmail) === $adopted, 'taking over a WordPress user carries its address over');
// A carry-over that fails takes the new account down with it, so the next takeover retries it.
$retriedEmail = 'retried_' . $tag . '@example.test';
$retried = wp_insert_user(['user_login' => 'retried_' . $tag, 'user_pass' => Security::token(), 'user_email' => $retriedEmail, 'role' => 'author']);
$interrupt = static function (int $user) use ($retried): void {
    if ($user === $retried) {
        throw new RuntimeException('interrupted carry-over');
    }
};
add_action('zero_identity_touched_user', $interrupt);
try {
    $accounts->ensure($retried);
    check(false, 'the interrupted carry-over fails');
} catch (RuntimeException $e) {
    check($e->getMessage() === 'interrupted carry-over', 'the interrupted carry-over fails');
} finally {
    remove_action('zero_identity_touched_user', $interrupt);
}
$accounts->ensure($retried);
check($accounts->owner($retriedEmail) === $retried && $accounts->emailLogin($retriedEmail) === $retried, 'the next takeover carries the address over after all');
// Accounts identity took over before only proven addresses named them have no emails rows. The v4
// migration carries their address over once, unless another user holds it too.
$earlyEmail = 'early_' . $tag . '@example.test';
$early = wp_insert_user(['user_login' => 'early_' . $tag, 'user_pass' => Security::token(), 'user_email' => $earlyEmail, 'role' => 'author']);
$sharedEmail = 'shared_' . $tag . '@example.test';
$sharing = wp_insert_user(['user_login' => 'sharing_' . $tag, 'user_pass' => Security::token(), 'user_email' => 'sharing_' . $tag . '@example.test', 'role' => 'author']);
$sharer = wp_insert_user(['user_login' => 'sharer_' . $tag, 'user_pass' => Security::token(), 'user_email' => 'sharer_' . $tag . '@example.test', 'role' => 'author']);
foreach ([$early, $sharing, $sharer] as $user) {
    $db->insert('accounts', ['wp_user_id' => $user, 'created_at' => time()]);
}
$wpdb->update($wpdb->users, ['user_email' => $sharedEmail], ['ID' => $sharing]);
$wpdb->update($wpdb->users, ['user_email' => $sharedEmail], ['ID' => $sharer]);
clean_user_cache($sharing);
clean_user_cache($sharer);
update_option('zero_identity_schema_version', '3', false);
Schema::migrate($db);
check($accounts->owner($earlyEmail) === $early && $accounts->emailLogin($earlyEmail) === $early, 'the v4 migration keeps an early account signing in by its address');
check($accounts->owner($sharedEmail) === 0, 'an address two users hold stays unverified');
// Proving that address makes a new account; the early accounts without a proven address keep
// their copy instead of losing their only address.
$prover = $accounts->emailLogin($sharedEmail);
clean_user_cache($sharing);
clean_user_cache($sharer);
check(!in_array($prover, [$sharing, $sharer], true) && get_userdata($sharing)->user_email === $sharedEmail && get_userdata($sharer)->user_email === $sharedEmail, 'proving an address never blanks the user_email of an account without a proven address');
// A suspended early account keeps its address too, and signs in by it once it's restored.
$suspendedEmail = 'suspended_' . $tag . '@example.test';
$suspended = wp_insert_user(['user_login' => 'suspended_' . $tag, 'user_pass' => Security::token(), 'user_email' => $suspendedEmail, 'role' => 'author']);
$db->insert('accounts', ['wp_user_id' => $suspended, 'status' => 'suspended', 'created_at' => time()]);
update_option('zero_identity_schema_version', '3', false);
Schema::migrate($db);
rejects(fn () => $accounts->emailLogin($suspendedEmail), 'account_unavailable');
$accounts->suspend($suspended, false);
check($accounts->emailLogin($suspendedEmail) === $suspended, 'a suspended early account signs in by its address once restored');
// A storage failure fails the migration instead of skipping the account, so the next run retries.
$failedEmail = 'failed_' . $tag . '@example.test';
$failed = wp_insert_user(['user_login' => 'failed_' . $tag, 'user_pass' => Security::token(), 'user_email' => $failedEmail, 'role' => 'author']);
$db->insert('accounts', ['wp_user_id' => $failed, 'created_at' => time()]);
update_option('zero_identity_schema_version', '3', false);
$unavailable = static function (int $user) use ($failed): void {
    if ($user === $failed) {
        throw new Zero\Identity\Failure('storage_unavailable', 'Identity storage is unavailable.', 503);
    }
};
add_action('zero_identity_touched_user', $unavailable);
try {
    rejects(fn () => Schema::migrate($db), 'storage_unavailable');
} finally {
    remove_action('zero_identity_touched_user', $unavailable);
}
$recorded = $db->row("SELECT option_value FROM {$wpdb->options} WHERE option_name='zero_identity_schema_version'");
check(($recorded['option_value'] ?? '') === '3' && $accounts->owner($failedEmail) === 0, 'a migration interrupted by a storage failure is not recorded');
Schema::migrate($db);
check($accounts->owner($failedEmail) === $failed && $accounts->emailLogin($failedEmail) === $failed, 'the next migration backfills the account after all');
// The backfill decides under each account's lock: an address the account proves after the scan
// is its own, so the profile address isn't carried over beside it.
$racedEmail = 'raced_' . $tag . '@example.test';
$raced = wp_insert_user(['user_login' => 'raced_' . $tag, 'user_pass' => Security::token(), 'user_email' => $racedEmail, 'role' => 'author']);
$db->insert('accounts', ['wp_user_id' => $raced, 'created_at' => time()]);
update_option('zero_identity_schema_version', '3', false);
$provenEmail = 'proven_' . $tag . '@example.test';
$prove = static function (string $query) use (&$prove, $accounts, $db, $raced, $provenEmail): string {
    if (preg_match("/accounts WHERE wp_user_id={$raced} FOR UPDATE/", $query)) {
        remove_filter('query', $prove);
        $accounts->claim($raced, $provenEmail, 'email_code');
    }
    return $query;
};
add_filter('query', $prove);
try {
    Schema::migrate($db);
} finally {
    remove_filter('query', $prove);
}
check($accounts->owner($provenEmail) === $raced && $accounts->owner($racedEmail) === 0, 'an address proven after the scan keeps the profile address from being carried over beside it');
// A pending migration runs on the next request, where zero-identity loads as an ordinary active
// plugin before WordPress's pluggable functions. The backfill must not need them.
$bootEmail = 'boot_' . $tag . '@example.test';
$boot = wp_insert_user(['user_login' => 'boot_' . $tag, 'user_pass' => Security::token(), 'user_email' => $bootEmail, 'role' => 'author']);
$db->insert('accounts', ['wp_user_id' => $boot, 'created_at' => time()]);
update_option('zero_identity_schema_version', '3', false);
[$out, $err, $code] = finish_worker(worker('boot-worker.php', []));
$recorded = $db->row("SELECT option_value FROM {$wpdb->options} WHERE option_name='zero_identity_schema_version'");
check($code === 0 && $out === 'BOOTED' && $err === '', 'a request with a pending v4 migration boots (' . trim($out . ' ' . $err) . ')');
check(($recorded['option_value'] ?? '') === '4' && $accounts->owner($bootEmail) === $boot, 'the request records v4 and backfills the account');
echo "All behavior checks passed.\n";
