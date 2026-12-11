<?php

declare(strict_types=1);

/*
 * `<CollectionLoop>` and kind feeds (docs/decisions/2026-12-11-collection-loop.md):
 * tests/fixtures/collection-loop, built by `spacepress build`, on WordPress with php -S. Each page and
 * feed is fetched as a browser or a feed reader would. Prints one JSON object of what each step saw.
 *
 *   SP_WP_THEMES=1 php tests/php/collection_loop.php <wp-content dir>
 */

require __DIR__ . '/wp.php';

$site = wpSite(
	'collection-loop',
	array(
		'wpContent' => $argv[1],
		'users'     => array( 'chief' => 'editor' ),
		'muPlugins' => array(
			'host' => <<<'PHP'
<?php
// A host that keeps cached pages: it hears every purge.
add_action('sp_purge_urls', static function (array $paths): void {
    $GLOBALS['test_purges'][] = $paths;
});
// A plugin that knows nothing of SpacePress: core's loop hands it each post.
add_filter('post_class', static fn (array $classes): array => in_array('wp-block-post', $classes, true) ? array(...$classes, 'seen-by-plugin') : $classes);
PHP,
		),
	)
);
wp_set_current_user( 1 );
$db  = \SpacePress\db();
$tag = static fn ( string $name ): int => (int) $db->insert( 'tags', array( 'name' => $name ), true )[0]['id'];
$cli = $tag( 'CLI' );
$api = $tag( 'API' );
$tag( 'Unused' );
$change = static fn ( array $row ): int => (int) $db->insert( 'changes', $row + array( 'status' => 'published' ), true )[0]['id'];
$alpha  = $change(
	array(
		'title' => 'Alpha',
		'date'  => '2026-12-01',
		'tags'  => array( $cli ),
	)
);
$change(
	array(
		'title'       => 'Bravo',
		'date'        => '2026-12-03',
		'position'    => 1,
		'description' => 'Bravo <b>ships</b> & more',
		'tags'        => array( $cli ),
	)
);
$change(
	array(
		'title'    => 'Charlie',
		'date'     => '2026-12-03',
		'internal' => 'staff-only-note',
		'body'     => '<p>staff-only-body</p>',
		'tags'     => array( $api ),
	)
);
$change(
	array(
		'title' => 'Delta',
		'date'  => '2026-12-02',
		'tags'  => array( $cli, $api ),
	)
);
// Hidden by the kind's read rule, and a draft: neither reaches a visitor's loop or feed.
$change(
	array(
		'title'     => 'Echo',
		'date'      => '2026-12-04',
		'embargoed' => true,
		'tags'      => array( $cli ),
	)
);
$change(
	array(
		'title'  => 'Foxtrot',
		'date'   => '2026-12-05',
		'status' => 'draft',
		'tags'   => array( $cli ),
	)
);
$db->insert(
	'notes',
	array(
		'title'  => 'Public note',
		'status' => 'published',
	)
);
$db->insert(
	'notes',
	array(
		'title'  => 'Draft note',
		'status' => 'draft',
	)
);
foreach ( array( 'First post' => '2026-11-01', 'Second post' => '2026-11-02', 'Third post' => '2026-11-03' ) as $title => $day ) {
	wp_insert_post(
		array(
			'post_type'    => 'post',
			'post_status'  => 'publish',
			'post_title'   => $title,
			'post_excerpt' => "About the $title",
			'post_date'    => "$day 10:00:00",
		)
	);
}
\SpacePress\Wp\Purges::flush();
$site->actAs( null );
$site->startServer();
$url = $site->url();

function fetch( string $url, array $headers = array() ): array {
	$ch  = curl_init( $url );
	$out = array();
	curl_setopt_array(
		$ch,
		array(
			CURLOPT_RETURNTRANSFER => true,
			CURLOPT_TIMEOUT        => 30,
			CURLOPT_HTTPHEADER     => $headers,
			CURLOPT_HEADERFUNCTION => static function ( $ch, string $line ) use ( &$out ): int {
				if ( str_contains( $line, ':' ) ) {
					[$name, $value]                       = explode( ':', $line, 2 );
					$out[ strtolower( trim( $name ) ) ][] = trim( $value );
				}
				return strlen( $line );
			},
		)
	);
	$body = (string) curl_exec( $ch );
	return array(
		'status'  => (int) curl_getinfo( $ch, CURLINFO_RESPONSE_CODE ),
		'headers' => $out,
		'body'    => $body,
	);
}

