<?php

declare(strict_types=1);

/*
 * Core's REST routes under a read rule on WordPress's own posts and pages, in-process
 * (tests/compiler.rs `core_rest_follows_the_read_rule` builds an app with a yes/no rule and one with
 * a rule that returns a filter, and runs this on each): no route gives a record, its text, its
 * address or its number to a reader the rule refuses, and whoever it admits works as before.
 *
 *   php tests/php/native_rest_rules_test.php <wp-content dir> <members|filter>
 */

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$members = 'members' === $argv[2];
$site      = wpSite(
	'native-rest-' . $argv[2],
	array(
		'wpContent' => $argv[1],
		'users'     => array(
			'sub'  => 'subscriber',
			'au'   => 'author',
			'ed'   => 'editor',
		),
	)
);
require_once ABSPATH . 'wp-admin/includes/taxonomy.php';
require_once ABSPATH . 'wp-admin/includes/post.php';
wp_set_current_user( 1 );
wp_delete_post( 1, true );
wp_delete_post( 2, true );
wp_delete_post( 3, true );

$make = static fn ( string $type, string $title, array $more = array() ): int => wp_insert_post(
	$more + array(
		'post_type'    => $type,
		'post_title'   => $title,
		'post_name'    => sanitize_title( $title ),
		'post_status'  => 'publish',
		'post_content' => "$title body",
	),
	true
);
$ids  = array();
foreach ( array( 'post', 'page' ) as $type ) {
	$term         = wp_create_category( "Kept term of a $type" );
	$ids[ $type ] = array(
		'open'   => $make( $type, "Open $type" ),
		'hidden' => $make( $type, 'Hidden by app', array( 'post_excerpt' => 'Kept excerpt', 'post_category' => array( $term ) ) ),
	);
	$hidden       = $ids[ $type ]['hidden'];
	wp_update_post( array( 'ID' => $hidden, 'post_content' => 'Hidden by app body, revised' ) );
	$ids[ $type ] += array(
		'revision' => (int) array_key_first( wp_get_post_revisions( $hidden ) ),
		'autosave' => (int) wp_create_post_autosave( array( 'post_ID' => $hidden, 'post_title' => 'Hidden by app', 'post_content' => 'Hidden by app autosave', 'post_type' => $type ) ),
		'comment'  => (int) wp_insert_comment( array( 'comment_post_ID' => $hidden, 'comment_content' => 'Hidden by app comment', 'comment_approved' => 1 ) ),
		'file'     => (int) wp_insert_attachment( array( 'post_title' => 'Hidden by app file', 'post_mime_type' => 'application/pdf' ), 'kept.pdf', $hidden ),
	);
	wp_insert_comment( array( 'comment_post_ID' => $ids[ $type ]['open'], 'comment_content' => 'Open comment', 'comment_approved' => 1 ) );
}
$of_pages  = $ids['page'];
$child = $make( 'page', 'Open child', array( 'post_parent' => $of_pages['hidden'], 'menu_order' => 3 ) );
\SpacePress\db()->update( 'pages', array( 'internal' => 'Editors only' ), array( 'id' => $of_pages['open'] ), true );
$menu = wp_create_nav_menu( 'Main' );
$item = wp_update_nav_menu_item( $menu, 0, array( 'menu-item-type' => 'post_type', 'menu-item-object' => 'page', 'menu-item-object-id' => $of_pages['hidden'], 'menu-item-status' => 'publish' ) );

/** @return array{int, mixed, int} status, data with what `_embed` adds, X-WP-Total (-1 without one) */
$ask = static function ( ?string $who, string $method, string $route, array $params = array() ) use ( $site ): array {
	$site->actAs( $who );
	try {
		$request = new WP_REST_Request( $method, $route );
		in_array( $method, array( 'GET', 'HEAD' ), true ) ? $request->set_query_params( $params ) : $request->set_body_params( $params );
		$response = rest_do_request( $request );

		return array( $response->get_status(), rest_get_server()->response_to_data( $response, isset( $params['_embed'] ) ), (int) ( $response->get_headers()['X-WP-Total'] ?? -1 ) );
	} finally {
		wp_set_current_user( 0 );
	}
};
// The address of a page the reader may open has its parent's slug in it, and nothing else does.
$tells   = static fn ( mixed $data ): bool => 1 === preg_match( '/Hidden by app|hidden-by-app|Kept excerpt|Kept term/', str_replace( 'hidden-by-app/open-child', '', (string) wp_json_encode( $data, JSON_UNESCAPED_SLASHES ) ) );
$readers = $members ? array( 'sub', 'au', 'ed' ) : array( 'ed' );
$refused = array_values( array_diff( array( null, 'sub', 'au' ), $readers ) );

