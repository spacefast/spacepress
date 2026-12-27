<?php

declare(strict_types=1);

/*
 * The subscription endpoint's `page` read (docs/decisions/2026-11-14-live-regions.md):
 * tests/fixtures/live-regions, built by `spacepress build`, on WordPress with php -S. Every answer comes
 * from `POST /wp-json/spacepress/v1/_live` over HTTP, as the browser asks. Prints one JSON object.
 *
 *   SP_WP_THEMES=1 php tests/php/live_regions.php <wp-content dir> <second build's>
 */

require __DIR__ . '/wp.php';

$site = wpSite(
	'live-regions',
	array(
		'wpContent' => $argv[1],
		'users'     => array( 'chief' => 'editor' ),
		'muPlugins' => array(
			'host' => <<<'PHP'
<?php
// A host that keeps cached pages: the page cache records what cacheable renders read.
add_action('sp_purge_urls', static function (array $paths): void {});
if (isset($_SERVER['HTTP_X_SP_TEST_SEED_FAILURE'])) {
    add_filter('salt', static function ($salt) {
        if (in_array(\SpacePress\Live\Token::class, array_column(debug_backtrace(DEBUG_BACKTRACE_IGNORE_ARGS, 8), 'class'), true)) {
            throw new RuntimeException('Test seed issuance failure');
        }
        return $salt;
    });
}
// Counts the page renders `_live` runs, to tell "not modified" by counter from by hash.
add_action('sp_app_live_rendered', static function (): void {
    update_option('test_live_renders', (int) get_option('test_live_renders', 0) + 1, false);
});
// An editor sets a password on a Page while this request's install check asks its layout, which reads the signatures.
add_action('init', static function (): void {
    if (!get_option('test_password_meanwhile')) {
        return;
    }
    \SpacePress\Extensions::onRead(static function (array $rows, string $collection): array {
        $title = 'signatures' === $collection ? get_option('test_password_meanwhile') : false;
        if ($title && delete_option('test_password_meanwhile')) {
            $GLOBALS['wpdb']->update($GLOBALS['wpdb']->posts, array('post_password' => 'hunter'), array('post_title' => $title, 'post_type' => 'page'));
        }
        return $rows;
    });
}, 21);
// Another request drafts a Page while this one's install check publishes the ones before it.
add_action('transition_post_status', static function (): void {
    $title = get_option('test_draft_meanwhile');
    if ($title && delete_option('test_draft_meanwhile')) {
        $GLOBALS['wpdb']->update($GLOBALS['wpdb']->posts, array('post_status' => 'draft'), array('post_title' => $title, 'post_type' => 'page'));
    }
});
PHP,
		),
	)
);
wp_set_current_user( 1 );
\SpacePress\db()->insert(
	'notes',
	array(
		'title'  => 'One',
		'slug'   => 'one',
		'status' => 'published',
	)
);
$site->actAs( null );
$site->startServer();
$url = $site->url();

function post( string $url, array $queries, array $headers = array() ): array {
	$ch = curl_init( "$url/wp-json/spacepress/v1/_live" );
	curl_setopt_array(
		$ch,
		array(
			CURLOPT_POST           => true,
			CURLOPT_RETURNTRANSFER => true,
			CURLOPT_TIMEOUT        => 30,
			CURLOPT_HTTPHEADER     => array( 'Content-Type: application/json', ...$headers ),
			CURLOPT_POSTFIELDS     => json_encode( array( 'queries' => $queries ) ),
		)
	);
	$body   = (string) curl_exec( $ch );
	$status = (int) curl_getinfo( $ch, CURLINFO_RESPONSE_CODE );
	$json   = json_decode( $body, true );
	return 200 === $status ? $json['data']['results'] : array(
		'status' => $status,
		'body'   => $json ?? $body,
	);
}

