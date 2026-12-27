<?php

declare(strict_types=1);

/*
 * abilities.call from "spacepress/server/wp" (SpacePress\Wp\Abilities\Call) on an in-process WordPress: another
 * plugin's ability runs through core's execute() for the current user, with core's input and
 * permission checks, and its WP_Errors become HttpErrors; the app's own abilities are callable too.
 */

use SpacePress\HttpError;
use SpacePress\JsObject;
use SpacePress\Wp\Abilities\Call;

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$schema  = require dirname( __DIR__ ) . '/fixtures/blog/schema.php';
// Preserve a pre-existing, authored editingDescribe action on a runtime upgrade.
$schema['actions']['editingDescribe'] = $schema['actions']['publishedCount'];
$schema['blocks']                     = array(
	'blog/callout' => array(
		'tag'        => 'Callout',
		'component'  => 'components/Callout.tsx#Callout',
		'attributes' => array(
			'type' => array(
				'type' => 'string',
				'enum' => array( 'info', 'warning' ),
			),
		),
		'required'   => array( 'type' ),
		'children'   => true,
	),
);
$wp      = wpSite(
	'abilities',
	array(
		'schema'    => $schema,
		'identity'  => true,
		'functions' => file_get_contents( dirname( __DIR__ ) . '/fixtures/blog/functions.php' ),
		'muPlugins' => array(
			'acme-abilities' => <<<'PHP'
<?php
add_action('wp_abilities_api_categories_init', static fn () => wp_register_ability_category('acme', ['label' => 'Acme', 'description' => 'Acme tools']));
add_action('wp_abilities_api_init', static function (): void {
    wp_register_ability('acme/greet', [
        'label' => 'Greet', 'description' => 'Greets someone', 'category' => 'acme',
        'input_schema' => ['type' => 'object', 'properties' => ['name' => ['type' => 'string'], 'loud' => ['type' => 'boolean']], 'required' => ['name']],
        'output_schema' => ['type' => 'object', 'properties' => ['text' => ['type' => 'string'], 'by' => ['type' => 'integer']], 'required' => ['text', 'by']],
        'permission_callback' => static fn () => current_user_can('edit_posts'),
        'execute_callback' => static fn (array $in) => ['text' => ($in['loud'] ?? false) ? strtoupper("hi {$in['name']}") : "hi {$in['name']}", 'by' => get_current_user_id()],
        'meta' => ['show_in_rest' => true],
    ]);
    wp_register_ability('acme/teapot', [
        'label' => 'Teapot', 'description' => 'Always refuses', 'category' => 'acme',
        'input_schema' => [], 'output_schema' => [],
        'permission_callback' => '__return_true',
        'execute_callback' => static fn () => new WP_Error('acme_teapot', 'I am a teapot', ['status' => 418]),
    ]);
});
// A plugin's own hidden operation beside the app's.
add_filter('sp_ability_operations', static function (array $ops, string $app): array {
    $ops[] = ['name' => "$app/plugin-hidden", 'op' => 'action', 'agents' => false, 'spacepress' => [], 'label' => 'Hidden', 'description' => 'A plugin operation',
        'input' => ['type' => 'object', 'default' => []], 'output' => [], 'annotations' => ['readonly' => true, 'idempotent' => true],
        'rule' => [['role' => 'anyone'], 'read', 'x'], 'run' => static fn (): int => 1];
    // `client: true` gives a hidden operation a run route, but a later one can't open an earlier one of the same name.
    $hidden = $ops[array_key_last($ops)];
    $ops[] = ['name' => "$app/plugin-client", 'client' => true] + $hidden;
    $ops[] = ['name' => "$app/plugin-hidden", 'client' => true, 'run' => static fn (): int => 2] + $hidden;
    return $ops;
}, 10, 2);
// A host that signs people in itself, with no WordPress login cookie.
add_filter('determine_current_user', static fn ($user) => $user ?: (int) ($_COOKIE['host_user'] ?? 0), 30);
// Another plugin exposing every post type to core's content abilities (WordPress 7.2).
add_filter('register_post_type_args', static fn (array $args): array => ['show_in_abilities' => true] + $args, 99);
PHP,
		),
	)
);
$problem = static function ( callable $fn ): string {
	try {
		$fn();
		return 'no error';
	} catch ( HttpError $e ) {
		return "$e->status $e->errorCode";
	}
};