// Core's content abilities read a type's posts past the rule, so neither type is theirs to read.
eq( 'core\'s content abilities leave both types out', array_intersect( array( 'post', 'page' ), get_post_types( array( 'show_in_abilities' => true ) ) ), array() );
foreach ( $refused as $who ) {
	$as = $who ?? 'a visitor';
	foreach ( array( 'post' => 'posts', 'page' => 'pages' ) as $type => $base ) {
		$hidden = $ids[ $type ]['hidden'];
		$told   = array();
		foreach ( array(
			array( "/wp/v2/$base", array() ),
			array( "/wp/v2/$base", array( 'search' => 'Hidden' ) ),
			array( "/wp/v2/$base", array( 'include' => array( $hidden ) ) ),
			array( "/wp/v2/$base", array( 'slug' => get_post( $hidden )->post_name ) ),
			array( "/wp/v2/$base", array( '_fields' => 'title,content,link' ) ),
			array( "/wp/v2/$base", array( 'context' => 'edit' ) ),
			array( "/wp/v2/$base", array( '_embed' => '1', 'orderby' => 'title' ) ),
			array( "/wp/v2/$base/$hidden", array() ),
			array( "/wp/v2/$base/$hidden", array( '_fields' => 'content' ) ),
			array( "/wp/v2/$base/$hidden", array( 'context' => 'embed' ) ),
			array( "/wp/v2/$base/$hidden", array( 'password' => 'guess' ) ),
			array( "/wp/v2/$base/$hidden/revisions", array() ),
			array( "/wp/v2/$base/$hidden/revisions/{$ids[ $type ]['revision']}", array() ),
			array( "/wp/v2/$base/$hidden/autosaves", array() ),
			array( "/wp/v2/$base/$hidden/autosaves/{$ids[ $type ]['autosave']}", array() ),
			array( '/wp/v2/search', array( 'search' => 'Hidden', 'subtype' => $type ) ),
			array( '/wp/v2/search', array( 'search' => 'app', '_embed' => '1' ) ),
			array( '/wp/v2/comments', array() ),
			array( '/wp/v2/comments', array( 'post' => $hidden, '_embed' => '1' ) ),
			array( "/wp/v2/comments/{$ids[ $type ]['comment']}", array() ),
			array( '/wp/v2/media', array( '_embed' => '1' ) ),
			array( '/wp/v2/media', array( 'parent' => $hidden ) ),
			array( "/wp/v2/media/{$ids[ $type ]['file']}", array() ),
			array( '/wp/v2/categories', array( 'post' => $hidden ) ),
			array( '/oembed/1.0/embed', array( 'url' => get_permalink( $hidden ) ) ),
			array( '/oembed/1.0/proxy', array( 'url' => get_permalink( $hidden ) ) ),
			array( '/wp/v2/menu-items', array( 'menus' => $menu ) ),
			array( "/wp/v2/menu-items/$item", array() ),
			array( '/wp/v2/block-renderer/core/latest-posts', array( 'context' => 'edit', 'attributes' => array( 'displayPostContent' => true ) ) ),
			array( '/wp/v2/block-renderer/core/page-list', array( 'context' => 'edit' ) ),
			array( '/wp/v2/block-renderer/core/post-title', array( 'context' => 'edit', 'post_id' => $hidden ) ),
			array( '/wp-block-editor/v1/navigation-fallback', array() ),
		) as [ $route, $params ] ) {
			$answer = $ask( $who, 'GET', $route, $params );
			if ( $tells( $answer[1] ) ) {
				$told[] = $route . ' ' . wp_json_encode( $params );
			}
		}
		eq( "no core route tells $as of a hidden $type", $told, array() );
		eq( "$as gets the refusal a missing $type gets, or the rule's own", $ask( $who, 'GET', "/wp/v2/$base/$hidden" )[0], $members ? 401 : 404 );
		eq( "$as counts no hidden $type in a search", $ask( $who, 'GET', '/wp/v2/search', array( 'search' => 'Hidden', 'subtype' => $type ) )[2], 0 );
		eq( "$as counts no file of a hidden $type", $ask( $who, 'GET', '/wp/v2/media', array( 'parent' => $hidden ) )[2], 0 );
		$allowed = $members ? -1 : ( 'page' === $type ? 2 : 1 );
		eq( "$as counts only the {$type}s they may read, also with HEAD", array( $ask( $who, 'GET', "/wp/v2/$base" )[2], $ask( $who, 'HEAD', "/wp/v2/$base" )[2] ), array( $allowed, $allowed ) );
	}
	eq( "$as counts the comments they may read", $ask( $who, 'GET', '/wp/v2/comments' )[2], $members ? 0 : 2 );
	if ( ! $members ) {
		[ $status, $data ] = $ask( $who, 'GET', '/wp/v2/pages', array( 'parent' => $of_pages['hidden'], '_embed' => '1', '_fields' => 'id,title,_links,_embedded' ) );
		eq( "$as still finds a page below a hidden one, without its parent", array( $status, array_column( $data, 'id' ), $tells( $data ) ), array( 200, array( $child ), false ) );
		$data = $ask( $who, 'GET', "/wp/v2/pages/{$of_pages['open']}" )[1];
		check( "a page field for editors is not in $as's answer", ! str_contains( (string) wp_json_encode( $data ), 'Editors only' ), $data['meta'] ?? null );
	}
	$change = $ask( $who, 'POST', "/wp/v2/pages/{$of_pages['hidden']}", array( 'title' => 'Taken' ) );
	check( "$as can't change a hidden page, nor learn of it", $change[0] >= 400 && ! $tells( $change[1] ) && 'Hidden by app' === get_post( $of_pages['hidden'] )->post_title, $change );
	$batch = $ask( $who, 'POST', '/batch/v1', array( 'requests' => array( array( 'method' => 'PATCH', 'path' => "/wp/v2/pages/{$of_pages['hidden']}", 'body' => array( 'title' => 'Taken' ) ) ) ) );
	check( "nor through a batch, for $as", ! $tells( $batch[1] ) && 'Hidden by app' === get_post( $of_pages['hidden'] )->post_title, $batch );
}

