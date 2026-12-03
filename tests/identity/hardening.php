<?php
// Phase 4 identity hardening checks on real WordPress + MariaDB:
//  - Bearer::resolve() never falls back to a WordPress login cookie on an invalid/expired/revoked/suspended Bearer
//  - SP_IDENTITY_MASTER_KEY versioned key wrapping + legacy wp_salt fallback + lazy re-seal + salt rotation safety
//  - SP_TRUSTED_PROXIES proxy-aware IP extraction + atomic Security::reserve()/release()
declare(strict_types=1);
require __DIR__ . '/bootstrap.php';
use SpacePress\Identity\{Bearer, Keys, OAuth, Plugin, Security};

$tag = bin2hex( random_bytes( 5 ) );
$uid = wp_insert_user(
	array(
		'user_login' => "hardening-$tag",
		'user_pass'  => "pass-$tag",
		'user_email' => "hardening-$tag@example.test",
		'role'       => 'editor',
	)
);
check( is_int( $uid ), 'created test user' );

// 1. Bearer::resolve() cookie-fallback leak
$savedAuth = $_SERVER['HTTP_AUTHORIZATION'] ?? null;
try {
	$_SERVER['HTTP_AUTHORIZATION'] = 'Bearer invalid.jwt.token';
	check( 0 === Bearer::resolve( $uid ), 'invalid Bearer returns 0 even when cookie user is present' );
	check( 'invalid_token' === Bearer::failure(), 'invalid Bearer sets failure=invalid_token' );
	$_SERVER['HTTP_AUTHORIZATION'] = 'Bearer invalid';
	check( 0 === Bearer::resolve( $uid ) && 'invalid_token' === Bearer::failure(), 'malformed Bearer returns 0 even when cookie user is present' );

	$expired = Keys::sign(
		array(
			'iss' => OAuth::issuer(),
			'sub' => (string) $uid,
			'exp' => time() - 60,
			'iat' => time() - 120,
			'jti' => "exp-$tag",
		)
	);
	$_SERVER['HTTP_AUTHORIZATION'] = 'Bearer ' . $expired;
	check( 0 === Bearer::resolve( $uid ), 'expired Bearer returns 0 even when cookie user is present' );

	Plugin::$accounts->ensure( $uid );
	Plugin::$db->run( 'UPDATE ' . Plugin::$db->prefix . "accounts SET status='suspended' WHERE wp_user_id=%d", $uid );
	$suspended = Keys::sign(
		array(
			'iss' => OAuth::issuer(),
			'sub' => (string) $uid,
			'exp' => time() + 300,
			'iat' => time(),
			'jti' => "susp-$tag",
		)
	);
	$_SERVER['HTTP_AUTHORIZATION'] = 'Bearer ' . $suspended;
	check( 0 === Bearer::resolve( $uid ) && 'suspended' === Bearer::failure(), 'suspended Bearer returns 0 and records suspended' );
	Plugin::$db->run( 'UPDATE ' . Plugin::$db->prefix . "accounts SET status='active' WHERE wp_user_id=%d", $uid );

	unset( $_SERVER['HTTP_AUTHORIZATION'] );
	check( $uid === Bearer::resolve( $uid ) && null === Bearer::failure(), 'without Bearer header, cookie user is preserved' );
} finally {
	if ( null === $savedAuth ) {
		unset( $_SERVER['HTTP_AUTHORIZATION'] );
	} else {
		$_SERVER['HTTP_AUTHORIZATION'] = $savedAuth;
	}
	Bearer::resolve( 0 );
}

