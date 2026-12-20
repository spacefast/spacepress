<?php
// Two browsers upgrade the same guest at once (two connections, two workers). The upgrade that
// commits first wins; the other one, already past its role check, must not attach its email.
declare(strict_types=1);
require __DIR__ . '/bootstrap.php';
use SpacePress\Identity\Plugin;

$tag   = bin2hex( random_bytes( 4 ) );
$guest = make_guest( 'zr_' . $tag );
Plugin::$accounts->ensure( $guest );
$victim   = Plugin::$sessions->create( $guest )['session'];
$attacker = Plugin::$sessions->create( $guest )['session'];
$db       = Plugin::$db;
// Hold the guest's account lock, so the attacker's upgrade (past its role check) waits on it.
$db->run( 'START TRANSACTION' );
$db->lock( $guest );
$worker = worker(
	'upgrade-worker.php',
	array(
		'session' => $attacker,
		'email'   => "attacker-$tag@example.test",
	)
);
// A thread blocked on the guest's account row shows that statement in its own PROCESSLIST row.
await_lock_wait( $worker, $db->prefix . 'accounts', 'FAIL the racing upgrade never waited on the account lock' );
echo "PASS the racing upgrade waits on the guest's account lock\n";
// The victim's upgrade commits first (it joins the transaction holding the lock).
check( Plugin::$accounts->verifiedSignIn( "victim-$tag@example.test", $victim ) === $guest, 'the first upgrade attaches its email' );
$db->run( 'COMMIT' );
[$output] = finish_worker( $worker );
check( 'unauthenticated' === $output, "the racing upgrade is refused once it gets the lock ($output)" );
check( Plugin::$accounts->owner( "attacker-$tag@example.test" ) === 0 && Plugin::$accounts->owner( "victim-$tag@example.test" ) === $guest, "only the winner's email belongs to the account" );
