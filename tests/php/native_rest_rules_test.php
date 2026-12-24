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
		'muPlugins' => array( 'search' => <<<'PHP'
<?php
// A search service that knows no rule. It takes `-word` and pages as WordPress does.
$service = static function ( mixed $posts, WP_Query $query ) use ( &$service ): mixed {
	if ( ! get_option( 'test_service' ) || ! str_starts_with( (string) $query->get( 's' ), 'zebra' ) || in_array( 'attachment', (array) $query->get( 'post_type' ), true ) ) {
		return $posts;
	}
	global $wpdb;
	$where = "post_status = 'publish' AND post_type = 'post'";
	foreach ( explode( ' ', $query->get( 's' ) ) as $word ) {
		$like   = $wpdb->prepare( 'post_content LIKE %s', '%' . ltrim( $word, '-' ) . '%' );
		$where .= ' AND ' . ( '-' === $word[0] ? 'NOT ' : '' ) . "($like)";
	}
	$all                  = array_map( 'intval', $wpdb->get_col( "SELECT ID FROM $wpdb->posts WHERE $where ORDER BY ID" ) );
	$size                 = max( 1, (int) $query->get( 'posts_per_page' ) );
	$query->found_posts   = count( $all );
	$query->max_num_pages = (int) ceil( count( $all ) / $size );
	$page                 = array_slice( $all, $size * ( max( 1, (int) $query->get( 'paged' ) ) - 1 ), $size );
	if ( 'once' === get_option( 'test_service' ) ) {
		remove_filter( 'posts_pre_query', $service );
	}
	return 'ids' === $query->get( 'fields' ) ? $page : array_map( 'get_post', $page );
};
add_filter( 'posts_pre_query', $service, 10, 2 );
// What a job, or a plugin's own route, finds out about an author.
$author = static fn (): array => array(
	(int) count_user_posts( (int) get_option( 'test_author' ) ),
	in_array( (string) get_option( 'test_author' ), array_map( 'strval', get_users( array( 'has_published_posts' => array( 'post' ), 'fields' => 'ID' ) ) ), true ),
);
add_action( 'test_job', static fn () => update_option( 'test_seen', $author() ) );
add_action( 'rest_api_init', static fn () => register_rest_route( 'test/v1', '/author', array( 'callback' => $author, 'permission_callback' => '__return_true' ) ) );
add_action( 'template_redirect', static function (): void {
	global $wp_query;
	if ( isset( $_GET['numbers'] ) ) {
		wp_send_json( array( wp_list_pluck( $wp_query->posts, 'post_title' ), $wp_query->found_posts, $wp_query->max_num_pages, http_response_code() ) );
	}
}, -100 );
PHP ),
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