$page  = static fn ( string $path, string $region, ?string $token = null ): array => array(
	'op'   => 'page',
	'args' => array(
		'url'    => $path,
		'region' => $region,
	),
) + ( null === $token ? array() : array( 'token' => $token ) );
$shape = static function ( array $r ): string {
	return isset( $r['error'] ) ? 'error ' . $r['error']['status'] . ' ' . $r['error']['code'] : ( isset( $r['pending'] ) ? 'pending' : ( $r['changed'] ? 'changed' : 'unchanged' ) );
};
$items = static fn ( array $r ): array => isset( $r['data']['html'] ) && preg_match_all( '#<li[^>]*class="note"[^>]*>([^<]*)</li>#', $r['data']['html'], $m ) ? $m[1] : array();
global $wpdb;
$reads = static fn (): int => (int) $wpdb->get_var( "SELECT COUNT(*) FROM {$wpdb->prefix}sp__app_reads" );

$out     = array();
$renders = static function (): int {
	global $wpdb;
	return (int) $wpdb->get_var( "SELECT option_value FROM {$wpdb->options} WHERE option_name = 'test_live_renders'" );
};
function pageSeed( string $url, string $id, array $headers = array() ): array {
	$ch = curl_init( $url );
	curl_setopt_array(
		$ch,
		array(
			CURLOPT_RETURNTRANSFER => true,
			CURLOPT_HTTPHEADER     => $headers,
			CURLOPT_TIMEOUT        => 30,
		)
	);
	$body = curl_exec( $ch );
	if ( false === $body ) {
		throw new RuntimeException( curl_error( $ch ) );
	}
	$doc = new DOMDocument();
	$doc->loadHTML( $body, LIBXML_NOERROR | LIBXML_NOWARNING );
	$element = ( new DOMXPath( $doc ) )->query( "//*[@data-sp-live='$id']" )->item( 0 );
	return json_decode( $element->getAttribute( 'data-sp-live-seed' ), true, 512, JSON_THROW_ON_ERROR );
}

$was                       = $renders();
$seed                      = pageSeed( "$url/", 'notes' );
$out['page seed']          = array( $renders() - $was, $seed['kinds'] );
$was                       = $renders();
[$checked]                 = post( $url, array( $page( '/', 'notes', $seed['token'] ) ) );
$out['first poll']         = array( $shape( $checked ), $renders() - $was );
$unsealed                  = pageSeed( "$url/", 'notes', array( 'X-SP-Test-Seed-Failure: 1' ) );
[$retry]                   = post( $url, array( $page( $unsealed['url'], 'notes', $unsealed['token'] ?? null ) ) );
$out['unsealed page seed'] = array( isset( $unsealed['token'] ), $unsealed['kinds'], $shape( $retry ), $items( $retry ) );

