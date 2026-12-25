<?php

declare(strict_types=1);

/*
 * Statements a request need not run, on WordPress on SQLite: options read one by one or only to be
 * replaced, one access check per referenced post in a core REST list, and a second read of each row in
 * an API list. Each is counted, and the answers beside them are what they were.
 */

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$schema = require dirname( __DIR__ ) . '/fixtures/blog/schema.php';
// A field only editors read, for the lists' own masks.
$schema['collections']['posts']['columns']['excerpt']['access'] = array( 'read' => array( 'role' => 'editor' ) );
$schema['app'] = array(
	'hasPrebuilt' => false,
	'routes'      => array(
		array(
			'id'      => '/',
			'pattern' => '/',
			'page'    => 'app/page.tsx',
			'guards'  => array(),
		),
	),
	'routeIndex'  => array(
		'literal' => array( '/' => 0 ),
		'dynamic' => array(),
	),
);
$wp = wpSite(
	'request-queries',
	array(
		'schema'    => $schema,
		'functions' => file_get_contents( dirname( __DIR__ ) . '/fixtures/blog/functions.php' ),
		'users'     => array( 'ed' => 'editor' ),
	)
);
$db = $wp->app()->db;

/** The option names WordPress queried one by one or together, with the options in $names not cached. */
$option_reads = static function ( array $names, callable $read ): array {
	wp_cache_delete( 'notoptions', 'options' );
	foreach ( $names as $name ) {
		wp_cache_delete( $name, 'options' );
	}
	[$value, $statements] = wpCaptureSql( $read, static fn ( string $sql ): bool => str_contains( $sql, 'wp_options' ) && array_filter( $names, static fn ( string $name ): bool => str_contains( $sql, "'$name'" ) ) !== array() );

	return array( $value, count( $statements ) );
};

$theme_root = dirname( ( new \ReflectionClass( \SpacePress\Wp\Hardening::class ) )->getFileName(), 2 ) . '/theme';
foreach ( array( 'stylesheet_root', 'template_root' ) as $option ) {
	eq( "$option of an app with pages is SpacePress's, without a query", $option_reads( array( $option ), static fn () => get_option( $option ) ), array( $theme_root, 0 ) );
}
$soon = array( 'wpcom_public_coming_soon', 'wpcom_coming_soon' );
eq( 'whether the site is public takes one query', $option_reads( $soon, \SpacePress\Render\RoutePlan::sitePublic( ... ) ), array( true, 1 ) );
foreach ( $soon as $option ) {
	update_option( $option, 1, false );
	eq( "a site with $option is not public", $option_reads( $soon, \SpacePress\Render\RoutePlan::sitePublic( ... ) ), array( false, 1 ) );
	delete_option( $option );
}

// A persistent object cache keeps that a missing option is missing, so it is not asked for the two again.
get_option( $soon[0] );
get_option( $soon[1] );
$cache      = $GLOBALS['wp_object_cache'];
$misses     = $cache->cache_misses;
$persistent = wp_using_ext_object_cache( true );
$public     = \SpacePress\Render\RoutePlan::sitePublic();
wp_using_ext_object_cache( $persistent );
eq( 'a persistent object cache that knows both are missing is not asked again', array( $public, $cache->cache_misses - $misses ), array( true, 0 ) );

// The option belongs to a network: a single site has none to look up.
( new \ReflectionProperty( \SpacePress\Render\Prebuilt::class, 'plugin' ) )->setValue( null, $wp->plugin() );
$build_id = new \ReflectionMethod( \SpacePress\Render\Prebuilt::class, 'build_id' );
[$id, $network_reads] = $option_reads( array( 'active_sitewide_plugins' ), static fn () => $build_id->invoke( null ) );
eq( 'the build of prebuilt pages is found without a network option', array( '' !== $id, $network_reads ), array( true, 0 ) );

// ---------------------------------------------------------------- lists

$author  = static fn ( string $name, string $status = 'published' ): int => (int) $db->insert(
	'authors',
	array(
		'name'   => $name,
		'email'  => strtolower( $name ) . '@example.test',
		'status' => $status,
	),
	true
)[0]['id'];
$open    = array_map( $author, array( 'Ann', 'Ben', 'Cem', 'Dee' ) );
$draft   = $author( 'Eve', 'draft' );
$locked  = $author( 'Fay' );
wp_update_post(
	array(
		'ID'            => $locked,
		'post_password' => 'open sesame',
	)
);
$authors = array( ...$open, $draft, $locked );
foreach ( array( ...$authors, ...$authors ) as $n => $id ) {
	$db->insert(
		'posts',
		array(
			'title'    => "Post $n",
			'excerpt'  => "Excerpt $n",
			'body'     => "<p>Body $n</p>",
			'authorId' => $id,
			'status'   => 'published',
		)
	);
}

