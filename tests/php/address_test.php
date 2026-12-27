<?php

declare(strict_types=1);

// SpacePress\Wp\Address: the one reading of an address that rules, the proxy and whatever serves a page share.

require __DIR__ . '/harness.php';

use SpacePress\Wp\Address;

$home = 'https://garden.example/';
function home_url( string $path = '' ): string {
	return rtrim( $GLOBALS['home'], '/' ) . $path;
}
function wp_parse_url( string $url, int $part = -1 ): mixed {
	return parse_url( $url, $part );
}
require __DIR__ . '/../../runtime/SpacePress/bootstrap.php';

$ask = static function ( string $uri, ?string $host = 'garden.example' ): ?Address {
	$_SERVER['REQUEST_URI'] = $uri;
	unset( $_SERVER['HTTP_HOST'] );
	if ( null !== $host ) {
		$_SERVER['HTTP_HOST'] = $host;
	}
	return Address::here();
};

// One spelling for one path, and what is sent stays as it is for a cache's key.
foreach ( array(
	'/notes/a'            => '/notes/a',
	'/%6Eotes/%7Ea'       => '/notes/~a',
	'/caf%C3%A9'          => '/caf%C3%A9',
	"/caf\xC3\xA9"        => '/caf%C3%A9',
	'/a b"<>^`{}|'        => '/a%20b%22%3C%3E%5E%60%7B%7D|',
	'/a%2Fb'              => '/a%2Fb',
	'/a:80'               => '/a:80',
	"/it's"               => '/it%27s',
) as $sent => $path ) {
	$address = $ask( $sent );
	eq( "path of $sent", array( $address->path, $address->clear ), array( $path, true ) );
	eq( "the same path again: $sent", Address::of( $address->path )->path, $path );
}

// What two readers take for different paths is clear to nobody.
foreach ( array( '/a//b', '//a', 'a', '', '/a/../b', '/a/%2e%2E/b', '/a/.', '/%2e', '/a\\b', '/%%36Dembers', '/a%', '/a%zz', '/a%00', "/a\x01", '/a#b', '/a?b#c', '/%ff', 'http://garden.example/a', '*' ) as $sent ) {
	eq( "clear: $sent", $ask( $sent )?->clear, false );
}
eq( 'dots inside a name are clear', $ask( '/a..b/.well-known/c.' )->clear, true );
// An unclear address leads to no clear one, whatever is made of it.
$odd = $ask( '/a#b' );
eq( 'unclear stays unclear', array( $odd->at( '/c' )->clear, $odd->to( '/c' )->clear, $odd->asked()->clear, $odd->shared()->clear, $odd->with( '/c', array() )->clear ), array( false, false, false, false, false ) );

// A host with an optional port, and nothing else.
foreach ( array(
	'garden.example'      => 'garden.example',
	'Garden.Example:8080' => 'garden.example',
	'garden.example.'     => 'garden.example',
	'my_host'             => 'my_host',
	'127.0.0.1:80'        => '127.0.0.1',
	'[::1]:80'            => '[::1]',
) as $sent => $host ) {
	eq( "host $sent", $ask( '/', $sent )->host(), $host );
}
foreach ( array( '', 'x?', 'x#', 'x/', 'x\\y', 'garden.example:80?', 'garden.example:', 'garden.example:99999', 'a, b', 'u@garden.example', 'a..b', '-a', "gärten.example", 'x y', '[::1', '::1', str_repeat( 'a', 254 ), "x\n" ) as $sent ) {
	eq( 'no host: ' . json_encode( $sent ), $ask( '/', $sent )->host(), null );
}
eq( 'no Host header', $ask( '/', null )->host(), null );
eq( 'a page has the home URL\'s host', Address::of( '/a' )->host(), 'garden.example' );
eq( 'as this visitor asks it', Address::of( '/a' )->asked()->host(), null );

// The query: every value of a name, and names PHP would change.
$address = $ask( '/a?x=1&x=2&a.b=c+d&%5F%5F=s' );
eq( 'pairs', $address->pairs(), array( 'x' => array( '1', '2' ), 'a.b' => 'c d', '__' => 's' ) );
eq( 'text', Address::text( $address->pairs() ), 'x=1&x=2&a.b=c%20d&__=s' );
eq( 'the share link\'s secret, apart', array( \SpacePress\Wp\RouteRequest::query( $address->query ), \SpacePress\Wp\RouteRequest::share( $address->query ) ), array( 'x=1&x=2&a.b=c+d', '%5F%5F=s' ) );
eq( 'a quote in a query is written as a URL keeps it', Address::text( array( 'a' => "it's" ) ), 'a=it%27s' );
eq( 'same', array( Address::of( '/a?b=%31' )->same( Address::of( '/%61?b=1' ) ), Address::of( '/a?b=1' )->same( Address::of( '/a' ) ) ), array( true, false ) );
eq( 'less of the query', array( $address->asking( 'x=1' )->uri(), $address->asking( null )->uri(), $ask( '/a?' )->uri() ), array( '/a?x=1', '/a', '/a?' ) );

// Once made, it holds for the request, also after WordPress has put a backslash before a quote.
$address                = $ask( "/it's?q=it's" );
$_SERVER['REQUEST_URI'] = addslashes( "/it%27s?q=it's" );
check( 'the address stays as it was sent', Address::here() === $address );
$_SERVER['REQUEST_URI'] = '/other';
eq( 'another address, another object', Address::here()->path, '/other' );
Address::enter( Address::of( '/led/here?a=1' ) );
eq( 'a rule leads elsewhere', array( $_SERVER['REQUEST_URI'], $_SERVER['QUERY_STRING'], Address::here()->path ), array( '/led/here?a=1', 'a=1', '/led/here' ) );

// Below a folder.
$home = 'https://garden.example/blog/';
eq( 'below the folder', array_map( static fn ( string $uri ): ?string => $ask( $uri )?->path, array( '/blog', '/blog/', '/blog/a', '/blogs/a', '/a' ) ), array( '/', '/', '/a', null, null ) );
eq( 'with the folder', array( Address::of( '/a?b=1' )->uri(), $ask( '/blog/a?b=1' )->at( '/c' )->uri(), Address::from( 'https://garden.example/blog/a' )->path ), array( '/blog/a?b=1', '/blog/c?b=1', '/a' ) );
finish( 'address' );