$account = static fn ( int $id ) => Call::run( 'spacepress-identity/account', new JsObject( array( 'id' => $id ) ) );
$wp->actAs( 'subscriber' );
eq( 'Identity requires permission to list users', $problem( static fn () => $account( $wp->userId( 'admin' ) ) ), '403 forbidden' );
$wp->actAs( 'admin' );
eq( 'Identity returns the requested account through WordPress', $account( $wp->userId( 'subscriber' ) )->p['wp_user_id'], $wp->userId( 'subscriber' ) );
eq( 'a missing account is a WordPress error', $problem( static fn () => $account( 0 ) ), '404 account_unavailable' );
eq( 'Identity stays off the REST catalog', rest_do_request( new WP_REST_Request( 'GET', '/wp-abilities/v1/abilities/spacepress-identity/account' ) )->get_status(), 404 );

$collision = wp_get_ability( 'blog/editing-describe' )->get_meta_item( 'spacepress' );
eq( 'Discovery never replaces an existing action', $collision['action'] ?? null, 'editingDescribe' );
$wp->actAs( 'editor' );
$out = Call::run(
	'acme/greet',
	new JsObject(
		array(
			'name' => 'Ada',
			'loud' => true,
		)
	)
);
eq(
	'another plugin\'s ability runs as the current user and returns a JS object',
	array( $out instanceof JsObject, $out->p['text'] ?? null, $out->p['by'] ?? null ),
	array( true, 'HI ADA', $wp->userId( 'editor' ) )
);
eq( 'core validates the input schema: 422 invalid_input', $problem( static fn () => Call::run( 'acme/greet', new JsObject( array( 'loud' => true ) ) ) ), '422 invalid_input' );
eq( 'a WP_Error keeps its status and code', $problem( static fn () => Call::run( 'acme/teapot', null ) ), '418 acme_teapot' );
eq( 'an ability the site lacks is 503 ability_unavailable', $problem( static fn () => Call::run( 'acme/missing', null ) ), '503 ability_unavailable' );
$wp->actAs( 'subscriber' );
eq( 'the ability\'s permission callback answers for a signed-in user: 403 forbidden', $problem( static fn () => Call::run( 'acme/greet', new JsObject( array( 'name' => 'Ada' ) ) ) ), '403 forbidden' );
$wp->actAs( null );
eq( 'and for a visitor: 401 unauthenticated', $problem( static fn () => Call::run( 'acme/greet', new JsObject( array( 'name' => 'Ada' ) ) ) ), '401 unauthenticated' );

$wp->actAs( 'editor' );
$created = Call::run(
	'blog/posts-create',
	new JsObject(
		array(
			'title'  => 'Through an ability',
			'body'   => 'b',
			'status' => 'draft',
		)
	)
);
eq( 'the app\'s own ability runs SpacePress\'s pipeline', array( $created->p['title'] ?? null, is_int( $created->p['id'] ?? null ) ), array( 'Through an ability', true ) );
// Through PHP, WordPress prepares inputs just as it does for REST. Only query strings need
// coercion. An app still rejects a string in a boolean field and identifies the field.
problem(
	'a direct ability call keeps the app validation error and pointer',
	static fn () => Call::run( 'blog/posts-create', new JsObject( array( 'title' => 'Draft', 'seo' => new JsObject( array( 'noindex' => 'false' ) ) ) ) ),
	422,
	'invalid_input',
	'/seo/noindex'
);
$wp->actAs( null );
eq( 'and its own errors come back as SpacePress problems', $problem( static fn () => Call::run( 'blog/posts-create', new JsObject( array( 'title' => 'x' ) ) ) ), '401 unauthenticated' );