// The first answer: the region's HTML, and only the region's.
[$first]      = post( $url, array( $page( '/', 'notes' ) ) );
$out['first'] = array( $shape( $first ), $items( $first ), str_contains( $first['data']['html'], '<h1>' ), $first['data']['kinds'] );
// Asked again with its token and nothing changed: "not modified" (by counter: notes has one for anonymous visitors).
$was          = $renders();
[$again]      = post( $url, array( $page( '/', 'notes', $first['token'] ) ) );
$out['again'] = array(
	$shape( $again ),
	'rendered' => $renders() - $was,
);
// Determinism: rendered twice without the counter shortcut (no token), the same hash, so a held
// token from one render answers "unchanged" after another.
[$fresh]          = post( $url, array( $page( '/', 'notes' ) ) );
$out['same hash'] = $fresh['data']['html'] === $first['data']['html'];
// A write the region read: changed on the next poll.
wp_set_current_user( 1 );
\SpacePress\db()->insert(
	'notes',
	array(
		'title'  => 'Two',
		'status' => 'published',
	)
);
$site->actAs( null );
[$after]                        = post( $url, array( $page( '/', 'notes', $again['token'] ) ) );
$out['after write']             = array( $shape( $after ), $items( $after ) );
[$changedSinceGet]              = post( $url, array( $page( '/', 'notes', $seed['token'] ) ) );
$out['write before first poll'] = array( $shape( $changedSinceGet ), $items( $changedSinceGet ) );
// A draft doesn't show to anonymous visitors, and doesn't count as a change for them.
wp_set_current_user( 1 );
\SpacePress\db()->insert(
	'notes',
	array(
		'title'  => 'Draft',
		'status' => 'draft',
	)
);
$site->actAs( null );
[$draft]            = post( $url, array( $page( '/', 'notes', $after['token'] ) ) );
$out['after draft'] = $shape( $draft );
// A page that reads nothing has no counters: it renders and compares every time (here, unchanged).
[$empty]         = post( $url, array( $page( '/about', 'static' ) ) );
$was             = $renders();
[$empty2]        = post( $url, array( $page( '/about', 'static', $empty['token'] ) ) );
$out['no reads'] = array(
	$shape( $empty ),
	$shape( $empty2 ),
	'rendered' => $renders() - $was,
);
// A picture in the region has the attributes the page gave it, so the first poll finds no change.
$pictured             = pageSeed( "$url/picture/", 'pictured' );
[$region]             = post( $url, array( $page( '/picture', 'pictured' ) ) );
$out['picture']       = array( $shape( post( $url, array( $page( $pictured['url'], 'pictured', $pictured['token'] ) ) )[0] ), str_contains( $region['data']['html'], 'data-sp-shape' ) );
// Refusals: a guarded page answers its problem, never HTML; unknown regions, URLs that aren't pages,
// hosts, and bad region ids are refused.
$out['guarded anonymous'] = $shape( post( $url, array( $page( '/desk', 'count' ) ) )[0] );
$out['missing region']    = $shape( post( $url, array( $page( '/', 'nope' ) ) )[0] );
$out['not a page']        = $shape( post( $url, array( $page( '/wp-admin/', 'notes' ) ) )[0] );
$out['host']              = $shape( post( $url, array( $page( '//evil.example/', 'notes' ) ) )[0] );
$out['scheme']            = $shape( post( $url, array( $page( 'https://evil.example/', 'notes' ) ) )[0] );
$out['bad region']        = $shape( post( $url, array( $page( '/', 'Bad Id' ) ) )[0] );
// At most four page reads render per request; the fifth answers `pending` (the client asks again
// at once), so a page with more regions than the cap still fills them all on the next request.
$five       = post( $url, array_fill( 0, 5, $page( '/about', 'static' ) ) );
$again5     = post( $url, array( $page( '/about', 'static' ) ) );
$out['cap'] = array( array_map( $shape, $five ), $shape( $again5[0] ) );

// Signed in: an editor reads the guarded page's count, and a `_live` render records nothing in
// the page cache's read index, while an anonymous GET of the page does.
$editor                        = $site->browserSession( 'chief' );
$before                        = $reads();
[$desk]                        = post( $url, array( $page( '/desk', 'count' ) ), $editor );
[$home]                        = post( $url, array( $page( '/', 'notes' ) ), $editor );
$out['editor']                 = array( $shape( $desk ), preg_match( '#class="count">(\d+)<#', $desk['data']['html'] ?? '', $m ) ? (int) $m[1] : null, $items( $home ) );
$out['records nothing']        = $reads() - $before;
$publicSeed                    = pageSeed( "$url/about/", 'static' );
[$crossViewer]                 = post( $url, array( $page( $publicSeed['url'], 'static', $publicSeed['token'] ) ), $editor );
$out['page seed other viewer'] = $shape( $crossViewer );
$ch                            = curl_init( "$url/" );
curl_setopt_array( $ch, array( CURLOPT_RETURNTRANSFER => true ) );
curl_exec( $ch );
$out['a GET records'] = $reads() - $before > 0;

// `<Live>` around `<Comments>`: a new approved comment shows on the next poll, not after the
// five-minute trust window, because the thread marks the page as reading something unseen.
$one      = \SpacePress\db()->findFirst( 'notes', array( 'where' => array( 'title' => 'One' ) ) );
$slug     = (string) $one['slug'];
$noteId   = (int) $one['id'];
[$thread] = post( $url, array( $page( "/notes/$slug", 'thread' ) ) );
wp_insert_comment(
	array(
		'comment_post_ID'  => $noteId,
		'comment_content'  => 'Live hello',
		'comment_author'   => 'admin',
		'user_id'          => 1,
		'comment_approved' => 1,
	)
);
$was             = $renders();
[$thread2]       = post( $url, array( $page( "/notes/$slug", 'thread', $thread['token'] ) ) );
$out['comments'] = array(
	$shape( $thread ),
	str_contains( $thread['data']['html'] ?? '', 'Live hello' ),
	$shape( $thread2 ),
	str_contains( $thread2['data']['html'] ?? '', 'Live hello' ),
	'rendered' => $renders() - $was,
	'kinds'    => $thread['data']['kinds'] ?? null,
);

