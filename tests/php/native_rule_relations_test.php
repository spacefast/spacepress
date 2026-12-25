<?php

declare(strict_types=1);

/*
 * A read rule on WordPress's posts that refuses the ones linked to a secret row of another kind, whose
 * post type looks like one of SpacePress's SQL aliases (tests/compiler.rs
 * `a_negated_relation_hides_posts_from_lists` builds the app).
 *
 *   php tests/php/native_rule_relations_test.php <wp-content dir>
 */

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$site = wpSite( 'rule-relations', array( 'wpContent' => $argv[1], 'users' => array( 'ed' => 'editor' ) ) );
$db   = \SpacePress\db();
eq( 'the linked kind has the type this is about', $site->plugin()->schema->collection( 'q1_docs' )['wp']['postType'], 'sp_q1_docs' );
$doc = static fn ( bool $secret ): int => $db->insert( 'q1_docs', array( 'title' => 'A document', 'secret' => $secret ), true )[0]['id'];
foreach ( array( 'Linked to nothing' => null, 'Linked to an open one' => $doc( false ), 'Linked to a secret one' => $doc( true ) ) as $title => $linked ) {
	$db->insert( 'posts', array( 'title' => $title, 'status' => 'published' ) + ( null === $linked ? array() : array( 'doc' => $linked ) ), true );
}
$listed = static function ( ?string $who ) use ( $site ): array {
	$site->actAs( $who );
	$request = new WP_REST_Request( 'GET', '/wp/v2/search' );
	$request->set_query_params( array( 'search' => 'Linked' ) );
	$found  = array_column( rest_do_request( $request )->get_data(), 'title' );
	$viewer = \SpacePress\Wp\CoreAccess::viewer();
	$read   = array_values( array_filter( array_column( \SpacePress\db()->findMany( 'posts', array(), $viewer ), 'title' ), static fn ( string $title ): bool => str_starts_with( $title, 'Linked' ) ) );
	wp_set_current_user( 0 );
	sort( $found );
	sort( $read );
	return array( $found, $read );
};
$open = array( 'Linked to an open one', 'Linked to nothing' );
eq( 'a visitor finds in WordPress what the app lets them read', $listed( null ), array( $open, $open ) );
$all = array( 'Linked to a secret one', ...$open );
eq( 'an editor finds every post', $listed( 'ed' ), array( $all, $all ) );

finish( 'rules through a relation' );
