<?php
declare(strict_types=1);
require __DIR__ . '/bootstrap.php';
use SpacePress\Identity\Plugin;
$db    = Plugin::$db;
$tag   = bin2hex( random_bytes( 6 ) );
$a     = Plugin::$accounts->emailLogin( 'owner-a-' . $tag . '@example.test' );
$b     = Plugin::$accounts->emailLogin( 'owner-b-' . $tag . '@example.test' );
$email = 'contended-' . $tag . '@example.test';
$worker = $db->transaction(
	function () use ( $a, $b, $email ) {
		Plugin::$accounts->claim( $a, $email, 'email_code' );
		$worker = worker(
			'email-race-worker.php',
			array(
				'uid'   => $b,
				'email' => strtoupper( $email ),
			)
		);
		if ( trim( fgets( $worker[1][1] ) ) !== 'READY' ) {
			throw new RuntimeException( 'Concurrent claimant did not start' );}
		return $worker;
	}
);
[$output, $errors, $code] = finish_worker( $worker );
if ( 0 !== $code || ! in_array( $output, array( 'ownership_conflict', 'email_in_use', 'link_required' ), true ) ) {
	throw new RuntimeException( 'Concurrent claim accepted: ' . $output . $errors );}
if ( Plugin::$accounts->owner( $email ) !== $a || count( $db->rows( "SELECT id FROM {$db->prefix}emails WHERE normalized=%s", $email ) ) !== 1 ) {
	throw new RuntimeException( 'Unique ownership violated' );}
foreach ( array( $a, $b ) as $uid ) {
	$profile = Plugin::$accounts->profile( $uid );
	if ( count( array_filter( $profile['emails'], fn( $e )=>$e['primary'] ) ) !== 1 ) {
		throw new RuntimeException( 'Primary invariant violated' );}
}
echo "PASS concurrent normalized email claims preserve exactly one owner and each account primary\n";