// The visitor key includes the post-password cookie: a password-protected note is in the region
// only for a visitor holding its cookie, and a token issued to one visitor is never "not modified"
// for the other.
wp_set_current_user( 1 );
$lockedId = (int) \SpacePress\db()->insert(
	'notes',
	array(
		'title'  => 'Locked',
		'slug'   => 'locked',
		'status' => 'published',
	),
	true
)[0]['id'];
wp_update_post(
	array(
		'ID'            => $lockedId,
		'post_password' => 'open sesame',
	)
);
$site->actAs( null );
require_once ABSPATH . WPINC . '/class-phpass.php';
$pass            = array( 'Cookie: wp-postpass_' . COOKIEHASH . '=' . rawurlencode( ( new PasswordHash( 8, true ) )->HashPassword( 'open sesame' ) ) );
[$without]       = post( $url, array( $page( '/', 'notes' ) ) );
[$with]          = post( $url, array( $page( '/', 'notes' ) ), $pass );
[$crossA]        = post( $url, array( $page( '/', 'notes', $without['token'] ) ), $pass );
[$crossB]        = post( $url, array( $page( '/', 'notes', $with['token'] ) ) );
$out['password'] = array(
	'without'                    => in_array( 'Locked', $items( $without ), true ),
	'with'                       => in_array( 'Locked', $items( $with ), true ),
	'without token, with cookie' => array( $shape( $crossA ), in_array( 'Locked', $items( $crossA ), true ) ),
	'with token, without cookie' => array( $shape( $crossB ), in_array( 'Locked', $items( $crossB ), true ) ),
);
wp_set_current_user( 1 );
wp_delete_post( $lockedId, true );
$site->actAs( null );

// A cached page's seed: its token is older than TRUST_SECONDS (a page cache served it later). The
// counters may not answer for it: the region renders and compares, and answers unchanged.
[$fresh]          = post( $url, array( $page( '/', 'notes' ) ) );
$claims           = \SpacePress\Live\Token::open( $fresh['token'] );
$claims['t']     -= \SpacePress\Live\Module::TRUST_SECONDS + 100;
$old              = \SpacePress\Live\Token::seal( $claims );
$was              = $renders();
[$aged]           = post( $url, array( $page( '/', 'notes', $old ) ) );
$out['aged seed'] = array(
	$shape( $aged ),
	'rendered' => $renders() - $was,
);

// Edited text has no counter. A page that also reads a kind with one still shows the edit on the next poll.
$tsx     = \SpacePress\Wp\Runtime::plugin()->schema->app()['editableTsx'];
$home    = (string) array_key_first( array_filter( $tsx, static fn ( array $p ): bool => '/' === $p['path'] ) );
$key     = (string) array_key_first( array_filter( $tsx[ $home ]['fields'], static fn ( array $f ): bool => 'No reads here' === ( $f['default'] ?? null ) ) );
$stored  = 'sp_liveregions_tsx_' . hash( 'sha256', $home );
[$plain] = post( $url, array( $page( '/', 'empty' ) ) );
$was     = $renders();
[$same]  = post( $url, array( $page( '/', 'empty', $plain['token'] ) ) );
$before  = $renders() - $was;
$entry   = array(
	'post'       => 0,
	'save'       => 'x',
	'sourceHash' => $tsx[ $home ]['sourceHash'],
	'overrides'  => array( $key => 'Edited here' ),
);
update_option( $stored, $entry, true );
[$edited]         = post( $url, array( $page( '/', 'empty', $same['token'] ) ) );
$was              = $renders();
[$kept]           = post( $url, array( $page( '/', 'empty', $edited['token'] ) ) );
$out['text edit'] = array( $before, $shape( $edited ), str_contains( $edited['data']['html'] ?? '', 'Edited here' ), $shape( $kept ), $renders() - $was );
delete_option( $stored );

