<?php
declare(strict_types=1);
require __DIR__ . '/bootstrap.php';
use SpacePress\Identity\{Plugin, Security};
$db  = Plugin::$db;
$uid = Plugin::$accounts->emailLogin( 'race-' . bin2hex( random_bytes( 5 ) ) . '@example.test' );
foreach ( array( 'email', 'password' ) as $effect ) {
	$session = Plugin::$sessions->create( $uid )['session'];
	$value   = 'email' === $effect ? 'claim-' . bin2hex( random_bytes( 5 ) ) . '@example.test' : Security::token();
	$old     = get_userdata( $uid )->user_pass;
	$worker = $db->transaction(
		function () use ( $db, $uid, $session, $effect, $value ) {
			$db->lock( $uid );
			$db->run( "UPDATE {$db->prefix}sessions SET revoked_at=%d WHERE id=%s", time(), $session['id'] );
			$worker = worker(
				'credential-worker.php',
				array(
					'session' => $session,
					'effect'  => $effect,
					'value'   => $value,
				)
			);
			if ( trim( fgets( $worker[1][1] ) ) !== 'READY' ) {
				throw new RuntimeException( 'Worker not ready' );}
			return $worker;
		}
	);
	[$output, $err, $code] = finish_worker( $worker );
	if ( 0 !== $code || 'reverification_required' !== $output ) {
		throw new RuntimeException( 'Revocation race failed: ' . $output . $err );}
	clean_user_cache( $uid );
	if ( 'email' === $effect ? Plugin::$accounts->owner( $value ) !== 0 : get_userdata( $uid )->user_pass !== $old ) {
		throw new RuntimeException( 'Revoked credential mutation committed' );
	}echo 'PASS account/session mutation boundary rejects revoked concurrent ' . $effect . " write\n";
}
$db->transaction(
	function () use ( $db, $uid ) {
		$db->lock( $uid );
		try {
			$db->transaction(
				function () use ( $db, $uid ) {
					$db->run( "UPDATE {$db->prefix}accounts SET status='suspended' WHERE wp_user_id=%d", $uid );
					throw new RuntimeException( 'rollback nested' );
				}
			);
		} catch ( RuntimeException $e ) {
		}$a = $db->row( "SELECT status FROM {$db->prefix}accounts WHERE wp_user_id=%d", $uid );
		if ( 'active' !== $a['status'] ) {
			throw new RuntimeException( 'Savepoint rollback failed' );
		}}
);
echo "PASS nested transaction savepoint preserves outer ownership\n";
