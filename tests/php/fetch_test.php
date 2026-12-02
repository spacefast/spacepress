<?php

declare(strict_types=1);

require __DIR__ . '/../../runtime/SpacePress/bootstrap.php';
require __DIR__ . '/harness.php';

use SpacePress\Fetch;
use SpacePress\HttpError;

// The address policy, without a network: every range fetch denies.
$denied  = array(
	'0.0.0.0',
	'10.1.2.3',
	'100.64.0.1',
	'127.0.0.1',
	'169.254.169.254',
	'172.16.0.1',
	'172.31.255.255',
	'192.0.0.8',
	'192.0.2.1',
	'192.88.99.1',
	'192.168.1.1',
	'198.18.0.1',
	'198.51.100.1',
	'203.0.113.9',
	'224.0.0.1',
	'255.255.255.255',
	'::',
	'::1',
	'::ffff:127.0.0.1',
	'::ffff:10.0.0.1',
	'64:ff9b::7f00:1',
	'2001::1',
	'2001:db8::1',
	'2002:7f00:1::',
	'fc00::1',
	'fd00:ec2::254',
	'fe80::1',
	'fec0::1',
	'ff02::1',
);
$allowed = array( '1.1.1.1', '8.8.8.8', '172.32.0.1', '100.128.0.1', '2606:4700:4700::1111', '::ffff:1.1.1.1' );
eq(
	'private, loopback, link-local and special-purpose addresses are denied',
	array_values( array_filter( $denied, array( Fetch::class, 'allowed' ) ) ),
	array()
);
eq(
	'public addresses are allowed, including IPv4-mapped public ones',
	array_values( array_filter( $allowed, array( Fetch::class, 'allowed' ) ) ),
	$allowed
);

$code            = static function ( string $url ): string {
	try {
		Fetch::target( $url );
		return 'allowed';
	} catch ( HttpError $e ) {
		return $e->errorCode;
	}
};
Fetch::$resolver = static fn ( string $host ): array => match ( $host ) {
	'public.example' => array( '93.184.216.34' ),
	'internal.example' => array( '10.0.0.5' ),
	'mixed.example' => array( '93.184.216.34', '127.0.0.1' ),
	'v6.example' => array( 'fe80::1' ),
	default => array(),
};
eq(
	'URL policy: HTTPS only, no credentials, no local or platform hosts, every resolved address checked',
	array_map(
		$code,
		array(
			'https://public.example/x',
			'http://public.example/x',
			'ftp://public.example/',
			'https://user:pw@public.example/',
			'https://localhost/',
			'https://app.localhost/',
			'https://site.space.fast/',
			'https://internal.example/',
			'https://mixed.example/',
			'https://v6.example/',
			'https://127.0.0.1/',
			'https://[::1]/',
			'https://nowhere.example/',
			'https://169.254.169.254/latest/meta-data/',
		)
	),
	array(
		'allowed',
		'sp_fetch_scheme_denied',
		'sp_fetch_scheme_denied',
		'sp_fetch_credentials_denied',
		'sp_fetch_host_denied',
		'sp_fetch_host_denied',
		'sp_fetch_host_denied',
		'sp_fetch_address_denied',
		'sp_fetch_address_denied',
		'sp_fetch_address_denied',
		'sp_fetch_address_denied',
		'sp_fetch_address_denied',
		'sp_fetch_upstream_unavailable',
		'sp_fetch_address_denied',
	)
);
eq(
	'a plugin\'s locked hosts are checked before resolution, on every hop',
	array_map(
		static function ( string $url ): string {
			try {
				Fetch::target( $url, array( 'public.example' ) );
				return 'allowed';
			} catch ( HttpError $e ) {
				return $e->errorCode;
			}
		},
		array( 'https://public.example/x', 'https://PUBLIC.example./y', 'https://other.example/', 'https://internal.example/' )
	),
	array( 'allowed', 'allowed', 'sp_fetch_host_denied', 'sp_fetch_host_denied' )
);
eq(
	'a trailing root dot and case name the same host the policy checks and the pin covers',
	array(
		Fetch::target( 'https://PUBLIC.example./a' ),
		$code( 'https://internal.example./' ),
		$code( 'https://site.space.fast./' ),
		$code( 'https://a..example/' ),
		Fetch::target( 'https://public.example./', array( 'public.example' ) ),
	),
	array(
		array( 'public.example', 443, '93.184.216.34' ),
		'sp_fetch_address_denied',
		'sp_fetch_host_denied',
		'sp_fetch_host_denied',
		array( 'public.example', 443, '93.184.216.34' ),
	)
);
eq(
	'the checked address is the one the connection is pinned to',
	Fetch::target( 'https://public.example:8443/a' ),
	array( 'public.example', 8443, '93.184.216.34' )
);
Fetch::$resolver = null;