// A new build of the same page: the held token is a different question, so the region renders.
$schemaFile = \SpacePress\Wp\Runtime::plugin()->dir . '/sp/app/schema.php';
[$held]     = post( $url, array( $page( '/', 'notes' ) ) );
file_put_contents( $schemaFile, file_get_contents( $schemaFile ) . "\n// another build\n" );
[$rebuilt]        = post( $url, array( $page( '/', 'notes', $held['token'] ) ) );
$out['new build'] = array( $shape( $rebuilt ), isset( $rebuilt['data'] ) );

// Targeted `<Live>` fragment endpoint: `GET /wp-json/spacepress/v1/_live/region?url=/&region=notes`.
$get_region                = static function ( string $base, string $path, string $region, ?string $tok = null ): array {
	$qs = http_build_query(
		array(
			'url'    => $path,
			'region' => $region,
		) + ( null === $tok ? array() : array( 'token' => $tok ) )
	);
	$ch = curl_init( "$base/wp-json/spacepress/v1/_live/region?$qs" );
	curl_setopt_array(
		$ch,
		array(
			CURLOPT_RETURNTRANSFER => true,
			CURLOPT_TIMEOUT        => 30,
		)
	);
	$body   = (string) curl_exec( $ch );
	$status = (int) curl_getinfo( $ch, CURLINFO_RESPONSE_CODE );

	return array( $status, '' === $body ? null : json_decode( $body, true ) );
};
[$frag_status, $frag_body] = $get_region( $url, '/', 'notes' );
$was                       = $renders();
[$frag_304, $frag_empty]   = $get_region( $url, '/', 'notes', $frag_body['data']['token'] ?? null );
$out['region endpoint']    = array(
	'first'    => array( $frag_status, $frag_body['data']['id'] ?? null, str_contains( $frag_body['data']['html'] ?? '', '<h1>' ), $frag_body['data']['kinds'] ?? null ),
	'second'   => array( $frag_304, $frag_empty ),
	'rendered' => $renders() - $was,
);

// A layout can redirect a visitor or leave its children out. No other address may then show what it
// kept back, and a signed-in viewer still gets the pages.
$answer = static function ( string $path, array $headers = array() ) use ( &$url ): array {
	$ch = curl_init( $url . $path );
	curl_setopt_array(
		$ch,
		array(
			CURLOPT_RETURNTRANSFER => true,
			CURLOPT_TIMEOUT        => 30,
			CURLOPT_HTTPHEADER     => $headers,
		)
	);
	$body = (string) curl_exec( $ch );

	return array( (int) curl_getinfo( $ch, CURLINFO_RESPONSE_CODE ), preg_match_all( '/MEMBERS (?:PAGE|REGION|DOC)|NOTICE [A-Z]+|your first post/', $body, $m ) ? array_values( array_unique( $m[0] ) ) : array() );
};
$out['layout keeps back'] = array();
foreach ( array(
	'/gate/redirect/',
	'/gate/redirect.md',
	'/gate/redirect/doc/',
	'/gate/redirect/doc.md',
	'/gate/swap/',
	'/gate/swap.md',
	'/gate/swap/doc/',
	'/gate/swap/doc.md',
	'/hello-world/',
	'/hello-world.md',
	'/index.md?p=1',
	'/hello-world/embed/',
	'/gate/meta/doc/',
	'/gate/meta/doc.md',
	'/llms.txt',
	'/markdown-export.json',
	'/wp-json/wp/v2/pages?per_page=100',
	'/?s=MEMBERS',
) as $path ) {
	$out['layout keeps back'][ $path ] = $answer( $path );
}
foreach ( array( 'redirect', 'swap' ) as $gate ) {
	$out['layout keeps back'][ "region $gate" ] = $shape( post( $url, array( $page( "/gate/$gate/", 'members' ) ) )[0] );
	$out['layout lets in'][ $gate ]             = array( $answer( "/gate/$gate/", $editor ), $answer( "/gate/$gate/doc/", $editor ), $shape( post( $url, array( $page( "/gate/$gate/", 'members' ) ), $editor )[0] ) );
}
// Every page below /gate/ is kept back in this build, except the late one and the two at ask.
$out['layout llms'] = 1 === preg_match( '#/gate/(?!late/|ask/)#', (string) file_get_contents( "$url/llms.txt" ) );

