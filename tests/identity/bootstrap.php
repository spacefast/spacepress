<?php
// Loads WordPress inside the identity test stack and gives every suite the same two assertions.
declare(strict_types=1);
define( 'WP_DISABLE_FATAL_ERROR_HANDLER', true );
require '/var/www/html/wp-load.php';
// Local stand-ins for an external provider and a webhook receiver live on the compose network.
add_filter( 'http_request_host_is_external', static fn ( $external, $host ) => $external || in_array( $host, array( 'oidc', 'webhook' ), true ), 10, 2 );
add_filter( 'http_allowed_safe_ports', static fn ( $ports ) => array( ...$ports, 8080 ) );

function check( bool $condition, string $name ): void {
	if ( ! $condition ) {
		throw new RuntimeException( 'FAIL ' . $name );
	}
	echo 'PASS ' . $name . "\n";
}

/** Run $fn and require a Failure (or OAuthError) with this code. */
function rejects( callable $fn, string $code, string $name = '' ): void {
	try {
		$fn();
	} catch ( \SpacePress\Identity\Failure $e ) {
		check( $e->kind === $code, ( $name ? $name : $code ) . ' (got ' . $e->kind . ')' );
		return;
	} catch ( \SpacePress\Identity\Protocol\OAuthError $e ) {
		check( $e->error === $code, ( $name ? $name : $code ) . ' (got ' . $e->error . ')' );
		return;
	}
	throw new RuntimeException( 'FAIL ' . ( $name ? $name : $code ) . ': nothing thrown' );
}

/** Spawn a PHP worker inside the stack, write $input as JSON, return [process, pipes]. */
function worker( string $script, array $input ): array {
	$process = proc_open( array( 'php', __DIR__ . '/' . $script ), array( array( 'pipe', 'r' ), array( 'pipe', 'w' ), array( 'pipe', 'w' ) ), $pipes );
	if ( ! is_resource( $process ) ) {
		throw new RuntimeException( "worker $script did not start" );
	}
	fwrite( $pipes[0], json_encode( $input, JSON_THROW_ON_ERROR ) );
	fclose( $pipes[0] );
	return array( $process, $pipes );
}

/** Collect a worker's stdout, stderr and exit code. */
function finish_worker( array $worker ): array {
	[$process, $pipes] = $worker;
	$out               = stream_get_contents( $pipes[1] );
	$err               = stream_get_contents( $pipes[2] );
	fclose( $pipes[1] );
	fclose( $pipes[2] );
	return array( trim( $out ), $err, proc_close( $process ) );
}

/** Read a worker's connection id, then wait until that connection is blocked on a statement naming $table. */
function await_lock_wait( array $worker, string $table, string $failure ): void {
	$db       = \SpacePress\Identity\Plugin::$db;
	$thread   = (int) trim( fgets( $worker[1][1] ) );
	$deadline = microtime( true ) + 10;
	while ( ! str_contains( (string) ( $db->row( "SELECT INFO FROM information_schema.PROCESSLIST WHERE ID=%d AND COMMAND='Query'", $thread )['INFO'] ?? '' ), $table ) ) {
		if ( microtime( true ) > $deadline ) {
			throw new RuntimeException( $failure );
		}
		usleep( 5000 );
	}
}

/** POST an identity operation the way a same-origin browser does; $headers add to or replace the Origin. */
function identity_request( string $operation, array $body = array(), array $headers = array() ): WP_REST_Response {
	$request = new WP_REST_Request( 'POST' );
	$request->set_url_params( array( 'operation' => $operation ) );
	foreach ( array( 'Origin' => untrailingslashit( home_url() ), ...$headers ) as $name => $value ) {
		$request->set_header( $name, $value );
	}
	$request->set_body_params( $body );
	return \SpacePress\Identity\Plugin::$api->dispatch( $request );
}

/** identity_request(), returning the response data. */
function identity_call( string $operation, array $body = array(), array $headers = array() ): array {
	return identity_request( $operation, $body, $headers )->get_data();
}

/** A guest user (role sp_guest) with this login. */
function make_guest( string $login, ?string $password = null ): int {
	add_role( 'sp_guest', 'Guest', array( 'read' => true ) );
	return wp_insert_user(
		array(
			'user_login' => $login,
			'user_pass'  => $password ?? \SpacePress\Identity\Security::token(),
			'role'       => 'sp_guest',
		)
	);
}

/** Enroll a verified TOTP factor for $uid. */
function enroll_totp( int $uid, string $label ): \SpacePress\Identity\Mfa {
	$mfa   = new \SpacePress\Identity\Mfa( \SpacePress\Identity\Plugin::$db, \SpacePress\Identity\Plugin::$security );
	$setup = $mfa->setup( $uid, $label );
	if ( ! $mfa->verify( $uid, \SpacePress\Identity\Vendor\OTPHP\TOTP::createFromSecret( $setup['secret'] )->now(), true ) ) {
		throw new RuntimeException( 'MFA setup failed' );
	}
	return $mfa;
}
