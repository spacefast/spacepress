<?php

declare(strict_types=1);

// SpacePress\JsBigInt against Node: tests/php/fixtures/bigint-vectors.json holds random operands and
// Node's result for every operation (regenerate with `node tests/php/fixtures/bigint-vectors.mjs
// > tests/php/fixtures/bigint-vectors.json`). Pure PHP, no GMP or bcmath.

require __DIR__ . '/../../runtime/SpacePress/bootstrap.php';

use SpacePress\JsBigInt as B;

$vectors  = json_decode( file_get_contents( __DIR__ . '/fixtures/bigint-vectors.json' ), true, 512, JSON_THROW_ON_ERROR );
$show     = static function ( callable $f ): string {
	try {
		$r = $f();
		return match ( true ) {
			is_string( $r ) => $r,
			is_bool( $r ) => $r ? 'true' : 'false',
			is_int( $r ), is_float( $r ) => \SpacePress\Js::numStr( $r ),
			default => (string) $r,
		};
	} catch ( \SpacePress\JsError $e ) {
		return $e->jsName;
	}
};
$failures = 0;
$checked  = 0;
foreach ( $vectors as $i => $row ) {
	[$as, $bs, $ss] = $row;
	[$a, $b, $s]    = array( B::fromDecimal( $as ), B::fromDecimal( $bs ), B::fromDecimal( $ss ) );
	$e              = B::fromInt( abs( (int) $ss ) % 7 );
	// Long division is the costliest operation: run it once for both its columns.
	try {
		$qr = $a->divRem( $b );
	} catch ( \SpacePress\JsError $error ) {
		$qr = $error;
	}
	$got = array(
		$as,
		$bs,
		$ss,
		$show( fn () => $a->add( $b ) ),
		$show( fn () => $a->sub( $b ) ),
		$show( fn () => $a->mul( $b ) ),
		$show( fn () => $qr instanceof \Throwable ? throw $qr : $qr[0] ),
		$show( fn () => $qr instanceof \Throwable ? throw $qr : $qr[1] ),
		$show( fn () => $a->bitwise( '&', $b ) ),
		$show( fn () => $a->bitwise( '|', $b ) ),
		$show( fn () => $a->bitwise( '^', $b ) ),
		$show( fn () => $a->not() ),
		$show( fn () => $a->shift( $s, true ) ),
		$show( fn () => $a->shift( $s, false ) ),
		$show( fn () => $a->compare( $b ) < 0 ),
		$show( fn () => $a->equals( $b ) ),
		$show( fn () => $a->pow( $e ) ),
		$show( fn () => $a->toRadix( 16 ) ),
		$show( fn () => $a->toRadix( 36 ) ),
		$show( fn () => $a->toNumber() ),
		$show( fn () => $a->asN( 64, true ) ),
		$show( fn () => $a->asN( 13, false ) ),
	);
	foreach ( $row as $k => $want ) {
		++$checked;
		if ( $got[ $k ] !== $want ) {
			++$failures;
			if ( $failures <= 10 ) {
				fwrite( STDERR, "vector $i column $k: $as $bs $ss: want $want, got {$got[$k]}\n" ); }
		}
	}
}
echo "bigint: $checked checked, $failures failed\n";
exit( 0 === $failures ? 0 : 1 );