function x( string $html ): DOMXPath {
	$doc = new DOMDocument();
	$doc->loadHTML( '<?xml encoding="utf-8"?>' . $html, LIBXML_NOERROR | LIBXML_NOWARNING );
	return new DOMXPath( $doc );
}

/** What a page with loops shows: each loop's items, WordPress's own loop markup around them, pagination, feed links. */
function seen( array $r, string $base ): array {
	$x     = x( $r['body'] );
	$path  = static fn ( string $href ): string => str_replace( $base, '', $href );
	$texts = static fn ( string $q ): array => array_map( static fn ( $n ) => trim( $n->textContent ), iterator_to_array( $x->query( $q ) ) );
	$loop  = "//div[contains(@class,'spacepress-collection-loop')]";
	return array(
		'status'   => $r['status'],
		'cache'    => $r['headers']['cache-control'][0] ?? null,
		'titles'   => $texts( "$loop/ul[contains(@class,'wp-block-post-template')]/li[contains(@class,'wp-block-post')]//h2" ),
		'others'   => $texts( "$loop/ul[contains(@class,'wp-block-post-template')]/li[contains(@class,'wp-block-post')]//h3" ),
		'items'    => array_map( static fn ( $a ) => $a->getAttribute( 'id' ) . ' ' . $a->getAttribute( 'data-index' ) . '/' . $a->getAttribute( 'data-of' ), iterator_to_array( $x->query( "$loop//article" ) ) ),
		'types'    => array_values( array_unique( array_map( static fn ( $li ) => implode( ' ', array_intersect( explode( ' ', $li->getAttribute( 'class' ) ), array( 'wp-block-post', 'type-sp_changes', 'type-sp_notes', 'seen-by-plugin' ) ) ), iterator_to_array( $x->query( "$loop/ul/li" ) ) ) ) ),
		'body'     => array_values( array_intersect( explode( ' ', (string) $x->evaluate( 'string(//body/@class)' ) ), array( 'spacepress-app', 'tax-sp_tags', 'term-cli', 'single-sp_changes' ) ) ),
		'classes'  => array_map( static fn ( $d ) => $d->getAttribute( 'class' ), iterator_to_array( $x->query( $loop ) ) ),
		'dates'    => $texts( "$loop//time" ),
		'internal' => array_values( array_filter( $texts( "$loop//p[@class='internal']" ) ) ),
		'pages'    => array_map( static fn ( $a ) => trim( $a->textContent ) . ' ' . $a->getAttribute( 'href' ), iterator_to_array( $x->query( "//nav[contains(@class,'spacepress-pagination')]//a" ) ) ),
		'feeds'    => array_map( static fn ( $l ) => $path( $l->getAttribute( 'href' ) ), iterator_to_array( $x->query( "//head/link[@rel='alternate'][@type='application/rss+xml']" ) ) ),
	);
}

/** What a feed holds: its status and type, its own title and link, and each item. */
function feed( array $r, string $base ): array {
	$doc = new DOMDocument();
	$ok  = 200 === $r['status'] && $doc->loadXML( $r['body'], LIBXML_NOERROR | LIBXML_NOWARNING );
	$out = array(
		'status' => $r['status'],
		'type'   => strtok( $r['headers']['content-type'][0] ?? '', ';' ),
	);
	if ( ! $ok ) {
		return $out;
	}
	$xp   = new DOMXPath( $doc );
	$path = static fn ( string $href ): string => str_replace( $base, '', $href );
	$one  = static fn ( string $q, ?DOMNode $at = null ): ?string => ( $n = $xp->query( $q, $at )->item( 0 ) ) ? trim( $n->textContent ) : null;
	$xp->registerNamespace( 'atom', 'http://www.w3.org/2005/Atom' );
	$out['title'] = $one( '/rss/channel/title' );
	$out['self']  = $path( (string) $xp->evaluate( 'string(/rss/channel/atom:link[@rel="self"]/@href)' ) );
	$out['items'] = array();
	foreach ( $xp->query( '/rss/channel/item' ) as $item ) {
		$out['items'][] = array(
			'title'       => $one( 'title', $item ),
			'link'        => $path( (string) $one( 'link', $item ) ),
			'pubDate'     => $one( 'pubDate', $item ),
			'description' => $one( 'description', $item ),
			'categories'  => array_map( static fn ( $c ) => trim( $c->textContent ), iterator_to_array( $xp->query( 'category', $item ) ) ),
		);
	}
	return $out;
}