$type = static function ( callable $f ): string {
	try {
		$f();
		return 'ok';
	} catch ( \SpacePress\JsError $e ) {
		return $e->getMessage();
	} catch ( HttpError $e ) {
		return $e->errorCode;
	}
};
eq(
	'request shape is checked before any network work',
	array(
		$type( fn () => Fetch::call( 42 ) ),
		$type( fn () => Fetch::call( 'https://a.example/', array( 'method' => 'CONNECT' ) ) ),
		$type(
			fn () => Fetch::call(
				'https://a.example/',
				array(
					'method' => 'GET',
					'body'   => 'x',
				)
			)
		),
		$type( fn () => Fetch::call( 'https://a.example/', array( 'headers' => array( 'x-a' => "b\r\nInjected: 1" ) ) ) ),
		$type(
			fn () => Fetch::call(
				'https://a.example/',
				array(
					'method' => 'POST',
					'body'   => str_repeat( 'x', Fetch::MAX_BODY + 1 ),
				)
			)
		),
		$type( fn () => Fetch::call( 'https://a.example/', array( 'redirect' => 'never' ) ) ),
		$type(
			fn () => Fetch::call(
				'https://a.example/',
				array(
					'method' => 'POST',
					'body'   => new \SpacePress\JsArray( array() ),
				)
			)
		),
		$type( fn () => Fetch::call( 'https://a.example/', array( 'signal' => true ) ) ),
		$type( fn () => Fetch::call( 'https://a.example/', array( 'method' => 1 ) ) ),
	),
	array(
		'fetch() needs a URL string or URL',
		'sp_fetch_method_denied',
		'Request with GET method cannot have body.',
		'Headers: invalid header value',
		'sp_fetch_payload_too_large',
		"fetch() redirect must be 'follow', 'manual' or 'error'",
		'fetch() body must be a string or URLSearchParams',
		"fetch() init option signal isn't available in SpacePress code",
		'fetch() method must be a string',
	)
);

// Headers, URLSearchParams and Response, as the WHATWG classes behave (Node prints the same).
$h = new \SpacePress\FetchHeaders( new \SpacePress\JsArray( array( new \SpacePress\JsArray( array( 'X-A', ' 1 ' ) ), new \SpacePress\JsArray( array( 'x-a', '2' ) ) ) ) );
$p = \SpacePress\JsUrlSearchParams::construct( 'a=1&b=two+words&a=%C3%A9&c&%zz=%' );
$r = new \SpacePress\FetchResponse( 200, 'OK', 'https://a.example/', false, \SpacePress\FetchHeaders::received( array( 'x' => 'y' ) ), '{"a":1}' );
eq(
	'Headers join repeated names; URLSearchParams parse and serialize like the URL Standard; a body reads once',
	array(
		$h->get( 'x-A' ),
		$h->sorted(),
		(string) $p,
		$p->getAll( 'a' )->a,
		$p->get( '%zz' ),
		$r->ok,
		$r->json()->p,
		$r->bodyUsed(),
		$type( fn () => $r->text() ),
		$type( fn () => $r->headers->set( 'x', 'z' ) ),
	),
	array(
		'1, 2',
		array( 'x-a' => '1, 2' ),
		'a=1&b=two+words&a=%C3%A9&c=&%25zz=%25',
		array( '1', 'é' ),
		'%',
		true,
		array( 'a' => 1 ),
		true,
		'Body is unusable: Body has already been read',
		'immutable',
	)
);

