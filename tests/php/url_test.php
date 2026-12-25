<?php

declare(strict_types=1);

/*
 * JsUrl reads an ordinary ASCII address with PHP's Uri\WhatWg\Url and every other one with the bundled
 * rowbot/url. Both must give the same answers, and a URL must keep them when it moves from one to the other.
 */

require __DIR__ . '/../../runtime/SpacePress/bootstrap.php';
require __DIR__ . '/harness.php';

use SpacePress\Js;
use SpacePress\JsError;
use SpacePress\JsUndefined;
use SpacePress\JsUrl;
use SpacePress\Vendor\Rowbot\URL\URL as Bundled;

$loaded = static fn (): array => array_filter( get_declared_classes(), static fn ( string $class ): bool => str_starts_with( $class, 'SpacePress\\Vendor\\Rowbot\\' ) );

$url  = JsUrl::construct( 'https://user:pw@Example.com:8443/a/../b?c=1#d' );
$read = array_map( $url->get( ... ), JsUrl::PROPERTIES );
eq( 'an ordinary address is read in full', $read, array( 'https://user:pw@example.com:8443/b?c=1#d', 'https://example.com:8443', 'https:', 'user', 'pw', 'example.com:8443', 'example.com', '8443', '/b', '?c=1', '#d' ) );
eq( 'a relative address with a base', JsUrl::construct( '../x?y', $url )->toString(), 'https://user:pw@example.com:8443/x?y' );
eq( 'canParse with a base', array( JsUrl::canParse( '/x', 'https://h.test' ), JsUrl::parse( 'mailto:a@b.test' )?->get( 'origin' ) ), array( true, 'null' ) );
eq( 'reading ordinary addresses loads no bundled parser', $loaded(), array() );
eq( 'an invalid address with a base, or with an invalid base', array( JsUrl::canParse( 'http://[::1', 'https://h.test' ), JsUrl::parse( '/x', 'nope' ) ), array( false, null ) );
eq(
	'a blob address has the origin of the address after it, and none when it has a host or a folder',
	array_map( static fn ( string $rest ): string => JsUrl::construct( "blob:$rest" )->get( 'origin' ), array( 'https://a.test:8443/id', 'http://a.test/id', 'ftp://a.test/id', 'file:///x', 'x', '', '//a.test', '//a.test/x', '/https:a.test', '//h/https:a.test' ) ),
	array( 'https://a.test:8443', 'http://a.test', 'null', 'null', 'null', 'null', 'null', 'null', 'null', 'null' )
);

$params = $url->get( 'searchParams' );
check( 'searchParams keeps its identity', $url->get( 'searchParams' ) === $params );
eq( 'moving to the bundled parser changes no component', array_map( $url->get( ... ), JsUrl::PROPERTIES ), $read );
$params->append( 'e', 'f g' );
eq( 'searchParams writes to its URL', $url->toString(), 'https://user:pw@example.com:8443/b?c=1&e=f+g#d' );
$url->set( 'search', '?z=1' );
eq( 'a URL write updates its searchParams', array( $url->get( 'searchParams' ) === $params, $params->toString() ), array( true, 'z=1' ) );

// PHP refuses a last host label that starts with a number past 2^32; Node and the bundled parser accept it.
eq( 'a valid host that PHP refuses', array( JsUrl::canParse( 'https://4294967296a/' ), JsUrl::parse( 'x', 'https://a.999999999999a/' )?->toString() ), array( true, 'https://a.999999999999a/x' ) );

// PHP, like Node 22, keeps a first folder that starts like a drive letter; the URL Standard drops it.
eq( 'a file address with a folder that starts like a drive', array( JsUrl::construct( 'file:///C:x/../y' )->toString(), JsUrl::construct( '/y', 'file:///C:x/a' )->toString() ), array( 'file:///y', 'file:///y' ) );

