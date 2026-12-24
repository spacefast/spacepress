<?php

declare(strict_types=1);

/*
 * WordPress's search route with posts that have fields of the app's own (tests/compiler.rs
 * `core_search_finds_posts_by_the_apps_fields` builds the app): `keywords` for everyone, `internal` for
 * editors, and a read rule that hides one title from everyone else.
 *
 *   php tests/php/native_search_test.php <wp-content dir>
 */

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$site = wpSite( 'native-search', array( 'wpContent' => $argv[1], 'users' => array( 'sub' => 'subscriber', 'au' => 'author', 'ed' => 'editor' ) ) );
$db   = \SpacePress\db();
$add  = static fn ( string $kind, string $title, array $more = array() ): int => $db->insert( $kind, $more + array( 'title' => $title, 'status' => 'published' ), true )[0]['id'];
$add( 'posts', 'Marmot title' );
$add( 'posts', 'Marmot in both', array( 'keywords' => 'marmot burrow' ) );
$add( 'posts', 'By its field', array( 'keywords' => 'marmot meadow' ) );
$add( 'posts', 'Hidden by app', array( 'keywords' => 'marmot acquisition' ) );
$add( 'posts', 'Staff notes', array( 'internal' => 'marmot payroll' ) );
$add( 'posts', 'A draft', array( 'keywords' => 'marmot', 'status' => 'draft' ) );
wp_update_post( array( 'ID' => $add( 'posts', 'With a password', array( 'keywords' => 'marmot vault' ) ), 'post_password' => 'secret' ) );
$add( 'pages', 'Marmot page' );
$add( 'pages', 'Page by its field', array( 'keywords' => 'marmot' ) );

$search = static function ( ?string $who, string $text, array $more = array() ) use ( $site ): array {
	$site->actAs( $who );
	$request = new WP_REST_Request( 'GET', '/wp/v2/search' );
	$request->set_query_params( $more + array( 'search' => $text, 'per_page' => 20 ) );
	$answer = rest_do_request( $request );
	wp_set_current_user( 0 );
	$titles = array_column( $answer->get_data(), 'title' );
	sort( $titles );
	return array( $titles, (int) $answer->get_headers()['X-WP-Total'] );
};
$found  = static function ( string ...$titles ): array {
	sort( $titles );
	return array( $titles, count( $titles ) );
};
// Pages have a searchable field too, and no address of the app's: WordPress's own search is all there is.
$common = array( 'Marmot title', 'Marmot in both', 'By its field', 'Marmot page' );
foreach ( array( null, 'sub', 'au' ) as $who ) {
	$name = $who ?? 'a visitor';
	eq( "$name finds each post once, by its text or its field", $search( $who, 'marmot' ), $found( ...$common ) );
	eq( "$name finds none by a field they may not read", array( $search( $who, 'payroll' ), $search( $who, 'marmot payroll' ) ), array( $found(), $found() ) );
	eq( "$name finds none their rule hides", array( $search( $who, 'acquisition' ), $search( $who, 'marmot acquisition' ) ), array( $found(), $found() ) );
	eq( "$name finds none with a password by its field", $search( $who, 'vault' ), $found() );
}
eq( 'an editor finds what they may read', array( $search( 'ed', 'payroll' ), $search( 'ed', 'acquisition' ) ), array( $found( 'Staff notes' ), $found( 'Hidden by app' ) ) );
eq( 'several words can be anywhere in one post', array( $search( null, 'marmot meadow' ), $search( null, 'field meadow' ), $search( null, 'meadow burrow' ) ), array( $found( 'By its field' ), $found( 'By its field' ), $found() ) );
// The index knows no excluded words, so WordPress's search answers alone.
eq( 'an excluded word stays excluded', array( $search( null, 'marmot -title' ), $search( null, 'marmot -both' ), $search( null, 'marmot \\-both' ) ), array( $found( 'Marmot in both', 'Marmot page' ), $found( 'Marmot title', 'Marmot page' ), $found( 'Marmot title', 'Marmot page' ) ) );
$prefix = static fn (): string => '!';
add_filter( 'wp_query_search_exclusion_prefix', $prefix );
eq( 'also with the prefix a site chose', $search( null, 'marmot !both' ), $found( 'Marmot title', 'Marmot page' ) );
remove_filter( 'wp_query_search_exclusion_prefix', $prefix );
eq( 'a hyphen inside a word excludes nothing', $search( null, 'marmot-meadow' ), $found( 'By its field' ) );
eq( 'a type and a status still count', array( $search( null, 'marmot', array( 'subtype' => 'page' ) ), $search( null, 'marmot', array( 'subtype' => 'post' ) ) ), array( $found( 'Marmot page' ), $found( 'Marmot title', 'Marmot in both', 'By its field' ) ) );
$pages = array( $search( null, 'marmot', array( 'per_page' => 3 ) ), $search( null, 'marmot', array( 'per_page' => 3, 'page' => 2 ) ) );
eq( 'the pages hold all of them once', array( $found( ...$pages[0][0], ...$pages[1][0] ), $pages[0][1], $pages[1][1] ), array( $found( ...$common ), 4, 4 ) );

// Only this route's own query changes.
$sql    = array();
$listen = static function ( ?string $where ) use ( &$sql ): ?string {
	$sql[] = $where;
	return $where;
};
add_filter( 'posts_search', $listen, PHP_INT_MAX );
$search( null, 'marmot' );
$other = new WP_Query( array( 's' => 'marmot', 'post_type' => 'post' ) );
check( 'another search is WordPress\'s own', str_contains( $sql[0], 'sp__search' ) && ! str_contains( end( $sql ), 'sp__search' ), $sql );
$inner  = null;
$nested = static function ( string $where ) use ( &$inner, $search ): string {
	if ( null === $inner ) {
		$inner = array();
		$inner = array( $search( null, 'both' ), $search( null, 'marmot -both' ) );
	}
	return $where;
};
add_filter( 'posts_where', $nested );
$outer = $search( null, 'marmot' );
remove_filter( 'posts_where', $nested );
eq( 'a search inside a search finds its own words only', array( $inner, $outer ), array( array( $found( 'Marmot in both' ), $found( 'Marmot title', 'Marmot page' ) ), $found( ...$common ) ) );
$none = static fn (): mixed => null;
add_filter( 'posts_search', $none, PHP_INT_MIN );
check( 'a plugin may return nothing for the words', is_array( $search( null, 'marmot' )[0] ) );
remove_filter( 'posts_search', $none, PHP_INT_MIN );
$fail = static fn () => throw new RuntimeException( 'No database' );
add_filter( 'posts_pre_query', $fail );
try {
	$search( null, 'marmot' );
} catch ( RuntimeException ) {
	$sql = array();
}
remove_filter( 'posts_pre_query', $fail );
new WP_Query( array( 's' => 'marmot', 'post_type' => 'post', 'sp_index' => true ) );
check( 'also after this one failed', 1 === count( $sql ) && ! str_contains( $sql[0], 'sp__search' ), $sql );

finish( 'native search' );
