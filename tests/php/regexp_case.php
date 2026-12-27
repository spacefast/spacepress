<?php

declare(strict_types=1);

/*
 * `i` without the u flag on every UTF-16 unit, against Node: php tests/php/regexp_case.php. It runs as four
 * processes, each with a quarter of the units.
 *
 * Node says for each unit which units each kind of pattern finds. A unit that only finds itself is counted and
 * not listed.
 */

require __DIR__ . '/../../runtime/SpacePress/bootstrap.php';

use SpacePress\RegExp;

if ( ! isset( $argv[1] ) ) {
	$parts = array_map( static fn ( int $part ) => proc_open( array( PHP_BINARY, __FILE__, (string) $part ), array(), $none ), range( 0, 3 ) );
	exit( max( array_map( 'proc_close', $parts ) ) );
}
$part = (int) $argv[1];

$node = <<<'JS'
const unit = (c) => String.fromCharCode(c), hex = (c) => `\\u${c.toString(16).padStart(4, "0")}`;
// Units that could be equal in some way of ignoring case, by every way there is.
const kin = new Map();
for (let c = 0; c < 65536; c++) for (const key of new Set([unit(c), unit(c).toLowerCase(), unit(c).toUpperCase(), unit(c).toUpperCase().toLowerCase(), unit(c).normalize("NFKC").toLowerCase()])) kin.set(key, [...(kin.get(key) ?? []), c]);
const near = Array.from({ length: 65536 }, () => new Set());
for (const list of kin.values()) if (list.length < 60) for (const a of list) for (const b of list) near[a].add(b);
const out = [];
for (let c = 0; c < 65536; c++) {
  const others = [...near[c]].filter((d) => d !== c);
  if (!others.length) continue;
  const [literal, set, not, range, back] = [new RegExp(`^${hex(c)}$`, "i"), new RegExp(`^[${hex(c)}]$`, "i"), new RegExp(`^[^${hex(c)}]$`, "i"), new RegExp(`^[${hex(Math.max(0, c - 1))}-${hex(Math.min(65535, c + 1))}]$`, "i"), /^(.)\1$/i];
  out.push([c, others, others.map((d) => [literal.test(unit(d)), set.test(unit(d)), not.test(unit(d)), range.test(unit(d)), back.test(unit(c) + unit(d))].map(Number).join("")).join(" ")]);
}
// Which units a whole pattern finds in all of them.
const all = Array.from({ length: 65536 }, (_, c) => unit(c)).join("-");
const whole = ["\\w", "\\W", "[\\w]", "[^\\W]", "[\\W\\d]", "\\b.\\b", "[^\\w-]", "[a-z]", "[^a-z]", "[\\u0100-\\u024f]", "[^\\u0100-\\u024f]", "[\\u1c80-\\u1fff]", "[\\u0000-\\uffff]", "[\\u2c00-\\ud900]", "[Z-a]", ".", "\\s", "[^\\s]", "(?:\\u0131|\\u0130|\\u017f|\\u212a)", "[^\\u00df\\u00b5]"];
const found = whole.map((source) => { let h = 0, n = 0; for (const m of all.matchAll(new RegExp(source, "gi"))) { n++; h = (Math.imul(h, 31) + m.index) >>> 0; } return [source, n, h]; });
process.stdout.write(JSON.stringify({ out, found }));
JS;
$run    = proc_open( array( 'node', '-e', $node ), array( 1 => array( 'pipe', 'w' ) ), $pipes );
$answer = json_decode( (string) stream_get_contents( $pipes[1] ), true );
if ( 0 !== proc_close( $run ) || ! is_array( $answer ) ) {
	fwrite( STDERR, "node failed\n" );
	exit( 1 );
}
/** A unit as RegExp holds it: half of a pair is a character of its own there. */
$unit   = static fn ( int $c ): string => mb_chr( $c >= 0xD800 && $c <= 0xDFFF ? 0x100000 + $c : $c, 'UTF-8' );
$hex    = static fn ( int $c ): string => sprintf( '\u%04x', $c );
$back   = new RegExp( '^(.)\1$', 'i' );
$passed = 0;
$failed = array();
$check  = static function ( string $what, mixed $got, mixed $expected ) use ( &$passed, &$failed ): void {
	if ( $got === $expected ) {
		++$passed;
	} else {
		$failed[] = "$what: " . json_encode( $got ) . ', and Node has ' . json_encode( $expected );
	}
};
$tests  = static fn ( RegExp $re, string $text ): string => null === $re->matchAt( $text, 0 ) ? '0' : '1';
$listed = array_column( $answer['out'], null, 0 );
for ( $c = $part; $c < 65536; $c += 4 ) {
	$literal = new RegExp( '^' . $hex( $c ) . '$', 'i' );
	$set     = new RegExp( '^[' . $hex( $c ) . ']$', 'i' );
	$not     = new RegExp( '^[^' . $hex( $c ) . ']$', 'i' );
	$check( $hex( $c ), $tests( $literal, $unit( $c ) ) . $tests( $set, $unit( $c ) ) . $tests( $not, $unit( $c ) ) . $tests( $back, $unit( $c ) . $unit( $c ) ), in_array( $c, array( 10, 13, 0x2028, 0x2029 ), true ) ? '1100' : '1101' );
	if ( isset( $listed[ $c ] ) ) {
		$range = new RegExp( '^[' . $hex( max( 0, $c - 1 ) ) . '-' . $hex( min( 65535, $c + 1 ) ) . ']$', 'i' );
		$got   = array_map( static fn ( int $d ): string => $tests( $literal, $unit( $d ) ) . $tests( $set, $unit( $d ) ) . $tests( $not, $unit( $d ) ) . $tests( $range, $unit( $d ) ) . $tests( $back, $unit( $c ) . $unit( $d ) ), $listed[ $c ][1] );
		$check( $hex( $c ) . ' beside others', implode( ' ', $got ), $listed[ $c ][2] );
	}
}
$all = implode( '-', array_map( $unit, range( 0, 65535 ) ) );
foreach ( $answer['found'] as $i => [$source, $count, $hash] ) {
	if ( $i % 4 !== $part ) {
		continue;
	}
	$n    = 0;
	$h    = 0;
	$byte = 0;
	$at   = 0;
	foreach ( ( new RegExp( $source, 'gi' ) )->matches( $all ) as $match ) {
		$at  += mb_strlen( substr( $all, $byte, $match[0] - $byte ), 'UTF-8' );
		$byte = $match[0];
		++$n;
		$h = ( $h * 31 + $at ) & 0xFFFFFFFF;
	}
	$check( "/$source/gi in all units", array( $n, $h ), array( $count, $hash ) );
}
foreach ( array_slice( $failed, 0, 20 ) as $line ) {
	echo "FAILED $line\n";
}
echo 'regexp_case: ', $passed, ' passed, ', count( $failed ), " failed\n";
exit( array() === $failed ? 0 : 1 );