// A layout whose answer changes with the site's data. Its pages' status in WordPress follows at each
// install check, a layout that fails changes nothing, and a Page an editor made private stays so.
$say    = static function ( string ...$names ): void {
	wp_set_current_user( 1 );
	foreach ( \SpacePress\db()->findMany( 'signatures', array(), null ) as $row ) {
		\SpacePress\db()->delete( 'signatures', array( 'id' => $row['id'] ) );
	}
	foreach ( $names as $name ) {
		\SpacePress\db()->insert( 'signatures', array( 'name' => $name ) );
	}
	wp_set_current_user( 0 );
	\SpacePress\Wp\InstallMarker::forget();
};
$status = static function ( string $title, bool $check = true ) use ( $answer, &$url ): array {
	global $wpdb;
	$path = '/gate/' . strtolower( str_replace( ' ', '/', $title ) );
	// This request makes the install check; the page itself is asked after it.
	$about = $check ? file_get_contents( "$url/about/" ) : '';
	return array(
		$wpdb->get_var( $wpdb->prepare( "SELECT post_status FROM {$wpdb->posts} WHERE post_title = %s AND post_type = 'page'", $title ) ),
		$answer( "$path/" )[0],
		$answer( "$path.md" )[0],
		str_contains( $answer( '/wp-json/wp/v2/pages?per_page=100&search=' . rawurlencode( "\"$title\"" ) )[1][0] ?? '', 'NOTICE' ),
		str_contains( $about, 'counter' ) || str_contains( $about, 'Counter' ),
	);
};
$out['layout changes'] = array( 'hidden' => $status( 'Notice doc' ) );
$say( 'open' );
$out['layout changes']['shown'] = $status( 'Notice doc' );
$say();
$out['layout changes']['hidden again'] = $status( 'Notice doc' );
$say( 'open' );
$out['layout changes']['shown again'] = $status( 'Notice doc' );
$say( 'open', 'crash' );
$out['layout changes']['failing'] = $status( 'Notice doc' );
$say( 'open' );
$out['layout changes']['recovered'] = $status( 'Notice doc' );
$memo = (int) $wpdb->get_var( "SELECT ID FROM {$wpdb->posts} WHERE post_title = 'Notice memo' AND post_type = 'page'" );
clean_post_cache( $memo );
$site->actAs( 'chief' );
wp_update_post(
	array(
		'ID'          => $memo,
		'post_status' => 'private',
	)
);
$site->actAs( null );
$say();
$out['layout changes']['editor private, hidden'] = $status( 'Notice memo' );
$say( 'open' );
$out['layout changes']['editor private, shown'] = $status( 'Notice memo' );