// Location resolution, RFC 3986 §5.2: query-only and fragment-only references keep the base path.
foreach ( array(
	array( 'https://api.example/items/42', '?page=2', 'https://api.example/items/42?page=2' ),
	array( 'https://api.example/items/42?x=1', '#frag', 'https://api.example/items/42?x=1' ),
	array( 'https://api.example/a/b/c', '../d', 'https://api.example/a/d' ),
	array( 'https://api.example/a/b/c', './d?q', 'https://api.example/a/b/d?q' ),
	array( 'https://api.example/a/b', '../../../x', 'https://api.example/x' ),
	array( 'https://api.example:8443/a/b', '/c', 'https://api.example:8443/c' ),
	array( 'https://api.example/a', '//other.example/x', 'https://other.example/x' ),
) as [$base, $location, $expected] ) {
	eq( "Location $location against $base", Fetch::resolveUrl( $base, $location ), $expected );
}

// The pin fails closed before anything is sent. A local listener stands in for the target, and the
// successful handle names an unresolvable host: only the explicit pin can reach the listener. The
// failed pin uses localhost, which would reach it unpinned, and must send nothing. The listener
// doesn't complete TLS, so libcurl may clear PRIMARY_IP on failure; observe the pin options and socket.
$server = stream_socket_server( 'tcp://127.0.0.1:0', $errno, $errstr );
$port   = (int) substr( strrchr( stream_socket_get_name( $server, false ), ':' ), 1 );
stream_set_blocking( $server, false );
$attempt              = static function ( ?callable $setopt, string $host = 'localhost', string $address = '127.0.0.1', ?int $to = null ) use ( $port ): array {
	$to ??= $port;
	$curl = curl_init( 'https://' . ( str_contains( $host, ':' ) ? "[$host]" : $host ) . ":$to/secret?token=1" );
	curl_setopt_array(
		$curl,
		array(
			CURLOPT_RETURNTRANSFER => true,
			CURLOPT_TIMEOUT        => 2,
			CURLOPT_CONNECTTIMEOUT => 2,
			CURLOPT_SSL_VERIFYPEER => false,
			CURLOPT_POSTFIELDS     => 'leak',
			CURLOPT_PROXY          => '',
		)
	);
	$options  = array();
	$setopt ??= curl_setopt( ... );
	$pinned   = Fetch::pin(
		$curl,
		$host,
		$to,
		$address,
		static function ( $handle, int $option, mixed $value ) use ( $setopt, &$options ): bool {
			$options[ $option ] = $value;
			return $setopt( $handle, $option, $value );
		}
	);
	curl_exec( $curl );
	return array( $pinned, (int) curl_getinfo( $curl, CURLINFO_REQUEST_SIZE ), $options );
};
$accepted             = static function ( $listener = null ) use ( $server ): int {
	$listener ??= $server;
	$n          = 0;
	// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- An empty nonblocking accept ends the drain loop.
	while ( ( $peer = @stream_socket_accept( $listener, 0 ) ) !== false ) {
		++$n;
		fclose( $peer );
	}
	return $n;
};
[$pinned, , $options] = $attempt( null, 'spacepress-pin.invalid' );
eq(
	'a pinned handle connects to the checked address over HTTPS without DNS',
	array( $pinned, $options[ CURLOPT_RESOLVE ], $options[ CURLOPT_PROTOCOLS ], $accepted() ),
	array( true, array( "spacepress-pin.invalid:$port:127.0.0.1" ), CURLPROTO_HTTPS, 1 )
);
$failing         = static fn ( \CurlHandle $c, int $option, mixed $value ): bool => $option === CURLOPT_RESOLVE ? false : curl_setopt( $c, $option, $value );
[$pinned, $sent] = $attempt( $failing );
eq( 'when the pin can\'t be set, the handle never reaches the target and sends no request', array( $pinned, $accepted(), $sent ), array( false, 0, 0 ) );
fclose( $server );
// An IP-literal host is the checked address: no name to pin, and libcurl can't parse an IPv6
// literal as a CURLOPT_RESOLVE host, so the handle connects to it directly over HTTPS only.
$server6 = stream_socket_server( 'tcp://[::1]:0', $errno, $errstr );
$port6   = (int) substr( strrchr( stream_socket_get_name( $server6, false ), ':' ), 1 );
stream_set_blocking( $server6, false );
[$pinned, , $options] = $attempt( null, '::1', '::1', $port6 );
eq(
	'a pinned IPv6-literal handle connects to that address with no resolve entry',
	array( $pinned, array_key_exists( CURLOPT_RESOLVE, $options ), $options[ CURLOPT_PROTOCOLS ], $accepted( $server6 ) ),
	array( true, false, CURLPROTO_HTTPS, 1 )
);
fclose( $server6 );

finish( 'fetch' );