// Over HTTP: whatever is asked of a hidden record's ID, or of a file on one, gets what an ID that isn't there gets.
wp_set_current_user( 1 );
$ghost = wp_insert_user( array( 'user_login' => 'ghost', 'user_pass' => 'x', 'role' => 'author' ) );
$idle  = wp_insert_user( array( 'user_login' => 'idle', 'user_pass' => 'x', 'role' => 'author' ) );
wp_update_post( array( 'ID' => $ids['post']['hidden'], 'post_author' => $ghost ) );
wp_update_post( array( 'ID' => $ids['page']['hidden'], 'post_author' => $ghost ) );
foreach ( array( 'post', 'page' ) as $type ) {
	wp_insert_comment( array( 'comment_post_ID' => $ids[ $type ]['file'], 'comment_content' => 'Hidden by app, said of the file', 'comment_approved' => 1 ) );
	wp_update_post( array( 'ID' => $ids[ $type ]['file'], 'comment_status' => 'open', 'post_author' => $ghost ) );
}
wp_set_current_user( 0 );
$site->startServer( 2 );
$url     = $site->url();
$session = array( '' => array() );
foreach ( array( 'sub', 'au', 'ed' ) as $who ) {
	$session[ $who ] = $site->browserSession( $who );
}
$missing = 987654;
$says    = static function ( string $who, string $method, string $address, int $id, ?string $body = null ) use ( $url, $session ): array {
	$answer = wpHttp( $url . sprintf( $address, $id ), $method, $session[ $who ], null === $body ? null : sprintf( $body, $id ) );
	// Alike but for the ID that was asked for, and what is new in every answer.
	$same = static fn ( string $text ): string => (string) preg_replace( array( "/(?<==|(?<!\d)\/|%3D)$id(?!\d)/i", '/nonce[^,;]*/i', '/[0-9a-f]{10,}/' ), '', $text );

	return array( $answer['status'], $same( $answer['headers']['location'][0] ?? '' ), $same( $answer['body'] ), $answer['headers']['cache-control'] ?? null );
};
foreach ( array( 0, 1 ) as $attachment_pages ) {
	update_option( 'wp_attachment_pages_enabled', $attachment_pages );
	foreach ( $refused as $who ) {
		$who  = (string) $who;
		$told = array();
		foreach ( array( 'post' => 'posts', 'page' => 'pages' ) as $type => $base ) {
			$query = 'post' === $type ? 'p' : 'page_id';
			foreach ( array(
				'hidden' => array(
					array( 'GET', "/?$query=%d" ),
					array( 'GET', "/?$query=%d&preview=true" ),
					array( 'GET', "/?$query=%d&embed=1" ),
					array( 'GET', '/?p=%d&tb=1' ),
					array( 'GET', '/wp-trackback.php/%d' ),
					array( 'GET', '/wp-trackback.php?x=/%d' ),
					array( 'POST', '/wp-trackback.php/%d', 'title=A&url=http%%3A%%2F%%2Fexample.com&blog_name=B&excerpt=C' ),
					array( 'POST', '/wp-comments-post.php', 'comment=Hello&author=A&email=a%%40example.com&comment_post_ID=%d' ),
					array( 'POST', "/wp-json/wp/v2/$base/%d", 'title=Taken' ),
					array( 'DELETE', "/wp-json/wp/v2/$base/%d" ),
					array( 'GET', "/wp-json/wp/v2/$base/%d/revisions" ),
					array( 'GET', "/wp-json/wp/v2/$base/%d/autosaves" ),
					array( 'POST', "/wp-json/wp/v2/$base/%d/autosaves", 'content=Taken' ),
					array( 'GET', '/wp-json/wp/v2/comments?post=%d' ),
					array( 'POST', '/wp-json/wp/v2/comments', 'content=Hello&post=%d' ),
					array( 'GET', '/wp-json/wp/v2/categories?post=%d' ),
				),
				'comment' => array(
					array( 'GET', '/wp-json/wp/v2/comments/%d' ),
					array( 'DELETE', '/wp-json/wp/v2/comments/%d' ),
				),
				'file'    => array(
					array( 'GET', '/?attachment_id=%d' ),
					array( 'GET', '/?p=%d' ),
					array( 'GET', '/?attachment_id=%d&embed=1' ),
					array( 'GET', '/?attachment_id=%d&feed=rss2' ),
					array( 'GET', '/index.md?attachment_id=%d' ),
					array( 'GET', '/wp-trackback.php/%d' ),
					array( 'GET', '/wp-json/oembed/1.0/embed?url=' . str_replace( '%', '%%', rawurlencode( "$url/?attachment_id=" ) ) . '%d' ),
					array( 'GET', '/wp-json/wp/v2/comments?post=%d' ),
					array( 'GET', '/wp-json/wp/v2/media/%d' ),
					array( 'POST', '/wp-comments-post.php', 'comment=Hello&comment_post_ID=%d' ),
				),
			) as $of => $requests ) {
				foreach ( $requests as $asked ) {
					[ $method, $address, $body ] = $asked + array( 2 => null );
					$hidden = $says( $who, $method, $address, $ids[ $type ][ $of ], $body );
					$absent = $says( $who, $method, $address, $missing, $body );
					if ( $hidden !== $absent || $tells( $hidden ) ) {
						$told[] = array( "$method $address", $type, $of, array( $hidden[0], $hidden[1], $hidden[3] ), array( $absent[0], $absent[1], $absent[3] ), $hidden[2] === $absent[2] ? '' : array( strlen( $hidden[2] ), strlen( $absent[2] ), substr( strip_tags( $hidden[2] ), strspn( strip_tags( $hidden[2] ) ^ strip_tags( $absent[2] ), "\0" ), 60 ) ) );
					}
				}
			}
			$named = '/' . trim( (string) wp_parse_url( get_permalink( $ids[ $type ]['hidden'] ), PHP_URL_PATH ), '/' ) . '/' . get_post( $ids[ $type ]['file'] )->post_name;
			foreach ( array( dirname( $named ) . '/', "$named/", "$named.md", "$named/embed/", "$named/feed/" ) as $address ) {
				$answer = wpHttp( $url . $address, headers: $session[ $who ] );
				// WordPress answers a feed address with nothing at it with an empty feed, which names the address.
				if ( ! in_array( $answer['status'], str_ends_with( $address, '/feed/' ) ? array( 200, 404 ) : array( 404 ), true ) || $tells( str_replace( $address, '', $answer['body'] ) ) ) {
					$told[] = array( $address, $answer['status'], $answer['headers']['location'][0] ?? '' );
				}
				$absent = wpHttp( $url . str_replace( 'hidden-by-app', 'not-anywhere', $address ), headers: $session[ $who ] );
				if ( array( $answer['status'], $answer['headers']['cache-control'] ?? null ) !== array( $absent['status'], $absent['headers']['cache-control'] ?? null ) ) {
					$told[] = array( $address, $answer['status'], $answer['headers']['cache-control'] ?? null, $absent['status'], $absent['headers']['cache-control'] ?? null );
				}
			}
		}
		eq( ( '' === $who ? 'a visitor' : $who ) . " can't tell a hidden record, its comments or its file from nothing (attachment pages $attachment_pages)", $told, array() );
	}
	$file = $ids['post']['file'];
	eq( "an editor still opens the file (attachment pages $attachment_pages)", array( $says( 'ed', 'GET', '/?attachment_id=%d', $file )[0], $says( 'ed', 'GET', '/wp-json/wp/v2/comments?post=%d', $file )[0], $tells( $says( 'ed', 'GET', '/wp-json/wp/v2/comments?post=%d', $file )[2] ) ), array( 301, 200, true ) );
}
$comments = static fn (): int => (int) $wpdb->get_var( "SELECT COUNT(*) FROM $wpdb->comments" );
$count    = $comments();
eq( 'whoever may read a record comments on it through the form', array( wpHttp( "$url/wp-comments-post.php", 'POST', $session['ed'], 'comment=From+an+editor&comment_post_ID=' . $ids['post']['hidden'] )['status'], $comments() ), array( 302, $count + 1 ) );