// 2. Versioned SP_IDENTITY_MASTER_KEY wrapping, legacy fallback, lazy re-seal & salt rotation
$savedKeys  = get_option( 'sp_identity_signing_keys', array() );
$masterKey  = '';
$keyFilter  = static function () use ( &$masterKey ): string {
	return $masterKey;
};
add_filter( 'sp_identity_master_key', $keyFilter );
try {
	delete_option( 'sp_identity_signing_keys' );
	Keys::rotate();
	$legacy = get_option( 'sp_identity_signing_keys' );
	check( ! str_starts_with( $legacy[0]['private'], 'v1:' ), 'without master key, private key uses legacy salt wrapping' );

	$masterKey = 'k1:mariadb-master-one';
	$reseal    = false;
	$plain     = Security::open( $legacy[0]['private'], $reseal );
	check( str_contains( $plain, 'PRIVATE KEY' ) && true === $reseal, 'legacy key opens under master key with needsReseal=true' );

	$jwt = Keys::sign( array( 'iss' => OAuth::issuer(), 'sub' => (string) $uid, 'exp' => time() + 300 ) );
	check( is_array( Keys::verify( $jwt ) ), 'Keys::sign() signs with legacy key and verifies' );
	$upgraded = get_option( 'sp_identity_signing_keys' );
	check( str_starts_with( $upgraded[0]['private'], 'v1:k1:' ), 'Keys::sign() lazily re-sealed private key to v1:k1:' );

	$saltRotate = static fn ( string $salt, string $scheme ): string => 'secure_auth' === $scheme ? 'rotated-' . $tag : $salt;
	add_filter( 'salt', $saltRotate, PHP_INT_MAX, 2 );
	try {
		$jwt2 = Keys::sign( array( 'iss' => OAuth::issuer(), 'sub' => (string) $uid, 'exp' => time() + 300 ) );
		check( is_array( Keys::verify( $jwt2 ) ), 'rotating wp_salt(secure_auth) does not brick OIDC' );
	} finally {
		remove_filter( 'salt', $saltRotate, PHP_INT_MAX );
	}

	$masterKey = 'k2:mariadb-master-two,k1:mariadb-master-one';
	$jwt3      = Keys::sign( array( 'iss' => OAuth::issuer(), 'sub' => (string) $uid, 'exp' => time() + 300 ) );
	check( is_array( Keys::verify( $jwt3 ) ), 'key ring rotation signs and verifies' );
	$rotated = get_option( 'sp_identity_signing_keys' );
	check( str_starts_with( $rotated[0]['private'], 'v1:k2:' ), 'lazy re-seal promoted key from k1 to k2' );
} finally {
	remove_filter( 'sp_identity_master_key', $keyFilter );
	update_option( 'sp_identity_signing_keys', $savedKeys, false );
}

// 3. SP_TRUSTED_PROXIES & atomic reserve/release on MariaDB
$savedServer = array(
	'REMOTE_ADDR'           => $_SERVER['REMOTE_ADDR'] ?? null,
	'HTTP_X_FORWARDED_FOR'  => $_SERVER['HTTP_X_FORWARDED_FOR'] ?? null,
	'HTTP_CF_CONNECTING_IP' => $_SERVER['HTTP_CF_CONNECTING_IP'] ?? null,
);
$proxies     = '';
$proxyFilter = static function () use ( &$proxies ): string {
	return $proxies;
};
add_filter( 'sp_identity_trusted_proxies', $proxyFilter );
try {
	$_SERVER['REMOTE_ADDR']          = '10.2.3.4';
	$_SERVER['HTTP_X_FORWARDED_FOR'] = '1.1.1.1, 198.51.100.44, 10.2.3.5';
	check( '10.2.3.4' === Security::clientIp(), 'ignores XFF without SP_TRUSTED_PROXIES' );

	$proxies = '10.0.0.0/8';
	check( '198.51.100.44' === Security::clientIp(), 'returns rightmost untrusted hop behind SP_TRUSTED_PROXIES' );

	unset( $_SERVER['HTTP_X_FORWARDED_FOR'] );
	$_SERVER['HTTP_CF_CONNECTING_IP'] = '198.51.100.77';
	check( '10.2.3.4' === Security::clientIp(), 'ignores unconfigured CF-Connecting-IP behind SP_TRUSTED_PROXIES' );

	Plugin::$db->run( 'DELETE FROM ' . Plugin::$db->prefix . 'limits' );
	$allowed = 0;
	for ( $i = 0; $i < 8; $i++ ) {
		if ( Plugin::$security->reserve( "atomic-$tag", 4, 300 )['allowed'] ) {
			++$allowed;
		}
	}
	check( 4 === $allowed, 'atomic reserve() enforces strict max=4' );

	// Window-bound release does not decrement a newer window.
	$clock          = 20000;
	Security::$clock = static function () use ( &$clock ): int {
		return $clock;
	};
	try {
		$slotA = Plugin::$security->reserve( "rollover-$tag", 5, 300 );
		$clock = 20400;
		$slotB = Plugin::$security->reserve( "rollover-$tag", 5, 300 );
		Plugin::$security->release( "rollover-$tag", $slotA['created'], $slotA['prev_expires_at'], $slotA['expires_at'] );
		$row = Plugin::$db->row( 'SELECT hits, expires_at FROM ' . Plugin::$db->prefix . 'limits WHERE id=%s', Security::hash( "rollover-$tag" ) );
		check( 1 === (int) $row['hits'] && $slotB['expires_at'] === (int) $row['expires_at'], 'stale release does not decrement new window' );
	} finally {
		Security::$clock = null;
	}
	Plugin::$db->run( 'DELETE FROM ' . Plugin::$db->prefix . 'limits' );
} finally {
	remove_filter( 'sp_identity_trusted_proxies', $proxyFilter );
	foreach ( $savedServer as $k => $v ) {
		if ( null === $v ) {
			unset( $_SERVER[ $k ] );
		} else {
			$_SERVER[ $k ] = $v;
		}
	}
}

require_once ABSPATH . 'wp-admin/includes/user.php';
wp_delete_user( $uid );
echo "PASS Phase 4 identity hardening checks\n";