// WordPress 7.2 Markdown abilities via Call::run and REST /wp-abilities/v1/abilities/.../run.
$wp->actAs( 'editor' );
$md_created = Call::run(
	'blog/posts-create',
	new JsObject(
		array(
			'title'  => 'Ability Markdown Post',
			'slug'   => 'ability-markdown-post',
			'body'   => \SpacePress\Sync\Markdown::toBlocks( "## Intro\n\n<Callout type=\"info\">\nHello **world**.\n</Callout>\n" ),
			'status' => 'draft',
		)
	)
);
$md_id      = $md_created->p['id'];
$md_read    = Call::run( 'blog/posts-read-markdown', new JsObject( array( 'id' => $md_id ) ) );
check(
	'blog/posts-read-markdown via Call::run returns lossless Markdown+JSX and frontmatter',
	$md_read instanceof JsObject
		&& 'markdown' === ( $md_read->p['format'] ?? null )
		&& 'Ability Markdown Post' === ( $md_read->p['title'] ?? null )
		&& 'ability-markdown-post' === ( $md_read->p['slug'] ?? null )
		&& str_contains( (string) ( $md_read->p['content'] ?? '' ), '<Callout type="info">' )
		&& ! str_contains( (string) ( $md_read->p['content'] ?? '' ), '<!-- wp:paragraph' ),
	$md_read
);
$rest_read = new WP_REST_Request( 'GET', '/wp-abilities/v1/abilities/blog/posts-read-markdown/run' );
$rest_read->set_query_params( array( 'input' => array( 'slug' => 'ability-markdown-post' ) ) );
$rest_read_resp = rest_do_request( $rest_read );
eq( 'GET /wp-abilities/v1/abilities/blog/posts-read-markdown/run works by slug', array( $rest_read_resp->get_status(), $rest_read_resp->get_data()['id'] ?? null ), array( 200, $md_id ) );
$rest_stage = new WP_REST_Request( 'POST', '/wp-abilities/v1/abilities/blog/posts-stage-markdown/run' );
$rest_stage->set_header( 'Content-Type', 'application/json' );
$rest_stage->set_body(
	wp_json_encode(
		array(
			'input' => array(
				'id'      => $md_id,
				'_rev'    => $md_read->p['_rev'],
				'content' => "## Revised\n\n<Callout type=\"warning\">\nChanged.\n</Callout>\n",
			),
		)
	)
);
$rest_stage_resp = rest_do_request( $rest_stage );
$rest_stage_data = json_decode( (string) wp_json_encode( $rest_stage_resp->get_data() ), true );
check(
	'POST /wp-abilities/v1/abilities/blog/posts-stage-markdown/run stages Markdown+JSX via REST',
	200 === $rest_stage_resp->get_status()
		&& 'markdown' === ( $rest_stage_data['format'] ?? null )
		&& str_contains( (string) ( $rest_stage_data['row']['body'] ?? '' ), '## Revised' ),
	$rest_stage_data
);
// Unauthorized caller cannot read a draft via blog/posts-read-markdown or stage via blog/posts-stage-markdown.
$wp->actAs( 'subscriber' );
eq( 'subscriber cannot read draft via blog/posts-read-markdown (404)', $problem( static fn () => Call::run( 'blog/posts-read-markdown', new JsObject( array( 'id' => $md_id ) ) ) ), '404 not_found' );
eq( 'subscriber cannot stage via blog/posts-stage-markdown (404)', $problem( static fn () => Call::run( 'blog/posts-stage-markdown', new JsObject( array( 'id' => $md_id, '_rev' => $md_read->p['_rev'], 'content' => 'Nope' ) ) ) ), '404 not_found' );
eq( 'subscriber does not see blog/posts-stage-markdown on GET /wp-abilities/v1/abilities/<name>', rest_do_request( new WP_REST_Request( 'GET', '/wp-abilities/v1/abilities/blog/posts-stage-markdown' ) )->get_status(), 404 );
$wp->actAs( null );
eq( 'anonymous cannot read draft via blog/posts-read-markdown (404)', $problem( static fn () => Call::run( 'blog/posts-read-markdown', new JsObject( array( 'id' => $md_id ) ) ) ), '404 not_found' );