// An author who wrote only hidden records is like one who wrote nothing.
foreach ( $refused as $who ) {
	$who     = (string) $who;
	$nothing = str_replace( array( 'idle', "author-$idle" ), '', wp_json_encode( array_slice( $says( $who, 'GET', '/?author=%d', $idle ), 0, 3 ) ) );
	eq( ( '' === $who ? 'a visitor' : $who ) . ' finds no author of hidden records alone', array(
		str_contains( wpHttp( "$url/wp-json/wp/v2/users", headers: $session[ $who ] )['body'], 'ghost' ),
		str_replace( array( 'ghost', "author-$ghost" ), '', wp_json_encode( array_slice( $says( $who, 'GET', '/?author=%d', $ghost ), 0, 3 ) ) ) === $nothing,
		str_contains( wpHttp( "$url/wp-sitemap-users-1.xml", headers: $session[ $who ] )['body'], 'ghost' ),
	), array( false, true, false ) );
}
foreach ( $refused as $who ) {
	$who  = (string) $who;
	$user = static function ( int $id ) use ( $url, $session, $who ): array {
		$answer = wpHttp( "$url/wp-json/wp/v2/users/$id", headers: $session[ $who ] );
		return array( $answer['status'], $answer['headers']['allow'] ?? null, $answer['body'] );
	};
	eq( ( '' === $who ? 'a visitor' : $who ) . ' gets one of them like an author without records', $user( $ghost ), $user( $idle ) );
	if ( '' !== $who ) {
		wp_set_current_user( $site->userId( $who ) );
		$found = wp_get_ability( 'core/users-query' )->execute( array( 'where' => array( 'ids' => array( $ghost ) ) ) );
		eq( "$who doesn't find them through the users ability", is_array( $found ) ? $found['users'] : $found, array() );
		wp_set_current_user( 0 );
	}
}
check( 'an editor finds them', str_contains( wpHttp( "$url/wp-json/wp/v2/users", headers: $session['ed'] )['body'], 'ghost' ) );

// A job sees the real numbers, as does a plugin's route: one could remove whoever wrote nothing.
update_option( 'test_author', $ghost );
wp_schedule_single_event( time() - 1, 'test_job' );
wpHttp( "$url/wp-cron.php" );
wp_cache_flush();
eq( 'a scheduled job finds the author of hidden records', get_option( 'test_seen' ), array( 1, true ) );
eq( "and so does a plugin's route", json_decode( wpHttp( "$url/wp-json/test/v1/author" )['body'], true ), array( 1, true ) );

// XML-RPC, by the post's ID and by its address.
$call = static function ( string $who, int|string $post ) use ( $site, $url ): array {
	$password = substr( $site->appPassword( $who ), strlen( $who ) + 1 );
	$answer   = wpHttp( "$url/xmlrpc.php", 'POST', array( 'Content-Type: text/xml' ), ( new IXR_Request( 'wp.newComment', array( 1, $who, $password, $post, array( 'content' => "Sent by $who to $post" ) ) ) )->getXml() );
	$message  = new IXR_Message( $answer['body'] );
	$message->parse();
	return 'fault' === $message->messageType ? array( $message->faultCode, $message->faultString ) : array( 'stored' );
};
require_once ABSPATH . WPINC . '/class-IXR.php';
wp_set_current_user( 1 );
$lone = $make( 'post', 'Hidden by app', array( 'post_name' => 'hidden-by-app-alone', 'comment_status' => 'open' ) );
wp_set_current_user( 0 );
$count = $comments();
foreach ( array_filter( $refused ) as $who ) {
	eq( "$who can't comment on a hidden post over XML-RPC", array( $call( $who, $ids['post']['hidden'] ), $call( $who, get_permalink( $lone ) ), $comments() ), array( $call( $who, $missing ), $call( $who, "$url/not-anywhere/" ), $count ) );
}
eq( 'an editor can', array( $call( 'ed', $lone ), $comments() ), array( array( 'stored' ), $count + 1 ) );
wp_delete_post( $lone, true );