/** A REST list as $who, from nothing cached, with the statements that read `$type` posts. */
$list = static function ( string $path, ?string $who, string $type, array $query = array() ) use ( $wp ): array {
	$wp->actAs( $who );
	wp_cache_flush();
	\SpacePress\Wp\CoreAccess::flush();
	$request = new \WP_REST_Request( 'GET', $path );
	$request->set_query_params( $query );
	[$response, , $statements] = wpCaptureSql( static fn () => rest_do_request( $request ), static fn ( string $sql ): bool => str_contains( $sql, "post_type = '$type'" ) );
	$wp->actAs( null );
	if ( 200 !== $response->get_status() ) {
		throw new \RuntimeException( "$path answered " . json_encode( $response->get_data() ) );
	}

	return array( $response->get_data(), $statements );
};
// SCF asks PostsController about each reference, and gives its answer to this filter.
$readable = array();
add_filter(
	'acf/rest/expose_reference_target',
	static function ( bool $exposable, int $id ) use ( &$readable ): bool {
		$readable[ $id ] = $exposable;

		return $exposable;
	},
	10,
	2
);
/** The authors the last core list found readable. */
$expanded = static function () use ( &$readable ): array {
	$ids = array_keys( array_filter( $readable ) );
	sort( $ids );
	$readable = array();

	return $ids;
};
$core                 = '/wp/v2/sp_posts';
[$items, $statements] = $list( $core, null, 'sp_authors', array( 'per_page' => 50 ) );
eq( 'a visitor\'s core list holds every item', count( $items ), 12 );
eq( 'and finds the authors a visitor may read: not a draft, not one behind a password', $expanded(), $open );
// The four together, then the two the rule left out on their own.
eq( 'with one access check for the authors it covers', count( $statements ), 3 );
[$items, $statements] = $list( $core, 'ed', 'sp_authors', array( 'per_page' => 50 ) );
eq( 'an editor may read the draft too, but not an author behind a password they may not edit', $expanded(), array( ...$open, $draft ) );
check( 'in as few statements', count( $statements ) <= 3, $statements );
eq( 'a list without the `acf` fields checks no author', $list( $core, null, 'sp_authors', array( '_fields' => 'id,title' ) )[1], array() );

// The password a visitor has entered still opens the author it belongs to, and only that one.
require_once ABSPATH . WPINC . '/class-phpass.php';
$_COOKIE[ 'wp-postpass_' . COOKIEHASH ] = ( new \PasswordHash( 8, true ) )->HashPassword( 'open sesame' );
$list( $core, null, 'sp_authors', array( 'per_page' => 50 ) );
unset( $_COOKIE[ 'wp-postpass_' . COOKIEHASH ] );
eq( 'the post password cookie opens its author', $expanded(), array( ...$open, $locked ) );

// A write while the list is prepared: the answer for the changed author is asked for again.
$hidden = false;
$hide   = static function ( mixed $response ) use ( &$hidden, $open ): mixed {
	if ( ! $hidden ) {
		$hidden = true;
		wp_update_post(
			array(
				'ID'          => $open[0],
				'post_status' => 'draft',
			)
		);
	}

	return $response;
};
add_filter( 'rest_prepare_sp_posts', $hide );
$list(
	$core,
	null,
	'sp_authors',
	array(
		'per_page' => 50,
		'orderby'  => 'id',
		'order'    => 'desc',
	)
);
remove_filter( 'rest_prepare_sp_posts', $hide );
eq( 'an author unpublished while a list is prepared is not readable from then on', array( $hidden, $expanded() ), array( true, array_slice( $open, 1 ) ) );
$db->update( 'authors', array( 'status' => 'published' ), array( 'id' => $open[0] ) );

// SpacePress's own API: each row is read once, as the reader.
foreach ( array( 'a visitor' => null, 'an editor' => 'ed' ) as $reader => $who ) {
	$wp->actAs( $who );
	wp_cache_flush();
	\SpacePress\Wp\CoreAccess::flush();
	[$answer, , $reads] = wpCaptureSql( static fn (): array => \SpacePress\Wp\Facade::route( $wp->plugin(), 'GET', '/posts', array(), '' ), static fn ( string $sql ): bool => str_contains( $sql, 'AS `body`' ) );
	$wp->actAs( null );
	$rows = json_decode( $answer[2], true )['data'];
	eq( "the API list for $reader holds every item, with its content", array_column( $rows, 'body', 'title' )['Post 7'] ?? count( $rows ), '<p>Body 7</p>' );
	eq( "and reads each row once for $reader", count( $reads ), 1 );
	eq( "the field only editors read is there for $reader", array_key_exists( 'excerpt', $rows[0] ), null !== $who );
}

finish( 'request_queries_test' );
