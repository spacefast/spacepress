<?php

declare(strict_types=1);

/*
 * Writes to WordPress's own posts and pages through SpacePress's API and its actions, where the app's
 * rules let every signed-in user write: each still needs WordPress's capabilities for that post type,
 * whichever of the two the app extends, in whatever order. So does reading what isn't published
 * (tests/compiler.rs `native_writes_need_wordpress_capabilities` builds the apps).
 *
 *   php tests/php/native_writes_test.php <wp-content dir> [report]
 */

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$site  = wpSite( 'native-writes', array( 'wpContent' => $argv[1], 'users' => array( 'sub' => 'subscriber', 'au' => 'author', 'ed' => 'editor', 'co' => 'contributor', 'pages' => 'subscriber', 'posts' => 'subscriber' ) ) );
$types = array_intersect_key( array( 'pages' => 'page', 'posts' => 'post' ), $site->plugin()->schema->collections() );
$count = static fn ( string $type ): int => (int) $site->scalar( "SELECT COUNT(*) FROM {prefix}posts WHERE post_type = ? AND post_status IN ('draft','publish')", array( $type ) );
$seen  = array();
foreach ( $types as $kind => $type ) {
	foreach ( array( 'sub', 'au', 'ed' ) as $who ) {
		$make = static function ( string $status, bool $own ) use ( $site, $type, $who ): int {
			wp_set_current_user( 1 );
			$id = wp_insert_post( array( 'post_type' => $type, 'post_title' => 'Before', 'post_status' => $status, 'post_author' => $own ? $site->userId( $who ) : 1 ) );
			wp_set_current_user( 0 );
			return $id;
		};
		// Each write, and whether it left a trace.
		$create = static function ( string $path, array $body ) use ( $site, $count, $type, $who ): bool {
			$before = $count( $type );
			$site->call( 'POST', $path, $body, $who );
			return $count( $type ) > $before;
		};
		$change = static function ( string $method, int $id, ?array $body ) use ( $site, $kind, $who ): bool {
			$before = array( get_post( $id )->post_title, get_post_status( $id ) );
			$site->call( $method, "/$kind/$id", $body, $who );
			clean_post_cache( $id );
			return array( get_post( $id )?->post_title, get_post_status( $id ) ) !== $before;
		};
		$seen[ $kind ][ $who ] = array_keys(
			array_filter(
				array(
					'draft'          => $create( "/$kind", array( 'title' => 'New', 'status' => 'draft' ) ),
					'create'         => $create( "/$kind", array( 'title' => 'New' ) ),
					'create public'  => $create( "/$kind", array( 'title' => 'New', 'status' => 'published' ) ),
					'action'         => $create( '/actions/add' . ucfirst( $type ), array( 'title' => 'New' ) ),
					'update own'     => $change( 'PATCH', $make( 'draft', true ), array( 'title' => 'After' ) ),
					'publish own'    => $change( 'PATCH', $make( 'draft', true ), array( 'status' => 'published' ) ),
					'delete own'     => $change( 'DELETE', $make( 'publish', true ), null ),
					'update other'   => $change( 'PATCH', $make( 'publish', false ), array( 'title' => 'After' ) ),
					'publish other'  => $change( 'PATCH', $make( 'draft', false ), array( 'status' => 'published' ) ),
					'delete other'   => $change( 'DELETE', $make( 'publish', false ), null ),
				)
			)
		);
	}
}
if ( isset( $argv[2] ) ) {
	foreach ( $seen as $kind => $by ) {
		foreach ( $by as $who => $could ) {
			echo "$kind $who: ", implode( ', ', $could ) ?: '-', "\n";
		}
	}
	exit;
}
$every = array( 'draft', 'create', 'create public', 'action', 'update own', 'publish own', 'delete own', 'update other', 'publish other', 'delete other' );
foreach ( $types as $kind => $type ) {
	eq( "a subscriber writes no $kind", $seen[ $kind ]['sub'], array() );
	eq( "an author writes what WordPress lets them of $kind", $seen[ $kind ]['au'], 'post' === $type ? array_slice( $every, 0, 7 ) : array() );
	eq( "an editor writes $kind", $seen[ $kind ]['ed'], $every );
}
// Others' drafts and private records are for whoever has the capabilities of that very type, as on a site without rules.
foreach ( array( 'pages', 'posts' ) as $who ) {
	foreach ( array( "edit_$who", "edit_others_$who", "edit_published_$who", "edit_private_$who", "read_private_$who" ) as $cap ) {
		get_userdata( $site->userId( $who ) )->add_cap( $cap );
	}
}
foreach ( $types as $kind => $type ) {
	wp_set_current_user( 1 );
	$others = array_map( static fn ( string $status ): int => wp_insert_post( array( 'post_type' => $type, 'post_title' => "Kept $status", 'post_status' => $status ) ), array( 'draft', 'pending', 'private' ) );
	foreach ( array( 'pages', 'posts', 'sub', 'ed' ) as $who ) {
		$site->actAs( $who );
		$opened  = array_values( array_filter( $others, static fn ( int $id ): bool => 200 === rest_do_request( new WP_REST_Request( 'GET', "/wp/v2/$kind/$id" ) )->get_status() ) );
		$request = new WP_REST_Request( 'GET', "/wp/v2/$kind" );
		$request->set_query_params( array( 'status' => array( 'draft', 'pending', 'private' ), 'include' => $others, 'orderby' => 'id', 'order' => 'asc' ) );
		$answer = rest_do_request( $request );
		$theirs = $kind === $who || 'ed' === $who ? $others : array();
		eq( "$who reads others' unpublished $kind" . ( array() === $theirs ? ' not' : '' ), array( $opened, 200 === $answer->get_status() ? array_column( $answer->get_data(), 'id' ) : array() ), array( $theirs, $theirs ) );
	}
	wp_set_current_user( 0 );
}
// Their own are for whoever wrote them, as WordPress's `read_post` says, whatever else they may do with that type.
global $wp_rewrite;
$wp_rewrite->set_permalink_structure( '/%postname%/' );
flush_rewrite_rules( false );
$site->startServer( 2 );
$filter = array( \SpacePress\Wp\CoreAccess::class, 'mapMetaCap' );
foreach ( $types as $kind => $type ) {
	foreach ( array( 'sub', 'co', 'au', 'ed' ) as $who ) {
		wp_set_current_user( 1 );
		$own = array();
		foreach ( array( 'draft', 'pending', 'private' ) as $status ) {
			$own[ $status ] = wp_insert_post( array( 'post_type' => $type, 'post_title' => "Owned $who $status", 'post_name' => "owned-$kind-$who-$status", 'post_status' => $status, 'post_author' => $site->userId( $who ) ) );
		}
		$site->actAs( $who );
		remove_filter( 'map_meta_cap', $filter, 10 );
		$core = array_values( array_filter( $own, static fn ( int $id ): bool => current_user_can( 'read_post', $id ) ) );
		add_filter( 'map_meta_cap', $filter, 10, 4 );
		$opened = array_values( array_filter( $own, static fn ( int $id ): bool => 200 === rest_do_request( new WP_REST_Request( 'GET', "/wp/v2/$kind/$id" ) )->get_status() ) );
		$viewer = \SpacePress\Wp\CoreAccess::viewer();
		wp_set_current_user( 0 );
		$mine   = array( 'where' => array( 'id' => array( 'in' => array_values( $own ) ) ), 'orderBy' => array( 'id' => 'asc' ) );
		$listed = array_column( \SpacePress\db()->findMany( $kind, $mine, $viewer ), 'id' );
		$found  = array_column( \SpacePress\db()->findMany( $kind, $mine + array( 'search' => "owned $who" ), $viewer ), 'id' );
		eq( "$who reads their own unpublished $kind as in WordPress: alone, listed, found, counted", array( $opened, $listed, $found, \SpacePress\db()->count( $kind, $mine['where'], $viewer ) ), array( $core, $core, $core, count( $core ) ) );
		eq( "$who has all three", $core, array_values( $own ) );
		$page = wpHttp( $site->url() . "/owned-$kind-$who-private/", headers: $site->browserSession( $who ) );
		eq( "$who opens their private one of $kind at its address, and a visitor doesn't", array( $page['status'], str_contains( $page['body'], "Owned $who private" ), wpHttp( $site->url() . "/owned-$kind-$who-private/" )['status'] ), array( 200, true, 404 ) );
	}
}
// The app's own code, with no user, is trusted.
$id = \SpacePress\db()->insert( array_key_first( $types ), array( 'title' => 'By the app', 'status' => 'published' ), true )[0]['id'];
eq( 'code without a user writes', get_post_status( $id ), 'publish' );

finish( 'native writes' );
