<?php

declare(strict_types=1);

/*
 * Cross-language field validation conformance: runs the shared fixture
 * `tests/fixtures/field-validation.json` against Schema::normalize() + Schema::checkRules().
 * Rust executes the exact same fixture in `src/bundle.rs` so PHP and Rust cannot drift.
 */

require __DIR__ . '/../../runtime/SpacePress/bootstrap.php';
require __DIR__ . '/harness.php';

use SpacePress\HttpError;
use SpacePress\Schema;

$cases = json_decode(
	(string) file_get_contents( __DIR__ . '/../fixtures/field-validation.json' ),
	true,
	512,
	JSON_THROW_ON_ERROR
);

check( 'field-validation fixture is non-empty', is_array( $cases ) && count( $cases ) > 0 );

$seen_valid   = array();
$seen_invalid = array();

foreach ( $cases as $case ) {
	$name   = (string) $case['name'];
	$col    = $case['column'];
	$val    = $case['value'];
	$expect = (bool) $case['valid'];
	$type   = (string) $col['type'];

	if ( $expect ) {
		$seen_valid[ $type ] = true;
	} else {
		$seen_invalid[ $type ] = true;
	}

	$error = null;
	try {
		$norm = Schema::normalize( $col, $val, 'field', '/field' );
		Schema::checkRules(
			$col,
			$norm,
			'field',
			'/field',
			array(
				'data' => array( 'field' => $norm ),
				'user' => null,
			),
			array( 'field' => $col )
		);
	} catch ( HttpError $e ) {
		$error = $e;
	}

	if ( $expect ) {
		check( "valid: $name", null === $error, null === $error ? '' : $error->getMessage() );
	} else {
		check( "invalid: $name", null !== $error, 'expected HttpError::invalidInput, but value was accepted' );
		if ( null !== $error ) {
			eq( "invalid status+code: $name", array( $error->status, $error->errorCode ), array( 422, 'invalid_input' ) );
		}
	}
}

$all_types = array(
	'integer',
	'real',
	'text',
	'boolean',
	'timestamp',
	'date',
	'json',
	'email',
	'url',
	'slug',
	'richText',
	'media',
	'file',
	'mediaList',
	'select',
	'refList',
	'group',
	'repeater',
	'blocks',
);
foreach ( $all_types as $type ) {
	check( "fixture covers valid case for $type", isset( $seen_valid[ $type ] ) );
	check( "fixture covers invalid case for $type", isset( $seen_invalid[ $type ] ) );
}

finish( 'field_validation_test' );