// Core's content abilities read posts without a kind's access rules or field permissions, so a kind
// is never exposed to them, whatever another plugin's register_post_type_args filter asks.
eq(
	'a kind\'s post type is not shown in abilities, a filter\'s show_in_abilities notwithstanding',
	array( get_post_type_object( 'sp_posts' )->show_in_abilities ?? null, get_post_type_object( 'sp_authors' )->show_in_abilities ?? null ),
	array( false, false )
);
eq( 'the filter did run: a core post type it exposes keeps that', get_post_type_object( 'post' )->show_in_abilities ?? null, true );
$content = wp_get_ability( 'core/content-query' );
$enum    = $content->get_input_schema()['properties']['where']['properties']['type']['enum'] ?? array();
eq( 'core/content-query offers posts but no kind', array( in_array( 'post', $enum, true ), in_array( 'sp_posts', $enum, true ), in_array( 'sp_authors', $enum, true ) ), array( true, false, false ) );
$wp->actAs( 'admin' );
$posts   = $content->execute( array( 'where' => array( 'type' => 'post' ) ) );
$refused = $content->execute( array( 'where' => array( 'type' => 'sp_posts' ) ) );
check(
	'even for an administrator, core/content-query reads posts but refuses a kind',
	is_array( $posts ) && $refused instanceof WP_Error,
	array( $posts, $refused )
);
$wp->actAs( null );