// What an editor does to a Page its layouts hide, or are about to.
$edit = static function ( string $title, array ...$changes ) use ( $site ): void {
	global $wpdb;
	$id = (int) $wpdb->get_var( $wpdb->prepare( "SELECT ID FROM {$wpdb->posts} WHERE post_title = %s AND post_type = 'page'", $title ) );
	$site->actAs( 'chief' );
	foreach ( $changes as $change ) {
		wp_cache_flush();
		wp_update_post( array( 'ID' => $id ) + $change );
	}
	$site->actAs( null );
};
$edit( 'Notice lock', array( 'post_password' => 'hunter' ) );
$edit( 'Notice doc', array( 'post_status' => 'draft' ) );
$say();
$out['layout edits']['password, hidden'] = $status( 'Notice lock' );
// Another request reads the Page before the hold commits, and caches the public row.
$stale = static function ( string $to, string $from, \WP_Post $post ) use ( &$raced ): void {
	if ( 'private' === $to && 'publish' === $from ) {
		$row              = clone $post;
		$row->post_status = 'publish';
		wp_cache_set( $post->ID, $row, 'posts' );
		$raced = $post->ID;
	}
};
add_action( 'transition_post_status', $stale, PHP_INT_MAX, 3 );
$edit( 'Notice doc', array( 'post_status' => 'publish' ) );
remove_action( 'transition_post_status', $stale, PHP_INT_MAX );
$out['layout edits']['cached while hiding']    = get_post_status( $raced );
$out['layout edits']['published while hidden'] = $status( 'Notice doc', false );
$edit( 'Notice draft', array( 'post_status' => 'publish' ) );
$out['layout edits']['draft file published while hidden'] = $status( 'Notice draft', false );
$edit( 'Notice kept', array( 'post_status' => 'draft' ), array( 'post_status' => 'private' ) );
$say( 'open' );
$out['layout edits']['password, shown']       = $status( 'Notice lock' );
$out['layout edits']['password, locked']      = array( $answer( '/gate/notice/lock/' ), $answer( '/gate/notice/lock.md' ) );
$out['layout edits']['published, shown']      = $status( 'Notice doc' );
$out['layout edits']['draft file, shown']     = $status( 'Notice draft' );
$out['layout edits']['editor private, shown'] = $status( 'Notice kept' );
$say();
$out['layout edits']['draft file, hidden'] = $status( 'Notice draft' );
update_option( 'test_draft_meanwhile', 'Notice draft', false );
$say( 'open' );
// The install check an editor's own request makes asks for a signed-out visitor all the same.
$answer( '/about/', $editor );
$out['layout edits']['checked by an editor'] = $status( 'Who doc', false );
$out['layout edits']['drafted meanwhile']    = $status( 'Notice draft', false );
$out['layout edits']['guarded']              = $status( 'Turn doc' );

// Two addresses below one layout, which hides one of them by its param, asked for in one request.
$router                  = \SpacePress\Wp\AppRouter::instance();
$out['layout by params'] = array( $router->withheld( \SpacePress\Wp\Address::of( '/notes/one' ), null ), $router->withheld( \SpacePress\Wp\Address::of( '/notes/hidden' ), null ) );

// A Markdown copy rendered while a page is printed leaves the page's own scripts alone.
\SpacePress\Islands::reset();
$twin                      = $router->twin( \SpacePress\Wp\Address::of( '/gate/notice/doc/' ) );
$out['layout in a copy'] = array( $twin[0] ?? null, \SpacePress\Islands::used() );

// The layouts hide the pages after a seed, and WordPress refuses the write: the seed is not done.
$say();
$refuse = static fn (): bool => true;
add_filter( 'wp_insert_post_empty_content', $refuse );
try {
	\SpacePress\Wp\ContentPages::seeded();
	$out['layout after a seed'] = 'done';
} catch ( \RuntimeException $error ) {
	$out['layout after a seed'] = strtok( $error->getMessage(), ':' );
}
remove_filter( 'wp_insert_post_empty_content', $refuse );

// The second build changes the kept page's text, and trades the guard for a layout that fails.
$say( 'open', 'crash' );
$app = (string) glob( $site->dir . '/content/plugins/spacepress-app-*' )[0];
$site->stopServer();
exec( 'rm -rf ' . escapeshellarg( $app ) );
wpCopy( $argv[2] . '/plugins/' . basename( $app ), $app );
$site->startServer();
$url                                                 = $site->url();
update_option( 'test_password_meanwhile', 'Late doc', false );
update_option( 'test_sign', (int) $wpdb->get_var( "SELECT ID FROM {$wpdb->posts} WHERE post_title = 'Ask open' AND post_type = 'page'" ), false );
$out['layout edits']['guard gone, layout fails']     = $status( 'Turn doc' );
$out['layout edits']['editor private, new version'] = $status( 'Notice kept' );
$out['layout edits']['hidden by a page stored after it'] = $status( 'Ask doc', false );
$out['layout edits']['password set meanwhile']      = array( $status( 'Late doc' ), $wpdb->get_var( "SELECT post_password FROM {$wpdb->posts} WHERE post_title = 'Late doc' AND post_type = 'page'" ) );
$out['layout edits']['no longer a draft, fails']   = $status( 'Notice soon' );
$say( 'open' );
$out['layout edits']['guard gone, layout shows'] = $status( 'Turn doc' );
$out['layout edits']['no longer a draft, shown'] = $status( 'Notice soon' );

echo json_encode( $out, JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT ), "\n";
$site->destroy();
