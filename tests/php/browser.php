<?php

declare(strict_types=1);

/*
 * What a browser does against a test site from tests/php/wp.php: HTTP requests and the headers they
 * answer with, a signed-in user's cookie and nonces, and HTML read through XPath. Loaded by wp.php.
 */

/**
 * A list on one of core's own routes, over HTTP with an application password (`name:password`): [status, total, ids].
 * The list must not be empty, so two that match prove something.
 *
 * @return array{int, ?string, list<int>}
 */
function wpCoreList( WpSite $site, string $credential, string $route, string $query = '' ): array {
	$r   = wpHttp( $site->url() . "/wp-json/wp/v2/$route?$query", 'GET', array( 'Authorization: Basic ' . base64_encode( $credential ) ) );
	$ids = array_column( json_decode( $r['body'], true ), 'id' );
	check( "/wp/v2/$route?$query lists rows", 200 === $r['status'] && array() !== $ids, $r['body'] );

	return array( $r['status'], $r['headers']['x-wp-total'][0] ?? null, $ids );
}

/**
 * One HTTP request. Each header name is lowercased and holds the list of values the response sent.
 * $body, when given, is sent as the request body; $curl adds options (CURLOPT_PATH_AS_IS, ...).
 *
 * @return array{status: int, headers: array<string, list<string>>, body: string}
 */
function wpHttp( string $url, string $method = 'GET', array $headers = array(), ?string $body = null, int $timeout = 30, array $curl = array() ): array {
	$ch      = curl_init( $url );
	$out     = array();
	$options = array(
		CURLOPT_CUSTOMREQUEST  => $method,
		CURLOPT_NOBODY         => 'HEAD' === $method,
		CURLOPT_RETURNTRANSFER => true,
		CURLOPT_TIMEOUT        => $timeout,
		CURLOPT_HTTPHEADER     => $headers,
		CURLOPT_HEADERFUNCTION => static function ( $ch, string $line ) use ( &$out ): int {
			if ( str_contains( $line, ':' ) ) {
				[$name, $value]                       = explode( ':', $line, 2 );
				$out[ strtolower( trim( $name ) ) ][] = trim( $value );
			}
			return strlen( $line );
		},
	);
	if ( null !== $body ) {
		$options[ CURLOPT_POSTFIELDS ] = $body;
	}
	curl_setopt_array( $ch, $curl + $options );
	$text = (string) curl_exec( $ch );
	return array(
		'status'  => (int) curl_getinfo( $ch, CURLINFO_RESPONSE_CODE ),
		'headers' => $out,
		'body'    => $text,
	);
}

/**
 * One GET, read as a browser's address bar sees it: no headers kept, the type the server declared
 * and where a redirect points.
 *
 * @return array{status: int, type: string, body: string, location: ?string}
 */
function wpGet( string $url, int $timeout = 30 ): array {
	$ch = curl_init( $url );
	curl_setopt_array(
		$ch,
		array(
			CURLOPT_RETURNTRANSFER => true,
			CURLOPT_TIMEOUT        => $timeout,
		)
	);
	$body = (string) curl_exec( $ch );
	return array(
		'status'   => (int) curl_getinfo( $ch, CURLINFO_RESPONSE_CODE ),
		'type'     => (string) curl_getinfo( $ch, CURLINFO_CONTENT_TYPE ),
		'body'     => $body,
		'location' => curl_getinfo( $ch, CURLINFO_REDIRECT_URL ) ?: null,
	);
}

/** A logged-in cookie for $user, valid for an hour, under a session token of its own, as signing in makes one. */
function wpLoginCookie( int $user ): string {
	$expires = time() + 3600;
	return wp_generate_auth_cookie( $user, $expires, 'logged_in', WP_Session_Tokens::get_instance( $user )->create( $expires ) );
}

/** The request header that sends a logged-in cookie. */
function wpCookieHeader( string $cookie ): string {
	return 'Cookie: ' . LOGGED_IN_COOKIE . '=' . rawurlencode( $cookie );
}

/**
 * The nonce for $action that a page $user opened under $cookie carries: WordPress binds a nonce to
 * the session token in the cookie. Leaves this process signed out.
 */
function wpNonce( int $user, string $cookie, string $action = 'wp_rest' ): string {
	$_COOKIE[ LOGGED_IN_COOKIE ] = $cookie;
	wp_set_current_user( $user );
	try {
		return wp_create_nonce( $action );
	} finally {
		wp_set_current_user( 0 );
		unset( $_COOKIE[ LOGGED_IN_COOKIE ] );
	}
}

/** An HTML document (UTF-8) to query with XPath. */
function htmlXPath( string $html ): DOMXPath {
	$doc = new DOMDocument();
	$doc->loadHTML( '<?xml encoding="utf-8"?>' . $html, LIBXML_NOERROR | LIBXML_NOWARNING );
	return new DOMXPath( $doc );
}

/** The `window.spAdmin` bootstrap a rendered SpacePress Admin page hands its client. */
function spAdminBoot( string $html ): array {
	preg_match( '/window\.spAdmin = (\{[^\n]*\});/', $html, $matches );
	return json_decode( $matches[1], true, 512, JSON_THROW_ON_ERROR );
}