// Core's run route serves an `agents: false` operation of the app's own schema (its typed client
// runs it) only while that run is the request; a nested internal REST request keeps the outer one's
// state, and nothing outlives it.
$hidden = new ReflectionProperty( \SpacePress\Wp\Abilities\Register::class, 'run_route' );
$wp->actAs( 'editor' );
$outer_seen = null;
$probe      = static function ( mixed $response, mixed $handler, mixed $request ) use ( &$outer_seen ) {
	if ( $request instanceof WP_REST_Request && str_contains( (string) $request->get_route(), '/blog/published-count/run' ) ) {
		// A plugin's own REST read inside the outer run's callbacks.
		rest_do_request( new WP_REST_Request( 'GET', '/wp/v2/types' ) );
		$outer_seen = \SpacePress\Wp\Abilities\Register::running();
	}
	return $response;
};
add_filter( 'rest_request_before_callbacks', $probe, 5, 3 );
$run = new WP_REST_Request( 'GET', '/wp-abilities/v1/abilities/blog/published-count/run' );
$run->set_query_params( array( 'input' => '{}' ) );
$answer = rest_do_request( $run );
remove_filter( 'rest_request_before_callbacks', $probe, 5 );
eq( 'a nested REST request inside a run leaves the outer run its own state', $outer_seen, 'blog/published-count' );
eq( 'the run answers', $answer->get_status(), 200 );
eq( 'nothing of the run outlives it', $hidden->getValue(), null );
// The same with a nested request core answers early (no such route): it never reaches its end, and
// the outer run still gets its own state back before its permission check.
$outer_seen    = null;
$short_route   = '/wp-abilities/v1/abilities/acme/greet/run';
$short_circuit = static function ( mixed $response, mixed $server, WP_REST_Request $request ) use ( $short_route ): mixed {
	return $request->get_route() === $short_route ? new WP_REST_Response( null, 204 ) : $response;
};
add_filter( 'rest_pre_dispatch', '__return_false', -2 );
add_filter( 'rest_pre_dispatch', $short_circuit, 5, 3 );
$missing  = static function ( mixed $response, mixed $handler, mixed $request ) use ( &$outer_seen, $short_route ) {
	if ( $request instanceof WP_REST_Request && str_contains( (string) $request->get_route(), '/blog/published-count/run' ) ) {
		foreach ( array(
			new WP_REST_Request( 'GET', '/sp-test/v1/nothing-here' ),
			new WP_REST_Request( 'TRACE', $request->get_route() ),
			new WP_REST_Request( 'GET', $short_route ),
		) as $inner ) {
			$outer_seen[] = array( rest_do_request( $inner )->get_status(), \SpacePress\Wp\Abilities\Register::running() );
		}
	}
	return $response;
};
$at_check = null;
$check    = static function ( mixed $result, mixed $request ) use ( &$at_check ) {
	if ( $request instanceof WP_REST_Request && str_contains( (string) $request->get_route(), '/blog/published-count/run' ) ) {
		$at_check = \SpacePress\Wp\Abilities\Register::running();
	}
	return $result;
};
add_filter( 'rest_request_before_callbacks', $missing, 5, 3 );
add_filter( 'rest_dispatch_request', $check, PHP_INT_MAX - 1, 2 );
$run = new WP_REST_Request( 'GET', '/wp-abilities/v1/abilities/blog/published-count/run' );
$run->set_query_params( array( 'input' => '{}' ) );
$answer = rest_do_request( $run );
remove_filter( 'rest_pre_dispatch', '__return_false', -2 );
remove_filter( 'rest_pre_dispatch', $short_circuit, 5 );
remove_filter( 'rest_request_before_callbacks', $missing, 5 );
remove_filter( 'rest_dispatch_request', $check, PHP_INT_MAX - 1 );
eq(
	'an early nested response leaves outer state intact after a route miss, method miss or short-circuit',
	$outer_seen,
	array( array( 404, 'blog/published-count' ), array( 404, 'blog/published-count' ), array( 204, 'blog/published-count' ) )
);
eq( 'an empty pre-dispatch result allows the outer run', array( $at_check, $answer->get_status() ), array( 'blog/published-count', 200 ) );
eq( 'and nothing of either outlives them', $hidden->getValue(), null );
// Core runs the ability `name` names, and a `name` in the query wins over the path: a run whose two
// names differ is refused, so nothing judged by the path applies to another ability.
$mismatch = new WP_REST_Request( 'GET', '/wp-abilities/v1/abilities/blog/published-count/run' );
$mismatch->set_query_params(
	array(
		'input' => '{}',
		'name'  => 'acme/greet',
	)
);
eq( 'a run whose name parameter differs from its path is refused', rest_do_request( $mismatch )->get_status(), 404 );
$upper = new WP_REST_Request( 'GET', '/wp-abilities/v1/abilities/blog/published-count/RUN' );
$upper->set_query_params( array( 'input' => '{}' ) );
$upper_answer = rest_do_request( $upper );
// rest_post_dispatch, as an HTTP request runs it after dispatch (rest_do_request doesn't).
$upper_answer = apply_filters( 'rest_post_dispatch', $upper_answer, rest_get_server(), $upper );
eq( 'the run route in another case is the same run route, and answers private', array( $upper_answer->get_status(), $upper_answer->get_headers()['Cache-Control'] ?? null ), array( 200, 'private, no-store' ) );
// An operation a plugin adds through sp_ability_operations is not the app's own: hidden from agents,
// it gets no run route (the mu-plugin above registers `blog/plugin-hidden`).
eq( 'a plugin\'s hidden operation is not served at the run route', rest_do_request( new WP_REST_Request( 'GET', '/wp-abilities/v1/abilities/blog/plugin-hidden/run' ) )->get_status(), 404 );
eq( 'it is registered all the same', wp_has_ability( 'blog/plugin-hidden' ), true );
eq( 'a plugin\'s hidden operation marked for the client is served there', rest_do_request( new WP_REST_Request( 'GET', '/wp-abilities/v1/abilities/blog/plugin-client/run' ) )->get_status(), 200 );
// An Identity session cookie (where the host turns it on) signs in a run of the app's own operations,
// as on the app API; another plugin's run route, or a feature's hidden operation, stays out.
eq(
	'identity cookie routes: the app API, an app operation\'s run route, nothing else',
	array(
		apply_filters( 'sp_identity_rest_cookie_route', true, '/spacepress/v1/me' ),
		apply_filters( 'sp_identity_rest_cookie_route', false, '/wp-abilities/v1/abilities/blog/published-count/run' ),
		apply_filters( 'sp_identity_rest_cookie_route', false, '/wp-abilities/v1/abilities/blog/plugin-hidden/run' ),
		apply_filters( 'sp_identity_rest_cookie_route', false, '/wp-abilities/v1/abilities/acme/greet/run' ),
		apply_filters( 'sp_identity_rest_cookie_route', false, '/wp/v2/users/me' ),
	),
	array( true, true, false, false, false )
);
$wp->actAs( null );

// The AJAX round trip renews only the WordPress login session that supplied the page data.
$wp->startServer();
$login_cookie = static function ( int $user ): string {
	$expires = time() + HOUR_IN_SECONDS;
	$token   = WP_Session_Tokens::get_instance( $user )->create( $expires );

	return wp_generate_auth_cookie( $user, $expires, 'logged_in', $token );
};
$editor       = $wp->userId( 'editor' );
$cookie       = $login_cookie( $editor );
$wp->actAs( 'editor' );
$_COOKIE[ LOGGED_IN_COOKIE ] = $cookie;
$page                        = \SpacePress\Islands::clientData( array() );

