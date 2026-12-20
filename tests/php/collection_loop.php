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
// A host that keeps cached pages: it hears every purge. `X-Test-No-Listener` is a site without one.
if (! isset($_SERVER['HTTP_X_TEST_NO_LISTENER'])) {
    add_action('sp_purge_urls', static function (array $paths): void {
        $GLOBALS['test_purges'][] = $paths;
    });
}
// What a loop's query found before any plugin touched it, and how often the template tags were set
// up for the main query's post.
add_filter('the_posts', static function ($posts, $query) {
    if ('' !== (string) $query->get('sp_loop')) {
        $GLOBALS['test_found'][] = is_array($posts) ? count($posts) : -1;
    }
    return $posts;
}, 1, 2);
add_action('the_post', static function ($post, $query): void {
    if ($query->is_main_query()) {
        $GLOBALS['test_main'] = ($GLOBALS['test_main'] ?? 0) + 1;
    }
}, 10, 2);
// A plugin that moves the feed's page after the request was read.
add_action('pre_get_posts', static function ($query): void {
    if (isset($_SERVER['HTTP_X_TEST_PAGED']) && $query->is_main_query() && $query->is_feed()) {
        $query->set('paged', (int) $_SERVER['HTTP_X_TEST_PAGED']);
    }
}, 12);
// A late query hook requests only IDs, skips selected items and suppresses result filters.
add_action('pre_get_posts', static function ($query): void {
    if (isset($_SERVER['HTTP_X_TEST_SUPPRESS']) && $query->is_main_query() && $query->is_feed()) {
        $query->set('fields', 'ids');
        $query->set('suppress_filters', true);
        $query->set('offset', (int) $_SERVER['HTTP_X_TEST_SUPPRESS']);
    }
}, 99);
// An external front end for term pages.
if (isset($_SERVER['HTTP_X_TEST_FRONT'])) {
    add_filter('term_link', static fn (string $link): string => str_replace(untrailingslashit(home_url()), 'https://front.example', $link), PHP_INT_MAX);
}
// A plugin prints the last parent feed it saw while linking the child. In shortcut mode it
// also uses that feed as the child's term link.
if (isset($_SERVER['HTTP_X_TEST_NESTED'])) {
    add_action('wp_footer', static function (): void {
        $child = get_term_by('slug', 'feed', 'sp_areas');
        $parent = '';
        $collect = static function (string $link, WP_Term $term) use ($child, &$parent): string {
            if ($term->term_id === $child->term_id) {
                $parent = get_term_feed_link($term->parent, $term->taxonomy);
                if ('shortcut' === $_SERVER['HTTP_X_TEST_NESTED']) {
                    return $parent;
                }
            }
            return $link;
        };
        // Another plugin asks for a tag's feed between building the child's page link
        // and checking its feed link. The parent's confirmed address must survive.
        $other = static function ($link, $format, $taxonomy) {
            if ('sp_areas' === $taxonomy) {
                get_term_feed_link(get_term_by('slug', 'cli', 'sp_tags'), 'sp_tags');
            }
            return $link;
        };
        add_filter('term_link', $collect, 20, 2);
        add_filter('taxonomy_feed_link', $other, 5, 3);
        $feed = get_term_feed_link($child, 'sp_areas');
        remove_filter('taxonomy_feed_link', $other, 5);
        remove_filter('term_link', $collect, 20);
        echo '<a id="parent-feed" href="', esc_url($parent), '">Parent RSS</a>';
        echo '<a id="child-feed" href="', esc_url($feed), '">Child RSS</a>';
    });
}
// A plugin that knows nothing of SpacePress: core's loop hands it each post.
add_filter('post_class', static fn (array $classes): array => in_array('wp-block-post', $classes, true) ? array(...$classes, 'seen-by-plugin') : $classes);
// A plugin that adds a post to every query it sees and turns the posts around: the loop and the feed
// still show what the kind's read selected, in its order.
add_filter('the_posts', static function ($posts, $query) {
    $extra = (int) ($_SERVER['HTTP_X_TEST_WIDEN'] ?? 0);
    return $extra > 0 && is_array($posts) && 'sp_changes' === $query->get('post_type') ? array_reverse(array(...$posts, get_post($extra))) : $posts;
}, 10, 2);
// A plugin that takes a post out of every query it sees.
add_filter('the_posts', static function ($posts, $query) {
    $drop = (int) ($_SERVER['HTTP_X_TEST_DROP'] ?? 0);
    return $drop > 0 && is_array($posts) && 'sp_changes' === $query->get('post_type') ? array_values(array_filter($posts, static fn ($post) => $post->ID !== $drop)) : $posts;
}, 10, 2);
// A plugin that changes how many posts a Query Loop asks for, and from where: on the block's own
// filter (`1`), or on every query (`2`), suppressing result filters and setting the limit core reads first.
add_filter('query_loop_block_query_vars', static fn (array $query): array => '1' === ($_SERVER['HTTP_X_TEST_LIMIT'] ?? '') ? array('posts_per_page' => 1, 'offset' => 1, 'showposts' => 1) + $query : $query, 20);
add_action('pre_get_posts', static function ($query): void {
    if ('2' === ($_SERVER['HTTP_X_TEST_LIMIT'] ?? '') && ! $query->is_main_query()) {
        $query->set('fields', 'id=>parent');
        $query->set('suppress_filters', true);
        $query->set('showposts', 1);
    }
});
// A theme that prints a post's classes itself, inside an item: its call is its own, for the item
// and for a post the loop doesn't hold.
add_filter('render_block_sp/collection-item', static fn (string $html): string => $html . '<i class="theme-classes" data-id="' . (int) ($GLOBALS['id'] ?? 0) . '" data-classes="' . esc_attr(implode(' ', get_post_class('', get_the_ID()))) . '" data-other="' . esc_attr(isset($_SERVER['HTTP_X_TEST_OTHER']) ? implode(' ', get_post_class('wp-block-post', (int) $_SERVER['HTTP_X_TEST_OTHER'])) : '') . '"></i>');
// A plugin that flushes the feed's head before its items, or ends the buffer it is printed into.
add_action('rss2_head', static function (): void {
    match ($_SERVER['HTTP_X_TEST_FLUSH'] ?? '') {
        '1' => ob_flush(),
        'end' => ob_end_flush(),
        'exit' => exit,
        default => null,
    };
});
// A site that serves no theme (`WP_USE_THEMES` off).
add_filter('wp_using_themes', static fn (bool $themes): bool => isset($_SERVER['HTTP_X_TEST_NO_THEME']) ? false : $themes);
// A feed a plugin registered: it prints what core's query found.
add_action('init', static function (): void {
    add_feed('dailybrief', static function (): void {
        header('Content-Type: text/plain; charset=utf-8');
        echo implode('|', wp_list_pluck($GLOBALS['wp_query']->posts, 'post_title'));
    });
});
// The block context a block rendered after the page's content would get.
add_action('wp_footer', static function (): void {
    echo '<i id="block-context" data-context="', esc_attr((string) json_encode(apply_filters('render_block_context', array(), array('blockName' => 'core/paragraph', 'attrs' => array()), null))), '" data-found="', esc_attr(implode(',', $GLOBALS['test_found'] ?? array())), '" data-main="', (int) ($GLOBALS['test_main'] ?? 0), '"></i>';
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
$unused = $tag( 'Unused' );
// A taxonomy only editors read.
$core = (int) $db->insert( 'teams', array( 'name' => 'Core' ), true )[0]['id'];
// A nested taxonomy with a child term named `feed`.
$area = (int) $db->insert( 'areas', array( 'name' => 'Runtime' ), true )[0]['id'];
$feed_child = (int) $db->insert(
	'areas',
	array(
		'name'   => 'Feed',
		'parent' => $area,
	),
	true
)[0]['id'];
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
$note = (int) $db->insert(
	'notes',
	array(
		'title'  => 'Public note',
		'change' => $echo,
		'status' => 'published',
	),
	true
)[0]['id'];
$db->insert(
	'notes',
	array(
		'title'  => 'Draft note',
		'change' => $alpha,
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
// A password-protected post, the oldest: its content is for whoever has the password, never a feed's.
wp_insert_post(
	array(
		'post_type'     => 'post',
		'post_status'   => 'publish',
		'post_title'    => 'Locked post',
		'post_content'  => 'words-behind-the-password',
		'post_password' => 'secret',
		'post_date'     => '2026-10-01 10:00:00',
	)
);
// A public item with an editor-only slug. No feed may expose it through an item or comment link.
$report = (int) $db->insert(
	'reports',
	array(
		'title'  => 'Field report',
		'slug'   => 'editors-only-address',
		'status' => 'published',
	),
	true
)[0]['id'];
foreach ( array( $bravo => 'Nice work on Bravo', $echo => 'A word about the embargoed one', $report => 'Comment on report', $note => 'Comment on note' ) as $post => $text ) {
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

function fetch( string $url, array $headers = array(), string $method = 'GET' ): array {
	return wpHttp( $url, $method, $headers );
}

/** A Live region's refresh, as the browser asks for it: the `<h2>`/`<h4>` texts of the region at `$target`. */
function live( string $url, string $target, string $region ): mixed {
	$query     = array(
		'op'   => 'page',
		'args' => array(
			'url'    => $target,
			'region' => $region,
		),
	);
	$refreshed = json_decode( wpHttp( "$url/wp-json/spacepress/v1/_live", 'POST', array( 'Content-Type: application/json' ), json_encode( array( 'queries' => array( $query ) ) ) )['body'], true )['data']['results'][0] ?? array();

	return isset( $refreshed['data']['html'] ) && preg_match_all( '#<h[24]>([^<]*)</h[24]>#', $refreshed['data']['html'], $m ) ? $m[1] : $refreshed;
}

/** What a page with loops shows: each loop's items, WordPress's own loop markup around them, pagination, feed links. */
function seen( array $r, string $base ): array {
	$x     = htmlXPath( $r['body'] );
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
		'tags'     => $texts( "$loop//p[@class='tags']" ),
		'linked'   => $texts( "//p[@class='linked']" ),
		'denied'   => $texts( "//p[@class='restricted']" ),
		'teams'    => array_values( array_filter( $texts( "$loop//p[@class='teams']" ) ) ),
		'empty'    => $texts( "//section[@id='term']//p[@class='empty']" ),
		'internal' => array_values( array_filter( $texts( "$loop//p[@class='internal']" ) ) ),
		'pages'    => array_map( static fn ( $a ) => trim( $a->textContent ) . ' ' . $a->getAttribute( 'href' ), iterator_to_array( $x->query( "//nav[contains(@class,'spacepress-pagination')]//a" ) ) ),
		// Classes core's loop put on an item that name a term: an item's terms are fields with rules.
		'terms'    => array_values( array_filter( explode( ' ', implode( ' ', array_map( static fn ( $li ) => $li->getAttribute( 'class' ), iterator_to_array( $x->query( "$loop/ul/li" ) ) ) ) ), static fn ( string $c ): bool => str_starts_with( $c, 'sp_tags-' ) || str_starts_with( $c, 'sp_teams-' ) ) ),
		'context'  => (string) $x->evaluate( 'string(//i[@id="block-context"]/@data-context)' ),
		// The classes a theme's own `get_post_class()` call inside an item got.
		'theme'    => array_values( array_unique( array_filter( explode( ' ', implode( ' ', array_map( static fn ( $i ) => $i->getAttribute( 'data-classes' ), iterator_to_array( $x->query( "$loop//i[@class='theme-classes']" ) ) ) ) ), static fn ( string $c ): bool => str_starts_with( $c, 'sp_tags-' ) ) ) ),
		'shown'    => trim( (string) $x->evaluate( 'string(//p[@id="page"])' ) ),
		// How many posts each loop's query found itself, and how often the main query's post was set up.
		'found'    => (string) $x->evaluate( 'string(//i[@id="block-context"]/@data-found)' ),
		'main'     => (int) $x->evaluate( 'number(//i[@id="block-context"]/@data-main)' ),
		'current'  => trim( (string) $x->evaluate( 'string(//nav[contains(@class,"spacepress-pagination")]//span[@aria-current="page"])' ) ),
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
// Past the last page is the last page, for the loop as for the links under it.
$out['past the end'] = seen( fetch( "$url/whats-new/?page=3" ), $url );
// A page number is read as a typed `search` reads one.
$out['page 02'] = seen( fetch( "$url/whats-new/?page=02" ), $url )['titles'];
// A page that declares `page` itself, with a default: the loop is on the page the page shows.
foreach ( array( 'declared' => '', 'declared 02' => '?page=02', 'declared 1' => '?page=1' ) as $name => $query ) {
	$paged        = seen( fetch( "$url/paged/$query" ), $url );
	$out[ $name ] = array( $paged['shown'], $paged['titles'], $paged['current'] );
}
// There the address without `page` is page two, so the links to page one name it, and lead to it.
$declared              = seen( fetch( "$url/paged/" ), $url );
$local                 = static fn ( string $link ): string => str_replace( $url, '', $link );
$first                 = seen( fetch( $url . $local( explode( ' ', $declared['pages'][0] ?? ' ', 2 )[1] ) ), $url );
$out['declared links'] = array( array_map( $local, array_slice( $declared['pages'], 0, 2 ) ), $first['shown'], $first['titles'], array_map( $local, array_slice( $first['pages'], 0, 1 ) ) );
// A Live region's refresh there: the default page, and a named one.
$out['live declared'] = array( live( $url, '/paged/', 'list' ), live( $url, '/paged/?page=1', 'list' ) );
// A taxonomy's permalink: the loop lists the term in the URL; `inherit={false}` lists every item.
$out['tag']         = seen( fetch( "$url/whats-new/tags/cli/" ), $url );
$out['other tag']   = seen( fetch( "$url/whats-new/tags/api/" ), $url );
$out['empty tag']   = seen( fetch( "$url/whats-new/tags/unused/" ), $url );
$out['missing tag'] = fetch( "$url/whats-new/tags/nope/" )['status'];
// A plugin that adds the embargoed post to the loop's query: the loop still shows the kind's read.
$widened        = fetch( "$url/whats-new/", array( "X-Test-Widen: $echo" ) );
$out['widened'] = array( seen( $widened, $url )['titles'], count( iterator_to_array( htmlXPath( $widened['body'] )->query( "//li[contains(@class,'wp-block-post')]" ) ) ), str_contains( $widened['body'], "post-$echo" ) );
// A plugin that changes the loop's limit and offset: the loop still shows the page the kind's read selected.
// The first leaves the loop's query as it was (it finds both posts); the second cuts what the query
// finds to one, and the other is read by its id.
$limited        = array( seen( fetch( "$url/whats-new/", array( 'X-Test-Limit: 1' ) ), $url ), seen( fetch( "$url/whats-new/", array( 'X-Test-Limit: 2' ) ), $url ) );
$out['limited'] = array( $limited[0]['titles'], $limited[0]['found'], $limited[1]['titles'], $limited[1]['found'] );
// A plugin that takes a selected post out of the query's result: it is still in the loop and the feed, in its place.
$out['dropped'] = array(
	seen( fetch( "$url/whats-new/", array( "X-Test-Drop: $bravo" ) ), $url )['titles'],
	array_column( feed( fetch( "$url/whats-new/feed/", array( "X-Test-Drop: $bravo" ) ), $url )['items'] ?? array(), 'title' ),
);
// A loop that is in no other loop leaves the template tags to core: at a term's permalink core sets
// them up for the main query's post once after each of the page's three loops, and nothing else does.
$out['top level'] = seen( fetch( "$url/whats-new/tags/cli/" ), $url )['main'];
// A theme that asks for the wrapper's classes of a post the loop doesn't hold gets that post's terms.
$other                = htmlXPath( fetch( "$url/whats-new/", array( "X-Test-Other: $alpha" ) )['body'] )->evaluate( 'string((//i[@class="theme-classes"])[1]/@data-other)' );
$out['other classes'] = array_values( array_intersect( explode( ' ', $other ), array( 'wp-block-post', "post-$alpha", 'sp_tags-cli' ) ) );
$out['other classes'] = str_replace( (string) $alpha, 'N', $out['other classes'] );
// A loop inside another loop's item: WordPress still wraps each outer item as its own post, and the
// template tags are on that post again once the inner loop has ended.
$nested        = htmlXPath( fetch( "$url/nested/" )['body'] );
$out['nested'] = array_map(
	static fn ( $li ) => array(
		trim( $nested->query( './/h2', $li )->item( 0 )->textContent ?? '' ),
		in_array( 'type-sp_changes', explode( ' ', $li->getAttribute( 'class' ) ), true ),
		$nested->query( './/h3', $li )->length,
		str_contains( ' ' . $li->getAttribute( 'class' ) . ' ', ' post-' . $nested->evaluate( 'string(./i[@class="theme-classes"]/@data-id)', $li ) . ' ' ),
	),
	iterator_to_array( $nested->query( '//main/div/ul/li' ) )
);
// A taxonomy only editors read: its permalink is a 404 to a visitor even when the loop there
// doesn't narrow by the term, and so is a term that doesn't exist, to anyone.
$out['hidden term'] = fetch( "$url/whats-new/teams/core/" )['status'];
// An item that stops the render: the app's 404, which links no feed and leaves no block context.
$broken        = fetch( "$url/broken/" );
$brokenSeen    = seen( $broken, $url );
$out['broken'] = array( $broken['status'], $brokenSeen['feeds'], $brokenSeen['context'] );
// An explicit `where`, as `db.changes.list()` takes it.
$out['where'] = seen( fetch( "$url/cli/" ), $url );
// An item's page links its kind's feed; a page with no loop and no kind links only WordPress's posts feed.
$item        = seen( fetch( "$url/whats-new/alpha/" ), $url );
$out['item'] = array( $item['status'], $item['body'], $item['feeds'] );
// A role for a read rule: the draft is WordPress's to hide. A kind with `feed: false` links no feed.
$out['home'] = seen( fetch( "$url/" ), $url );

// A signed-in editor: the embargoed item, the draft and the editors' field, never shared.
$id               = $site->userId( 'chief' );
[$cookie, $nonce] = $site->browserSession( 'chief' );
$editor           = array( $cookie );
$out['editor']          = seen( fetch( "$url/whats-new/", $editor ), $url );
$out['editor page two'] = seen( fetch( "$url/whats-new/?page=2", $editor ), $url );
$out['editor teams']    = seen( fetch( "$url/cli/", $editor ), $url )['teams'];
$out['editor home']     = seen( fetch( "$url/", $editor ), $url )['titles'];
// The editors' taxonomy: its page renders for them, and links no feed (a feed is a visitor's).
$team               = seen( fetch( "$url/whats-new/teams/core/", $editor ), $url );
$out['editor team'] = array( $team['status'], count( $team['titles'] ), $team['feeds'] );
$out['no team']     = fetch( "$url/whats-new/teams/nope/", $editor )['status'];

// A Live region's refresh of page three, at the term's permalink: the term and the page number are the
// URL's. The term's third item by title is Delta; every item's third is Charlie.
$out['live'] = live( $url, '/whats-new/tags/cli/?page=3', 'paged' );

// One address per feed: the other spelling goes there, before anything was served at either.
$bare                 = fetch( "$url/whats-new/feed" );
$out['bare feed']     = array( $bare['status'], str_replace( $url, '', $bare['headers']['location'][0] ?? '' ) );
// WordPress's own feeds: the kind's below its permalink, a term's below the term's, the posts' below theirs.
$raw                  = fetch( "$url/whats-new/feed/" );
$out['kind feed']     = feed( $raw, $url );
$out['feed leaks']    = str_contains( $raw['body'], 'staff-only' );
$out['bare type']     = fetch( "$url/whats-new/atom/" )['status'];
$atom                 = new DOMDocument();
$atom_ok              = $atom->loadXML( fetch( "$url/whats-new/feed/atom/" )['body'], LIBXML_NOERROR | LIBXML_NOWARNING );
$out['kind atom']     = $atom_ok ? array( $atom->documentElement->localName, $atom->documentElement->namespaceURI, $atom->getElementsByTagNameNS( 'http://www.w3.org/2005/Atom', 'entry' )->length ) : null;
$out['term feed']     = feed( fetch( "$url/whats-new/tags/cli/feed/" ), $url );
$out['empty feed']    = feed( fetch( "$url/whats-new/tags/unused/feed/" ), $url );
$out['missing feed']  = fetch( "$url/whats-new/tags/nope/feed/" )['status'];
$out['posts feed']    = feed( fetch( "$url/blog/feed/" ), $url );
$out['editor feed']   = array_column( feed( fetch( "$url/whats-new/feed/", $editor ), $url )['items'] ?? array(), 'title' );
$out['no feed']       = fetch( "$url/notes/feed/" )['status'];
$out['second page']   = array_column( feed( fetch( "$url/whats-new/feed/?paged=2" ), $url )['items'] ?? array(), 'title' );
// Past the last page that is read, and a kind with `feed: false` at core's own address: no feed.
$out['far page']      = array( fetch( "$url/whats-new/feed/?paged=21" )['status'], fetch( "$url/whats-new/feed/?paged=-21" )['status'] );
// A page a plugin's query hook set after the request was read is a page like any other: the second
// answers, and one past the feed's last (four items, three a page) is no feed.
$out['moved page']    = array( array_column( feed( fetch( "$url/whats-new/feed/", array( 'X-Test-Paged: 2' ) ), $url )['items'] ?? array(), 'title' ), fetch( "$url/whats-new/feed/", array( 'X-Test-Paged: 3' ) )['status'] );
// Nor past the feed's own last page (four items, three a page).
$out['missing page']  = fetch( "$url/whats-new/feed/?paged=3" )['status'];
// A plugin that adds a post to the feed's query: the feed still lists the kind's read, its size too.
$out['widened feed']  = array(
	array_column( feed( fetch( "$url/whats-new/feed/", array( "X-Test-Widen: $echo" ) ), $url )['items'] ?? array(), 'title' ),
	array_column( feed( fetch( "$url/whats-new/tags/api/feed/", array( "X-Test-Widen: $alpha" ) ), $url )['items'] ?? array(), 'title' ),
	// Core searches for Bravo. A plugin adds a public note from a kind with feeds disabled.
	array_column( feed( fetch( "$url/?post_type=sp_changes&s=Bravo&feed=rss2", array( "X-Test-Widen: $note" ) ), $url )['items'] ?? array(), 'title' ),
);
$out['off directly']  = array(
	fetch( "$url/?post_type=sp_notes&feed=rss2" )['status'],
	fetch( "$url/?post_type=sp_memos&feed=rss2" )['status'],
	fetch( "$url/?post_type[]=sp_memos&feed=rss2" )['status'],
);
// A term only editors read has no feed, and is no item's `<category>`; an editor's cookie changes neither.
$out['hidden feed']   = array( fetch( "$url/whats-new/teams/core/feed/" )['status'], fetch( "$url/whats-new/teams/core/feed/", $editor )['status'] );
$out['editor term']   = array_column( feed( fetch( "$url/whats-new/tags/cli/feed/", $editor ), $url )['items'] ?? array(), 'title' );
// Core's own feeds leave out what a visitor may not read: two post types at once, and the comments feed.
$mixed_raw            = fetch( "$url/?post_type[]=sp_changes&post_type[]=post&feed=rss2&posts_per_rss=50", $editor );
$mixed                = feed( $mixed_raw, $url );
$mixed_titles         = array_column( $mixed['items'] ?? array(), 'title' );
sort( $mixed_titles );
$out['mixed feed']    = array( $mixed['status'], $mixed_titles );
$comments             = fetch( "$url/comments/feed/", $editor );
// Plugins can suppress the very filters that restore selected posts and enforce visitor reads.
$limited = feed( fetch( "$url/whats-new/feed/", array( 'X-Test-Suppress: 1' ) ), $url );
if ( ( $limited['items'] ?? null ) !== $out['kind feed']['items'] ) {
	throw new RuntimeException( 'A plugin changed the selected feed items.' );
}
// Core's search starts with Bravo. A plugin adds the report after the SQL read.
$public = array(
	'/reports/feed/'                                         => array(),
	'/?post_type[]=sp_reports&post_type[]=sp_changes&feed=rss2' => array( 'Alpha', 'Bravo', 'Charlie', 'Delta' ),
	'/?post_type[]=sp_notes&post_type[]=sp_changes&feed=rss2' => array( 'Alpha', 'Bravo', 'Charlie', 'Delta' ),
	'/?post_type=sp_changes&s=Bravo&feed=rss2'               => array( 'Bravo' ),
	'/comments/feed/'                                        => array_column( feed( $comments, $url )['items'], 'title' ),
);
foreach ( array( array(), $editor ) as $headers ) {
	foreach ( $public as $path => $expected ) {
		$r       = fetch( $url . $path, array( ...$headers, 'X-Test-Suppress: 0', "X-Test-Widen: $report" ) );
		$channel = feed( $r, $url );
		if ( 'application/rss+xml' !== $channel['type'] || ! isset( $channel['title'] ) ) {
			throw new RuntimeException( "Expected an RSS channel at $path." );
		}
		$titles = array_column( $channel['items'], 'title' );
		sort( $titles );
		sort( $expected );
		if ( $titles !== $expected || str_contains( $r['body'], 'editors-only-address' ) || str_contains( $r['body'], 'embargoed one' ) ) {
			throw new RuntimeException( "Unexpected feed items or hidden address at $path." );
		}
	}
}
// Core's query fills those feeds, so the read index can't purge them: a shared cache keeps only an
// address a write's purge names. That is a category's feed and a post's comments feed where core
// links each; any other spelling of them, and the site's comments feed, are private.
$caching              = static fn ( string $path ): array => array( ( $r = fetch( $url . $path ) )['status'], 'private, no-store, max-age=0' === ( $r['headers']['cache-control'][0] ?? null ) );
$out['core caching']  = array(
	'mixed'          => 'private, no-store, max-age=0' === ( $mixed_raw['headers']['cache-control'][0] ?? null ),
	'comments'       => 'private, no-store, max-age=0' === ( $comments['headers']['cache-control'][0] ?? null ),
	'comments atom'  => $caching( '/comments/feed/atom/' ),
	'comments alias' => $caching( '/comments/rss2/' ),
	'category'       => array( str_replace( $url, '', (string) get_term_feed_link( 1, 'category' ) ), $caching( str_replace( $url, '', (string) get_term_feed_link( 1, 'category' ) ) ) ),
	'category alias' => array( $caching( '/category/uncategorized/rss2/' ), $caching( '/category/uncategorized/feed/rss2/' ), $caching( '/?cat=1&feed=rss2' ) ),
	// With an external front end core links the category's feed there, and no purge names that.
	'category front' => ( static fn ( array $r ): array => array( $r['status'], 'private, no-store, max-age=0' === ( $r['headers']['cache-control'][0] ?? null ) ) )( fetch( "$url/category/uncategorized/feed/", array( 'X-Test-Front: 1' ) ) ),
	// A site where no host listens for purges: the same.
	'no listener'    => array_map( static fn ( string $path ): bool => 'private, no-store, max-age=0' === ( fetch( $url . $path, array( 'X-Test-No-Listener: 1' ) )['headers']['cache-control'][0] ?? null ), array( '/comments/feed/', '/comments/rss2/', '/category/uncategorized/rss2/' ) ),
	// `comments-_rss2` is core's comments feed in `rss2`: no validator of core's, and private.
	// Nor does core answer a date sent with the request: it is 200, not core's 304.
	'padded comments' => array( ...( static fn ( array $r ): array => array( $r['status'], isset( $r['headers']['last-modified'] ), 'private, no-store, max-age=0' === ( $r['headers']['cache-control'][0] ?? null ) ) )( fetch( "$url/?feed=comments-_rss2" ) ), fetch( "$url/?feed=comments-_rss2", array( 'If-Modified-Since: ' . gmdate( 'D, d M Y H:i:s', time() + 86400 ) . ' GMT' ) )['status'] ),
	'post comments'  => $caching( str_replace( $url, '', get_post_comments_feed_link( $bravo ) ) ),
);
// A password-protected post is in no feed, also for a reader whose cookie carries its password.
require_once ABSPATH . WPINC . '/class-phpass.php';
$pass                 = array( 'Cookie: wp-postpass_' . COOKIEHASH . '=' . rawurlencode( ( new PasswordHash( 8, true ) )->HashPassword( 'secret' ) ) );
$locked               = fetch( "$url/blog/feed/?paged=2", $pass );
$locked_mixed         = fetch( "$url/?post_type[]=sp_changes&post_type[]=post&feed=rss2&posts_per_rss=50", $pass );
$out['locked post']   = array(
	array_column( feed( $locked, $url )['items'] ?? array(), 'title' ),
	fetch( "$url/blog/feed/?paged=3", $pass )['status'],
	str_contains( $locked['body'] . $locked_mixed['body'], 'Locked post' ) || str_contains( $locked['body'] . $locked_mixed['body'], 'words-behind-the-password' ),
);
// A feed a plugin registered keeps core's query and size (ten), not the posts feed's two. It answers
// where core links it, with core's own validator.
$out['plugin feed']   = fetch( "$url/?feed=dailybrief" )['body'];
$brief                = fetch( get_feed_link( 'dailybrief' ) );
$out['plugin link']   = array( str_replace( $url, '', get_feed_link( 'dailybrief' ) ), $brief['body'], fetch( get_feed_link( 'dailybrief' ), array( 'If-None-Match: ' . ( $brief['headers']['etag'][0] ?? '"none"' ) ) )['status'] );
// Core serves `_rss2` as `rss2`: it is the posts feed all the same, with the posts feed's size and its own validator.
$padded               = fetch( "$url/?feed=_rss2" );
$out['padded feed']   = array( count( feed( $padded, $url )['items'] ?? array() ), '"' . md5( $padded['body'] ) . '"' === ( $padded['headers']['etag'][0] ?? '' ), fetch( "$url/?feed=_rss2", array( 'If-None-Match: ' . ( $padded['headers']['etag'][0] ?? '"none"' ) ) )['status'] );
// A REST request is not a feed, whatever its query string says: it keeps its user.
$me                   = fetch( "$url/wp-json/wp/v2/users/me?feed=rss2", array( $editor[0], $nonce ) );
$out['rest']          = array( $me['status'], ( json_decode( $me['body'], true )['id'] ?? null ) === $id );
$out['comments feed'] = array( $comments['status'], str_contains( $comments['body'], 'Nice work on Bravo' ), str_contains( $comments['body'], 'embargoed one' ), str_contains( $comments['body'], 'Echo' ), str_contains( $comments['body'], 'Comment on note' ) );
// A child term named `feed` has `<term>/feed/`. The parent's feed is where core links it, which names
// the format, and the child's own feed is where its page links it.
$child             = fetch( "$url/whats-new/areas/runtime/feed/" );
$parent_feed       = (string) get_term_feed_link( $area, 'sp_areas' );
$child_feed        = seen( $child, $url )['feeds'];
$child_feed        = (string) end( $child_feed );
$child_doc         = feed( fetch( $url . $child_feed ), $url );
// Follow the links printed by the plugin, including when term pages live off-site.
foreach ( array( 'collect', 'front', 'shortcut' ) as $mode ) {
	$headers = array( "X-Test-Nested: $mode" );
	if ( 'front' === $mode ) {
		$headers[] = 'X-Test-Front: 1';
	}
	$page = htmlXPath( fetch( "$url/whats-new/areas/runtime/feed/", $headers )['body'] );
	foreach ( array( 'parent', 'child' ) as $which ) {
		$href = $page->evaluate( "string(//a[@id='$which-feed']/@href)" );
		$doc  = str_starts_with( $href, "$url/" ) ? feed( fetch( $href ), $url ) : array();
		$out['nested feeds'][ $mode ][ $which ] = array( $local( $href ), $doc['status'] ?? null, $doc['type'] ?? null, $doc['self'] ?? null, array_column( $doc['items'] ?? array(), 'title' ) );
	}
}
// A plugin that asks for another term's link while a term's link is being built: each term's feed
// link is still its own.
$asking = static function ( string $link, WP_Term $term ) use ( $area ): string {
	static $busy = false;
	if ( ! $busy && $term->term_id !== $area ) {
		$busy = true;
		get_term_link( $area, 'sp_areas' );
		$busy = false;
	}
	return $link;
};
add_filter( 'term_link', $asking, 20, 2 );
$out['asked between'] = array( str_replace( $url, '', (string) get_term_feed_link( $feed_child, 'sp_areas' ) ), str_replace( $url, '', (string) get_term_feed_link( $area, 'sp_areas' ) ) );
remove_filter( 'term_link', $asking, 20 );
// A plugin that asks for another term's link after core asked for this term's and before the feed
// link is finished, and one that asks for the same term's link again while it is being built and
// gets another answer for that: the parent's feed link is still the address its feed answers at.
$other = static function ( $link ) use ( $cli ) {
	get_term_link( $cli, 'sp_tags' );
	return $link;
};
add_filter( 'taxonomy_feed_link', $other, 5 );
$after_other = str_replace( $url, '', (string) get_term_feed_link( $area, 'sp_areas' ) );
remove_filter( 'taxonomy_feed_link', $other, 5 );
$inside = 0;
$twice  = static function ( string $link, WP_Term $term ) use ( $area, $url, &$inside ): string {
	if ( $term->term_id !== $area ) {
		return $link;
	}
	if ( $inside > 0 ) {
		return "$url/asked-inside/";
	}
	++$inside;
	get_term_link( $area, 'sp_areas' );
	--$inside;
	return $link;
};
add_filter( 'term_link', $twice, 20, 2 );
$out['asked again'] = array( $after_other, str_replace( $url, '', (string) get_term_feed_link( $area, 'sp_areas' ) ), feed( fetch( $url . $after_other ), $url )['type'] );
remove_filter( 'term_link', $twice, 20 );
// A term's link that a filter changed after SpacePress noted it never borrows another term's feed.
// The child was linked at `/old/` once. A filter added while the parent's link is being built, last
// of all, then gives the parent `/old/` and the child `/new/`: the parent's feed link is core's for
// that address, not the child's feed, and its own again once the new filter is one it knows of.
$stage = 1;
$once  = static fn ( string $link, WP_Term $term ): string => 1 === $stage && $term->term_id === $feed_child ? "$url/old/" : $link;
$moved = static fn ( string $link, WP_Term $term ): string => $term->term_id === $area ? "$url/old/" : ( $term->term_id === $feed_child ? "$url/new/" : $link );
$adds  = static function ( string $link ) use ( &$stage, $moved ): string {
	if ( 2 === $stage ) {
		$stage = 3;
		add_filter( 'term_link', $moved, PHP_INT_MAX, 2 );
	}
	return $link;
};
add_filter( 'term_link', $once, 20, 2 );
add_filter( 'term_link', $adds, 20 );
get_term_link( $feed_child, 'sp_areas' );
$stage                  = 2;
$out['changed after'] = array( str_replace( $url, '', (string) get_term_feed_link( $area, 'sp_areas' ) ), str_replace( $url, '', (string) get_term_feed_link( $area, 'sp_areas' ) ) );
foreach ( array( array( $once, 20 ), array( $adds, 20 ), array( $moved, PHP_INT_MAX ) ) as [$filter, $priority] ) {
	remove_filter( 'term_link', $filter, $priority );
}
// Only the first pass links the parent at its usual address. A different address during the
// child's check gets core's feed link there, even though the term ID still matches.
$parents = array();
$move_parent = static function ( string $link, WP_Term $term ) use ( $area, $feed_child, $url, &$parents ): string {
	if ( $term->term_id === $feed_child ) {
		$parents[] = get_term_feed_link( $area, 'sp_areas' );
	} elseif ( $term->term_id === $area && array() !== $parents ) {
		return "$url/moved/";
	}
	return $link;
};
add_filter( 'term_link', $move_parent, 20, 2 );
get_term_feed_link( $feed_child, 'sp_areas' );
remove_filter( 'term_link', $move_parent, 20 );
$out['changed parent'] = array_map( $local, $parents );
// A filter that throws while a term's link is built, caught by the filter of another term's link
// that asked for it: the outer term's feed link is its own, and nothing is left on the hook.
$throws = static function ( string $link, WP_Term $term ) use ( $area, $feed_child ): string {
	if ( $term->term_id === $feed_child ) {
		throw new RuntimeException( 'no link' );
	}
	if ( $term->term_id === $area ) {
		try {
			get_term_link( $feed_child, 'sp_areas' );
		} catch ( RuntimeException ) {
			// The plugin carries on without the other term's link.
		}
	}
	return $link;
};
$hooked = static fn (): int => array_sum( array_map( 'count', $GLOBALS['wp_filter']['term_link']->callbacks ) );
$before = $hooked();
$nested = $GLOBALS['wp_current_filter'];
add_filter( 'term_link', $throws, 20, 2 );
$thrown = array();
for ( $n = 0; $n < 3; $n++ ) {
	$thrown[] = str_replace( $url, '', (string) get_term_feed_link( $area, 'sp_areas' ) );
}
remove_filter( 'term_link', $throws, 20 );
// An exception from the check itself reaches the caller and the next feed is checked normally.
$second = static function ( string $link ): string {
	static $first = true;
	if ( ! $first ) {
		throw new RuntimeException( 'link check failed' );
	}
	$first = false;
	return $link;
};
add_filter( 'term_link', $second, 20 );
try {
	get_term_feed_link( $area, 'sp_areas' );
} catch ( RuntimeException $error ) {
	$out['check threw'] = $error->getMessage();
}
remove_filter( 'term_link', $second, 20 );
$out['after throw'] = $local( get_term_feed_link( $area, 'sp_areas' ) );
// Core leaves the hook it was in on its list when a filter throws.
$GLOBALS['wp_current_filter'] = $nested;
$out['thrown']                = array( array_values( array_unique( $thrown ) ), $hooked() - $before );
// A plugin that asks for the feed of a term's parent whenever a term is linked, six terms deep: the
// links asked for grow with the depth, not by doubling at each level (126 if every check asked again).
wp_set_current_user( 1 );
$chain = array( $area );
for ( $n = 1; $n < 6; $n++ ) {
	$chain[] = (int) $db->insert(
		'areas',
		array(
			'name'   => "Level $n",
			'parent' => end( $chain ),
		),
		true
	)[0]['id'];
}
wp_set_current_user( 0 );
$calls = 0;
$up    = static function ( string $link, WP_Term $term ) use ( &$calls ): string {
	++$calls;
	if ( $term->parent > 0 ) {
		get_term_feed_link( $term->parent, $term->taxonomy );
	}
	return $link;
};
add_filter( 'term_link', $up, 20, 2 );
$deepest      = str_replace( $url, '', (string) get_term_feed_link( end( $chain ), 'sp_areas' ) );
$out['chain'] = array( $deepest, $calls );
remove_filter( 'term_link', $up, 20 );
// The same for a filter that runs last of all: one that moves every term's page to another site and
// asks for the parent's feed link while the child's link is built (a feed link asks for its term's
// link twice, one such check at a time, and that is the end of it), and one that moves the parent's
// page elsewhere and gives the child the address the parent had.
$asked = array();
$late_parents = array();
$late  = static function ( string $link, WP_Term $term ) use ( $area, $url, &$asked, &$late_parents ): string {
	$asked[] = $term->slug;
	if ( $term->term_id !== $area && count( $asked ) < 20 ) {
		$late_parents[] = get_term_feed_link( $area, 'sp_areas' );
	}
	return str_replace( $url, 'https://elsewhere.example', $link );
};
add_filter( 'term_link', $late, PHP_INT_MAX, 2 );
$parent_late       = str_replace( $url, '', (string) get_term_feed_link( $area, 'sp_areas' ) );
$child_late        = str_replace( $url, '', (string) get_term_feed_link( $feed_child, 'sp_areas' ) );
$out['asked last'] = array( $parent_late, $child_late, $asked, array_map( $local, $late_parents ) );
remove_filter( 'term_link', $late, PHP_INT_MAX );
$swapped = static fn ( string $link, WP_Term $term ): string => $term->term_id === $area ? "$url/custom-area/" : ( $term->term_id === $feed_child ? "$url/whats-new/areas/runtime/" : $link );
add_filter( 'term_link', $swapped, PHP_INT_MAX, 2 );
$out['moved last'] = array( str_replace( $url, '', (string) get_term_feed_link( $area, 'sp_areas' ) ), str_replace( $url, '', (string) get_term_feed_link( $feed_child, 'sp_areas' ) ) );
remove_filter( 'term_link', $swapped, PHP_INT_MAX );
$out['child term'] = array(
	$child['status'],
	strtok( $child['headers']['content-type'][0] ?? '', ';' ),
	str_replace( $url, '', $parent_feed ),
	array_column( feed( fetch( $parent_feed ), $url )['items'] ?? array(), 'title' ),
	str_replace( $url, '', (string) get_term_feed_link( $area, 'sp_areas', 'atom' ) ),
	$child_feed,
	array( $child_doc['status'], $child_doc['type'], $child_doc['self'] ?? null, $child_doc['items'] ?? null ),
);
// A term can occupy even the full format path. Its parent's parent then links
// the query form, which must keep the original term and format.
wp_set_current_user( 1 );
\SpacePress\Wp\Purges::flush();
$GLOBALS['test_purges'] = array();
$rss_term = wp_insert_term( 'rss2', 'sp_areas', array( 'parent' => $feed_child ) )['term_id'];
\SpacePress\Wp\Purges::flush();
$purged = array_merge( ...$GLOBALS['test_purges'] );
$atom_term = wp_insert_term( 'atom', 'sp_areas', array( 'parent' => $feed_child ) )['term_id'];
wp_set_current_user( 0 );
$format_page  = seen( fetch( get_term_link( $rss_term, 'sp_areas' ) ), $url );
$parent_links = seen( fetch( get_term_link( $area, 'sp_areas' ) ), $url )['feeds'];
$rss_link     = get_term_feed_link( $area, 'sp_areas' );
$format_doc   = feed( fetch( $rss_link ), $url );
$atom_link    = get_term_feed_link( $area, 'sp_areas', 'atom' );
$parent_atom  = fetch( $atom_link );
$out['format named'] = array(
	'page'   => array( $format_page['status'], end( $format_page['feeds'] ) ),
	'rss'    => array( $local( $rss_link ), end( $parent_links ), $format_doc['status'], $format_doc['type'], $format_doc['self'] ?? null, array_column( $format_doc['items'] ?? array(), 'title' ) ),
	'atom'   => array( $local( $atom_link ), $parent_atom['status'], strtok( $parent_atom['headers']['content-type'][0] ?? '', ';' ), str_contains( $parent_atom['body'], 'Alpha' ) ),
	'purged' => array_values( array_intersect( array( '/whats-new/areas/runtime/', $local( $parent_feed ) ), $purged ) ),
);
wp_set_current_user( 1 );
wp_update_term( $rss_term, 'sp_areas', array( 'slug' => 'reader' ) );
wp_update_term( $atom_term, 'sp_areas', array( 'slug' => 'news' ) );
wp_set_current_user( 0 );
// A reader that sends a feed's ETag back gets 304 for as long as the feed is the same document.
$etag                 = $raw['headers']['etag'][0] ?? '';
$etag2                = fetch( "$url/whats-new/feed/?paged=2" )['headers']['etag'][0] ?? '';
$out['etag']          = array( '' !== $etag && '' !== $etag2 && $etag !== $etag2, fetch( "$url/whats-new/feed/", array( "If-None-Match: $etag" ) )['status'], isset( $raw['headers']['last-modified'] ) );
// The ETag is of the whole document, also when a plugin flushes part of it early; a list of
// validators, a weak one and `*` match it; a HEAD is answered like a GET, without the document.
$flushed              = fetch( "$url/whats-new/feed/", array( 'X-Test-Flush: 1' ) );
// A plugin that ends the buffer partway: the document is sent as it is, with no validator to match.
$ended                = fetch( "$url/whats-new/feed/", array( 'X-Test-Flush: end', "If-None-Match: $etag" ) );
// A plugin that stops the request partway: what was printed is sent, with no validator, to `*` too.
$exited               = fetch( "$url/whats-new/feed/", array( 'X-Test-Flush: exit' ) );
$head                 = fetch( "$url/whats-new/feed/", array(), 'HEAD' );
$out['validators']    = array(
	'whole'   => '"' . md5( $raw['body'] ) . '"' === $etag,
	'flushed' => array( $flushed['status'], ( $flushed['headers']['etag'][0] ?? '' ) === $etag, $flushed['body'] === $raw['body'] ),
	'ended'   => array( $ended['status'], $ended['headers']['etag'][0] ?? null, $ended['body'] === $raw['body'], fetch( "$url/whats-new/feed/", array( 'X-Test-Flush: end', 'If-None-Match: *' ) )['status'] ),
	'exited'  => array( $exited['status'], $exited['headers']['etag'][0] ?? null, '' !== $exited['body'] && strlen( $exited['body'] ) < strlen( $raw['body'] ) && str_starts_with( $raw['body'], $exited['body'] ), fetch( "$url/whats-new/feed/", array( 'X-Test-Flush: exit', 'If-None-Match: *' ) )['status'] ),
	'list'    => fetch( "$url/whats-new/feed/", array( "If-None-Match: \"other\", W/$etag" ) )['status'],
	'any'     => fetch( "$url/whats-new/feed/", array( 'If-None-Match: *' ) )['status'],
	'quoted'  => fetch( "$url/whats-new/feed/", array( 'If-None-Match: "old,*,tag"' ) )['status'],
	'stale'   => fetch( "$url/whats-new/feed/", array( 'If-None-Match: "other"' ) )['status'],
	'head'    => array( $head['status'], ( $head['headers']['etag'][0] ?? '' ) === $etag, fetch( "$url/whats-new/feed/", array( "If-None-Match: $etag" ), 'HEAD' )['status'] ),
);
// A site that serves no theme serves the same feed: one address, its own validator, and recorded.
$bare_unthemed        = fetch( "$url/whats-new/tags/api/feed/atom", array( 'X-Test-No-Theme: 1' ) );
$unthemed             = fetch( "$url/whats-new/tags/api/feed/atom/", array( 'X-Test-No-Theme: 1' ) );
$out['no theme']      = array( $bare_unthemed['status'], $unthemed['status'], '"' . md5( $unthemed['body'] ) . '"' === ( $unthemed['headers']['etag'][0] ?? '' ), fetch( "$url/whats-new/tags/api/feed/atom/", array( 'X-Test-No-Theme: 1', 'If-None-Match: ' . ( $unthemed['headers']['etag'][0] ?? '"none"' ) ) )['status'] );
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
// A term no item has: its own feed is titled by it, in each format served.
fetch( "$url/whats-new/tags/unused/feed/atom/" );
\SpacePress\Wp\Purges::flush();
$GLOBALS['test_purges'] = array();
wp_set_current_user( 1 );
wp_update_term( $unused, 'sp_tags', array( 'name' => 'Updated label' ) );
\SpacePress\Wp\Purges::flush();
wp_set_current_user( 0 );
$out['renamed empty'] = array_values( array_unique( array_merge( ...$GLOBALS['test_purges'] ) ) );
$out['renamed feed']  = array_values( array_unique( array_merge( ...array_column( feed( fetch( "$url/whats-new/feed/" ), $url )['items'] ?? array(), 'categories' ) ) ) );
// An item named `feed` keeps its address: the kind's feed, and every link to it, names its format.
wp_set_current_user( 1 );
$scheduled = array(
	'status'      => 'scheduled',
	'publishedAt' => gmdate( 'Y-m-d\TH:i:s.000\Z', time() + DAY_IN_SECONDS ),
);
$named = (int) $db->insert(
	'changes',
	array(
		'title' => 'Feed',
		'slug'  => 'feed',
		'date'  => '2026-11-01',
	) + $scheduled,
	true
)[0]['id'];
// Cron publishes once with a persistent miss still cached under core's path key, once cold.
foreach ( array( 'cached miss', 'cold' ) as $lookup ) {
	if ( 'cold' === $lookup ) {
		$db->update( 'changes', $scheduled, array( 'id' => $named ) );
	}
	if ( 'future' !== get_post_status( $named ) || 'application/rss+xml' !== feed( fetch( "$url/whats-new/feed/" ), $url )['type'] ) {
		throw new RuntimeException( 'A scheduled item claimed the feed address before publication.' );
	}
	if ( null !== \SpacePress\Wp\Editing::describe( '/whats-new/feed/' )['current'] ) {
		throw new RuntimeException( 'Editor discovery offered a scheduled item at an RSS address.' );
	}
	if ( 'cached miss' === $lookup ) {
		wp_cache_set_salted( 'get_page_by_path:' . md5( 'feed' . serialize( 'sp_changes' ) ), 0, 'post-queries', wp_cache_get_last_changed( 'posts' ) );
		if ( null !== get_page_by_path( 'feed', OBJECT, 'sp_changes' ) ) {
			throw new RuntimeException( 'Expected a cached miss for the scheduled item.' );
		}
	} else {
		wp_cache_set_posts_last_changed();
	}
	wp_publish_post( $named );
	if ( $named !== ( \SpacePress\Wp\Editing::describe( '/whats-new/feed/' )['current']['id'] ?? null )
		|| null !== \SpacePress\Wp\Editing::describe( '/whats-new/feed/rss2/' )['current'] ) {
		throw new RuntimeException( 'Only the published item at the short URL should be editable.' );
	}
	if ( "$url/whats-new/feed/rss2/" !== \SpacePress\Wp\Feeds::link( 'changes' ) ) {
		throw new RuntimeException( "The feed still links to the newly published item ($lookup)." );
	}
}
wp_set_current_user( 0 );
$own               = fetch( "$url/whats-new/feed/" );
$out['named feed'] = array(
	get_post( $named )->post_name,
	$own['status'],
	strtok( $own['headers']['content-type'][0] ?? '', ';' ),
	feed( fetch( $url . end( $out['index']['feeds'] ) ), $url )['self'] ?? null,
	seen( fetch( "$url/whats-new/" ), $url )['feeds'],
);
// With an external front end a term's page is there; its feed stays on this site, which serves it.
$front = static fn ( string $link ): string => str_replace( $url, 'https://front.example', $link );
add_filter( 'term_link', $front, PHP_INT_MAX );
$out['front end'] = array( get_term_link( $cli, 'sp_tags' ), str_replace( $url, '', (string) get_term_feed_link( $cli, 'sp_tags' ) ) );
remove_filter( 'term_link', $front, PHP_INT_MAX );
// The same for a WordPress below a path of its own (`/site`): the front end's addresses don't have it.
$below = static fn ( string $link ): string => str_replace( $url, "$url/site", $link );
$front = static fn ( string $link ): string => \SpacePress\Wp\KindUrls::rebase( $link, 'https://front.example' );
add_filter( 'home_url', $below );
add_filter( 'term_link', $front, PHP_INT_MAX );
$out['front end below'] = array( get_term_link( $cli, 'sp_tags' ), str_replace( $url, '', (string) get_term_feed_link( $cli, 'sp_tags' ) ), str_replace( $url, '', (string) get_term_feed_link( $area, 'sp_areas', 'atom' ) ) );
remove_filter( 'term_link', $front, PHP_INT_MAX );
remove_filter( 'home_url', $below );
// A term named `feed` has the address its parent's feed would have. Deleting it gives the address
// back, and creating one takes it: each purges the parent's page, which links its feed, and the feed
// addresses below it.
wp_set_current_user( 1 );
$compiler = (int) $db->insert( 'areas', array( 'name' => 'Compiler' ), true )[0]['id'];
// A cached second page links the same feed as the first one.
foreach ( array( 'First', 'Second' ) as $title ) {
	$change(
		array(
			'title' => $title,
			'date'  => '2026-10-12',
			'areas' => array( $compiler ),
		)
	);
}
$compiler_page       = seen( fetch( "$url/whats-new/areas/compiler/?page=2" ), $url );
$out['paged parent'] = array( $compiler_page['cache'], $compiler_page['feeds'] );
$moved               = array();
foreach ( array(
	'deleted' => static fn () => wp_delete_term( $feed_child, 'sp_areas' ),
	'created' => static fn () => wp_insert_term(
		'Feed',
		'sp_areas',
		array(
			'slug'   => 'feed',
			'parent' => $compiler,
		)
	),
) as $step => $write ) {
	\SpacePress\Wp\Purges::flush();
	$GLOBALS['test_purges'] = array();
	$write();
	\SpacePress\Wp\Purges::flush();
	$moved[ $step ] = array_values( array_unique( array_merge( ...$GLOBALS['test_purges'] ) ) );
}
$out['feed child moved'] = $moved + array(
	'runtime'  => str_replace( $url, '', (string) get_term_feed_link( $area, 'sp_areas' ) ),
	'compiler' => str_replace( $url, '', (string) get_term_feed_link( $compiler, 'sp_areas' ) ),
);
// Twenty pages of a feed are read and no more, however many items there are: 44 open posts, two a page.
for ( $n = 1; $n <= 40; $n++ ) {
	wp_insert_post(
		array(
			'post_type'   => 'post',
			'post_status' => 'publish',
			'post_title'  => "Old post $n",
			'post_date'   => sprintf( '2026-09-%02d 10:00:00', 1 + $n % 28 ),
		)
	);
}
\SpacePress\Wp\Purges::flush();
wp_set_current_user( 0 );
$out['page ceiling'] = array( count( feed( fetch( "$url/blog/feed/?paged=20" ), $url )['items'] ?? array() ), fetch( "$url/blog/feed/?paged=21" )['status'], fetch( "$url/blog/feed/?paged=-21" )['status'] );
// The same ceiling for a page a plugin's query hook set after the request was read: page 20 answers,
// and 21 (which has posts) and the largest integer are no feed, with no validator. A category's
// feed, which core's own query fills, is held to it too.
$moved_far            = fetch( "$url/blog/feed/", array( 'X-Test-Paged: 21' ) );
// Two a page for core's own feeds too, so the category's page 21 has posts to show.
update_option( 'posts_per_rss', 2 );
$out['moved ceiling'] = array(
	count( feed( fetch( "$url/blog/feed/", array( 'X-Test-Paged: 20' ) ), $url )['items'] ?? array() ),
	array( $moved_far['status'], $moved_far['headers']['etag'][0] ?? null ),
	fetch( "$url/blog/feed/", array( 'X-Test-Paged: ' . PHP_INT_MAX ) )['status'],
	array( count( feed( fetch( "$url/category/uncategorized/feed/", array( 'X-Test-Paged: 20' ) ), $url )['items'] ?? array() ), fetch( "$url/category/uncategorized/feed/", array( 'X-Test-Paged: 21' ) )['status'] ),
);
update_option( 'posts_per_rss', 10 );
// The category and tag bases move every archive and feed of theirs: a change purges the site.
wp_set_current_user( 1 );
$bases = array();
foreach ( array( 'category_base', 'tag_base' ) as $option ) {
	\SpacePress\Wp\Purges::flush();
	$GLOBALS['test_purges'] = array();
	update_option( $option, 'filed' );
	\SpacePress\Wp\Purges::flush();
	$bases[ $option ] = array_values( array_unique( array_merge( ...$GLOBALS['test_purges'] ) ) );
	delete_option( $option );
}
\SpacePress\Wp\Purges::flush();
wp_set_current_user( 0 );
$out['bases'] = $bases;
// A category's feed lists the posts of its child categories too: an edit of a post in a child
// category purges the parent's feed, the address a shared cache may keep.
wp_set_current_user( 1 );
$guides = (int) wp_insert_term( 'Guides', 'category' )['term_id'];
$howto  = (int) wp_insert_term( 'Howto', 'category', array( 'parent' => $guides ) )['term_id'];
$filed  = wp_insert_post(
	array(
		'post_type'     => 'post',
		'post_status'   => 'publish',
		'post_title'    => 'Filed below',
		'post_date'     => '2026-08-01 10:00:00',
		'post_category' => array( $howto ),
	)
);
\SpacePress\Wp\Purges::flush();
$GLOBALS['test_purges'] = array();
wp_update_post(
	array(
		'ID'         => $filed,
		'post_title' => 'Filed below, again',
	)
);
\SpacePress\Wp\Purges::flush();
wp_set_current_user( 0 );
$out['category purges'] = array(
	array_values( array_intersect( array( '/category/guides/feed/', '/category/guides/howto/feed/' ), array_merge( ...$GLOBALS['test_purges'] ) ) ),
	array_column( feed( fetch( "$url/category/guides/feed/" ), $url )['items'] ?? array(), 'title' ),
);
// The internal dates run in the opposite order to publication. The public feed must use
// publication for both its order and its dates, even when requested by an editor.
wp_set_current_user( 1 );
foreach ( array(
	'Earlier' => '2021-01-02',
	'Later'   => '2021-01-01',
) as $title => $date ) {
	$db->insert(
		'bulletins',
		array(
			'title'        => $title,
			'internalDate' => $date,
			'publishedAt'  => ( 'Earlier' === $title ? '2025-01-01' : '2025-01-02' ) . 'T12:00:00.000Z',
			'status'       => 'published',
		),
		true
	);
}
wp_set_current_user( 0 );
$bulletins                = feed( fetch( "$url/bulletins/feed/feed/", $editor ), $url );
$out['publication dates'] = array_column( $bulletins['items'], 'pubDate', 'title' );
// Changing the site's feed size purges every served format that used it, including
// the category feed above. The blog keeps its explicit size.
fetch( "$url/bulletins/feed/feed/atom/" );
fetch( "$url/blog/feed/" );
\SpacePress\Wp\Purges::flush();
$GLOBALS['test_purges'] = array();
update_option( 'posts_per_rss', 1 );
\SpacePress\Wp\Purges::flush();
$out['feed size'] = array(
	array_values( array_intersect( array( '/bulletins/feed/feed/', '/bulletins/feed/feed/atom/', '/category/guides/feed/', '/blog/feed/' ), array_merge( ...$GLOBALS['test_purges'] ) ) ),
	array_column( feed( fetch( "$url/bulletins/feed/feed/" ), $url )['items'], 'title' ),
);
// The page cache's read index holds the loop's later pages and each feed address that answered, so
// the edit reached them too. An address that doesn't answer is not in it.
global $wpdb;
$out['recorded'] = $wpdb->get_col( "SELECT DISTINCT url FROM {$wpdb->prefix}sp__app_reads WHERE kind = 'changes' AND item = '*' ORDER BY url" );

// A child collection's default feed may also match a parent's explicit "feed" format.
// Follow the advertised addresses in both declaration orders, including the parent's RSS2 URL.
wp_set_current_user( 1 );
$digests = array( 'digest', 'editions', 'briefs' );
foreach ( $digests as $kind ) {
	$db->insert( $kind, array( 'title' => ucfirst( $kind ), 'status' => 'published' ), true );
}
wp_set_current_user( 0 );
foreach ( $digests as $kind ) {
	$link                             = \SpacePress\Wp\Feeds::link( $kind );
	$rss                              = feed( fetch( $link ), $url );
	$out['collection feeds'][ $kind ] = array(
		$local( $link ),
		$local( \SpacePress\Wp\Feeds::link( $kind, 'feed' ) ),
		$rss['self'],
		array_column( $rss['items'], 'title' ),
		array_column( feed( fetch( str_replace( '/rss2/', '/', $link ) ), $url )['items'], 'title' ),
	);
}

// Authored pages own both addresses, even if core recognizes a feed format.
$out['authored feed'] = array( \SpacePress\Wp\Feeds::link( 'specials' ) );
foreach ( array( '' => 'Special announcements', 'atom/' => 'Special Atom page' ) as $suffix => $copy ) {
	$special                = fetch( "$url/special/feed/feed/$suffix" );
	$out['authored feed'][] = array(
		$special['status'],
		strtok( $special['headers']['content-type'][0] ?? '', ';' ),
		str_contains( $special['body'], $copy ),
	);
}

// A dynamic page takes the term's default feed address, and a literal page its Atom address.
wp_set_current_user( 1 );
$section  = wp_insert_term( 'Editorial', 'sp_areas' )['term_id'];
$local_id = wp_insert_term( 'Local', 'sp_areas', array( 'parent' => $section ) )['term_id'];
$change( array( 'title' => 'Town news', 'date' => '2026-12-05', 'areas' => array( $local_id ) ) );
wp_set_current_user( 0 );
$archive_url = get_term_link( $local_id, 'sp_areas' );
foreach ( array( 'feed/' => 'Area announcements', 'feed/?feed=atom' => 'Area announcements', 'feed/atom/' => 'Local Atom page' ) as $suffix => $copy ) {
	$page                         = fetch( $archive_url . $suffix );
	$out['authored term pages'][] = array( $page['status'], strtok( $page['headers']['content-type'][0] ?? '', ';' ), str_contains( $page['body'], $copy ) );
}
$archive_links = seen( fetch( $archive_url ), $url )['feeds'];
$rss_link      = get_term_feed_link( $local_id, 'sp_areas' );
$atom_link     = get_term_feed_link( $local_id, 'sp_areas', 'atom' );
$rss           = feed( fetch( $rss_link ), $url );
$atom          = fetch( $atom_link );
$out['authored term feeds'] = array(
	'rss'  => array( end( $archive_links ), $local( $rss_link ), $rss['status'], $rss['type'], $rss['self'] ?? null, array_column( $rss['items'] ?? array(), 'title' ) ),
	'atom' => array( $local( $atom_link ), $atom['status'], strtok( $atom['headers']['content-type'][0] ?? '', ';' ), str_contains( $atom['body'], 'Town news' ) ),
);

// WordPress stores non-Latin slugs as percent escapes. The links built from
// those slugs and the UTF-8 paths both name the same rows for the page and feed.
wp_set_current_user( 1 );
$parent_id = wp_insert_term( '東京', 'sp_areas' )['term_id'];
$leaf_id   = wp_insert_term( '京都', 'sp_areas', array( 'parent' => $parent_id ) )['term_id'];
$tag_id    = $tag( '東京' );
$change( array( 'title' => 'Kyoto', 'date' => '2026-12-05', 'areas' => array( $leaf_id ), 'tags' => array( $tag_id ) ) );
wp_set_current_user( 0 );
foreach ( array( 'sp_areas' => $leaf_id, 'sp_tags' => $tag_id ) as $taxonomy => $id ) {
	$link = get_term_link( $id, $taxonomy );
	foreach ( array( $link, rawurldecode( $link ) ) as $page_url ) {
		$page = seen( fetch( $page_url ), $url );
		$xml  = feed( fetch( $page_url . 'feed/' ), $url );
		$out['encoded terms'][ $taxonomy ][] = array( $page['status'], $page['titles'], $xml['status'], array_column( $xml['items'] ?? array(), 'title' ) );
	}
}

// An unpaged archive can exceed SQLite's 127 function arguments. Check what core fetched
// before the loop can recover missing posts by id, as well as the final order.
wp_set_current_user( 1 );
$archive = $tag( 'Archive' );
$db->insert(
	'changes',
	array_map(
		static fn ( int $position ): array => array(
			'title'    => "Entry $position",
			'date'     => '2026-12-06',
			'position' => $position,
			'tags'     => array( $archive ),
			'status'   => 'published',
		),
		range( 127, 1 )
	)
);
wp_set_current_user( 0 );
$large                = seen( fetch( "$url/whats-new/tags/archive/" ), $url );
$out['large archive'] = array( (int) explode( ',', $large['found'] )[0], $large['titles'] );

// A cached page links the posts feed. An import preserves a post's original slug,
// even one core would normally suffix. Follow the link printed before the import.
wp_set_current_user( 1 );
$keep_slug = static fn (): string => 'feed';
add_filter( 'pre_wp_unique_post_slug', $keep_slug );
$imported = wp_insert_post(
	array(
		'post_type'   => 'post',
		'post_status' => 'publish',
		'post_name'   => 'feed',
		'post_title'  => 'Imported post',
	)
);
remove_filter( 'pre_wp_unique_post_slug', $keep_slug );
wp_set_current_user( 0 );
$saved = feed( fetch( $url . $out['index']['feeds'][0] ), $url );
$out['saved posts link'] = array(
	get_post( $imported )->post_name,
	strtok( fetch( "$url/blog/feed/" )['headers']['content-type'][0] ?? '', ';' ),
	$saved['status'],
	$saved['type'],
	$saved['self'] ?? null,
);

echo json_encode( $out, JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT ), "\n";
$site->stopServer();
