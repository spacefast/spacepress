<?php

declare(strict_types=1);

/* Tiny assertion harness shared by the PHP suites. */

use SpacePress\App;

$passed = 0;
$failed = 0;

function check( string $label, bool $ok, mixed $detail = null ): void {
	global $passed, $failed;
	if ( $ok ) {
		++$passed;
		return;
	}
	++$failed;
	echo "FAIL  $label" . ( null === $detail ? '' : "\n      " . json_encode( $detail, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_PARTIAL_OUTPUT_ON_ERROR ) ) . "\n";
}

function eq( string $label, mixed $actual, mixed $expected ): void {
	check(
		$label,
		$actual === $expected,
		array(
			'expected' => $expected,
			'actual'   => $actual,
		)
	);
}

/** Run $fn, expect an HttpError (or JsError) with the given status/code/pointer. */
function problem( string $label, callable $fn, int $status, string $code, ?string $pointer = null ): ?\Throwable {
	try {
		$fn();
	} catch ( \Throwable $e ) {
		$p = App::problem( $e );
		check(
			$label,
			$p['status'] === $status && $p['code'] === $code && ( $p['pointer'] ?? null ) === $pointer,
			array(
				'problem'   => $p,
				'exception' => $e::class . ': ' . $e->getMessage(),
			)
		);

		return $e;
	}
	check( $label, false, 'no exception thrown' );

	return null;
}

/** What rolledBack() throws to abort its transaction; nothing else is caught. */
final class RolledBack extends \RuntimeException {}

/** Run $write inside $transaction (a `transaction` callable) and abort it there: nothing it wrote commits. */
function rolledBack( callable $transaction, callable $write ): void {
	try {
		$transaction(
			static function () use ( $write ): void {
				$write();
				throw new RolledBack( 'rollback' );
			}
		);
	} catch ( RolledBack ) {
		return;
	}
}

/** Run $fn for its outcome: `['status' => 200]`, or the problem App gives the throwable. */
function outcome( callable $fn ): array {
	try {
		$fn();

		return array( 'status' => 200 );
	} catch ( \Throwable $e ) {
		return App::problem( $e );
	}
}

/** Expect a call()-style [status, problem] result to be the given problem. */
function isProblem( string $label, array $r, int $status, string $code, ?string $pointer = null ): void {
	[$s, $p] = $r;
	check( "$label → $status $code" . ( null === $pointer ? '' : " $pointer" ), $s === $status && ( $p['code'] ?? null ) === $code && ( $p['pointer'] ?? null ) === $pointer, $p );
}

function finish( string $suite ): never {
	global $passed, $failed;
	echo "$suite: $passed passed, $failed failed\n";
	exit( 0 === $failed ? 0 : 1 );
}