$renew              = static function ( ?string $cookie, string $session, ?string $adminCookie = null ) use ( $page ): array {
	$headers = array( "X-SpacePress-Rest-Session: $session" );
	$cookies = array();
	if ( null !== $cookie ) {
		$cookies[] = LOGGED_IN_COOKIE . '=' . rawurlencode( $cookie );
	}
	if ( null !== $adminCookie ) {
		$cookies[] = AUTH_COOKIE . '=' . rawurlencode( $adminCookie );
	}
	if ( array() !== $cookies ) {
		$headers[] = 'Cookie: ' . implode( '; ', $cookies );
	}
	$http = curl_init( $page['nonceEndpoint'] );
	curl_setopt_array(
		$http,
		array(
			CURLOPT_HTTPHEADER     => $headers,
			CURLOPT_RETURNTRANSFER => true,
			CURLOPT_TIMEOUT        => 10,
		)
	);
	$body = curl_exec( $http );

	return array( curl_getinfo( $http, CURLINFO_RESPONSE_CODE ), $body );
};
[$status, $renewed] = $renew( $cookie, $page['nonceSession'] );
eq( 'the original login session receives a valid REST nonce', array( $status, (bool) wp_verify_nonce( $renewed, 'wp_rest' ) ), array( 200, true ) );
unset( $_COOKIE[ LOGGED_IN_COOKIE ] );
$wp->actAs( null );
eq( 'a new login by the same user cannot renew an earlier page', $renew( $login_cookie( $editor ), $page['nonceSession'] ), array( 409, '' ) );
eq( 'another user cannot renew an earlier page', $renew( $login_cookie( $wp->userId( 'admin' ) ), $page['nonceSession'] ), array( 409, '' ) );
eq( 'a signed-out browser cannot renew an earlier page', $renew( null, $page['nonceSession'] ), array( 409, '' ) );
$old = wp_parse_auth_cookie( $cookie, 'logged_in' );
WP_Session_Tokens::get_instance( $editor )->destroy( $old['token'] );
$adminCookie = wp_generate_auth_cookie( $editor, time() + HOUR_IN_SECONDS, 'auth' );
eq( 'an active admin cookie cannot renew a revoked login session', $renew( $cookie, $page['nonceSession'], $adminCookie ), array( 409, '' ) );

// A static page has no rendered client data: it asks for the same data over AJAX.
$ask         = static function ( ?string $cookie, array $headers = array() ) use ( $page ): array {
	if ( null !== $cookie ) {
		$headers[] = 'Cookie: ' . LOGGED_IN_COOKIE . '=' . rawurlencode( $cookie );
	}
	$http = curl_init( admin_url( 'admin-ajax.php?action=spacepress_client' ) );
	curl_setopt_array(
		$http,
		array(
			CURLOPT_HEADER         => true,
			CURLOPT_HTTPHEADER     => $headers,
			CURLOPT_RETURNTRANSFER => true,
			CURLOPT_TIMEOUT        => 10,
		)
	);
	[$head, $body] = explode( "\r\n\r\n", (string) curl_exec( $http ), 2 );

	return array( curl_getinfo( $http, CURLINFO_RESPONSE_CODE ), json_decode( $body, true ), strtolower( $head ) );
};
$static_cookie                = $login_cookie( $editor );
[$status, $data, $head]       = $ask( $static_cookie );
[$renew_status, $renew_nonce] = $renew( $static_cookie, $data['nonceSession'] ?? '' );
eq( 'a static page gets the REST root and namespace a rendered page prints', array( $status, $data['root'] ?? null, $data['api'] ?? null ), array( 200, $page['root'], $page['api'] ) );
eq( 'its nonce is the login session\'s own, and the session can renew it', array( $data['nonce'] ?? null, $renew_status ), array( $renew_nonce, 200 ) );
eq( 'the answer is never stored', str_contains( $head, 'no-store' ), true );
[, , $foreign_head] = $ask( $static_cookie, array( 'Origin: https://evil.test' ) );
eq( 'another origin may not read it', str_contains( $foreign_head, 'access-control-allow-origin' ), false );
[$status, $data] = $ask( null );
eq( 'a signed-out static page gets no nonce', array( $status, $data['root'] ?? null, isset( $data['nonce'] ), isset( $data['nonceSession'] ) ), array( 200, $page['root'], false, false ) );
[$status, $data] = $ask( $cookie );
eq( 'nor does a revoked login session', array( $status, isset( $data['nonce'] ) ), array( 200, false ) );
[$status, $data] = $ask( null, array( 'Cookie: ' . AUTH_COOKIE . '=' . rawurlencode( $adminCookie ) ) );
eq( 'nor does the wp-admin cookie alone', array( $status, isset( $data['nonce'] ), $data['user'] ?? null ), array( 200, false, 0 ) );