$message = static function ( string $input, mixed $base = JsUndefined::Value ): string {
	try {
		return JsUrl::construct( $input, $base )->toString();
	} catch ( JsError $e ) {
		return $e->jsName . ': ' . $e->getMessage();
	}
};
eq( 'parse failures keep their messages', array( $message( 'nope' ), $message( '/x', 'also-nope' ), $message( 'http://[::1' ) ), array( 'TypeError: Invalid URL', 'TypeError: Invalid base URL', 'TypeError: Invalid URL' ) );
$ordinary = JsUrl::construct( 'https://h.test/a' );
try {
	$ordinary->set( 'href', 'nope' );
	$failed_write = 'written';
} catch ( JsError $e ) {
	$failed_write = $e->jsName;
}
eq( 'a refused write leaves the URL as it was', array( $failed_write, $ordinary->toString() ), array( 'TypeError', 'https://h.test/a' ) );

// Every WPT case: through JsUrl, and through the bundled parser alone. Then every setter, on each.
$inner = static function ( JsUrl $url ): object {
	return ( new ReflectionProperty( JsUrl::class, 'url' ) )->getValue( $url );
};
$parts  = static fn ( JsUrl|Bundled $url ): array => array_map( static fn ( string $name ): string => $url instanceof JsUrl ? $url->get( $name ) : $url->$name, JsUrl::PROPERTIES );
$writes = array(
	'href'     => array( 'https://new.test/p?q#r', 'http://h:0x/' ),
	'protocol' => array( 'http', 'https:', 'ftp', 'mailto', 'x y' ),
	'username' => array( '', 'me', 'a:b@é' ),
	'password' => array( '', 'p%20w', '#/?' ),
	'host'     => array( '', 'new.test:81', 'xn--a.test', '[::1]:80', 'a b' ),
	'hostname' => array( '', 'new.test', 'é.test', '1.2.3' ),
	'port'     => array( '', '80', '443', '8080x', '99999' ),
	'pathname' => array( '', '/a b/../c', '//x', '\\y', '%2e%2E/z' ),
	'search'   => array( '', '?', 'a=b c', '?x=é&y' ),
	'hash'     => array( '', '#', '#`h i' ),
);
$cases       = array_filter( json_decode( (string) file_get_contents( dirname( __DIR__ ) . '/differential/url-wpt.json' ), true, 512, JSON_THROW_ON_ERROR ), is_array( ... ) );
$native      = 0;
$differences = array();
foreach ( $cases as $case ) {
	$base     = $case['base'] ?? null;
	$from     = static fn (): ?JsUrl => JsUrl::parse( $case['input'], $base ?? JsUndefined::Value );
	$bundled  = Bundled::parse( $case['input'], $base );
	$parsed   = $from();
	$can      = JsUrl::canParse( $case['input'], $base ?? JsUndefined::Value );
	$expected = null === $bundled ? null : $parts( $bundled );
	if ( $can !== ( null !== $bundled ) || ( null === $parsed ? null : $parts( $parsed ) ) !== $expected ) {
		$differences[] = $case['input'];
	}
	if ( null === $parsed || $inner( $parsed ) instanceof Bundled ) {
		continue;
	}
	++$native;
	foreach ( $writes as $name => $values ) {
		foreach ( $values as $value ) {
			$ours   = $from();
			$theirs = Bundled::parse( $case['input'], $base );
			$errors = array( false, false );
			try {
				$ours->set( $name, $value );
			} catch ( JsError ) {
				$errors[0] = true;
			}
			try {
				$theirs->$name = $value;
			} catch ( \SpacePress\Vendor\Rowbot\URL\Exception\TypeError ) {
				$errors[1] = true;
			}
			if ( $errors[0] !== $errors[1] || $parts( $ours ) !== $parts( $theirs ) || $ours->get( 'searchParams' )->toString() !== $theirs->searchParams->toString() ) {
				$differences[] = "{$case['input']} $name=$value";
			}
		}
	}
}
eq( 'both parsers agree on every WPT case and every write', $differences, array() );
check( 'PHP parses most of the valid WPT cases', count( $cases ) > 800 && $native > 300, array( count( $cases ), $native ) );

finish( 'url' );