foreach ( $readers as $who ) {
	foreach ( array( 'post' => 'posts', 'page' => 'pages' ) as $type => $base ) {
		$hidden = $ids[ $type ]['hidden'];
		eq( "$who reads every $type", array( $ask( $who, 'GET', "/wp/v2/$base/$hidden" )[1]['title']['rendered'] ?? null, $ask( $who, 'GET', "/wp/v2/$base" )[2] ), array( 'Hidden by app', 'page' === $type ? 3 : 2 ) );
		eq( "$who finds it, its comments, its file and its embed", array(
			$ask( $who, 'GET', '/wp/v2/search', array( 'search' => 'Hidden', 'subtype' => $type ) )[2],
			$ask( $who, 'GET', '/wp/v2/comments', array( 'post' => $hidden ) )[2],
			$ask( $who, 'GET', '/wp/v2/media', array( 'parent' => $hidden ) )[2],
			$ask( $who, 'GET', "/wp/v2/media/{$ids[ $type ]['file']}" )[0],
			$ask( $who, 'GET', '/oembed/1.0/embed', array( 'url' => get_permalink( $hidden ) ) )[0],
		), array( 1, 1, 1, 200, 200 ) );
	}
}

// The block editor and the Site Editor, for an editor.
[ $status, $data ] = $ask( 'ed', 'POST', '/wp/v2/pages', array( 'title' => 'Written', 'content' => 'First', 'status' => 'draft', 'parent' => $of_pages['open'], 'menu_order' => 7, 'meta' => array( 'internal' => 'Note to self' ) ) );
$new               = (int) ( $data['id'] ?? 0 );
eq( 'an editor creates a page below another, with its fields', array( $status, $data['parent'] ?? null, $data['menu_order'] ?? null, $data['meta']['internal'] ?? null ), array( 201, $of_pages['open'], 7, 'Note to self' ) );
eq( 'opens it to edit', array( $ask( 'ed', 'GET', "/wp/v2/pages/$new", array( 'context' => 'edit' ) )[1]['content']['raw'] ?? null ), array( 'First' ) );
[ $status, $data ] = $ask( 'ed', 'POST', "/wp/v2/pages/$new", array( 'status' => 'future', 'date' => '2035-01-01T10:00:00', 'content' => 'Second' ) );
eq( 'schedules it', array( $status, $data['status'] ?? null ), array( 200, 'future' ) );
eq( 'publishes it', $ask( 'ed', 'POST', "/wp/v2/pages/$new", array( 'status' => 'publish', 'date' => '2024-01-01T10:00:00' ) )[1]['status'] ?? null, 'publish' );
$revisions = $ask( 'ed', 'GET', "/wp/v2/pages/$new/revisions", array( 'context' => 'edit' ) );
check( 'reads its revisions', 200 === $revisions[0] && $revisions[2] >= 1, $revisions );
eq( 'the link picker finds it', array_column( $ask( 'ed', 'GET', '/wp/v2/search', array( 'search' => 'Written', 'per_page' => 20, 'type' => 'post' ) )[1], 'id' ), array( $new ) );
$picker = $ask( 'ed', 'GET', '/wp/v2/pages', array( 'per_page' => 100, 'exclude' => array( $new ), 'parent_exclude' => array( $new ), 'orderby' => 'menu_order', 'order' => 'asc', '_fields' => 'id,title,parent', 'context' => 'edit' ) );
eq( 'the parent picker lists the other pages', array( $picker[0], count( $picker[1] ) ), array( 200, 3 ) );
$draft = $make( 'page', 'Draft of an admin', array( 'post_status' => 'draft' ) );
$list  = $ask( 'ed', 'GET', '/wp/v2/pages', array( 'status' => 'publish,future,draft,pending,private', '_embed' => 'author', 'context' => 'edit' ) );
eq( 'the Site Editor lists pages in every status', array( $list[0], $list[2], in_array( $draft, array_column( $list[1], 'id' ), true ) ), array( 200, 5, true ) );
eq( 'and an editor trashes a page', array( $ask( 'ed', 'DELETE', "/wp/v2/pages/$new" )[0], get_post_status( $new ) ), array( 200, 'trash' ) );