// A host's own sign-in has no WordPress login cookie, and core checks no nonce for it: the account
// the page started with is what refuses a request after another person signs in.
$host             = static fn ( string $role ): array => array( 'Cookie: host_user=' . $wp->userId( $role ) );
$me               = static function ( array $headers ) use ( $page ): array {
	$http = curl_init( home_url( $page['root'] . ltrim( $page['api'], '/' ) . '/me' ) );
	curl_setopt_array(
		$http,
		array(
			CURLOPT_HTTPHEADER     => $headers,
			CURLOPT_RETURNTRANSFER => true,
			CURLOPT_TIMEOUT        => 10,
		)
	);
	$body = json_decode( (string) curl_exec( $http ), true );

	return array( curl_getinfo( $http, CURLINFO_RESPONSE_CODE ), $body['data']['id'] ?? $body['code'] ?? null );
};
[$status, $data]  = $ask( null, $host( 'editor' ) );
eq( 'a rendered page names the account it was rendered for', $page['user'] ?? null, $editor );
$session          = array( 'X-SpacePress-User: ' . ( $data['user'] ?? '' ), 'X-WP-Nonce: ' . ( $data['nonce'] ?? '' ) );
eq( 'a person the host signed in gets a nonce', array( $status, isset( $data['nonce'] ), $data['user'] ?? null ), array( 200, true, $editor ) );
eq( 'their requests run as them', $me( array_merge( $host( 'editor' ), $session ) ), array( 200, $editor ) );
eq( 'another person\'s sign-in does not take the page over', $me( array_merge( $host( 'admin' ), $session ) ), array( 409, 'session_changed' ) );
eq( 'nor does signing out', $me( $session ), array( 409, 'session_changed' ) );
eq( 'a page opened signed out does not become the next person\'s', $me( array_merge( $host( 'editor' ), array( 'X-SpacePress-User: 0' ) ) ), array( 409, 'session_changed' ) );
eq( 'an application password is its own account, whatever the page\'s', $me( array_merge( $session, array( 'Authorization: Basic ' . base64_encode( $wp->appPassword( 'admin' ) ) ) ) ), array( 200, $wp->userId( 'admin' ) ) );
eq( 'a request that names no account is unaffected', $me( $host( 'admin' ) ), array( 200, $wp->userId( 'admin' ) ) );

// A cached page asks with its age before its first write. SpacePress can't tell when a host's own sign-in
// began, so one that replaced another before that write is taken for the page's; from then on it is held to it.
$http = curl_init( admin_url( 'admin-ajax.php?action=spacepress_client&age=60' ) );
curl_setopt_array(
	$http,
	array(
		CURLOPT_HTTPHEADER     => $host( 'admin' ),
		CURLOPT_RETURNTRANSFER => true,
		CURLOPT_TIMEOUT        => 10,
	)
);
$named = json_decode( (string) curl_exec( $http ), true )['user'] ?? null;
eq( 'a cached page is told the account the host signs in now, whenever that began', array( curl_getinfo( $http, CURLINFO_RESPONSE_CODE ), $named ), array( 200, $wp->userId( 'admin' ) ) );
eq( 'and its later writes are held to that account', $me( array_merge( $host( 'editor' ), array( 'X-SpacePress-User: ' . $named ) ) ), array( 409, 'session_changed' ) );

finish( 'abilities' );