$out = array();
// The index: newest day first, then by position; two per page, paged by `page`.
$out['index']    = seen( fetch( "$url/whats-new/" ), $url );
$out['page two'] = seen( fetch( "$url/whats-new/?page=2" ), $url );
// A taxonomy's permalink: the loop lists the term in the URL; `inherit={false}` lists every item.
$out['tag']         = seen( fetch( "$url/whats-new/tags/cli/" ), $url );
$out['other tag']   = seen( fetch( "$url/whats-new/tags/api/" ), $url );
$out['empty tag']   = seen( fetch( "$url/whats-new/tags/unused/" ), $url );
$out['missing tag'] = fetch( "$url/whats-new/tags/nope/" )['status'];
// An explicit `where`, as `db.changes.list()` takes it.
$out['where'] = seen( fetch( "$url/cli/" ), $url );
// An item's page links its kind's feed; a page with no loop and no kind links only WordPress's posts feed.
$item        = seen( fetch( "$url/whats-new/alpha/" ), $url );
$out['item'] = array( $item['status'], $item['body'], $item['feeds'] );
// A role for a read rule: the draft is WordPress's to hide. A kind with `feed: false` links no feed.
$out['home'] = seen( fetch( "$url/" ), $url );

// A signed-in editor: the embargoed item, the draft and the editors' field, never shared.
$id            = $site->userId( 'chief' );
$expires       = time() + 3600;
$token         = WP_Session_Tokens::get_instance( $id )->create( $expires );
$editor        = array( 'Cookie: ' . LOGGED_IN_COOKIE . '=' . rawurlencode( wp_generate_auth_cookie( $id, $expires, 'logged_in', $token ) ) );
$out['editor']          = seen( fetch( "$url/whats-new/", $editor ), $url );
$out['editor page two'] = seen( fetch( "$url/whats-new/?page=2", $editor ), $url );
$out['editor home']     = seen( fetch( "$url/", $editor ), $url )['titles'];

// WordPress's own feeds: the kind's below its permalink, a term's below the term's, the posts' below theirs.
$raw                  = fetch( "$url/whats-new/feed/" );
$out['kind feed']     = feed( $raw, $url );
$out['feed leaks']    = str_contains( $raw['body'], 'staff-only' );
$out['bare type']     = fetch( "$url/whats-new/atom/" )['status'];
$out['kind atom']     = fetch( "$url/whats-new/feed/atom/" )['status'];
$out['term feed']     = feed( fetch( "$url/whats-new/tags/cli/feed/" ), $url );
$out['empty feed']    = feed( fetch( "$url/whats-new/tags/unused/feed/" ), $url );
$out['missing feed']  = fetch( "$url/whats-new/tags/nope/feed/" )['status'];
$out['posts feed']    = feed( fetch( "$url/blog/feed/" ), $url );
$out['editor feed']   = array_column( feed( fetch( "$url/whats-new/feed/", $editor ), $url )['items'] ?? array(), 'title' );
$out['no feed']       = fetch( "$url/notes/feed/" )['status'];
$out['second page']   = array_column( feed( fetch( "$url/whats-new/feed/?paged=2" ), $url )['items'] ?? array(), 'title' );
$out['links']         = array(
	'posts' => str_replace( $url, '', get_feed_link() ),
	'atom'  => str_replace( $url, '', get_feed_link( 'atom' ) ),
	'term'  => str_replace( $url, '', (string) get_term_feed_link( $cli, 'sp_tags' ) ),
);

// One edit of an item: every page that loops over its kind, the kind's feed, its terms' pages and feeds.
\SpacePress\Wp\Purges::flush();
$GLOBALS['test_purges'] = array();
wp_set_current_user( 1 );
$db->update( 'changes', array( 'title' => 'Alpha again' ), array( 'id' => $alpha ) );
\SpacePress\Wp\Purges::flush();
wp_set_current_user( 0 );
$purged = array_merge( ...$GLOBALS['test_purges'] );
sort( $purged );
$out['purged'] = array(
	'calls' => count( $GLOBALS['test_purges'] ),
	'paths' => array_values( array_unique( $purged ) ),
);
$out['after edit'] = seen( fetch( "$url/whats-new/?page=2" ), $url )['titles'];
// The page cache's read index holds the loop's later pages, so the edit reached them too.
global $wpdb;
$out['recorded'] = $wpdb->get_col( "SELECT DISTINCT url FROM {$wpdb->prefix}sp__app_reads WHERE kind = 'changes' AND item = '*' ORDER BY url" );

echo json_encode( $out, JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT ), "\n";
$site->destroy();