// Words of a hidden record can't be tested by the numbers of a search service.
if ( ! $members ) {
	wp_set_current_user( 1 );
	$zebra = array();
	foreach ( range( 1, 5 ) as $n ) {
		$zebra[] = $make( 'post', 3 === $n ? 'Hidden by app' : "Zebra $n", array( 'post_name' => "zebra-$n", 'post_content' => 3 === $n ? 'zebra acquisition' : 'zebra' ) );
	}
	wp_set_current_user( 0 );
	update_option( 'posts_per_page', 2 );
	update_option( 'test_service', 1 );
	$numbers = static fn ( string $query, string $who = '' ): mixed => json_decode( wpHttp( "$url/?numbers=1&s=$query", headers: $session[ $who ] )['body'], true );
	$rest    = static function ( string $query, string $who = '' ) use ( $url, $session ): array {
		$answer = wpHttp( "$url/wp-json/wp/v2/search?subtype=post&search=$query", headers: $session[ $who ] );
		return array( $answer['status'], $answer['headers']['x-wp-total'][0] ?? null, $answer['headers']['x-wp-totalpages'][0] ?? null, array_column( json_decode( $answer['body'], true ), 'title' ) );
	};
	foreach ( array( '', '&paged=2', '&paged=3' ) as $page ) {
		eq( "a search answers alike with and without the hidden word$page", array( $numbers( "zebra+-acquisition$page" ), $numbers( "zebra+acquisition$page" ) ), array( $numbers( "zebra+-nowhere$page" ), $numbers( "zebra+nowhere$page" ) ) );
	}
	eq( 'the pages hold the readable matches, all of them', array( $numbers( 'zebra' ), $numbers( 'zebra&paged=2' ) ), array( array( array( 'Zebra 1', 'Zebra 2' ), 4, 2, 200 ), array( array( 'Zebra 4', 'Zebra 5' ), 4, 2, 200 ) ) );
	foreach ( array( '', '&page=2', '&page=3' ) as $page ) {
		eq( "so does core's search route$page", array( $rest( "zebra+-acquisition&per_page=2$page" ), $rest( "zebra+acquisition&per_page=2$page" ) ), array( $rest( "zebra+-nowhere&per_page=2$page" ), $rest( "zebra+nowhere&per_page=2$page" ) ) );
	}
	eq( 'with its totals', $rest( 'zebra&per_page=2&page=2' ), array( 200, '4', '2', array( 'Zebra 4', 'Zebra 5' ) ) );
	eq( 'an editor gets what the service gives', array( $numbers( 'zebra', 'ed' )[1], $rest( 'zebra+acquisition', 'ed' )[1] ), array( 5, '1' ) );
	// One that answers only the first time it is asked: the page it gave is what there is.
	update_option( 'test_service', 'once' );
	eq( 'a service that answers once still finds something', array( $numbers( 'zebra' ), $numbers( 'zebra&paged=2' ) ), array( array( array( 'Zebra 1', 'Zebra 2' ), 2, 1, 200 ), array( array( 'Zebra 4' ), 3, 2, 200 ) ) );
	eq( "also in core's search route", $rest( 'zebra&per_page=2&page=2' ), array( 200, '3', '2', array( 'Zebra 4' ) ) );
	update_option( 'test_service', 0 );
	update_option( 'posts_per_page', 10 );
	foreach ( $zebra as $id ) {
		wp_delete_post( $id, true );
	}
}

// The `purge` rule decides about a permanent delete, whoever may read: only the system by default.
$gone = $make( 'page', 'To be deleted' );
eq( 'without a purge rule, a page is not deleted for good', array( $says( 'ed', 'DELETE', '/wp-json/wp/v2/pages/%d?force=true', $gone )[0], $says( 'ed', 'DELETE', '/wp-json/wp/v2/pages/%d', $gone )[0] ), array( 403, 200 ) );
$gone = $make( 'post', 'To be deleted too' );
eq( 'with one for editors, a post is', array( $says( 'au', 'DELETE', '/wp-json/wp/v2/posts/%d?force=true', $gone )[0], $says( 'ed', 'DELETE', '/wp-json/wp/v2/posts/%d?force=true', $gone )[0] ), array( 403, 200 ) );
wp_cache_flush();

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
