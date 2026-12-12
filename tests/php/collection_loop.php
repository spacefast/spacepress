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
// A plugin that adds a post to every query it sees: the loop still shows only what the kind's read selected.
add_filter('the_posts', static function ($posts, $query) {
    $extra = (int) ($_SERVER['HTTP_X_TEST_WIDEN'] ?? 0);
    return $extra > 0 && is_array($posts) && 'sp_changes' === $query->get('post_type') ? array(...$posts, get_post($extra)) : $posts;
}, 10, 2);
// The block context a block rendered after the page's content would get.
add_action('wp_footer', static function (): void {
    echo '<i id="block-context" data-context="', esc_attr((string) json_encode(apply_filters('render_block_context', array(), array('blockName' => 'core/paragraph', 'attrs' => array()), null))), '"></i>';
});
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
// A taxonomy only editors read.
$core = (int) $db->insert( 'teams', array( 'name' => 'Core' ), true )[0]['id'];
// A nested taxonomy with a child term named `feed`.
$area = (int) $db->insert( 'areas', array( 'name' => 'Runtime' ), true )[0]['id'];
$db->insert(
	'areas',
	array(
		'name'   => 'Feed',
		'parent' => $area,
	),
	true
);
$change = static fn ( array $row ): int => (int) $db->insert( 'changes', $row + array( 'status' => 'published' ), true )[0]['id'];
$alpha  = $change(
	array(
		'title' => 'Alpha',
		'date'  => '2026-12-01',
		'tags'  => array( $cli ),
		'teams' => array( $core ),
		'areas' => array( $area ),
	)
);
$bravo = $change(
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
$echo = $change(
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
// An approved comment on a public item, and one on the item the read rule hides.
foreach ( array( $bravo => 'Nice work on Bravo', $echo => 'A word about the embargoed one' ) as $post => $text ) {
	wp_insert_comment(
		array(
			'comment_post_ID'  => $post,
			'comment_content'  => $text,
			'comment_author'   => 'Reader',
			'comment_approved' => 1,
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
		// Classes core's loop put on an item that name a term: an item's terms are fields with rules.
		'terms'    => array_values( array_filter( explode( ' ', implode( ' ', array_map( static fn ( $li ) => $li->getAttribute( 'class' ), iterator_to_array( $x->query( "$loop/ul/li" ) ) ) ) ), static fn ( string $c ): bool => str_starts_with( $c, 'sp_tags-' ) || str_starts_with( $c, 'sp_teams-' ) ) ),
		'context'  => (string) $x->evaluate( 'string(//i[@id="block-context"]/@data-context)' ),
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
// A plugin that adds the embargoed post to the loop's query: the loop still shows the kind's read.
$widened        = fetch( "$url/whats-new/", array( "X-Test-Widen: $echo" ) );
$out['widened'] = array( seen( $widened, $url )['titles'], count( iterator_to_array( x( $widened['body'] )->query( "//li[contains(@class,'wp-block-post')]" ) ) ), str_contains( $widened['body'], "post-$echo" ) );
// A taxonomy only editors read: its permalink is a 404 to a visitor even when the loop there
// doesn't narrow by the term, and so is a term that doesn't exist, to anyone.
$out['hidden term'] = fetch( "$url/whats-new/teams/core/" )['status'];
// An item that stops the render: the app's 404, which links no feed and leaves no block context.
$broken        = fetch( "$url/broken/" );
$out['broken'] = array( $broken['status'], seen( $broken, $url )['feeds'], seen( $broken, $url )['context'] );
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
// The editors' taxonomy: its page renders for them, and links no feed (a feed is a visitor's).
$team               = seen( fetch( "$url/whats-new/teams/core/", $editor ), $url );
$out['editor team'] = array( $team['status'], count( $team['titles'] ), $team['feeds'] );
$out['no team']     = fetch( "$url/whats-new/teams/nope/", $editor )['status'];

// A Live region's refresh of page two, at the term's permalink: the term and the page number are the URL's.
$live = curl_init( "$url/wp-json/spacepress/v1/_live" );
curl_setopt_array(
	$live,
	array(
		CURLOPT_RETURNTRANSFER => true,
		CURLOPT_TIMEOUT        => 30,
		CURLOPT_HTTPHEADER     => array( 'Content-Type: application/json' ),
		CURLOPT_POSTFIELDS     => json_encode(
			array(
				'queries' => array(
					array(
						'op'   => 'page',
						'args' => array(
							'url'    => '/whats-new/tags/cli/?page=2',
							'region' => 'paged',
						),
					),
				),
			)
		),
	)
);
$refreshed   = json_decode( (string) curl_exec( $live ), true )['data']['results'][0] ?? array();
$out['live'] = isset( $refreshed['data']['html'] ) && preg_match_all( '#<h4>([^<]*)</h4>#', $refreshed['data']['html'], $m ) ? $m[1] : $refreshed;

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
// Past the last page that is read, and a kind with `feed: false` at core's own address: no feed.
$out['far page']      = fetch( "$url/whats-new/feed/?paged=21" )['status'];
$out['off directly']  = fetch( "$url/?post_type=sp_notes&feed=rss2" )['status'];
// A term only editors read has no feed, and is no item's `<category>`; an editor's cookie changes neither.
$out['hidden feed']   = array( fetch( "$url/whats-new/teams/core/feed/" )['status'], fetch( "$url/whats-new/teams/core/feed/", $editor )['status'] );
$out['editor term']   = array_column( feed( fetch( "$url/whats-new/tags/cli/feed/", $editor ), $url )['items'] ?? array(), 'title' );
// Core's own feeds leave out what a visitor may not read: two post types at once, and the comments feed.
$mixed                = feed( fetch( "$url/?post_type[]=sp_changes&post_type[]=post&feed=rss2", $editor ), $url );
$out['mixed feed']    = array( $mixed['status'], array_values( array_intersect( array_column( $mixed['items'] ?? array(), 'title' ), array( 'Echo', 'Foxtrot', 'Alpha' ) ) ) );
$comments             = fetch( "$url/comments/feed/", $editor );
$out['comments feed'] = array( $comments['status'], str_contains( $comments['body'], 'Nice work on Bravo' ), str_contains( $comments['body'], 'embargoed one' ), str_contains( $comments['body'], 'Echo' ) );
// A child term named `feed` has `<term>/feed/`: the parent's feed, and core's link to it, name the format.
$child             = fetch( "$url/whats-new/areas/runtime/feed/" );
$out['child term'] = array(
	$child['status'],
	strtok( $child['headers']['content-type'][0] ?? '', ';' ),
	array_column( feed( fetch( "$url/whats-new/areas/runtime/feed/rss2/" ), $url )['items'] ?? array(), 'title' ),
	str_replace( $url, '', (string) \SpacePress\Wp\Feeds::term_link( get_term( $area, 'sp_areas' ) ) ),
);
// A reader that sends a feed's ETag back gets 304 for as long as the feed is the same document.
$etag                 = $raw['headers']['etag'][0] ?? '';
$etag2                = fetch( "$url/whats-new/feed/?paged=2" )['headers']['etag'][0] ?? '';
$out['etag']          = array( '' !== $etag && '' !== $etag2 && $etag !== $etag2, fetch( "$url/whats-new/feed/", array( "If-None-Match: $etag" ) )['status'], isset( $raw['headers']['last-modified'] ) );
// A feed is not a page: it names no Markdown twin.
$out['feed twin']     = str_contains( implode( ' ', $raw['headers']['link'] ?? array() ), 'text/markdown' );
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
// The edited item is on the feed's second page: that page's old ETag is no longer its own, and
// the first page, which didn't change, still answers 304.
$again             = fetch( "$url/whats-new/feed/?paged=2", array( "If-None-Match: $etag2" ) );
$out['etag after'] = array( $again['status'], array_column( feed( $again, $url )['items'] ?? array(), 'title' ), fetch( "$url/whats-new/feed/", array( "If-None-Match: $etag" ) )['status'] );
// Renaming a term in wp-admin: every feed that prints it as a `<category>`, in each format served.
fetch( "$url/whats-new/feed/atom/" );
fetch( "$url/whats-new/tags/api/feed/" );
\SpacePress\Wp\Purges::flush();
$GLOBALS['test_purges'] = array();
wp_set_current_user( 1 );
wp_update_term( $cli, 'sp_tags', array( 'name' => 'Command line' ) );
\SpacePress\Wp\Purges::flush();
wp_set_current_user( 0 );
$renamed = array_values( array_unique( array_merge( ...$GLOBALS['test_purges'] ) ) );
sort( $renamed );
$out['renamed']       = $renamed;
$out['renamed feed']  = array_values( array_unique( array_merge( ...array_column( feed( fetch( "$url/whats-new/feed/" ), $url )['items'] ?? array(), 'categories' ) ) ) );
// An item named `feed` keeps its address: the kind's feed, and every link to it, names its format.
wp_set_current_user( 1 );
$named = (int) $db->insert(
	'changes',
	array(
		'title'  => 'Feed',
		'slug'   => 'feed',
		'date'   => '2026-11-01',
		'status' => 'published',
	),
	true
)[0]['id'];
wp_set_current_user( 0 );
$own               = fetch( "$url/whats-new/feed/" );
$out['named feed'] = array(
	get_post( $named )->post_name,
	$own['status'],
	strtok( $own['headers']['content-type'][0] ?? '', ';' ),
	feed( fetch( "$url/whats-new/feed/rss2/" ), $url )['self'] ?? null,
	seen( fetch( "$url/whats-new/" ), $url )['feeds'],
);
// The page cache's read index holds the loop's later pages, so the edit reached them too.
global $wpdb;
$out['recorded'] = $wpdb->get_col( "SELECT DISTINCT url FROM {$wpdb->prefix}sp__app_reads WHERE kind = 'changes' AND item = '*' ORDER BY url" );

echo json_encode( $out, JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT ), "\n";
$site->destroy();