// An author the rule may refuse some records still works on their own.
[ $status, $data ] = $ask( 'au', 'POST', '/wp/v2/posts', array( 'title' => 'By an author', 'content' => 'One', 'status' => 'draft' ) );
$own               = (int) ( $data['id'] ?? 0 );
eq( 'an author writes, saves, schedules and publishes a post', array(
	$status,
	$ask( 'au', 'GET', "/wp/v2/posts/$own", array( 'context' => 'edit' ) )[1]['content']['raw'] ?? null,
	$ask( 'au', 'POST', "/wp/v2/posts/$own", array( 'status' => 'future', 'date' => '2035-01-01T10:00:00' ) )[1]['status'] ?? null,
	$ask( 'au', 'POST', "/wp/v2/posts/$own", array( 'status' => 'publish', 'date' => '2024-01-01T10:00:00', 'content' => 'Two' ) )[1]['status'] ?? null,
	$ask( 'au', 'GET', "/wp/v2/posts/$own/revisions", array( 'context' => 'edit' ) )[0],
), array( 201, 'One', 'future', 'publish', 200 ) );
eq( 'the link picker gives them what they may read', count( $ask( 'au', 'GET', '/wp/v2/search', array( 'search' => 'Open', 'per_page' => 20, 'type' => 'post' ) )[1] ), 3 );
$upload = wp_insert_attachment( array( 'post_title' => 'My upload', 'post_mime_type' => 'application/pdf', 'post_author' => $site->userId( 'au' ) ), 'mine.pdf', $of_pages['hidden'] );
eq( 'and their own upload, whatever it is attached to', $ask( 'au', 'GET', "/wp/v2/media/$upload" )[0], 200 );

// Last: core's autosave route turns revisions off for the rest of the process.
eq( 'autosaves it', $ask( 'ed', 'POST', "/wp/v2/pages/{$of_pages['open']}/autosaves", array( 'content' => 'Unsaved' ) )[0], 200 );

finish( 'native REST rules (' . $argv[2] . ')' );
