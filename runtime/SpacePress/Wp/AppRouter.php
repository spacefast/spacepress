<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Content\Blocks;
use SpacePress\Html;
use SpacePress\Js;
use SpacePress\JsArray;
use SpacePress\JsObject;
use SpacePress\JsUndefined;
use SpacePress\Render\Halt;
use SpacePress\Render\ImageRenderer;
use SpacePress\Render\Images;
use SpacePress\Render\Navigation;
use SpacePress\Render\Reads;
use SpacePress\Render\RoutePlan;
use SpacePress\Seam;
use SpacePress\Viewer;

/**
 * `sp/app/` on WordPress (docs/spec/rendering.md, spec.md §5): the one `template_redirect` gate
 * for the front end.
 *
 * Request flow, for GET and HEAD on the public site (wp-admin, REST, feeds, robots, login and cron
 * never reach it, so they work in every mode):
 *
 * 1. Match the path against the compiled route table (most specific first).
 * 2. Guards: outer layouts first, then the page's own rule, as the visitor. A refusal sends a signed-out
 *    visitor to the login page and answers 403 to a signed-in one.
 * 3. Render the page inside its layouts with compiled reads bound to the visitor
 *    (`Seam::asViewer`), so drafts and hidden fields never reach the HTML. `notFound()` renders
 *    `not-found.tsx` with a 404, `redirect()` redirects, and anything else thrown renders
 *    `error.tsx` with a 500 and logs the error (its details never reach the page).
 * 4. Emit the document: the layouts' head (title, description, canonical, robots), `wp_head`,
 *    the rendered body inside the router region, `wp_footer`.
 *
 * Unsafe methods on a page with handlers (`export async function POST`) and every method on a
 * `route.ts` are answered on `do_parse_request` instead, like the config's `routes`: before
 * WordPress resolves a query.
 *
 * When `sp/app/` exists, SpacePress owns the front end: a URL no route matches renders
 * `not-found.tsx` or the built-in 404. Singular posts WordPress resolves use the app layout, except
 * the installer's sample page, which is a 404 until someone edits it.
 * WordPress still handles archives and feeds.
 *
 * An anonymous visitor's render of a page without a guard is cacheable (Batcache and
 * the edge, `SpacePress\Render\Cache::policy`); everything else is `private, no-store`. Each cacheable
 * render records the rows it read, so a write purges exactly the URLs that showed it.
 */
final class AppRouter {

	private static ?self $instance = null;
	/** A classic script's loading strategies, least strict first. */
	private const STRATEGY_RANK = array(
		'async'    => 0,
		'defer'    => 1,
		'blocking' => 2,
	);
	/** @var array<string, mixed> */
	private array $app;

	public static function register( Plugin $plugin ): void {
		add_action( 'wp_ajax_spacepress_rest_nonce', array( \SpacePress\Islands::class, 'renewClientNonce' ) );
		add_action( 'wp_ajax_nopriv_spacepress_rest_nonce', array( \SpacePress\Islands::class, 'renewClientNonce' ) );
		add_action( 'wp_ajax_spacepress_client', array( \SpacePress\Islands::class, 'client_session' ) );
		add_action( 'wp_ajax_nopriv_spacepress_client', array( \SpacePress\Islands::class, 'client_session' ) );
		add_filter( 'rest_authentication_errors', array( \SpacePress\Islands::class, 'refuse_other_user' ), 120 );
		$app = $plugin->schema->app();
		if ( ! is_array( $app ) || null !== self::$instance ) {
			return;
		}
		self::$instance = new self( $plugin, $app );
		// WordPress puts a backslash before a quote in the address once plugins have loaded.
		if ( is_string( $_SERVER['REQUEST_URI'] ?? null ) ) {
			$_SERVER['REQUEST_URI'] = Address::unquoted( $_SERVER['REQUEST_URI'] ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- Only escaped further.
		}
		// First, as nothing may read the request before its rules have changed or answered it.
		RequestRules::run( $plugin, self::$instance );
		self::$instance->refuse_navigation();
		if ( isset( $app['imageRevision'] ) ) {
			Images::register();
		}
		add_filter( 'do_parse_request', array( self::$instance, 'handlers' ), 0 );
		if ( array() !== $plugin->schema->requests() ) {
			add_action( 'template_redirect', array( self::$instance, 'refuse_strays' ), PHP_INT_MIN, 0 );
			add_filter( 'the_posts', array( self::$instance, 'listed' ), PHP_INT_MAX, 2 );
			add_filter( 'redirect_canonical', array( self::$instance, 'told' ), PHP_INT_MAX );
			// The oEmbed answer for a post names its title and author.
			add_filter( 'is_post_embeddable', static fn ( mixed $open, mixed $post = null ): mixed => $open && $post instanceof \WP_Post ? ! self::$instance->closed( $post, true ) : $open, PHP_INT_MAX, 2 );
			add_filter( 'rest_request_after_callbacks', array( self::$instance, 'rest_item' ), PHP_INT_MAX, 3 );
		}
		// Let login.tsx supply wp-login.php's sign-in view.
		add_filter( 'wp_login_errors', array( self::$instance, 'login' ), PHP_INT_MAX, 2 );
		// After the frontend-mode gate (-1) and a kind URL's old-slug redirect (0).
		add_action( 'template_redirect', array( self::$instance, 'claim' ), 1 );
		add_filter( 'pre_handle_404', array( self::$instance, 'paged' ), 10, 2 );
		add_filter( 'request', array( self::$instance, 'home_search' ), 0 );
	}

	/**
	 * client/router.js asks for an address that may not be an app page. When it isn't one, the answer is
	 * empty and the browser loads the address itself. WordPress mounts the app on `plugins_loaded`, so
	 * this is before `init` and `wp_loaded`, where plugins act on a request (add to a cart, say): they
	 * see the address once.
	 */
	private function refuse_navigation(): void {
		if ( ! isset( $_SERVER['HTTP_X_SP_NAVIGATE'] ) || 'GET' !== ( $_SERVER['REQUEST_METHOD'] ?? 'GET' ) ) {
			return;
		}
		$address = $this->here( false );
		if ( null !== $address && null !== $this->templateFor( $address ) && empty( $_GET['rest_route'] ) // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Asks whose address this is.
			&& ! ( '/' === $address->path && self::wordPressHomeQuery( $address ) ) ) {
			return;
		}
		nocache_headers();
		status_header( 204 );
		exit;
	}

	/**
	 * `request`: a query name the front page declares in `search` is that page's, even when WordPress
	 * also has one (`?tag=`, `?name=`, `?page=`). Without this, WordPress looks for a post or an
	 * archive and the page never runs. One WordPress name the page doesn't declare, such as `?p=` or
	 * `?feed=`, makes the whole request WordPress's, with every name in it.
	 *
	 * @param array<string, mixed> $query_vars
	 * @return array<string, mixed>
	 */
	public function home_search( array $query_vars ): array {
		$address = $this->here( false );
		// `rest_route` can also come in a form body, which the address doesn't show.
		if ( is_admin() || isset( $query_vars['rest_route'] ) || '/' !== $address?->path || ! empty( $_GET['preview'] ) || self::wordPressHomeQuery( $address ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Reads a flag to leave WordPress previews alone.
			return $query_vars;
		}
		// WordPress adds names of its own to some of these: a post type's name also sets `post_type`.
		return array_intersect( $this->home_names(), array_keys( $_GET ) ) === array() ? $query_vars : array(); // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Compares names only.
	}

	/** @return list<string> the query names the app's front page declares, without WordPress's REST address */
	private function home_names(): array {
		$route = $this->match_path( Address::of( '/' ) )['route'] ?? null;
		return null === $route || '/' !== $route['pattern'] || null === ( $route['page'] ?? null ) ? array() : array_values( array_diff( $this->declared( $route ), array( 'rest_route' ) ) );
	}

	/**
	 * `pre_handle_404`: an item WordPress found for a page that serves its kind is found, whatever
	 * the page's own query parameters are. Core reads `?page=2` as `<!--nextpage-->` paging and
	 * calls a post without it a 404 (WP::handle_404), but on an app page it is the page's argument
	 * (`<Pagination>`'s by default), and the page renders.
	 */
	public function paged( bool $preempt, \WP_Query $query ): bool {
		if ( $preempt || ! $query->is_singular() || ! $query->post instanceof \WP_Post || ( $query->query_vars['page'] ?? '' ) === '' ) {
			return $preempt;
		}
		$address = $this->here();
		$match   = null === $address || $this->reserved( $address ) ? null : $this->match_path( $address );
		if ( null === $match || ( $match['route']['page'] ?? null ) === null || $this->kind_type( $match['route'] ) !== $query->post->post_type ) {
			return $preempt;
		}
		status_header( 200 );
		return true;
	}

	/** Whether the current render is the login view (links out use full browser navigation). */
	private bool $is_login = false;
	/** Only the document that declares a replacement feed may hide the posts feed. */
	private ?\Closure $hide_posts_feed = null;

	/** Whether the page's own icon links replaced WordPress's site icon. */
	private bool $own_icons = false;
	/** The wp_head callback that prints `metadata.scripts`' blocking classic scripts, when there are any. */
	private ?\Closure $headScripts = null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Matches the headTags property.
	/** @var list<string> the stylesheets of the route being rendered, linked by document() */
	private array $styles = array();
	/** @var list<array{file: string, type: string}> font preloads for the route being rendered */
	private array $preloads = array();
	/** This response's `Cache-Control`: private unless serve() found it shareable. */
	private string $cacheControl = 'private, no-store, max-age=0'; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Preserve the existing PHP property name.
	/** Whether `path()` unwrapped an internal Atomic Nginx static-miss URI (`/wp-content/uploads/c/...`). */
	private bool $rewritten_miss = false;

	public static function instance(): ?self {
		return self::$instance;
	}

	/** @param array<string, mixed> $app */
	private function __construct( private readonly Plugin $plugin, array $app ) {
		$this->app = $app;
	}

	// ------------------------------------------------------------------ matching

	/** This request's path below the home URL as the browser's `location.pathname` has it, without a last slash. */
	public static function current(): ?string {
		// One request can also render another page, such as a Markdown copy, under that page's own address.
		$here = self::$instance?->here();
		// In a site below a folder, the browser's path has that folder too.
		return null === $here || '' !== self::homePath() ? null : '/' . trim( $here->sent, '/' );
	}

	private function match_path( Address $address ): ?array {
		return self::match( $this->app['routes'], $address, $this->app['routeIndex'] );
	}

	/**
	 * The route for an address, with its decoded params: `:name` takes one segment,
	 * `*name` one or more, `**name` zero or more (catch-alls as lists).
	 *
	 * @return ?array{route: array<string, mixed>, params: array<string, string|list<string>>}
	 */
	public static function match( array $routes, Address $address, array $index ): ?array {
		$segments = array();
		foreach ( explode( '/', trim( $address->path, '/' ) ) as $raw ) {
			if ( '' === $raw ) {
				continue;
			}
			if ( preg_match( '/%(?![0-9A-Fa-f]{2})/', $raw ) === 1 ) {
				return null;
			}
			$decoded = rawurldecode( $raw );
			if ( '.' === $decoded || '..' === $decoded || ! mb_check_encoding( $decoded, 'UTF-8' ) ) {
				return null;
			}
			$segments[] = $decoded;
		}
		// `/a%2Fb` is one segment, which holds a slash: a value for a parameter in an app that owns its addresses
		// (`wordpressUrls: false`), as in Next.js, and never the page at /a/b. Another app doesn't expect one.
		$slash = str_contains( implode( '', $segments ), '/' );
		if ( $slash && true !== ( $index['slashes'] ?? null ) ) {
			return null;
		}
		$literal = $slash ? null : ( $index['literal'][ '/' . implode( '/', $segments ) ] ?? null );
		if ( null !== $literal ) {
			return array(
				'route'  => $routes[ $literal ],
				'params' => array(),
			);
		}
		// The compiler preserves specificity order in the dynamic list and emits pre-split
		// `dynamicSpecs` + first-segment `dynamicByPrefix` buckets so large apps match in O(1)
		// bucket lookup without per-candidate explode().
		$specs      = $index['dynamicSpecs'] ?? null;
		$by_prefix  = $index['dynamicByPrefix'] ?? null;
		$candidates = $index['dynamic'];
		if ( is_array( $by_prefix ) ) {
			$first      = $segments[0] ?? null;
			$candidates = null !== $first && isset( $by_prefix[ $first ] )
				? $by_prefix[ $first ]
				: ( $index['dynamicWildcard'] ?? $index['dynamic'] );
		}
		$seg_count = count( $segments );
		foreach ( $candidates as $candidate ) {
			$route = $routes[ $candidate ];
			if ( $slash && isset( $route['kind'] ) ) {
				continue; // An item has one address.
			}
			if ( is_array( $specs ) && isset( $specs[ $candidate ] ) ) {
				$spec     = $specs[ $candidate ];
				$catchAll = (bool) $spec['catchAll']; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase
				if ( $seg_count < (int) $spec['minSegs'] || ( ! $catchAll && count( $spec['segments'] ) !== $seg_count ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase
					continue;
				}
				$pattern = $spec['segments'];
			} else {
				$pattern  = '/' === $route['pattern'] ? array() : explode( '/', trim( (string) $route['pattern'], '/' ) );
				$last     = end( $pattern );
				$catchAll = is_string( $last ) && str_starts_with( $last, '*' ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			}
			$params = array();
			$ok     = true;
			foreach ( $pattern as $i => $part ) {
				if ( str_starts_with( $part, '**' ) || str_starts_with( $part, '*' ) ) {
					$rest = array_slice( $segments, $i );
					if ( array() === $rest && ! str_starts_with( $part, '**' ) ) {
						$ok = false;
					}
					$params[ ltrim( $part, '*' ) ] = $rest;
					break;
				}
				if ( ! array_key_exists( $i, $segments ) ) {
					$ok = false;
					break;
				}
				if ( str_starts_with( $part, ':' ) ) {
					$params[ substr( $part, 1 ) ] = $segments[ $i ];
				} elseif ( $part !== $segments[ $i ] ) {
					$ok = false;
					break;
				}
			}
			if ( $ok && ( $catchAll || count( $pattern ) === $seg_count ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				return array(
					'route'  => $route,
					'params' => $params,
				);
			}
		}
		return null;
	}

	/** WordPress's and SpacePress's own entry points (the compiler's list): never a page, never the app's 404 (spec §5). */
	private function reserved( Address $address ): bool {
		$first = strtolower( rawurldecode( explode( '/', ltrim( $address->path, '/' ), 2 )[0] ) );
		return in_array( $first, $this->app['reserved'] ?? array(), true ) || ( str_starts_with( $first, 'wp-sitemap' ) && $this->plugin->schema->wordpress_urls() );
	}

	/** The home URL's path without its trailing slash: '' at the domain root, `/blog` in a subdirectory install. */
	public static function homePath(): string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return rtrim( (string) wp_parse_url( home_url( '/' ), PHP_URL_PATH ), '/' );
	}

	/**
	 * The request as the page renders it: without the tracking tags it doesn't declare
	 * (Render\Cache::untracked), in `REQUEST_URI`, `QUERY_STRING`, `$_GET` and `$_REQUEST` too, so
	 * WordPress and the blocks that build links from the current URL see the untagged request.
	 *
	 * @param list<string> $declared the page's `search` field names
	 */
	private static function untag( Address $address, array $declared ): Address {
		$untagged = \SpacePress\Render\Cache::untracked( $address, $declared );
		if ( $untagged === $address ) {
			return $address;
		}
		Address::enter( $untagged );
		parse_str( $untagged->query, $kept );
		foreach ( array_diff_key( $_GET, $kept ) as $name => $value ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Reads only the names to drop.
			unset( $_GET[ $name ] ); // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Removes tags, reads nothing.
			if ( ( $_REQUEST[ $name ] ?? null ) === $value ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- The tag's copy, not a posted field.
				unset( $_REQUEST[ $name ] );
			}
		}
		return $untagged;
	}

	/**
	 * The query parameters a route's page declares: its `search` field names.
	 *
	 * @param array<string, mixed> $route
	 * @return list<string>
	 */
	private function declared( array $route ): array {
		return $route['plan']['search'] ?? array_keys( $this->file( $route['page'] )['search'] ?? array() );
	}

	/** The address this request is for, or null outside the home URL's folder. */
	private function here( bool $allow_unwrap = true ): ?Address {
		$this->rewritten_miss = false;
		$address              = Address::here();
		// When Atomic Nginx with `static_file_404=wordpress` falls back to PHP on a missing
		// rewritten uploads static target (`/wp-content/uploads/c/...`), unwrap back to the
		// canonical SpacePress page path for GET/HEAD requests only (never for route.ts handlers).
		$method = strtoupper( (string) ( $_SERVER['REQUEST_METHOD'] ?? 'GET' ) );
		if ( null !== $address && $allow_unwrap && ( 'GET' === $method || 'HEAD' === $method ) ) {
			$unwrapped = NginxStatic::unwrapRewrittenPath( $address->path );
			if ( null !== $unwrapped ) {
				$this->rewritten_miss = true;
				return $address->at( $unwrapped );
			}
		}
		return $address;
	}

	private function file( ?string $path ): ?array {
		$file = null === $path ? null : $this->app['files'][ $path ] ?? null;
		return null === $file ? null : $file + array( 'path' => $path );
	}

	/** The app owns its /feed subtree and explicit pages at a collection's feed addresses. */
	private static function feed_pattern( string $pattern ): bool {
		// A dynamic item page such as /news/feed/:slug must not take its own collection feed.
		return '/feed' === $pattern || str_starts_with( $pattern, '/feed/' )
			|| ( ! preg_match( '#/[:*]#', $pattern ) && array() !== Feeds::route_bases( $pattern ) );
	}

	/**
	 * Whether a page, a handler, a public file or WordPress itself answers a path. Without `$dynamic`,
	 * only what the app wrote for exactly that address.
	 */
	public function has( Address $address, bool $dynamic = true ): bool {
		if ( $this->reserved( $address ) ) {
			return $dynamic;
		}
		$found = $this->match_path( $address );
		return ( null !== $found && ( $dynamic || array() === $found['params'] ) ) || PublicFiles::serves( $this->plugin, $address );
	}

	/** Whether this request's path is a page the app wrote at a feed address (claim()). */
	public function feed_page(): bool {
		$address = $this->here();
		$match   = null === $address || $this->reserved( $address ) ? null : $this->match_path( $address );

		return null !== $match && null !== ( $match['route']['page'] ?? null ) && self::feed_pattern( (string) $match['route']['pattern'] );
	}

	/**
	 * An app route at a term's feed address, for this request or a link below the home URL.
	 * The term may be dynamic (`/tags/:slug/feed`), but a catch-all archive (`/areas/*path`)
	 * or an item template (`/news/feed/:slug`) doesn't claim a feed.
	 */
	public function term_feed_route( ?Address $address = null ): bool {
		$address ??= $this->here();
		$route     = null === $address || $this->reserved( $address ) ? null : ( $this->match_path( $address )['route'] ?? null );

		return null !== $route && 1 === preg_match( '#/feed(?:/' . Feeds::TYPES . ')?$#D', $route['pattern'] );
	}

	/**
	 * A route's layouts, root first, each with its file's spec and `path`.
	 *
	 * @param array<string, mixed> $route
	 * @return list<array<string, mixed>>
	 */
	private function layouts( array $route ): array {
		return array_map( $this->file( ... ), $route['layouts'] ?? array() );
	}

	/** Whether a layout is a root layout: `app/layout.tsx`, or one below route groups only (`app/(site)/layout.tsx`). */
	public static function rootLayout( string $path ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return preg_match( '#\Aapp/(?:\([^/]+\)/)*layout\.tsx\z#', $path ) === 1;
	}

	/** The owning page for a local link. A public file takes precedence over a dynamic route. */
	private array $linkPages = array(); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Preserve the existing PHP property name.

	private function link_page( Address $address ): ?array {
		$path = $address->path;
		if ( array_key_exists( $path, $this->linkPages ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			return $this->linkPages[ $path ]; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		}
		$route = $this->reserved( $address ) ? null : ( $this->match_path( $address )['route'] ?? null );
		if ( ( $route['page'] ?? null ) === null
			|| ( strpbrk( $route['pattern'], ':*' ) !== false && PublicFiles::serves( $this->plugin, $address ) ) ) {
			$route = null;
		}
		return $this->linkPages[ $path ] = $route; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase, Squiz.PHP.DisallowMultipleAssignments.Found -- Preserve the existing PHP property name. Keep the assignment and its test together.
	}

	/**
	 * Resolve the owning record without running page code. A matched code route or
	 * denied guard is final, even when WordPress has a Page at the same address.
	 *
	 * @return array{int, ?string}|null Post ID and optional collection.
	 */
	public function editing_record( Address $address, Viewer $viewer ): ?array {
		$route = $this->link_page( $address );
		if ( null === $route ) {
			// Only unmatched native permalinks fall through. Never use a second
			// permalink to bypass the guards on an app-owned Page.
			if ( $this->reserved( $address ) || null !== $this->match_path( $address ) || PublicFiles::serves( $this->plugin, $address ) ) {
				return null;
			}
			$id = url_to_postid( home_url( $address->path ) );
			return $id > 0 && ! metadata_exists( 'post', $id, ContentPages::META ) ? array( $id, null ) : null;
		}
		if ( ! empty( $route['prerender'] ) || ! $this->page_allowed( $route['guards'], $viewer ) ) {
			return null;
		}
		$key = $route['contentKey'] ?? null;
		// Older builds store explicit Markdown IDs only in the content map.
		if ( ! isset( $route['editing'] ) && str_ends_with( $route['page'], '.md' ) ) {
			foreach ( $this->app['content'] ?? array() as $candidate => $page ) {
				if ( $page['path'] === $route['pattern'] ) {
					$key = $candidate;
					break;
				}
			}
		}
		$owner = $route['editing'] ?? ( null !== $key ? 'page' : 'item' );
		if ( 'page' === $owner && null !== $key ) {
			$id = ContentPages::pageId( $key );
			return null === $id ? null : array( $id, null );
		}
		if ( 'tsx' === $owner && $this->can_edit_tsx( $route['id'] ) ) {
			$id = EditableTsx::post_id( $route['id'] );
			return null === $id ? null : array( $id, null );
		}
		$kind = $route['kind'] ?? null;
		if ( 'item' !== $owner || null === $kind || ! $this->plugin->schema->hasCollection( $kind['name'] ) ) {
			return null;
		}
		$spec = $this->plugin->schema->collection( $kind['name'] );
		if ( ! isset( $spec['wp']['postType'] ) || ! empty( $spec['ui']['hidden'] ) || ! empty( $spec['auth'] ) ) {
			return null;
		}
		$params = $this->match_path( $address )['params'];
		$row    = Seam::asViewer( $viewer, fn () => $this->item( $kind, $params, $address ) );
		$id     = (int) ( $row->p[ $spec['primaryKey'] ] ?? 0 );
		return $id > 0 ? array( $id, $kind['name'] ) : null;
	}

	/** A native Page may use a public page.md layout without owning that file or its URL. */
	public const PAGE_LAYOUT = '_sp_page_layout';

	/** Resolve against the active build. Removing the layout or adding a guard ends inheritance. */
	public function page_layout_key( int $post_id ): ?string {
		$key = get_post_meta( $post_id, ContentPages::META, true );
		if ( '' === $key ) {
			$key = get_post_meta( $post_id, self::PAGE_LAYOUT, true );
		}
		$path  = is_string( $key ) ? ( $this->app['content'][ $key ]['path'] ?? null ) : null;
		$route = null === $path ? null : $this->link_page( Address::of( $path ) );
		return null !== $route && empty( $route['guards'] ) && str_ends_with( $route['page'], '.md' ) ? $key : null;
	}

	/** Path of the layout source, including for a draft with no public permalink yet. */
	public function page_layout_path( int $post_id ): ?string {
		$key = $this->page_layout_key( $post_id );
		return null === $key ? null : $this->app['content'][ $key ]['path'];
	}

	/** A new top-level page needs a permalink that WordPress can serve. */
	public function allows_native_page( Address $address ): bool {
		return ! $this->reserved( $address ) && null === $this->match_path( $address )
			&& ! PublicFiles::serves( $this->plugin, $address ) && ! Feeds::owns_path( $address->path )
			&& \SpacePress\Commerce\Module::routePath( $this->plugin, $address ) === $address;
	}

	/** Compiled layout route for a native WordPress Page or singular post. */
	private function native_page_route( \WP_Post $post ): array {
		$source = $this->page_layout_path( $post->ID );
		$layout = null !== $source ? $this->link_page( Address::of( $source ) ) : ( $this->app['pageLayout'] ?? array() );
		// With no layout at all, only the page's own content decides. A layout without a plan stays private.
		$class = null === $source && ! isset( $this->app['pageLayout'] ) ? 'unknown' : ( $layout['plan']['class'] ?? 'request-private' );
		return array(
			'id'       => 'native-page:' . $post->ID,
			'pattern'  => '',
			'page'     => null,
			'handler'  => null,
			'layouts'  => $layout['layouts'] ?? array(),
			'error'    => $layout['error'] ?? null,
			'styles'   => $layout['styles'] ?? array(),
			'preloads' => $layout['preloads'] ?? array(),
			'guards'   => $layout['guards'] ?? array(),
			'plan'     => array(
				'class'      => $this->shares_native( $post ) && 'request-private' !== $class ? 'unknown' : 'request-private',
				'search'     => array(),
				'fixedPurge' => false,
			),
		);
	}

	/**
	 * Whether a shared cache may keep a native Page or post, as far as WordPress goes: it is public,
	 * has no password or read rule, and is asked for at its permalink, the address a save purges. Other
	 * post types (a Woo product's stock) change without a save.
	 */
	private function shares_native( \WP_Post $post ): bool {
		$kind = CoreAccess::collection( $post->post_type );
		if ( null !== $kind && array( 'role' => 'anyone' ) !== \SpacePress\Access::collectionRules( $this->plugin->schema->collection( $kind ) )['read'] ) {
			return false;
		}
		return in_array( $post->post_type, array( 'page', 'post' ), true ) && 'publish' === $post->post_status && '' === $post->post_password
			&& Address::here()?->sent === Address::from( (string) get_permalink( $post ) )?->sent;
	}

	/** Native pages use the same layout in an auto-draft, a published editor and a visitor request. */
	public function native_page_canvas( \WP_Post $post ): ?array {
		$viewer = CoreAccess::viewer();
		if ( null === $viewer?->user || 'page' !== $post->post_type || ! current_user_can( 'edit_post', $post->ID )
			|| metadata_exists( 'post', $post->ID, ContentPages::META ) || null !== $this->plugin->unavailable() ) {
			return null;
		}
		$route = $this->native_page_route( $post );
		if ( ! $this->page_allowed( $route['guards'], $viewer ) ) {
			return null;
		}
		$this->plugin->app();
		return array(
			'styles' => $this->canvas_styles( $route ),
			'layout' => $this->canvas_layout( $route, array(), $viewer ),
		);
	}

	/** Compiled styles for the editor canvas, after the caller has resolved the editable record. */
	public function editing_styles( Address $address, ?int $post_id = null ): array {
		$route = $this->link_page( $address );
		if ( null === $route ) {
			$post  = get_post( $post_id ?? url_to_postid( home_url( $address->path ) ) );
			$route = $post instanceof \WP_Post ? $this->native_page_route( $post ) : array();
		}
		return $this->canvas_styles( $route );
	}

	private function canvas_styles( array $route ): array {
		// The editor can insert a block absent from the current page.
		$files = array_unique( array_merge( $route['styles'] ?? array(), Blocks::styles( $this->plugin->schema->contentBlocks() ) ) );
		$urls  = array();
		foreach ( $files as $file ) {
			$urls[] = str_starts_with( $file, '/' )
				? ( PublicFiles::url( $this->plugin, $file ) ?? home_url( $file ) )
				: \SpacePress\Assets::url( $file );
		}
		return $urls;
	}

	/** A query at the home path can ask WordPress for a post, an archive or an endpoint. */
	public static function wordPressHomeQuery( Address $address ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		global $wp;
		if ( '' === $address->query ) {
			return false;
		}
		parse_str( $address->query, $vars );
		if ( null !== self::$instance && ! self::$instance->plugin->schema->wordpress_urls() ) {
			return array_key_exists( 'rest_route', $vars );
		}
		return array_diff( array_intersect( array_keys( $vars ), $wp->public_query_vars ?? get_class_vars( \WP::class )['public_query_vars'] ), self::$instance?->home_names() ?? array() ) !== array();
	}

	/** Only a destination the app owns and whose policy always requires a session can skip the guest redirect. */
	public function linkRequiresLogin( Address $address ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$route = $this->link_page( $address );
		return ! empty( $route['loginRequired'] ) && ! $this->root_kind( $route );
	}

	/**
	 * `document` when an app page serves the address, or null when no app page serves it.
	 */
	public function templateFor( Address $address ): ?string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$route = $this->link_page( $address );
		// A kind served at the site root (`/:path`) answers only its own items, and claim() leaves
		// every other path to WordPress: which one a path is, only that request knows.
		return null === $route || $this->root_kind( $route ) ? null : 'document';
	}

	/** wp-login.php uses full browser navigation when leaving the login screen. */
	public function linkTemplateFor( Address $address ): ?string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return $this->is_login ? null : $this->templateFor( $address );
	}

	// ------------------------------------------------------------------ HTTP handlers

	/** `route.ts` (every method) and a page's own handlers (methods other than GET/HEAD). */
	public function handlers( bool $parse ): bool {
		if ( ! $parse ) {
			return $parse;
		}
		// WordPress reads the REST query var from the URL or form body when it parses the request.
		// Leave it to WordPress to validate the route and run its permission checks.
		if ( ! empty( $_GET['rest_route'] ) || ! empty( $_POST['rest_route'] ) ) {
			return $parse;
		}
		$address = $this->here( false );
		if ( isset( $this->app['imageRevision'] ) && null !== $address && str_starts_with( $address->path, '/__sp/og/' ) ) {
			$this->image( $address->sent );
		}
		// A root catch-all never answers WordPress's, SpacePress's or the host's own paths (the host's
		// `/__spacefast/connectors/*` and `/__spacefast/client.js` among them), as `claim()` doesn't.
		if ( null === $address || $this->reserved( $address ) ) {
			return $parse;
		}
		$path   = $address->sent;
		$method = strtoupper( (string) ( $_SERVER['REQUEST_METHOD'] ?? 'GET' ) );
		$match  = $this->match_path( $address );
		if ( null === $match ) {
			return $parse;
		}
		$route   = $match['route'];
		$file    = $this->file( $route['handler'] ?? $route['page'] ?? null );
		$methods = $file['methods'] ?? array();
		$page    = ( $route['page'] ?? null ) !== null;
		$lookup  = 'HEAD' === $method ? 'GET' : $method;
		if ( $page && ( 'GET' === $lookup ) ) {
			return $parse;
		}
		if ( ! isset( $methods[ $lookup ] ) ) {
			// A page at the site root's catch-all serves its kind's items only; a form posting
			// back to a WordPress Page there is WordPress's.
			if ( $page && ( 'POST' !== $method || $this->root_kind( $route ) ) ) {
				return $parse;
			}
			$this->emit(
				405,
				array(
					'Content-Type' => 'application/problem+json',
					'Allow'        => implode( ', ', array_keys( $methods + ( $page ? array( 'GET' => true ) : array() ) ) ),
				),
				(string) Js::jsonStringify( \SpacePress\App::problem( new \SpacePress\HttpError( 405, 'method_not_allowed', "$method is not allowed on $path" ) ) )
			);
		}
		if ( $this->plugin->unavailable() !== null ) {
			$this->emit(
				503,
				array(
					'Content-Type' => 'application/problem+json',
					'Retry-After'  => '5',
				),
				(string) Js::jsonStringify(
					array(
						'type'   => 'about:blank',
						'title'  => 'Service unavailable',
						'status' => 503,
						'code'   => 'unavailable',
						'detail' => Plugin::UNAVAILABLE,
					)
				)
			);
		}
		$headers = Facade::headers();
		if ( isset( $headers['if-range'] ) ) {
			$headers['if-range'] = wp_unslash( $headers['if-range'] );
		}
		try {
			$user = RouteRequest::caller( $method, $headers );
		} catch ( \SpacePress\HttpError $error ) {
			$problem = \SpacePress\App::problem( $error );
			$this->emit( $problem['status'], array( 'Content-Type' => 'application/problem+json' ), (string) Js::jsonStringify( $problem ) );
		}
		$params = array_map( static fn ( $v ) => is_array( $v ) ? implode( '/', $v ) : $v, $match['params'] );
		// The file's own `access` rule, or its `signature` (verified over the raw body; the
		// handler then runs as the system, spec §3).
		$spec  = array(
			'handler'   => $methods[ $lookup ],
			'access'    => $file['handlerGuard'] ?? array( 'allow' => false ),
			'signature' => $file['signature'] ?? null,
		);
		$query = RouteRequest::query( $address->query );
		$url   = RouteRequest::url( (string) ( $_SERVER['HTTP_HOST'] ?? ( wp_parse_url( home_url( '/' ), PHP_URL_HOST ) ?? '' ) ), $address->uri() );
		// An unsigned handler reads as its caller, like a page; a signed webhook runs as the
		// system (spec §3), so its reads are trusted.
		$viewer                = null !== $spec['signature'] ? null : new Viewer( $user );
		[$status, $out, $body] = Seam::asViewer(
			$viewer,
			fn (): array => $this->plugin->app()->serveRoute(
				array(
					'name'   => (string) $route['id'],
					'route'  => $spec,
					'params' => $params,
				),
				$method,
				$path,
				$query,
				(string) file_get_contents( 'php://input' ),
				isset( $headers['if-range'] ) ? array( 'if-range' => $headers['if-range'] ) + RequestRules::seen() : RequestRules::seen(),
				$user,
				$url,
			)
		);
		$this->emit( $status, $out, $body );
	}

	// ------------------------------------------------------------------ pages

	/** Whether an app page serves this request, whatever WordPress's query found: not a feed, an embed or a trackback of it. */
	public function owns_request(): bool {
		$address = is_feed() || is_embed() || is_trackback() ? null : $this->here();

		return null !== $address && ! $this->reserved( $address ) && $this->owns( $this->match_path( \SpacePress\Commerce\Module::routePath( $this->plugin, $address ) ) );
	}

	/**
	 * Whether the page of a matched route serves the query. The one at `/` is the front page's alone,
	 * and one for a kind at the site root is for that kind's items.
	 *
	 * @param ?array{route: array<string, mixed>, params: array<string, string|list<string>>} $matched
	 */
	private function owns( ?array $matched ): bool {
		return null !== ( $matched['route']['page'] ?? null )
			&& ( '/' !== $matched['route']['pattern'] || is_front_page() || is_home() )
			&& ( ! $this->root_kind( $matched['route'] ) || $this->root_item_queried( $matched['route'] ) );
	}

	/**
	 * Whether WordPress shows something of its own whose address the rules keep this visitor from. `/PLAN/`,
	 * `/?pagename=plan` and `/?p=7` find the post at `/plan/`, and the rules decided about what was asked.
	 */
	private function strays(): bool {
		// An app page answers GET and HEAD alone ({@see claim()}). WordPress shows what it found for any other method.
		if ( array() === $this->plugin->schema->requests() || ( in_array( $_SERVER['REQUEST_METHOD'] ?? 'GET', array( 'GET', 'HEAD' ), true ) && $this->owns_request() ) ) {
			return false;
		}
		$found = get_queried_object();
		$url   = match ( true ) {
			$found instanceof \WP_Post => get_permalink( $found ),
			$found instanceof \WP_Term => get_term_link( $found ),
			$found instanceof \WP_User => get_author_posts_url( $found->ID ),
			$found instanceof \WP_Post_Type => get_post_type_archive_link( $found->name ),
			default => null,
		};
		$own = is_string( $url ) ? Address::from( $url ) : null;
		return null !== $own && RequestRules::strays( $this->plugin, $this, $own );
	}

	/** Whether the rules keep a visitor from a post's address, and WordPress doesn't let them edit it. */
	private function closed( \WP_Post $post, bool $plain ): bool {
		$address = in_array( $post->post_type, get_post_types( array( 'publicly_queryable' => true ) ), true ) || 'page' === $post->post_type
			? Address::from( (string) get_permalink( $post ) ) : null;
		return null !== $address && RequestRules::hides( $this->plugin, $this, $address, $plain ) && ! current_user_can( 'edit_post', $post->ID );
	}

	/**
	 * `the_posts`: WordPress's own lists (search, archives, feeds and REST) leave out what the rules keep from a visitor
	 * without cookies. A page of the app's that makes a list itself decides who sees that.
	 */
	public function listed( mixed $posts, mixed $query = null ): mixed {
		$rest = defined( 'REST_REQUEST' ) && REST_REQUEST && str_starts_with( (string) ( $GLOBALS['wp']->query_vars['rest_route'] ?? '' ), '/wp/' );
		if ( ! is_array( $posts ) || ! $query instanceof \WP_Query || is_admin() || ! ( $rest || ( $query->is_main_query() && ! $query->is_singular() ) ) ) {
			return $posts;
		}
		return array_values( array_filter( $posts, fn ( mixed $post ): bool => ! $post instanceof \WP_Post || ! $this->closed( $post, true ) ) );
	}

	/** `redirect_canonical`: `/?p=7` must not name an address that the rules keep from this visitor. */
	public function told( mixed $url ): mixed {
		$address = is_string( $url ) ? Address::from( $url ) : null;
		return null !== $address && RequestRules::hides( $this->plugin, $this, $address, false ) ? false : $url;
	}

	/** `rest_request_after_callbacks`: one post in core's REST API is as open as its address. */
	public function rest_item( mixed $response, mixed $handler, mixed $request ): mixed {
		$check = is_array( $handler ) ? $handler['permission_callback'] ?? null : null;
		$id    = $request instanceof \WP_REST_Request ? absint( $request->get_url_params()['id'] ?? 0 ) : 0;
		$post  = $id > 0 && is_array( $check ) && ( $check[0] ?? null ) instanceof \WP_REST_Posts_Controller ? get_post( $id ) : null;
		return $post instanceof \WP_Post && ! is_wp_error( $response ) && $this->closed( $post, false )
			? new \WP_Error( 'rest_post_invalid_id', __( 'Invalid post ID.' ), array( 'status' => 404 ) ) : $response;
	}

	/** `template_redirect`, first: WordPress would redirect to the address, or print the feed, before {@see claim()}. */
	public function refuse_strays(): void {
		if ( ! is_admin() && $this->strays() ) {
			$this->notFound();
		}
	}

	public function claim(): void {
		if ( is_admin() || wp_doing_ajax() || ( defined( 'REST_REQUEST' ) && REST_REQUEST ) || ! in_array( $_SERVER['REQUEST_METHOD'] ?? 'GET', array( 'GET', 'HEAD' ), true ) ) {
			return;
		}
		if ( is_embed() ) {
			// WordPress prints a post's title and excerpt here, outside the layouts.
			$post = get_queried_object();
			if ( $post instanceof \WP_Post && ( null === CoreAccess::viewer() || MarkdownTwins::guarded( Address::from( (string) get_permalink( $post ) ), $post ) ) ) {
				$this->notFound();
			}
			return;
		}
		if ( is_robots() || is_trackback() || is_favicon() ) {
			return;
		}
		$address = $this->here();
		if ( null === $address || $this->reserved( $address ) ) {
			return;
		}
		$path  = $address->path;
		$match = $this->match_path( \SpacePress\Commerce\Module::routePath( $this->plugin, $address ) );
		$page  = null === $match ? null : ( $match['route']['page'] ?? null );
		if ( is_feed() ) {
			// Leave WordPress feeds (including `/?feed=rss2` and per-item feeds) alone unless the app
			// explicitly defines a page at the feed address.
			if ( null === $page || ! self::feed_pattern( (string) $match['route']['pattern'] ) ) {
				return;
			}
			global $wp_query;
			if ( $wp_query instanceof \WP_Query ) {
				$wp_query->is_feed = false;
			}
		}
		// WordPress resolved a native Page or singular post without a matching `sp/app/` route:
		// wrap its content in the app's React layout (`_sp_page_layout` or `pageLayout`).
		// Listings has taken out a post the visitor may not read.
		if ( is_singular() && ! is_404() && ! $this->owns( $match ) ) {
			$post = get_queried_object();
			if ( $post instanceof \WP_Post ) {
				if ( 'publish' === $post->post_status && ( Editing::untouched_starter_page( $post )
					|| ( ! $this->plugin->schema->wordpress_urls() && ( 'attachment' === $post->post_type || Editing::untouched_starter_post( $post ) ) ) ) ) {
					$this->notFound();
				}
				if ( null !== $this->plugin->unavailable() ) {
					$this->document( 503, array( 'title' => get_bloginfo( 'name' ) ), '<p>' . esc_html__( 'This page is temporarily unavailable.' ) . '</p>' );
				}
				$viewer = CoreAccess::viewer();
				if ( null === $viewer ) {
					$this->notFound();
				}
				// Core normally canonicalizes these requests later on template_redirect.
				$moved = redirect_canonical( null, false );
				$this->serve( $this->native_page_route( $post ), array(), $viewer, 200, is_string( $moved ) ? $moved : null, $post );
			}
		}
		if ( null === $page ) {
			// A site layout with no front page should not expose WordPress's starter posts.
			if ( '/' === $path && is_home() && ! $GLOBALS['wp_query']->is_posts_page && isset( $this->app['pageLayout'] ) ) {
				$this->notFound();
			}
			if ( is_404() ) {
				$this->notFound( $this->shareable_unrouted_miss( $address ) );
			}
			return;
		}
		// The root route is the front page only: `/` also carries `?p=`, `?s=` and other queries
		// WordPress resolves itself.
		if ( '/' === $match['route']['pattern'] && ! ( is_front_page() || is_home() ) ) {
			return;
		}
		// A page serving a kind at the site root (`url: "/:path"`) takes a path only when it names
		// one of that kind's items: any other path is WordPress's (a Page, a post, an archive),
		// or the app's 404 when WordPress has nothing there either.
		if ( $this->root_kind( $match['route'] ) && ! $this->root_item_queried( $match['route'] ) ) {
			if ( is_404() ) {
				$this->notFound();
			}
			return;
		}
		// One address per page (#462): the spelling the permalink structure gives, as WordPress's
		// redirect_canonical() gives a post's. That function runs later on template_redirect (10)
		// than this, so it never sees a page the router serves. serve() redirects only a page that
		// would render: a hidden item, a draft page.md or notFound() is a 404 at either spelling, so
		// the redirect never tells a visitor something exists. A prerender (the prebuild,
		// `spacepress export`) asks for the path as the build lists it and gets the page.
		// A request carrying a form's result (`?_flash=`) is answered where it is: the page reads the
		// result once, and that render is private and never recorded. Forms come back to the one
		// address anyway (Forms::redirect).
		$moved = null;
		if ( $this->canonical( $address ) !== $address->sent && ! \SpacePress\Render\Prebuilt::prerendering() && ! \SpacePress\Render\Forms::marked() ) {
			$moved = home_url( $this->canonical( $address ) ) . ( '' !== $address->query ? '?' . $address->query : '' );
		}
		// A static route's code Page ({@see RoutePages}) is the queried object while it renders,
		// as WordPress's own page template would have it: menus, SEO plugins and `the_ID()` see it.
		$id = RoutePages::instance()?->pages()[ (string) $match['route']['id'] ] ?? null;
		if ( null === $id && $this->plugin->schema->commerce() !== null ) {
			$id = ContentPages::pageId( (string) $match['route']['id'] );
		}
		if ( null !== $id ) {
			self::query( get_post( $id ) );
		}
		if ( $this->plugin->unavailable() !== null ) {
			$this->document( 503, array( 'title' => get_bloginfo( 'name' ) ), '<p>' . esc_html__( 'This page is temporarily unavailable.' ) . '</p>' );
		}
		// A prerender (SpacePress\Render\Prebuilt) is a signed-out visitor's render, whatever came with it.
		$viewer = \SpacePress\Render\Prebuilt::prerendering() ? new Viewer( null ) : CoreAccess::viewer();
		if ( null === $viewer ) {
			$this->notFound();
		}
		$this->serve( $match['route'], $match['params'], $viewer, 200, $moved );
	}

	/**
	 * A redirect to a URL a `sp/app/` page serves, for this visitor (KindUrls' old-slug and wrong-path
	 * redirects): sent only when the page renders for them there, guards, read rules, unpublished
	 * parents and notFound() included, since a redirect says the page exists. Null when no page serves
	 * the URL, so the caller decides; true when the page does and the visitor isn't sent (the request
	 * goes on, and the router answers it).
	 */
	public function moveTo( string $url ): ?bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$address = Address::from( $url );
		$match   = null === $address || $this->reserved( $address ) ? null : $this->match_path( $address );
		if ( null === $match || ( $match['route']['page'] ?? null ) === null ) {
			return null;
		}
		// A form's result is read once, by the page it came back to: never by a probe.
		$viewer = \SpacePress\Render\Forms::marked() ? null : CoreAccess::viewer();
		if ( null !== $viewer && $this->renders( $match['route'], $match['params'], $address, $viewer ) ) {
			// Old-slug redirects always depend on DB slug history, which Purges does not track.
			self::send_filtered_redirect( $url, 301, true, false );
			exit;
		}
		return true;
	}

	/**
	 * Whether a page renders for $viewer at $address: its guards admit
	 * them, the item a kind route names is theirs to read, and nothing in the render calls notFound()
	 * or fails. What it rendered is dropped.
	 *
	 * @param array<string, string|list<string>> $params
	 */
	private function renders( array $route, array $params, Address $address, Viewer $viewer ): bool {
		if ( ! $this->page_allowed( $route['guards'], $viewer ) || RequestRules::hides( $this->plugin, $this, $address, false ) ) {
			return false;
		}
		try {
			return RequestRules::within( $this->plugin, $this, $address, false, fn (): bool => Reads::during( fn (): bool => null !== $this->page_head( $route, $params, $address, $viewer ) ) );
		} catch ( Halt $halt ) {
			return null !== $halt->location;
		} catch ( \Throwable ) {
			return false;
		}
	}


	/** Resolve missing records, notFound() and redirects through the same page code a visitor runs. */
	private function page_head( array $route, array $params, Address $address, Viewer $viewer ): ?array {
		$this->plugin->app();
		$page  = $this->file( $route['page'] );
		$props = self::page_props( $params, $viewer );
		if ( isset( $page['search'] ) ) {
			$props->p['search'] = $this->search( $page['search'] );
		}
		self::with_kept( $page, $props, $address );
		if ( isset( $route['kind'] ) && $this->root_kind( $route )
			&& null === Seam::asViewer( $viewer, fn () => $this->item( $route['kind'], $params, $address ) ) ) {
			return null;
		}
		$layouts = $this->layouts( $route );
		[$head]  = Seam::asViewer( $viewer, fn (): array => \SpacePress\Render\CollectionLoop::within( $route['kind'] ?? null, $params, fn (): array => $this->render( $page, $layouts, $props ), $props->p['search'] ?? null, $page['search'] ?? array() ) );
		return $head;
	}

	/** Gives a page that keeps an answer (`Render\Revalidate`) that answer, before any of its code runs. */
	private static function with_kept( ?array $page, JsObject $props, Address $address, bool $visit = false ): void {
		if ( isset( $page['kept'] ) ) {
			$input            = new JsObject( array( 'params' => $props->p['params'] ) );
			$props->p['kept'] = \SpacePress\Render\Revalidate::answer( $page['kept'], $input, $address->path, $visit );
		}
	}

	/**
	 * The page at an address that keeps an answer: its functions, what they get, and
	 * whether a signed-out visitor may open it. Runs none of the app's code itself.
	 *
	 * @return ?array{array{until: string, load: string}, JsObject, \Closure(): bool}
	 */
	public function kept_page( Address $address ): ?array {
		$match = $this->reserved( $address ) ? null : $this->match_path( $address );
		$page  = $this->file( $match['route']['page'] ?? null );
		if ( ! isset( $page['kept'] ) ) {
			return null;
		}
		$viewer = new Viewer( null );
		return array(
			$page['kept'],
			new JsObject( array( 'params' => self::page_props( $match['params'], $viewer )->p['params'] ) ),
			fn (): bool => $this->page_allowed( $match['route']['guards'], $viewer ),
		);
	}

	private static function page_props( array $params, Viewer $viewer ): JsObject {
		return new JsObject(
			array(
				'params' => new JsObject( array_map( static fn ( $v ) => is_array( $v ) ? new JsArray( $v ) : $v, $params ) ),
				'user'   => self::user_prop( $viewer ),
			)
		);
	}

	/** Managed cards have a separate, extensionless address. They never inherit a viewer's privileges. */
	private function image( string $path ): never {
		$source  = Images::source( $path );
		$address = null === $source ? null : Address::of( $source );
		$match   = null === $address ? null : $this->twin_route( $address );
		$route   = $match['route'] ?? null;
		if ( ! isset( $route['image'] ) || null === $this->link_page( $address ) || 'request-private' === ( $route['plan']['class'] ?? null ) ) {
			self::private_response();
			status_header( 404 );
			exit;
		}
		MarkdownTwins::anonymous();
		$viewer = new Viewer( null );
		$params = $match['params'];
		$base     = self::homePath();
		$page     = self::address( $source );
		$fonts    = ImageAssets::fonts( $this->plugin );
		$ttl      = isset( $route['imageMaxAge'] ) ? (int) $route['imageMaxAge'] : DAY_IN_SECONDS;
		$revision = ! empty( $route['uncachedImage'] ) ? '' : $this->plugin->buildHash() . ImageAssets::fonts_revision( $fonts );
		Images::serve(
			$base . $path,
			$base . $page,
			$revision,
			function () use ( $route, $params, $address, $viewer ): bool {
				if ( isset( $route['contentKey'] ) ) {
					$id   = ContentPages::pageId( $route['contentKey'] );
					$post = null === $id ? null : get_post( $id );
					if ( ! $post instanceof \WP_Post || 'publish' !== $post->post_status || '' !== $post->post_password ) {
						return false;
					}
				}
				if ( ! isset( $route['kind'] ) ) {
					return true;
				}
				$this->plugin->app();
				$item = Seam::asViewer( $viewer, fn () => $this->item( $route['kind'], $params, $address ) );
				if ( null === $item ) {
					return false;
				}
				$spec = $this->plugin->schema->collection( $route['kind']['name'] );
				if ( isset( $spec['wp']['postType'] ) && ! isset( $spec['taxonomy'] ) ) {
					$post = get_post( (int) ( $item->p[ $spec['primaryKey'] ] ?? 0 ) );
					return $post instanceof \WP_Post && '' === $post->post_password && KindUrls::published( $post );
				}
				return true;
			},
			function () use ( $route, $page, $params, $address, $viewer, $fonts ): ?array {
				$head = RequestRules::within( $this->plugin, $this, $address, true, fn (): ?array => $this->page_head( $route, $params, $address, $viewer ) );
				if ( null === $head ) {
					return null;
				}
				$props             = self::page_props( $params, $viewer );
				$props->p['path']  = $page;
				$props->p['style'] = Js::jsonParse( json_encode( $this->app['imageStyle'], JSON_THROW_ON_ERROR ) );
				$props->p['meta']  = new JsObject(
					array(
						'title'       => $head['title'],
						'description' => $head['description'] ?? '',
						'logo'        => SiteMeta::url( 'logo' ) ?? '',
					)
				);
				$name              = $this->file( $route['image'] )['component'];
				\SpacePress\App::ensureFunction( $name );
				$fn   = '\\SpacePressApp\\' . $name;
				$html = Seam::asViewer( $viewer, static fn (): string => Html::component( $fn( ... ), $props )->html() );
				return ImageAssets::spec( $this->plugin, $html, $fonts );
			},
			$ttl
		);
	}

	/**
	 * The one spelling of a path below the home URL that a `sp/app/` page answers at ({@see address()}).
	 * A path no page serves (a `route.ts`, WordPress's own, a public file) keeps its spelling.
	 */
	public function canonical( Address $address ): string {
		return $this->link_page( $address ) === null ? $address->sent : self::address( $address->sent );
	}

	/**
	 * A page's path below the home URL as WordPress spells a permalink: with a trailing slash when the
	 * permalink structure has one (`user_trailingslashit`; SpacePress's is Hardening::PERMALINKS, which
	 * is what a request answered before WordPress sets up its rewrites, a prebuilt file, goes by). The
	 * front page and a `.md` twin keep their spelling; callers pass page paths only ({@see canonical()}).
	 */
	public static function address( string $path ): string {
		if ( '' === $path || '/' === $path || str_ends_with( $path, '.md' ) ) {
			return '' === $path ? '/' : $path;
		}
		$path = rtrim( $path, '/' );
		// The rule that adds a slash takes it off an address that looks like a file's (`/v1.0`).
		if ( RequestRules::keeps_dots() && str_contains( basename( $path ), '.' ) ) {
			return $path;
		}
		if ( ! isset( $GLOBALS['wp_rewrite'] ) ) {
			return str_ends_with( Hardening::structure(), '/' ) ? $path . '/' : $path;
		}
		return user_trailingslashit( $path );
	}

	/** @param array<string, mixed> $route whether the route serves a kind whose url is the site root, `/:path` */
	private function root_kind( array $route ): bool {
		$name = $route['kind']['name'] ?? null;
		return is_string( $name ) && ( $this->plugin->schema->collection( $name )['url'] ?? null ) === '/:path';
	}

	/** @param array<string, mixed> $route whether WordPress resolved this request to an item of the root kind the route serves */
	private function root_item_queried( array $route ): bool {
		$post = get_queried_object();
		return is_singular() && $post instanceof \WP_Post && $post->post_type === $this->kind_type( $route );
	}

	/** @param array<string, mixed> $route the post type of the kind the route serves */
	private function kind_type( array $route ): ?string {
		$name = $route['kind']['name'] ?? null;
		return is_string( $name ) ? ( $this->plugin->schema->collection( $name )['wp']['postType'] ?? null ) : null;
	}

	/** The main query as WordPress sets it for a singular Page: `is_page()`, `get_queried_object()`, `$post`. */
	private static function query( ?\WP_Post $post ): void {
		if ( ! $post instanceof \WP_Post || 'page' !== $post->post_type ) {
			return;
		}
		$query        = new \WP_Query();
		$query->query = array( 'page_id' => $post->ID ) + array_intersect_key( $GLOBALS['wp']->query_vars ?? array(), array_flip( array( 'order-received', 'order-pay' ) ) );
		// The posts are already loaded, so set the defaults that get_posts() would supply.
		$query->query_vars        = $query->fill_query_vars(
			$query->query + array(
				'fields'                 => 'all',
				'cache_results'          => true,
				'update_post_term_cache' => true,
				'update_post_meta_cache' => true,
			)
		);
		$query->queried_object    = $post;
		$query->queried_object_id = $post->ID;
		$query->posts             = array( $post );
		$query->post              = $post;
		$query->post_count        = 1;
		$query->found_posts       = 1;
		$query->max_num_pages     = 1;
		$query->is_page           = true;
		$query->is_singular       = true;
		$query->is_home           = false;
		$GLOBALS['wp_query']      = $query;
		$GLOBALS['wp_the_query']  = $query;
		$GLOBALS['post']          = $post;
		$query->setup_postdata( $post );
	}

	/**
	 * @param ?array<string, mixed> $from The page that turned out to have nothing to show.
	 * @param ?array{title:string,description:string} $matched_head Its completed Next.js metadata for the browser.
	 */
	private function notFound( bool $sharedItemMiss = false, ?array $from = null, ?array $matched_head = null ): never { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP variable name.
		global $wp_query;
		$wp_query->set_404();
		$route  = $this->app['notFound'] ?? null;
		// Next.js keeps the layout of the page's outermost route group around its 404 page.
		foreach ( $from['layouts'] ?? array() as $layout ) {
			$route = $this->app['notFoundIn'][ $layout ] ?? $route;
		}
		$viewer = CoreAccess::viewer() ?? new Viewer( null );
		if ( ! is_array( $route ) ) {
			if ( $sharedItemMiss ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				$this->cacheControl = \SpacePress\Render\Cache::not_found_policy( // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
					! $this->rewritten_miss && null === $viewer->user && RoutePlan::requestAllowsSharing( $this->plugin )
						&& ! \SpacePress\Render\Cache::visitorPrivate()
						&& \SpacePress\Render\Cache::shareable( Address::here(), array() ),
					false
				);
			}
			$body = '<h1>' . esc_html__( 'Page not found' ) . '</h1>';
			$head = array( 'title' => __( 'Page not found' ) );
			$pl   = $this->app['pageLayout'] ?? null;
			if ( is_array( $pl ) && array() === ( $pl['guards'] ?? array() ) && null === $this->plugin->unavailable() ) {
				try {
					$this->plugin->app();
					$layouts        = $this->layouts( $pl );
					$props          = self::page_props( array(), $viewer );
					$this->styles   = $pl['styles'] ?? array();
					$this->preloads = $pl['preloads'] ?? array();
					$wrapped        = Seam::asViewer( $viewer, fn () => Html::child( $this->wrap_layouts( Html::raw( $body ), $layouts, $props ) ) );
					$body           = $wrapped;
				} catch ( \Throwable ) {
					$this->styles   = array();
					$this->preloads = array();
				}
			}
			$this->document( 404, $head, $body );
		}
		$this->serve( $route, array(), $viewer, 404, null, null, $sharedItemMiss, $matched_head ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
	}

	/**
	 * A page the app serves at an address WordPress's own query found nothing at (a route with
	 * parameters that names no kind item, such as `staticParams`): not WordPress's 404, so neither
	 * its title nor `error404`. A kind URL never needs this: its rewrite rule resolves the item, so
	 * WordPress found it (KindUrls::request, paged()).
	 */
	private static function found(): void {
		global $wp_query;
		if ( $wp_query instanceof \WP_Query && $wp_query->is_404() ) {
			$wp_query->is_404 = false;
			status_header( 200 );
			if ( ! headers_sent() ) {
				header_remove( 'Expires' );
			}
		}
	}

	/**
	 * wp-login.php's sign-in view (`action=login`, the default, and `checkemail`), rendered by
	 * `login.tsx` inside the root layout. `wp_login_errors` is the last thing wp-login.php does
	 * before printing its own page: the sign-in has already run (`wp_signon`, so `authenticate`,
	 * Identity's limits and Two Factor's second step are behind us), and what is left is markup.
	 * The form posts back to wp-login.php. Anything this can't render (an interim sign-in inside
	 * wp-admin, the Customizer's, a render error) falls through to WordPress's own page.
	 *
	 * Other actions (lost password, reset, register, logout, Two Factor's screens) keep
	 * WordPress's own pages (docs/decisions/2026-11-15-one-sign-in-page.md).
	 */
	public function login( mixed $errors, mixed $redirectTo = '' ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		global $action;
		if ( ! $errors instanceof \WP_Error || ! in_array( $action ?? 'login', array( 'login', 'checkemail' ), true )
			|| isset( $_REQUEST['interim-login'] ) || isset( $_REQUEST['customize-login'] ) || headers_sent()
			|| $this->plugin->unavailable() !== null ) {
			return $errors;
		}
		$route = $this->app['login'] ?? null;
		// Without login.tsx, WordPress's own sign-in page renders.
		if ( ! is_array( $route ) ) {
			return $errors;
		}
		$login = '';
		if ( isset( $_POST['log'] ) && is_string( $_POST['log'] ) && in_array( $errors->get_error_code(), array( 'incorrect_password', 'empty_password' ), true ) ) {
			$login = wp_unslash( $_POST['log'] );
		}
		// Everything that can fail (the app's boot, Identity's storage behind the viewer, the
		// render) falls back to WordPress's own page: nobody is ever locked out of signing in.
		try {
			$this->plugin->app();
			\SpacePress\Render\LoginView::capture( $errors, is_string( $redirectTo ) ? $redirectTo : '', $login ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			$viewer         = CoreAccess::viewer() ?? new Viewer( null );
			$this->is_login = true;
			$page           = $this->file( $route['page'] );
			// The root layouts wrap the page; their `guard` doesn't apply to the page that signs people in.
			$layouts       = $this->layouts( $route );
			[$head, $body] = Seam::asViewer( $viewer, fn (): array => $this->render( $page, $layouts, \SpacePress\Render\LoginView::props() ) );
		} catch ( Halt $halt ) {
			if ( null === $halt->location ) {
				return $errors;
			}
			wp_redirect( str_starts_with( $halt->location, '/' ) && ! str_starts_with( $halt->location, '//' ) ? home_url( self::href( $halt->location ) ) : $halt->location, $halt->status );
			exit;
		} catch ( \Throwable $error ) {
			error_log( 'SpacePress login.tsx failed, WordPress\'s sign-in page shown instead: ' . $error::class . ': ' . $error->getMessage() );
			return $errors;
		}
		// What wp-login.php does after the filter: a reauth drops the old cookies, and the
		// password-reset cookie is cleared once it has named the login.
		if ( ! empty( $_REQUEST['reauth'] ) ) {
			wp_clear_auth_cookie();
		}
		$reset = 'wp-resetpass-' . COOKIEHASH;
		if ( isset( $_COOKIE[ $reset ] ) && is_string( $_COOKIE[ $reset ] ) ) {
			[$path] = explode( '?', wp_unslash( (string) ( $_SERVER['REQUEST_URI'] ?? '' ) ) );
			setcookie( $reset, ' ', time() - YEAR_IN_SECONDS, $path, COOKIE_DOMAIN, is_ssl(), true );
		}
		$this->styles   = is_array( $route ) ? ( $route['styles'] ?? array() ) : array();
		$this->preloads = is_array( $route ) ? ( $route['preloads'] ?? array() ) : array();
		// What plugins load for the sign-in form's own fields (a captcha, Two Factor's scripts), as
		// login_header() fires it.
		do_action( 'login_enqueue_scripts' );
		// And what they print in the page's head and foot (a captcha's script, an anti-bot check):
		// the app's document has `wp_head` and `wp_footer` where wp-login.php has these.
		// Core's own callbacks on them print what wp_head and wp_footer already print here.
		foreach ( array(
			'wp_robots'             => 1,
			'wp_resource_hints'     => 8,
			'wp_print_head_scripts' => 9,
			'print_admin_styles'    => 9,
			'wp_site_icon'          => 99,
		) as $core => $priority ) {
			remove_action( 'login_head', $core, $priority );
		}
		remove_action( 'login_footer', 'wp_print_footer_scripts', 20 );
		remove_action( 'login_footer', 'wp_prefetch_admin_assets', 21 );
		add_action( 'wp_head', static fn () => do_action( 'login_head' ), 99 );
		add_action( 'wp_footer', static fn () => do_action( 'login_footer' ), 1 );
		// Sign-in pages are never indexed (wp_robots_sensitive_page) and never shared.
		$head['robots'] = array(
			'index'  => false,
			'follow' => false,
		);
		add_filter( 'wp_robots', 'wp_robots_sensitive_page' );
		add_action( 'wp_head', 'wp_strict_cross_origin_referrer' );
		$this->cacheControl = 'private, no-store, max-age=0'; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		do_action( 'sp_app_login_rendered', (string) ( $_SERVER['REQUEST_URI'] ?? '/' ) );
		$this->document( 200, $head, $body );
	}

	/**
	 * @param array<string, string|list<string>> $params
	 * @param ?string                            $moved          The page's one address, when the request spelled it otherwise: a page
	 *                                                           that renders for this visitor redirects there instead.
	 * @param bool                               $shareable_miss Whether a 404 render may use the short shared edge cache.
	 * @param ?array{title:string,description:string} $matched_head The matched page's metadata after hydration.
	 */
	private function serve( array $route, array $params, Viewer $viewer, int $status, ?string $moved = null, ?\WP_Post $native = null, bool $shareable_miss = false, ?array $matched_head = null ): never {
		$this->styles   = $route['styles'] ?? array();
		$this->preloads = $route['preloads'] ?? array();
		if ( 404 !== $status ) {
			self::found();
		}
		$guards   = $route['guards'];
		$plan           = $route['plan'] ?? array();
		$raw      = Address::here();
		$uri      = $raw;
		$declared       = array();
		if ( null !== $moved && 'immutable' === ( $plan['class'] ?? null )
			&& $this->shareable_redirect( $route, $viewer, $raw, $moved ) ) {
			// This fixed page cannot reject the request or choose another response while rendering.
			if ( self::send_filtered_redirect( $moved, 301, true, true, (int) ( $plan['window'] ?? \SpacePress\Render\Cache::WINDOW ), false ) ) {
				exit;
			}
		}
		try {
			$allowed = $this->page_allowed( $guards, $viewer );
			if ( ! $allowed && null === $viewer->user ) {
				// Back to this page after signing in, at its one address including the query.
				$here = $this->here() ?? Address::of( '/' );
				$back = home_url( $this->canonical( $here ) ) . ( '' !== $here->query ? '?' . $here->query : '' );
				self::private_response();
				wp_redirect( wp_login_url( $back ) );
				exit;
			}
			if ( ! $allowed ) {
				$this->document( 403, array( 'title' => __( 'Forbidden' ) ), '<h1>' . esc_html__( 'You do not have access to this page.' ) . '</h1>' );
			}
			$page     = null === $native ? $this->file( $route['page'] ) : array(
				'native'   => $native,
				'metadata' => array(
					'title'       => $native->post_title,
					'description' => '' === $native->post_password ? $native->post_excerpt : '',
					'canonical'   => get_permalink( $native ),
				),
			);
			$declared = $this->declared( $route );
			// A tagged link (`?utm_source=…`) renders the untagged page: no link it prints carries one
			// visitor's tags to the next, and its copy is shared and purged as the untagged URL's.
			$uri = null === $uri ? null : self::untag( $uri, $declared );

			$layouts = $this->layouts( $route );
			$app     = $this->plugin->app(); // the compiled page functions live in the app's functions.php
			$props   = self::page_props( $params, $viewer );
			$here    = $this->here() ?? Address::of( '/' );
			if ( 200 === $status && null === $native && isset( $route['image'] ) && ImageRenderer::available() && array() === $guards
				&& 'request-private' !== ( $plan['class'] ?? null ) && ! \SpacePress\Commerce\Module::privatePath( $this->plugin, $here ) ) {
				$page['imagePath'] = Images::path( $here->path );
			}
			if ( ( $page['search'] ?? null ) !== null ) {
				$props->p['search'] = $this->search( $page['search'] );
			}
			self::with_kept( $page, $props, $here, true );
			// The item a kind URL names is one of the render's reads: a write to any of its fields
			// purges this URL (and rebuilds a prebuilt one), not only a write core's post hooks see.
			[$head, $body] = \SpacePress\Render\Live::page(
				$app->db,
				200 === $status ? $viewer : null,
				function () use ( $route, $params, $viewer, $props, $page, $layouts ): array {
					if ( null !== ( $route['kind'] ?? null ) && $this->root_kind( $route ) ) {
						$item = Seam::asViewer( $viewer, fn () => $this->item( $route['kind'], $params ) );
						if ( null === $item ) {
							throw Halt::notFoundSignal();
						}
					}
					return \SpacePress\Db::withReadMemo(
						fn (): array => Seam::asViewer( $viewer, fn (): array => \SpacePress\Render\CollectionLoop::within( $route['kind'] ?? null, $params, fn (): array => \SpacePress\Render\Prebuilt::choose( ! empty( $route['chosen'] ), fn (): array => $this->render( $page, $layouts, $props ) ), $props->p['search'] ?? null, $page['search'] ?? array() ) )
					);
				},
				$reads,
				$also
			);
		} catch ( Halt | \SpacePress\HttpError $error ) {
			if ( $error instanceof Halt && null !== $error->location ) {
				$location  = str_starts_with( $error->location, '/' ) && ! str_starts_with( $error->location, '//' )
					? home_url( self::href( $error->location ) )
					: $error->location;
				$has_reads = array() !== ( $reads ?? array() ) || array() !== ( $also ?? array() );
				$shareable = 200 === $status
					&& in_array( $error->status, array( 301, 308 ), true )
					&& ! str_contains( $error->location, '?' )
					&& $this->shareable_redirect( $route, $viewer, $raw, $location )
					&& ( null === $moved || ( ! $has_reads && ! isset( $route['kind'] ) ) );
				if ( $shareable && $has_reads ) {
					$shareable = \SpacePress\Render\Cache::record( $raw, $reads ?? array(), $also ?? array(), array() );
				}
				self::send_filtered_redirect( $location, $error->status, false, $shareable, (int) ( $plan['window'] ?? \SpacePress\Render\Cache::WINDOW ) );
				exit;
			}
			if ( $error instanceof \SpacePress\HttpError && ! in_array( $error->status, array( 401, 403, 404 ), true ) ) {
				$this->failed( $route, $error, $viewer, $params );
			}
			// A denied read acts like notFound(). The 404 layout can make the same read, so never retry it.
			if ( 404 === $status ) {
				if ( isset( $route['within'] ) ) {
					$this->notFound(); // That layout was what found nothing.
				}
				$this->document( 404, array( 'title' => __( 'Page not found' ) ), '<h1>' . esc_html__( 'Page not found' ) . '</h1>' );
			}
			$this->notFound(
				$error instanceof Halt && isset( $route['kind'] ) && null === $moved
				&& $this->shareable_item_miss( $route, $params, $viewer, $uri ),
				$route,
				$error instanceof Halt && ! isset( $route['kind'] ) ? $error->matched_head : null
			);
		} catch ( \Throwable $error ) {
			$this->failed( $route, $error, $viewer, $params );
		}
		if ( null !== $moved ) {
			// Purges only emit canonical URLs: share non-canonical trailing-slash redirects only when
			// the render read no dynamic DB/global state (so unpublishing an item never leaves a cached 301).
			$static    = ! isset( $route['kind'] ) && array() === ( $reads ?? array() ) && array() === EditableTsx::without_text( $also ?? array() );
			$shareable = $static && $this->shareable_redirect( $route, $viewer, $raw, $moved );
			self::send_filtered_redirect( $moved, 301, true, $shareable, (int) ( $plan['window'] ?? \SpacePress\Render\Cache::WINDOW ) );
			exit;
		}
		// Cache policy and purges (rendering.md §6.1, §6.2): an anonymous visitor's render of a
		// page without a guard is shared, unless the request carries a cookie a render may read (a
		// comment author's name, an unlocked post's password); what it read decides which writes
		// purge its URL.
		// A page a form came back to (`?_flash=`), or one that ran a search, shows that visitor's
		// result: never shared, never recorded for purges.
		$anonymous = ! $this->rewritten_miss && null === $viewer->user && RoutePlan::requestAllowsSharing( $this->plugin )
			&& ! \SpacePress\Render\Cache::visitorPrivate()
			&& \SpacePress\Render\Cache::shareable( $uri, $declared );
		$guarded   = array() !== $guards || 'request-private' === ( $plan['class'] ?? null );
		if ( 404 === $status && $shareable_miss ) {
			// Shareable 404s use a short edge TTL and skip the read index; document() cancels Batcache.
			$this->cacheControl = \SpacePress\Render\Cache::not_found_policy( // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
				$anonymous && \SpacePress\Render\Cache::shareable( $uri, array() ),
				$guarded,
			);
		} else {
			[$this->cacheControl, $shared] = \SpacePress\Render\Cache::policy( // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
				$status,
				$anonymous,
				$guarded,
				(int) ( $plan['window'] ?? \SpacePress\Render\Cache::WINDOW ),
			);
			$also                          = EditableTsx::recorded( $also, (string) $route['id'], $uri?->uri() ?? '' );
			if ( null !== $native ) {
				// The page itself, and the ancestors whose slugs are in its address.
				$also = array( ...$also, ...array_map( \SpacePress\Render\Cache::post_key( ... ), array( $native->ID, ...get_post_ancestors( $native ) ) ) );
			}
			if ( $shared && ! RoutePlan::covers( $plan, (string) $route['pattern'], $uri?->uri() ?? '', $reads, $also ) ) {
				$shared = \SpacePress\Render\Cache::record( $uri, $reads, $also, $declared );
			}
			// A URL the read index can't hold (a query parameter the page doesn't declare, one query
			// variant too many) can't be purged, so its response is this visitor's alone.
			if ( ! $shared ) {
				$this->cacheControl = \SpacePress\Render\Cache::PRIVATE; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
				// Nor may it become a prebuilt file, which no write would know to rebuild.
				if ( 200 === $status ) {
					\SpacePress\Render\Prebuilt::unrecorded();
				}
			}
		}
		if ( null !== $matched_head && ( ( $head['title'] ?? '' ) !== $matched_head['title'] || ( $head['description'] ?? '' ) !== $matched_head['description'] ) ) {
			Navigation::used();
			$head['matched'] = $matched_head;
		}
		do_action( 'sp_app_rendered', (string) $route['id'], (string) ( $_SERVER['REQUEST_URI'] ?? '/' ), $reads );
		$this->document( $status, $head, $body );
	}

	/**
	 * Whether a permanent redirect to `$location` may be shared at the edge (anonymous, unguarded,
	 * non-private route, and query-free on both request and destination).
	 *
	 * @param array<string, mixed> $route
	 */
	private function shareable_redirect( array $route, Viewer $viewer, ?Address $raw, string $location ): bool {
		$plan = $route['plan'] ?? array();
		return ! $this->rewritten_miss
			&& ! str_starts_with( (string) $route['id'], 'native-page:' )
			&& array() === $route['guards']
			&& 'request-private' !== ( $plan['class'] ?? null )
			&& null === $viewer->user
			&& RoutePlan::requestAllowsSharing( $this->plugin )
			&& ! \SpacePress\Render\Cache::visitorPrivate()
			&& ! \SpacePress\Render\Prebuilt::prerendering()
			&& \SpacePress\Render\Cache::shareable( $raw, array() )
			&& ! str_contains( $location, '?' );
	}

	/** Whether an unrouted 404 may use the short shared edge cache. */
	private function shareable_unrouted_miss( Address $address ): bool {
		// A hidden record's 404 is never shared: it can become visible without a save. Nor is any other then, or the headers would tell them apart.
		if ( $this->rewritten_miss
			|| Listings::ruling()
			|| null !== $this->plugin->schema->locales()
			|| ! RoutePlan::requestAllowsSharing( $this->plugin )
			|| \SpacePress\Render\Forms::marked()
			|| \SpacePress\Render\Prebuilt::prerendering()
			|| ! \SpacePress\Render\Cache::shareable( Address::here(), array() ) ) {
			return false;
		}
		$viewer = CoreAccess::viewer();
		if ( null === $viewer || null !== $viewer->user ) {
			return false;
		}
		foreach ( $this->app['files'] ?? array() as $file_path => $spec ) {
			if ( self::rootLayout( (string) $file_path ) && isset( $spec['guard'] ) ) {
				return false;
			}
		}
		$trimmed = trim( $address->sent, '/' );
		if ( '' === $trimmed || 1 !== preg_match( '#\A[a-z0-9-]+(?:/[a-z0-9-]+)*\z#', $trimmed ) ) {
			return false;
		}
		if ( self::homePath() . self::address( $address->sent ) !== Address::here()?->uri() ) {
			return false;
		}
		$types = array_values( array_diff( get_post_types( array( 'public' => true ) ), array( 'attachment' ) ) );
		return array() === $types || null === get_page_by_path( $trimmed, OBJECT, $types );
	}

	/** Core purges the canonical address when a public post is published or moves here. */
	private function shareable_item_miss( array $route, array $params, Viewer $viewer, ?Address $uri ): bool {
		if ( ( $route['plan']['class'] ?? null ) !== 'anonymous-public' || null !== $viewer->user
			|| \SpacePress\Render\Forms::marked()
			|| \SpacePress\Render\Prebuilt::prerendering() || ! RoutePlan::requestAllowsSharing( $this->plugin )
			|| ! \SpacePress\Render\Cache::shareable( $uri, array() ) ) {
			return false;
		}
		// Restrict the negative cache to an ordinary slug with one canonical spelling. Native
		// taxonomy, hierarchical and custom URL patterns have different move and publish rules.
		$spec = $this->plugin->schema->collection( $route['kind']['name'] );
		$here = $this->here();
		$slug = $params[ $route['kind']['params']['slug'] ?? '' ] ?? null;
		return array_keys( $route['kind']['params'] ) === array( 'slug' ) && isset( $spec['wp']['postType'] )
			&& empty( $spec['hierarchical'] ) && ! isset( $spec['commerce'] )
			&& ! \SpacePress\Locale\Module::localized( $route['kind']['name'] )
			&& null !== $here && self::homePath() . $this->canonical( $here ) === $uri?->uri()
			&& is_string( $slug ) && preg_match( '/^[a-z0-9-]+$/D', $slug ) === 1
			// A row excluded by a read guard can become visible without this post being saved.
			&& get_page_by_path( $slug, OBJECT, array( $spec['wp']['postType'] ) ) === null;
	}

	/**
	 * The item a kind URL names, read as the visitor (the caller binds the viewer), or null when it
	 * is missing, not published to them, or the URL isn't its canonical one (`/2025/hello` for a
	 * post from 2026). `:slug`/`:path` find the item by slug, `:id` by id. `$address` is the URL
	 * (below the home URL) to check against, the request's by default.
	 *
	 * @param array{name: string, params: array<string, string>} $kind
	 * @param array<string, string|list<string>> $params
	 */
	private function item( array $kind, array $params, ?Address $address = null ): ?\SpacePress\JsObject {
		$name  = $kind['name'];
		$spec  = $this->plugin->schema->collection( $name );
		$value = static fn ( string $param ) => is_array( $params[ $param ] ?? null ) ? implode( '/', $params[ $param ] ) : (string) ( $params[ $param ] ?? '' );
		$where = null;
		foreach ( $kind['params'] as $field => $param ) {
			if ( 'id' === $field && ctype_digit( $value( $param ) ) ) {
				$where = array( $spec['primaryKey'] => (int) $value( $param ) );
			} elseif ( 'path' === $field && ( $spec['hierarchical'] ?? false ) && empty( $spec['taxonomy'] ) ) {
				// The whole path, parent by parent: a slug is unique among its siblings only.
				$post = get_page_by_path( $value( $param ), OBJECT, (string) $spec['wp']['postType'] );
				if ( ! $post instanceof \WP_Post ) {
					return null;
				}
				// Under an unpublished page, a page is as unreachable as in the tree: its path
				// would name the draft. Editors preview a draft's children in wp-admin.
				foreach ( get_post_ancestors( $post ) as $ancestor ) {
					if ( get_post_status( $ancestor ) !== 'publish' ) {
						return null;
					}
				}
				$where = array( $spec['primaryKey'] => $post->ID );
			} elseif ( ( 'slug' === $field || 'path' === $field ) && ( $spec['slug'] ?? null ) !== null ) {
				$parts = explode( '/', $value( $param ) );
				$where = array( $spec['slug'] => (string) end( $parts ) );
			}
		}
		if ( null === $where ) {
			return null;
		}
		// A URL names one row whatever its language: each translation has its own slug, and a read
		// without `locale` would see only the default locale's rows (Locale\Read).
		$locale = \SpacePress\Locale\Module::localized( $name ) ? array( 'locale' => '*' ) : array();
		try {
			// The row this URL names: the page depends on that row, not on a listing of its kind.
			$row = Reads::named( $name, static fn () => Seam::kindGet( $name, array( 'where' => $where ), $locale, false ) );
		} catch ( \SpacePress\HttpError ) {
			return null;
		}
		if ( null === $row ) {
			return null;
		}
		// The URL must be the item's own: other placeholders (`:year`, a field) have to agree.
		$id   = (int) ( $row->p[ $spec['primaryKey'] ] ?? 0 );
		$urls = KindUrls::instance();
		if ( null !== $urls ) {
			$can_fast_path = \SpacePress\Extensions::constraintReadsSafe();
			// Both sides without the home path: under a subdirectory install the request path
			// starts with it (`/blog/notes/a`), and the item's path never does (`/notes/a`).
			if ( ! empty( $spec['taxonomy'] ) ) {
				$want = $can_fast_path ? $urls->termPathFromRow( $name, $row->p, $spec ) : false;
				if ( false === $want ) {
					$term = get_term( $id, $spec['wp']['taxonomy'] );
					if ( ! $term instanceof \WP_Term ) {
						return null; }
					$want = $urls->termPath( $name, $term );
				}
			} else {
				$want = $can_fast_path ? $urls->pathFromRow( $name, $row->p, $spec ) : false;
				if ( false === $want ) {
					$post = get_post( $id );
					$want = $post instanceof \WP_Post ? $urls->path( $name, $post ) : null;
				}
			}
			$have = '/' . trim( (string) ( $address ?? $this->here() )?->path, '/' );
			if ( null !== $want && rawurldecode( $have ) !== rawurldecode( $want ) ) {
				return null;
			}
		}
		// The visitor read the item just now: what the page renders around it (its comments) need
		// not ask the kind's read rule about it again.
		if ( ( $reader = Seam::viewer() ) !== null && ( $spec['wp']['postType'] ?? null ) !== null // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
			&& \SpacePress\Extensions::constraintReadsSafe() ) {
			CoreAccess::readable( $name, array( $id ), $reader );
		}
		return $row;
	}

	/**
	 * The app's public static pages for `/llms.txt`: (path, title), for each page route with no
	 * parameters and no guard, titled by its metadata (a literal title, else its path).
	 *
	 * @return list<array{string, string}>
	 */
	public function pages(): array {
		$out = array();
		foreach ( $this->app['routes'] as $route ) {
			if ( ( $route['page'] ?? null ) === null || str_contains( (string) $route['pattern'], ':' ) || str_contains( (string) $route['pattern'], '*' ) ) {
				continue;
			}
			if ( array() !== $route['guards'] ) {
				continue;
			}
			// Only pages that render: the twin's heading is the page's title.
			$address = Address::of( (string) $route['pattern'] );
			$twin    = RequestRules::hides( $this->plugin, $this, $address ) ? null : RequestRules::within( $this->plugin, $this, $address, true, fn (): ?array => $this->twin( $address ) );
			if ( null === $twin || 200 !== $twin[0] ) {
				continue;
			}
			$title = preg_match( '/^# (.+)$/m', $twin[1], $m ) === 1 ? $m[1] : (string) $route['pattern'];
			$out[] = array( (string) $route['pattern'], $title );
		}
		return $out;
	}

	/**
	 * The head of the page a signed-out visitor gets at an address, by rendering it: null when the path is
	 * reserved, guarded or another route's, and when the page answers notFound(), a redirect or an error.
	 *
	 * @param array<string, mixed> $route the route expected to answer
	 * @return ?array<string, mixed>
	 */
	public function visitor_head( array $route, Address $address ): ?array {
		$match = $this->twin_route( $address );
		if ( null === $match || $match['route']['id'] !== $route['id'] ) {
			return null;
		}
		// What a shortcode echoes belongs to the page, not to the sitemap that asks.
		$level = ob_get_level();
		ob_start();
		try {
			return RequestRules::within( $this->plugin, $this, $address, true, fn (): ?array => Reads::during( fn (): ?array => $this->page_head( $route, $match['params'], $address, new Viewer( null ) ) ) );
		} catch ( \Throwable ) {
			return null;
		} finally {
			// PHP refuses to remove a buffer opened as not removable: stop there instead of trying forever.
			while ( ob_get_level() > $level && ( ob_get_status()['flags'] & PHP_OUTPUT_HANDLER_REMOVABLE ) ) {
				ob_end_clean();
			}
		}
	}

	/**
	 * Whether an address is a `sp/app/` page anyone may see, so whether it has a Markdown twin: a
	 * page route (not a handler), without a page or layout guard.
	 */
	public function serves( ?Address $address ): bool {
		return null !== $address && null !== $this->twin_route( $address );
	}

	/**
	 * An address as the `sp/app/` page it names renders it ({@see untag()}): without the tracking tags
	 * that page doesn't declare. For what is sent before the page is served: its Markdown twin's
	 * `Link` header. Any other comes back as it is.
	 */
	public function untagged( Address $address ): Address {
		$match = $this->twin_route( $address );
		return null === $match ? $address : \SpacePress\Render\Cache::untracked( $address, $this->declared( $match['route'] ) );
	}

	/**
	 * Whether a guarded `sp/app/` page serves this address: a
	 * signed-out visitor is sent to sign in there, so the address is not public.
	 */
	public function guarded( Address $address, ?string $postType = null ): bool { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$match = $this->reserved( $address ) ? null : $this->match_path( $address );
		if ( null === $match || ( $match['route']['page'] ?? null ) === null ) {
			return false;
		}
		$route = $match['route'];
		if ( array() === $route['guards'] ) {
			return false;
		}
		// A kind mounted at /:path leaves other post types and WordPress archives to the theme.
		return null === $postType || ! $this->root_kind( $route ) || $this->kind_type( $route ) === $postType; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
	}

	/** @var array<string, ?bool> {@see withheld()}, once per request */
	private array $withheld = array();

	/** The content a layout reads has changed: {@see withheld()} asks again. */
	public function layouts_changed(): void {
		$this->withheld = array();
	}

	/**
	 * Whether the layouts around an address keep a signed-out visitor from its content: a guard
	 * refuses them, or a layout redirects or leaves its children out. The layouts are the app page's
	 * or, for a post no app page serves or without an `$address` of its own, the ones WordPress's own
	 * pages get ({@see claim()}). Null when a layout fails, which says nothing either way.
	 */
	public function withheld( ?Address $address, ?\WP_Post $post ): ?bool {
		if ( null !== $address && $this->reserved( $address ) ) {
			return false;
		}
		$match = null === $address ? null : $this->match_path( $address );
		if ( null === ( $match['route']['page'] ?? null )
			|| ( $this->root_kind( $match['route'] ) && $this->kind_type( $match['route'] ) !== $post?->post_type ) ) {
			if ( null === $post ) {
				return false;
			}
			$match = array(
				'route'  => $this->native_page_route( $post ),
				'params' => array(),
			);
		}
		$route     = $match['route'];
		$viewer    = new Viewer( null );
		$address ??= Address::from( (string) get_permalink( $post ) ) ?? Address::of( '/' );
		if ( ! $this->page_allowed( $route['guards'], $viewer ) || RequestRules::hides( $this->plugin, $this, $address ) ) {
			return true;
		}
		$layouts = implode( '|', $route['layouts'] );
		// Every layout gets the page's params, also one above the dynamic folder.
		$key = $layouts . wp_json_encode( $match['params'] );
		if ( ! array_key_exists( $key, $this->withheld ) ) {
			$mark = '<!--' . bin2hex( random_bytes( 16 ) ) . '-->';
			try {
				$this->plugin->app();
				$props = self::page_props( $match['params'], $viewer );
				$html  = RequestRules::within( $this->plugin, $this, $address, true, fn (): string => self::signed_out( fn (): string => \SpacePress\Islands::apart( fn (): string => Seam::asViewer( $viewer, fn (): array => $this->render( array( 'slot' => Html::raw( $mark ) ), $this->layouts( $route ), $props ) )[1] ) ) );

				$this->withheld[ $key ] = ! str_contains( $html, $mark );
			} catch ( Halt ) {
				$this->withheld[ $key ] = true;
			} catch ( \Throwable $error ) {
				$refused = $error instanceof \SpacePress\HttpError && $error->status < 500;
				if ( ! $refused ) {
					error_log( 'SpacePress layouts at ' . $address->path . ' failed: ' . $error::class . ': ' . $error->getMessage() );
				}
				$this->withheld[ $key ] = $refused ? true : null;
			}
		}
		return $this->withheld[ $key ];
	}

	/** Runs $render as WordPress sees a signed-out visitor, also for code that asks it who is signed in. */
	public static function signed_out( \Closure $render ): mixed {
		$user     = get_current_user_id();
		$name     = 'wp-postpass_' . COOKIEHASH;
		$password = $_COOKIE[ $name ] ?? null; // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- Put back as it was, never used.
		unset( $_COOKIE[ $name ] );
		wp_set_current_user( 0 );
		try {
			return $render();
		} finally {
			wp_set_current_user( $user );
			if ( null !== $password ) {
				$_COOKIE[ $name ] = $password;
			}
		}
	}

	/** @return ?array{route: array, params: array} */
	private function twin_route( Address $address ): ?array {
		if ( $this->reserved( $address ) || \SpacePress\Commerce\Module::privatePath( $this->plugin, $address ) ) {
			return null;
		}
		$match = $this->match_path( $address );
		if ( null === $match || ( $match['route']['page'] ?? null ) === null ) {
			return null;
		}
		if ( array() !== $match['route']['guards'] || RequestRules::hides( $this->plugin, $this, $address ) ) {
			return null;
		}
		return $match;
	}

	/**
	 * A `sp/app/` page's Markdown twin (rendering.md §5: "code pages render from their compiled
	 * output"): the page rendered as an anonymous visitor, its title as the heading, the page's own
	 * HTML (not its layouts' navigation) converted to Markdown. Null when the URL is not an app
	 * page, so the WordPress twin answers. A missing item or `notFound()` is a 404 twin. `$reads`
	 * gets what the render read, `$also` the globals among it and `$search` the page's declared
	 * query parameters, for the caller that serves the twin to record (rendering.md §6.2). `$visit` is
	 * for a visitor's own request, not a list that asks about many pages.
	 *
	 * @param-out array<string, array{ids: list<int|string>, listed: bool}> $reads
	 * @param-out list<string> $also
	 * @param-out list<string> $search
	 * @return ?array{int, string}
	 */
	public function twin( Address $address, ?array &$reads = null, ?array &$also = null, ?array &$search = null, bool $visit = false ): ?array {
		$reads  = array();
		$also   = array();
		$search = array();
		$match  = $this->twin_route( $address );
		if ( null === $match ) {
			return null;
		}
		$this->plugin->app();
		$viewer  = new Viewer( null );
		$route   = $match['route'];
		$page    = $this->file( $route['page'] );
		$search  = $this->declared( $route );
		$layouts = $this->layouts( $route );
		try {
			$rendered = Reads::during(
				function () use ( $match, $route, $page, $layouts, $viewer, $address, $visit ): ?array {
					$props = self::page_props( $match['params'], $viewer );
					if ( ( $page['search'] ?? null ) !== null ) {
						$props->p['search'] = $this->search( $page['search'] );
					}
					self::with_kept( $page, $props, $address, $visit );
					if ( null !== ( $route['kind'] ?? null ) && $this->root_kind( $route ) ) {
						$item = Seam::asViewer( $viewer, fn () => $this->item( $route['kind'], $match['params'] ) );
						if ( null === $item ) {
							// A kind at the site root has only its own items: WordPress's twin answers
							// the rest. When WordPress resolved the path to an item of this kind the
							// visitor may not read, the twin is a 404 like the page.
							return ! $this->root_item_queried( $route ) ? array( 'wordpress' => true ) : null;
						}
					}
					// Its layouts decide whether it shows; the navigation they add stays out of a twin.
					// Neither do its scripts reach a page this request prints.
					return \SpacePress\Islands::apart( fn (): array => Seam::asViewer( $viewer, fn (): array => \SpacePress\Render\CollectionLoop::within( $route['kind'] ?? null, $match['params'], fn (): array => \SpacePress\Render\Prebuilt::choose( ! empty( $route['chosen'] ), fn (): array => $this->render( $page, $layouts, $props, false ) ), $props->p['search'] ?? null, $page['search'] ?? array() ) ) );
				},
				$reads,
				$also
			);
			if ( null === $rendered ) {
				return array( 404, "# Not found\n\nNothing is published at this address.\n" );
			}
			if ( isset( $rendered['wordpress'] ) ) {
				$reads = array();
				$also  = array();
				return null;
			}
			[$head, $body] = $rendered;
		} catch ( Halt ) {
			// A redirect too: WordPress's own twin would show an item the visitor is sent away from.
			return array( 404, "# Not found\n\nNothing is published at this address.\n" );
		} catch ( \Throwable $error ) {
			if ( $error instanceof \SpacePress\HttpError && in_array( $error->status, array( 401, 403, 404 ), true ) ) {
				return array( 404, "# Not found\n\nNothing is published at this address.\n" ); // As the page answers.
			}
			error_log( 'SpacePress page twin ' . ( $route['id'] ?? '?' ) . ' failed: ' . $error::class . ': ' . $error->getMessage() );
			return array( 500, "# Something went wrong\n" );
		}
		$markdown = trim( \SpacePress\Sync\Markdown::fromRenderedHtml( self::whole_links( $body ) ) );
		$title    = trim( (string) $head['title'] );
		$doc      = ( '' !== $title && ! str_starts_with( $markdown, '# ' ) ? '# ' . $title . "\n\n" : '' ) . $markdown;
		return array( 200, rtrim( $doc ) . "\n" );
	}

	/** Links with the site's address in them: a copy is read away from the page, where a path leads nowhere. */
	private static function whole_links( string $html ): string {
		$tags   = new \WP_HTML_Tag_Processor( $html );
		$origin = (string) preg_replace( '~\A(https?://[^/]+).*~s', '$1', home_url( '/' ) );
		while ( $tags->next_tag( 'A' ) ) {
			$href = $tags->get_attribute( 'href' );
			if ( is_string( $href ) && 1 === preg_match( '~\A/(?![/\\\\])~', $href ) ) {
				$tags->set_attribute( 'href', $origin . $href );
			}
		}
		return $tags->get_updated_html();
	}

	/**
	 * One `<Live>` region of a `sp/app/` page as $viewer sees it, for the subscription endpoint
	 * (`Live\Module`, op `page`): the render a GET of $address gets, without its writes. A guard that
	 * refuses the viewer, `notFound()`, a redirect, a missing item or a page with no region `$region`
	 * is an `HttpError`, never HTML; nothing is recorded for the page cache, no cookie is set, and
	 * no form or action runs.
	 *
	 * @return array{html: string, reads: array, unseen: bool}
	 */
	public function liveRegion( Address $address, string $region, Viewer $viewer ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$path  = $address->path;
		$match = $this->reserved( $address ) ? null : $this->match_path( $address );
		if ( null === $match || ( $match['route']['page'] ?? null ) === null || RequestRules::hides( $this->plugin, $this, $address, false ) ) {
			throw new \SpacePress\HttpError( 404, 'not_found', 'No page at ' . $path );
		}
		$route = $match['route'];
		if ( ! $this->page_allowed( $route['guards'], $viewer ) ) {
			throw null === $viewer->user
				? new \SpacePress\HttpError( 401, 'unauthenticated', 'Sign in to see this page' )
				: new \SpacePress\HttpError( 403, 'forbidden', 'You do not have access to this page' );
		}
		$this->plugin->app();
		$page    = $this->file( $route['page'] );
		$layouts = $this->layouts( $route );
		// The render sees the request a GET of $address would be: the page's typed search reads its query
		// string, and a kind item's canonical-URL check and its components read its URI.
		$saved = array( $_SERVER['QUERY_STRING'] ?? null, $_SERVER['REQUEST_URI'] ?? null );
		Address::enter( $address );
		// The region's HTML is compared with the page's, so pictures in it get the same attributes.
		$shaped = \SpacePress\Render\ContentImages::active( true );
		try {
			$captured = \SpacePress\Render\Live::capture(
				$region,
				function () use ( $page, $layouts, $match, $viewer, $address ): string {
					$props = self::page_props( $match['params'], $viewer );
					if ( ( $page['search'] ?? null ) !== null ) {
						$props->p['search'] = $this->search( $page['search'] );
					}
					self::with_kept( $page, $props, $address );
					return RequestRules::within(
						$this->plugin,
						$this,
						$address,
						false,
						fn (): string => Seam::asViewer(
							$viewer,
							fn (): string => \SpacePress\Render\CollectionLoop::within( $match['route']['kind'] ?? null, $match['params'], fn (): array => $this->render( $page, $layouts, $props ), $props->p['search'] ?? null, $page['search'] ?? array() )[1]
						)
					);
				}
			);
		} catch ( Halt ) {
			throw new \SpacePress\HttpError( 404, 'not_found', 'Nothing is shown at ' . $path );
		} catch ( \SpacePress\HttpError | \SpacePress\JsError $error ) {
			throw $error;
		} catch ( \Throwable $error ) {
			// A page that fails renders its error page on a GET; here it is this read's 500, logged,
			// and the batch's other reads still answer.
			error_log( 'SpacePress live region ' . ( $route['id'] ?? '?' ) . "#$region failed: " . $error::class . ': ' . $error->getMessage() );
			throw new \SpacePress\HttpError( 500, 'internal', 'This live region failed to render' );
		} finally {
			\SpacePress\Render\ContentImages::active( $shaped );
			foreach ( array( 'QUERY_STRING', 'REQUEST_URI' ) as $i => $key ) {
				if ( null === $saved[ $i ] ) {
					unset( $_SERVER[ $key ] );
				} else {
					$_SERVER[ $key ] = $saved[ $i ];
				}
			}
		}
		do_action( 'sp_app_live_rendered', (string) $route['id'], $region );
		if ( ! $captured['found'] || null === $captured['html'] ) {
			throw new \SpacePress\HttpError( 404, 'not_found', "The page at $path has no live region '$region'" );
		}

		return array(
			'html'    => $captured['html'],
			'reads'   => $captured['reads'],
			'unseen'  => $captured['unseen'],
			'notices' => array_keys( $captured['extra'] ?? array() ),
		);
	}

	/**
	 * A render error: logged, and the nearest `error.tsx` (or a plain message) with a 500.
	 *
	 * @param array<string, mixed>               $route
	 * @param array<string, string|list<string>> $params
	 */
	private function failed( array $route, \Throwable $error, Viewer $viewer, array $params = array() ): never {
		$this->cacheControl = \SpacePress\Render\Cache::PRIVATE; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		error_log( 'SpacePress page ' . ( $route['id'] ?? '?' ) . ' failed: ' . $error::class . ': ' . $error->getMessage() );
		$file = $this->file( $route['error'] ?? null );
		if ( null !== $file ) {
			$layouts  = $this->layouts( $route );
			$props    = self::page_props( $params, $viewer );
			$attempts = array( $layouts );
			if ( count( $layouts ) > 1 ) {
				$attempts[] = self::rootLayout( $layouts[0]['path'] ) ? array( $layouts[0] ) : array();
			} elseif ( 1 === count( $layouts ) && ! self::rootLayout( $layouts[0]['path'] ) ) {
				$attempts[] = array();
			}
			$last = count( $attempts ) - 1;
			foreach ( $attempts as $index => $try_layouts ) {
				$restore_preloads = \SpacePress\Assets::preload_checkpoint();
				try {
					[$head, $body] = Seam::asViewer( $viewer, fn (): array => $this->render( $file, $try_layouts, $props ) );
					$this->document( 500, $head, $body );
				} catch ( \Throwable $again ) {
					// Each fallback attempt (and the generic document) shares this request, but has its own metadata.
					$restore_preloads();
					if ( null !== $this->hide_posts_feed ) {
						remove_filter( 'feed_links_show_posts_feed', $this->hide_posts_feed );
						$this->hide_posts_feed = null;
					}
					if ( $this->own_icons ) {
						add_action( 'wp_head', 'wp_site_icon', 99 );
						$this->own_icons = false;
					}
					if ( $index < $last ) {
						error_log( 'SpacePress error layout failed, falling back to root layout: ' . $again->getMessage() );
					} else {
						error_log( 'SpacePress error page failed too: ' . $again->getMessage() );
					}
				}
			}
		}
		$this->document( 500, array( 'title' => __( 'Something went wrong' ) ), '<h1>' . esc_html__( 'Something went wrong.' ) . '</h1>' );
	}

	/** @param list<string> $guards */
	private function page_allowed( array $guards, Viewer $viewer ): bool {
		foreach ( $guards as $path ) {
			if ( ! $this->allowed( $this->app['files'][ $path ]['guard'], $viewer ) ) {
				return false;
			}
		}
		return true;
	}

	private function allowed( array $rule, Viewer $viewer ): bool {
		if ( ! \SpacePress\Access::isShorthand( $rule ) ) {
			$this->plugin->app(); // A callback guard needs the compiled functions before the page does.
		}
		$result = \SpacePress\Access::evaluate( $rule, $viewer, 'read' );
		return true === $result;
	}

	/** The page's typed `search`: each field parsed from the query string like action input. */
	private function search( array $fields ): JsObject {
		$raw = array();
		foreach ( \SpacePress\QueryString::parse( (string) ( $_SERVER['QUERY_STRING'] ?? '' ) ) as [$name, $value] ) {
			if ( ! isset( $fields[ $name ] ) || array_key_exists( $name, $raw ) ) {
				continue;
			}
			$type         = $fields[ $name ]['type'];
			$raw[ $name ] = match ( $type ) {
				'integer' => preg_match( '/\A-?\d{1,15}\z/', $value ) === 1 ? (int) $value : $value,
				'real' => is_numeric( $value ) ? (float) $value : $value,
				'boolean' => match ( $value ) {
					'true', '1', '' => true, 'false', '0' => false, default => $value },
				default => $value,
			};
		}
		$out = array();
		foreach ( $fields as $name => $field ) {
			try {
				$out += \SpacePress\Schema::normalizeFields( array( $name => $field ), array_key_exists( $name, $raw ) ? array( $name => $raw[ $name ] ) : array(), '' );
			} catch ( \SpacePress\HttpError ) {
				// A value the field refuses (`?page=abc`) is as if it were absent.
				$out += \SpacePress\Schema::normalizeFields( array( $name => $field ), array(), '' );
			}
		}
		return Seam::toJs( $out, $fields );
	}

	/**
	 * The page inside its layouts, innermost first, and the merged head. Without `$wrap`, only the
	 * page's own part of that: its layouts still run, since one can redirect or leave the page out,
	 * and a page they leave out is not found.
	 *
	 * @param list<array<string, mixed>> $layouts
	 * @return array{0: array<string, mixed>, 1: string}
	 */
	private function render( ?array $page, array $layouts, JsObject $props, bool $wrap = true ): array {
		$restore = \SpacePress\Assets::preload_checkpoint();
		return EditableTsx::with_edits(
			function () use ( $restore, $page, $layouts, $props, $wrap ): array {
				$restore();
				\SpacePress\Render\Live::forget_captured();
				return $this->render_once( $page, $layouts, $props, $wrap );
			}
		);
	}

	private function render_once( ?array $page, array $layouts, JsObject $props, bool $wrap ): array {
		Navigation::reset();
		\SpacePress\Render\Forms::reset();
		Feeds::reset();
		Blocks::begin_style_capture();
		$shaped = \SpacePress\Render\ContentImages::active( true );
		try {
			$metadata = array();
			// Next.js prints what it can of any value. SpacePress's own rules refuse one a literal couldn't hold.
			$next = in_array( 'next', array_map( static fn ( ?array $file ): mixed => is_array( $file['metadata'] ?? null ) ? $file['metadata']['merge'] ?? null : null, $layouts ), true );
			foreach ( array( ...$layouts, $page ) as $file ) {
				$meta = $file['metadata'] ?? null;
				if ( is_array( $meta ) && isset( $meta['fn'] ) ) {
					\SpacePress\App::ensureFunction( (string) $meta['fn'] );
					$fn   = '\\SpacePressApp\\' . $meta['fn'];
					$meta = self::metadata_value( $fn( $props ) );
					$next = $next || ( is_array( $meta ) && 'next' === ( $meta['merge'] ?? null ) );
					$meta = $next || ! is_array( $meta ) ? $meta : self::checked_metadata( $meta );
				}
				$beside     = isset( $file['path'], $page['path'] ) && $file !== $page && dirname( $file['path'] ) === dirname( $page['path'] );
				$metadata[] = ( is_array( $meta ) ? $meta : array() ) + ( $beside ? array( 'beside' => true ) : array() );
				foreach ( $file['browser'] ?? array() as $entry ) {
					$metadata[] = $entry;
				}
			}
			if ( isset( $page['slot'] ) ) {
				$html = $page['slot'];
			} elseif ( isset( $page['native'] ) ) {
				$html = ContentPages::native_html( PageReviews::shown( $page['native'] ) );
			} else {
				\SpacePress\App::ensureFunction( (string) $page['component'] );
				$fn   = '\\SpacePressApp\\' . $page['component'];
				$html = Html::component( $fn( ... ), $props );
			}
			$mark = $wrap ? '' : '<!--' . bin2hex( random_bytes( 16 ) ) . '-->';
			if ( ! $wrap ) {
				// Its heading is the page's own title, not a layout's template.
				$metadata = array( is_array( $meta ) ? $meta : array() );
				$html     = Html::children( Html::raw( $mark ), $html, Html::raw( $mark ) );
			}
			$html = $this->wrap_layouts( $html, $layouts, $props );
			// Rendering runs every component now, so their reads happen inside the visitor binding.
			try {
				$body = \SpacePress\Islands::whole( static fn (): string => Html::child( $html ) );
			} catch ( Halt $halt ) {
				// Next.js sends the 404 head, then restores the matched page's title and description
				// in the browser. Only a completed metadata pass followed by notFound() does this.
				if ( ! $next || ! $wrap || null !== $halt->location || ! isset( $page['metadata'] ) || str_ends_with( $page['path'] ?? '', '/page.md' ) ) {
					throw $halt;
				}
				$matched = self::head( $metadata, $this->here()?->sent ?? '/' );
				throw Halt::notFoundSignal(
					array(
						'title'       => $matched['title'] ?? '',
						'description' => is_string( $matched['description'] ?? null ) ? $matched['description'] : '',
					)
				);
			}
			if ( ! $wrap ) {
				$body = explode( $mark, $body )[1] ?? throw Halt::notFoundSignal();
			}
			$head = self::head( $metadata, $this->here()?->sent ?? '/' );
			if ( isset( $page['imagePath'] ) ) {
				self::image_metadata( $head, $metadata, $page['imagePath'] );
			}
		} finally {
			\SpacePress\Render\ContentImages::active( $shaped );
			$assets = Blocks::end_style_capture( $this->plugin->schema->contentBlocks() );
		}
		// A listener may render another page's Markdown twin before document() prints this head.
		$head['block_assets'] = $assets;
		return array( $head, $body );
	}

	/** An explicit layout or page image wins. The site-wide fallback remains available on other pages. */
	private static function image_metadata( array &$head, array $metadata, string $path ): void {
		foreach ( $metadata as $meta ) {
			if ( isset( $meta['ogImage'] ) || isset( $meta['openGraph']['image'] ) ) {
				return;
			}
		}
		$head['openGraph']          = array(
			'image'       => home_url( $path ),
			'imageType'   => 'image/png',
			'imageWidth'  => 1200,
			'imageHeight' => 630,
		) + ( $head['openGraph'] ?? array() );
		$head['twitter']['image'] ??= $head['openGraph']['image'];
		$head['twitter']['card']  ??= 'summary_large_image';
	}

	/** Both the public page and the editor apply the same layout chain, inside out. */
	private function wrap_layouts( Html $html, array $layouts, JsObject $props ): Html {
		foreach ( array_reverse( $layouts ) as $layout ) {
			if ( ( $layout['chrome'] ?? true ) === false ) {
				continue;
			}
			$layoutProps = new JsObject( // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				array(
					'params'   => $props->p['params'],
					'user'     => $props->p['user'] ?? null,
					'children' => $html,
				)
			);
			\SpacePress\App::ensureFunction( (string) $layout['component'] );
			$layoutFn = '\\SpacePressApp\\' . $layout['component']; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			$html     = Html::component( $layoutFn( ... ), $layoutProps ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		}
		return $html;
	}

	/** Resolve a collection's editor without a round trip through its public permalink. */
	public function item_canvas( \WP_Post $post, string $collection ): ?array {
		$viewer = CoreAccess::viewer();
		$path    = null === $viewer ? null : Editing::canvas_path( $post, $collection, $viewer );
		$address = null === $path ? null : Address::of( $path );
		$route   = null === $address ? null : $this->link_page( $address );
		if ( ( $route['kind']['name'] ?? null ) !== $collection || 'item' !== ( $route['editing'] ?? 'item' )
			|| ! empty( $route['prerender'] ) || ! $this->page_allowed( $route['guards'], $viewer ) ) {
			return null;
		}
		$spec   = $this->plugin->schema->collection( $collection );
		$params = $this->match_path( $address )['params'];
		$item   = new CanvasItem( $collection, $post, $spec, $route['kind']['params'], $params );
		return array(
			'styles' => $this->editing_styles( $address, $post->ID ),
			'layout' => $this->canvas_layout( $route, $params, new Viewer( $viewer->user, $item ) ),
		);
	}

	/** Resolve the active build again, including when a client reuses an older editor URL. */
	public function editable_tsx_route( Address $address ): ?string {
		$route = $this->link_page( $address );
		return 'tsx' === ( $route['editing'] ?? null ) && $this->can_edit_tsx( $route['id'] ) ? $route['id'] : null;
	}

	/**
	 * Whether the guards let this viewer open the page at this path, and only its code can change
	 * it. The page isn't rendered, so it may still turn out not to be found. A page with a
	 * parameter in its path shows data, and may have nothing at this path.
	 */
	public function edited_in_code( Address $address, Viewer $viewer ): bool {
		$route = $this->link_page( $address );
		return 'code' === ( $route['editing'] ?? null ) && false === strpbrk( $route['pattern'], ':*' ) && $this->page_allowed( $route['guards'], $viewer );
	}

	public function route_id( Address $address ): ?string {
		return $this->link_page( $address )['id'] ?? null;
	}

	/** Whether this viewer may open the page at this path. */
	public function may_open( Address $address ): bool {
		$route  = $this->link_page( $address );
		$viewer = CoreAccess::viewer();
		return null !== $route && null !== $viewer && $this->page_allowed( $route['guards'] ?? array(), $viewer );
	}

	public function can_edit_tsx( string $route_id ): bool {
		$path = $this->app['editableTsx'][ $route_id ]['path'] ?? null;
		if ( null === $path || null !== $this->plugin->unavailable() || null !== $this->plugin->schema->frontend()
			|| ! current_user_can( 'edit_pages' ) || ! current_user_can( 'edit_private_pages' )
			|| ! current_user_can( 'read_private_pages' ) || ! current_user_can( 'publish_pages' ) || Feeds::owns_path( $path ) ) {
			return false;
		}
		$route = $this->link_page( Address::of( $path ) );
		return ( $route['id'] ?? null ) === $route_id && 'tsx' === $route['editing'] && empty( $route['prerender'] ) && empty( $route['guards'] );
	}

	/** Render the page body only. The canvas supplies the same surrounding layout as the public route. */
	public function render_tsx_preview( string $route_id ): string {
		$viewer = CoreAccess::viewer();
		if ( null === $viewer?->user || ! $this->can_edit_tsx( $route_id ) ) {
			return '';
		}
		$route = $this->link_page( Address::of( $this->app['editableTsx'][ $route_id ]['path'] ) );
		$file  = $this->file( $route['page'] ?? null );
		if ( null === $file || ! is_string( $file['component'] ?? null ) ) {
			return '';
		}
		$this->plugin->app();
		\SpacePress\App::ensureFunction( $file['component'] );
		$fn    = '\\SpacePressApp\\' . $file['component'];
		$props = self::page_props( array(), $viewer );
		if ( isset( $file['search'] ) ) {
			$props->p['search'] = $this->search( $file['search'] );
		}
		return Seam::asViewer( $viewer, static fn (): string => Html::child( Html::component( $fn( ... ), $props ) ) );
	}

	/** A whole page with a fixed path as this viewer gets it, to see what it shows and that it works. */
	public function render_fixed_page( Address $address, Viewer $viewer ): void {
		$route = $this->link_page( $address );
		$page  = $this->file( $route['page'] ?? null );
		if ( null === $page ) {
			return;
		}
		$this->plugin->app();
		$props = self::page_props( array(), $viewer );
		if ( isset( $page['search'] ) ) {
			$props->p['search'] = $this->search( $page['search'] );
		}
		$restore = \SpacePress\Assets::preload_checkpoint();
		try {
			Seam::asViewer( $viewer, fn (): array => \SpacePress\Render\CollectionLoop::within( null, array(), fn (): array => $this->render( $page, $this->layouts( $route ), $props ), $props->p['search'] ?? null, $page['search'] ?? array() ) );
		} finally {
			$restore();
		}
	}

	/** Render the surrounding layout as the editor, without running the page or its metadata. */
	public function editing_layout( Address $address ): ?string {
		$route  = $this->link_page( $address );
		$params = null !== $route ? $this->match_path( $address )['params'] : array();
		if ( null === $route && is_array( $this->app['pageLayout'] ?? null ) ) {
			$route = $this->app['pageLayout'];
		}
		$viewer = CoreAccess::viewer();
		if ( null === $route || null === $viewer?->user || ! $this->page_allowed( $route['guards'] ?? array(), $viewer ) ) {
			return null;
		}
		$this->plugin->app();
		return $this->canvas_layout( $route, $params, $viewer );
	}

	private function canvas_layout( array $route, array $params, Viewer $viewer ): string {
		$props = self::page_props( $params, $viewer );
		$slot  = Html::raw( '<div data-sp-page-slot></div>' );
		return Seam::asViewer( $viewer, fn () => Html::child( $this->wrap_layouts( $slot, $this->layouts( $route ), $props ) ) );
	}

	/**
	 * What a `metadata` function returned, as a literal `metadata` compiles: an undefined field is
	 * absent, `jsonLd` is a list of JSON texts (so an empty object stays `{}`), and `jsonLd` and the
	 * classic `scripts` entries pass the checks the compiler gives a literal. A value that doesn't
	 * is the page's error, as it would be the build's.
	 *
	 * @return mixed
	 */
	private static function metadata_value( mixed $value ): mixed {
		$documents = $value instanceof JsObject ? ( $value->p['jsonLd'] ?? null ) : null;
		$meta      = Seam::toPhp( $value );
		if ( ! is_array( $meta ) ) {
			return $meta;
		}
		$meta = array_filter( $meta, static fn ( mixed $field ): bool => JsUndefined::Value !== $field );
		unset( $meta['jsonLd'] );
		if ( null !== $documents && JsUndefined::Value !== $documents ) {
			$list = $documents instanceof JsArray ? $documents->a : array( $documents );
			foreach ( $list as $document ) {
				if ( ! $document instanceof JsObject || ! self::plain_json( $document, new \SplObjectStorage() ) ) {
					throw new \SpacePress\JsError( '`metadata.jsonLd` must be a JSON-LD object, or a list of them, holding only strings, numbers, booleans, null, arrays and objects', 'TypeError' );
				}
			}
			$meta['jsonLd'] = array_map( static fn ( JsObject $document ): mixed => Js::jsonTree( $document ), $list );
		}
		return $meta;
	}

	/** Refuses a computed `metadata` that a literal one couldn't hold. */
	private static function checked_metadata( array $meta ): array {
		foreach ( array( 'openGraph', 'twitter', 'robots' ) as $group ) {
			if ( is_array( $meta[ $group ] ?? null ) ) {
				$meta[ $group ] = array_filter( $meta[ $group ], static fn ( mixed $field ): bool => JsUndefined::Value !== $field );
			}
		}
		$problem = self::metadata_problem( $meta );
		if ( null !== $problem ) {
			throw new \SpacePress\JsError( $problem, 'TypeError' );
		}
		foreach ( is_array( $meta['scripts'] ?? null ) ? $meta['scripts'] : array() as $entry ) {
			if ( is_array( $entry ) && null === self::classic_entry( $entry ) ) {
				throw new \SpacePress\JsError( '`metadata.scripts` must be a list of script module URLs, or classic scripts: { inline } (no `</script` or `<!--` in it) or { src, strategy?: "blocking" | "defer" | "async" }', 'TypeError' );
			}
		}
		return $meta;
	}

	/**
	 * What a computed `metadata` has that a literal one couldn't, as the compiler words it for a
	 * literal: the head fields' types. Null when they all hold.
	 *
	 * @param array<string, mixed> $meta
	 */
	private static function metadata_problem( array $meta ): ?string {
		$strings = static fn ( mixed $group, array $keys, array $numbers = array() ): bool => is_array( $group ) && array() === array_filter(
			$group,
			static fn ( mixed $value, mixed $key ): bool => ! ( ( in_array( $key, $keys, true ) && is_string( $value ) )
				|| ( in_array( $key, $numbers, true ) && is_int( $value ) && $value > 0 ) ),
			ARRAY_FILTER_USE_BOTH
		);
		$checks  = array(
			'ogImage'    => static fn ( mixed $v ): bool => is_string( $v ),
			'lang'       => static fn ( mixed $v ): bool => is_string( $v ),
			'viewport'   => static fn ( mixed $v ): bool => is_string( $v ) || is_array( $v ),
			'themeColor' => static fn ( mixed $v ): bool => is_string( $v ) || is_array( $v ),
			'modified'   => static fn ( mixed $v ): bool => is_string( $v ) && self::is_date( $v ),
			'openGraph'  => static fn ( mixed $v ): bool => $strings( $v, array( 'title', 'description', 'image', 'type', 'siteName', 'locale', 'imageAlt', 'imageType', 'video', 'videoType', 'url' ), array( 'imageWidth', 'imageHeight', 'videoWidth', 'videoHeight' ) )
				&& self::page_url( $v['url'] ?? '/' ),
			'twitter'    => static fn ( mixed $v ): bool => $strings( $v, array( 'card', 'site', 'title', 'description', 'image', 'imageAlt' ) ),
			'robots'     => HeadFields::are_robots( ... ),
		);
		foreach ( $checks as $field => $ok ) {
			// Fields that take several forms print what they can of any value.
			$value = is_array( $meta[ $field ] ?? null ) && in_array( $field, array( 'openGraph', 'twitter' ), true )
				? array_filter( $meta[ $field ], static fn ( string $key ): bool => HeadFields::names( $field, $key ) || ! HeadFields::known( $field, $key ), ARRAY_FILTER_USE_KEY )
				: $meta[ $field ] ?? null;
			if ( null !== $value && ! $ok( $value ) ) {
				return "`metadata.$field` has a value a literal `metadata` would refuse to build";
			}
		}
		return null;
	}

	/** A day or an ISO timestamp with its zone, as a `timestamp()` field takes one. */
	private static function is_date( string $value ): bool {
		try {
			\SpacePress\Schema::normalize( array( 'type' => 'timestamp' ), $value, 'modified', '/modified' );
			return true;
		} catch ( \SpacePress\HttpError ) {
			return false;
		}
	}

	/** Plain JSON data, as the compiler accepts for a literal `jsonLd`: no functions, dates or cycles. */
	private static function plain_json( mixed $value, \SplObjectStorage $path ): bool {
		if ( null === $value || is_bool( $value ) || is_string( $value ) || ( ( is_int( $value ) || is_float( $value ) ) && is_finite( (float) $value ) ) ) {
			return true;
		}
		if ( ! $value instanceof JsObject && ! $value instanceof JsArray ) {
			return false;
		}
		if ( $path->offsetExists( $value ) ) {
			return false;
		}
		$path[ $value ] = true;
		$items          = $value instanceof JsArray ? $value->a : $value->p;
		foreach ( $items as $item ) {
			// An undefined property is left out of the JSON, as the compiler leaves it out.
			if ( ! ( $value instanceof JsObject && JsUndefined::Value === $item ) && ! self::plain_json( $item, $path ) ) {
				return false;
			}
		}
		unset( $path[ $value ] );
		return true;
	}

	/**
	 * A classic `metadata.scripts` entry checked as the compiler checks a literal one: `{ inline }`
	 * (text a `<script>` can hold, blocking only) or `{ src, strategy? }`, never both and nothing
	 * else. Answers the entry with its strategy, or null when it isn't one.
	 *
	 * @param array<mixed> $entry
	 * @return array{inline?: string, src?: string, strategy: string}|null
	 */
	private static function classic_entry( array $entry ): ?array {
		$entry = array_filter( $entry, static fn ( mixed $field ): bool => JsUndefined::Value !== $field && null !== $field );
		if ( array() !== array_diff( array_keys( $entry ), array( 'inline', 'src', 'strategy' ) ) ) {
			return null;
		}
		$strategy = $entry['strategy'] ?? 'blocking';
		if ( ! in_array( $strategy, array( 'blocking', 'defer', 'async' ), true ) ) {
			return null;
		}
		$entry['strategy'] = $strategy;
		if ( array_key_exists( 'inline', $entry ) ) {
			$code = $entry['inline'];
			$ok   = is_string( $code ) && ! array_key_exists( 'src', $entry ) && 'blocking' === $strategy
				&& ! str_contains( strtolower( $code ), '</script' ) && ! str_contains( $code, '<!--' );
			return $ok ? $entry : null;
		}
		return self::script_src( $entry['src'] ?? null ) ? $entry : null;
	}

	private static function user_prop( Viewer $viewer ): ?JsObject {
		if ( null === $viewer->user ) {
			return null;
		}
		return new JsObject(
			array(
				'id'   => (int) $viewer->user['id'],
				'name' => (string) $viewer->user['name'],
				'role' => (string) $viewer->user['role'],
			)
		);
	}

	/**
	 * Metadata from the root layout down: later files override earlier ones field by field
	 * (`openGraph` and `twitter` too), `links`, `scripts` and `jsonLd` add up (each once), and the
	 * nearest layout's `title.template` wraps the page's own title.
	 *
	 * @param list<array<string, mixed>> $metadata
	 * @return array<string, mixed>
	 */
	public static function head( array $metadata, string $path = '/' ): array {
		if ( in_array( 'next', array_column( $metadata, 'merge' ), true ) ) {
			// Each layer's links, scripts and JSON-LD still add up.
			$above = self::head( array_map( static fn ( array $meta ): array => array_intersect_key( $meta, array_flip( array( 'lang', 'links', 'scripts', 'jsonLd', 'meta', 'htmlClass', 'bodyClass' ) ) ), $metadata ) );
			return HeadFields::next( array_map( self::resolve_metadata_assets( ... ), $metadata ), $above, SiteMeta::defaults()['openGraph']['image'] ?? null, $path );
		}
		$link_canonical = null;
		$template       = null;
		$title          = null;
		$out            = array();
		$seen_json_ld   = array();
		// `defineConfig({ meta })` first, so the root layout and the page override it field by field.
		foreach ( array( SiteMeta::defaults(), ...$metadata ) as $meta ) {
			unset( $meta['beside'] );
			// Expand the shorthand before merging each layer so a page can override a layout's card.
			if ( isset( $meta['ogImage'] ) ) {
				$meta['openGraph']['image'] ??= $meta['ogImage'];
				unset( $meta['ogImage'] );
			}
			foreach ( self::resolve_metadata_assets( $meta ) as $key => $value ) {
				// An undefined field is absent: it keeps what a layout set.
				if ( JsUndefined::Value === $value ) {
					continue;
				}
				if ( 'title' === $key ) {
					if ( is_array( $value ) ) {
						$template              = $value['template'] ?? null;
						$title                 = $value['absolute'] ?? $value['default'] ?? $title;
						$out['titleIsDefault'] = true;
					} elseif ( is_string( $value ) ) {
						$title                 = $value;
						$out['titleIsDefault'] = false;
					}
					continue;
				}
				if ( ( 'htmlClass' === $key || 'bodyClass' === $key ) && is_string( $value ) ) {
					$out[ $key ] = trim( ( $out[ $key ] ?? '' ) . ' ' . $value );
					continue;
				}
				if ( ( 'scripts' === $key || 'meta' === $key ) && is_array( $value ) ) {
					// Each layout's scripts and the page's all appear, each once, layouts' first.
					$out[ $key ] = self::once( array( ...( $out[ $key ] ?? array() ), ...array_values( $value ) ) );
					continue;
				}
				if ( 'jsonLd' === $key && is_array( $value ) ) {
					// Each layout's JSON-LD and the page's all appear, each once, layouts' first.
					// Keep decoded objects through dedup so json_ld() encodes once without re-parsing.
					$out['jsonLd'] ??= array();
					foreach ( $value as $entry ) {
						$doc = is_string( $entry ) ? json_decode( $entry ) : $entry;
						if ( ! is_object( $doc ) ) {
							continue;
						}
						$norm = self::sorted_keys( $doc );
						$sig  = json_encode( $norm, JSON_INVALID_UTF8_SUBSTITUTE ) ?: serialize( $norm ); // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- An unencodable value still has an identity.
						if ( ! isset( $seen_json_ld[ $sig ] ) ) {
							$seen_json_ld[ $sig ] = true;
							$out['jsonLd'][]      = $doc;
						}
					}
					continue;
				}
				if ( 'links' === $key && is_array( $value ) ) {
					// Each link once, the first as written. Two links are the same whatever order
					// their keys are in, and a stylesheet's default type is left out of the comparison.
					$links        = array( ...( $out['links'] ?? array() ), ...array_values( $value ) );
					$seen         = array();
					$out['links'] = array();
					foreach ( $links as $link ) {
						// A generic canonical is a fallback for metadata.canonical. Keep other
						// relations on the same link, then deduplicate what remains.
						if ( is_array( $link ) && is_string( $link['rel'] ?? null ) && false !== stripos( $link['rel'], 'canonical' ) && is_string( $link['href'] ?? null ) && '' !== $link['href'] ) {
							$relations = preg_split( '/[\x09\x0a\x0c\x0d ]+/', $link['rel'], -1, PREG_SPLIT_NO_EMPTY );
							$other     = array_filter( $relations, static fn ( string $rel ): bool => 'canonical' !== strtolower( $rel ) );
							if ( $relations !== $other ) {
								$link_canonical = $link['href'];
								if ( array() === $other ) {
									continue;
								}
								$link['rel'] = implode( ' ', $other );
							}
						}
						$key = $link;
						if ( is_array( $key ) ) {
							if ( ( $key['rel'] ?? null ) === 'stylesheet' && ( $key['type'] ?? null ) === 'text/css' ) {
								unset( $key['type'] );
							}
							ksort( $key );
						}
						// Invalid UTF-8 is substituted, not a failed encoding every such link would share.
						$key = json_encode( $key, JSON_INVALID_UTF8_SUBSTITUTE ) ?: serialize( $key ); // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
						if ( ! isset( $seen[ $key ] ) ) {
							$seen[ $key ]   = true;
							$out['links'][] = $link;
						}
					}
					continue;
				}
				if ( ( 'openGraph' === $key || 'twitter' === $key || 'robots' === $key ) && is_array( $value ) ) {
					// Descriptors belong to the specific asset. A layout can still supply defaults without naming an image.
					if ( isset( $out[ $key ]['image'], $value['image'] ) && $value['image'] !== $out[ $key ]['image'] && JsUndefined::Value !== $value['image'] ) {
						unset( $out[ $key ]['imageWidth'], $out[ $key ]['imageHeight'], $out[ $key ]['imageType'], $out[ $key ]['imageAlt'] );
					}
					// A page sets only what it changes: its image, say, under the layout's type.
					$out[ $key ] = array_filter( $value, static fn ( $v ) => null !== $v && JsUndefined::Value !== $v ) + ( $out[ $key ] ?? array() );
					continue;
				}
				if ( null !== $value ) {
					$out[ $key ] = $value;
				}
			}
		}
		if ( null !== $title && null !== $template && ! ( $out['titleIsDefault'] ?? false ) ) {
			$title = str_replace( '%s', $title, (string) $template );
		}
		if ( null !== $link_canonical && ! isset( $out['canonical'] ) ) {
			$out['canonical'] = $link_canonical;
		}
		$canonical = $out['alternates']['canonical'] ?? null;
		if ( ! isset( $out['canonical'] ) && null !== $canonical ) {
			$out['canonical'] = is_array( $canonical ) ? $canonical['url'] ?? null : (string) $canonical;
		}
		unset( $out['titleIsDefault'] );
		$out['title'] = $title ?? get_bloginfo( 'name' );
		return $out;
	}

	/**
	 * Each value once, the first as written: two entries are the same whatever order their keys are
	 * in. `$identity` maps a value to what it is compared by.
	 *
	 * @param list<mixed> $values
	 * @return list<mixed>
	 */
	private static function once( array $values, ?\Closure $identity = null ): array {
		$seen = array();
		$out  = array();
		foreach ( $values as $value ) {
			$key = null === $identity ? $value : $identity( $value );
			if ( is_array( $key ) ) {
				ksort( $key );
			}
			$key = json_encode( $key, JSON_INVALID_UTF8_SUBSTITUTE ) ?: serialize( $key ); // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- An unencodable value still has an identity.
			if ( ! isset( $seen[ $key ] ) ) {
				$seen[ $key ] = true;
				$out[]        = $value;
			}
		}
		return $out;
	}

	/** Decoded JSON with every object's keys in order (lists keep theirs), to compare documents by. */
	private static function sorted_keys( mixed $value ): mixed {
		if ( $value instanceof \stdClass ) {
			$fields = array_map( self::sorted_keys( ... ), get_object_vars( $value ) );
			ksort( $fields, SORT_STRING );
			return array( 'object' => $fields );
		}
		return is_array( $value ) ? array_map( self::sorted_keys( ... ), $value ) : $value;
	}

	/**
	 * Resolve compiled static metadata asset references (`['$spAsset' => '<file>']`) to their
	 * runtime `wp-content/` URLs via {@see \SpacePress\Assets::url()}.
	 *
	 * @param array<string, mixed> $meta
	 * @return array<string, mixed>
	 */
	private static function resolve_metadata_assets( array $meta ): array {
		foreach ( $meta as $key => $value ) {
			if ( is_array( $value ) ) {
				$meta[ $key ] = is_string( $value['$spAsset'] ?? null ) ? \SpacePress\Assets::url( $value['$spAsset'] ) : self::resolve_metadata_assets( $value );
			}
		}
		return $meta;
	}

	/** A script URL from `metadata.scripts`: a path on this site, an https:// URL or an app asset URL. */
	private static function script_src( mixed $src ): bool {
		return is_string( $src ) && ( ( str_starts_with( $src, '/' ) && ! str_starts_with( $src, '//' ) )
			|| str_starts_with( $src, 'https://' )
			|| \SpacePress\Assets::is_plugin_url( $src ) );
	}

	/**
	 * `metadata.scripts`, through WordPress's script APIs so plugins that manage scripts (and add
	 * CSP nonces) see them. A string is a script module (the script-module API). An object is a
	 * classic script: `inline` text, or a `src` that blocks (`strategy` "blocking") or loads with
	 * `defer`/`async`. Blocking ones print first in `<head>`, in order, before any stylesheet, so a
	 * theme or signed-in hint is in place before the page paints and never waits on CSS.
	 * Sources are imported app asset URLs (`wp-content/...`), site-relative paths (files in
	 * `public/` resolve directly to `wp-content/.../public/...` with `?spv=<hash>`), and `https://` URLs.
	 *
	 * @param array<string, mixed> $head
	 */
	private function scripts( array $head ): void {
		$classic = array();
		$client  = null;
		foreach ( is_array( $head['scripts'] ?? null ) ? $head['scripts'] : array() as $entry ) {
			if ( is_array( $entry ) ) {
				$entry = self::classic_entry( $entry );
				if ( null === $entry ) {
					continue;
				}
				// One tag per script: named twice (a layout and its page), the stricter strategy
				// wins, blocking over defer over async, at the place it was first named.
				$key = isset( $entry['inline'] ) ? 'inline:' . $entry['inline'] : 'src:' . $entry['src'];
				if ( ! isset( $classic[ $key ] ) || self::STRATEGY_RANK[ $entry['strategy'] ] > self::STRATEGY_RANK[ $classic[ $key ]['strategy'] ] ) {
					$classic[ $key ] = isset( $classic[ $key ] ) ? array( 'strategy' => $entry['strategy'] ) + $classic[ $key ] : $entry;
				}
				continue;
			}
			if ( ! self::script_src( $entry ) ) {
				continue;
			}
			$src    = $entry;
			$handle = 'spacepress-app-script-' . substr( md5( $src ), 0, 12 );
			$url    = $this->script_url( $src );
			$client ??= Plugin::instance()?->schema->commerce() !== null && \SpacePress\Islands::registerClient();
			wp_register_script_module( $handle, $url, $client ? array( \SpacePress\Islands::CLIENT ) : array(), null );
			wp_enqueue_script_module( $handle );
			// A <Link> that swaps the router region onto a page naming this module loads it then,
			// as it loads a client component's store.
			wp_interactivity()->add_client_navigation_support_to_script_module( $handle );
			if ( $client ) {
				\SpacePress\Islands::useClient();
			}
		}
		$blocking = array();
		foreach ( $classic as $entry ) {
			$print = $this->classic_script( $entry );
			if ( null !== $print ) {
				$blocking[] = $print;
			}
		}
		if ( array() !== $blocking ) {
			// After the document's charset, viewport and title (priorities 0 and 1), before the
			// metadata's links (2, added after this) and the styles (8). SpacePress's own document
			// prints them itself, before its links ({@see plain()}).
			$this->headScripts = static function () use ( $blocking ): void { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Matches the headTags property.
				foreach ( $blocking as $print ) {
					$print();
				}
			};
			add_action( 'wp_head', $this->headScripts, 2 ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Matches the headTags property.
		}
	}

	/** A `metadata.scripts` path or URL as the URL the page loads. */
	private function script_url( string $src ): string {
		return str_starts_with( $src, '/' )
			? ( PublicFiles::script_url( $this->plugin, $src ) ?? self::absolute( $src ) )
			: $src;
	}

	/**
	 * One checked classic `metadata.scripts` entry ({@see classic_entry()}). A deferred or async one
	 * is enqueued for the head's scripts; a blocking one answers the callback that prints it at the
	 * top of `<head>`. That prints the one handle through WP_Scripts, without firing the
	 * `wp_print_scripts` action again for each script.
	 *
	 * @param array{inline?: string, src?: string, strategy: string} $entry
	 */
	private function classic_script( array $entry ): ?\Closure {
		if ( isset( $entry['inline'] ) ) {
			$code = $entry['inline'];
			$id   = 'spacepress-app-inline-' . substr( md5( $code ), 0, 12 );
			return static fn () => wp_print_inline_script_tag( $code, array( 'id' => $id ) );
		}
		$strategy = $entry['strategy'];
		$handle   = 'spacepress-app-classic-' . substr( md5( $entry['src'] ), 0, 12 );
		$args     = 'blocking' === $strategy ? array( 'in_footer' => false ) : array(
			'in_footer' => false,
			'strategy'  => $strategy,
		);
		wp_register_script( $handle, $this->script_url( $entry['src'] ), array(), null, $args ); // phpcs:ignore WordPress.WP.EnqueuedResourceParameters.MissingVersion -- The URL carries its own content version.
		if ( 'blocking' !== $strategy ) {
			wp_enqueue_script( $handle );
			return null;
		}
		return static fn () => wp_scripts()->do_items( array( $handle ) );
	}

	/** A page's address, as `page_url()` in src/pipeline/app.rs explains it: what `esc_url()` prints unchanged, without a user name. */
	public static function page_url( string $url ): bool {
		return 0 === preg_match( '#[\x00-\x1f\x7f"<>\\\\^`{}]|%0[ad]|;//#i', $url )
			&& ( 1 === preg_match( '#^/(?!/)#', $url )
				|| ( 1 === preg_match( '#^https?://(?!/)(?![^/?\#]*@)#i', $url ) && \SpacePress\JsUrl::canParse( $url ) ) );
	}

	/** A path on this site (`/og/a.png`) as an absolute URL; anything else as it is. */
	private static function absolute( string $url ): string {
		return str_starts_with( $url, '/' ) && ! str_starts_with( $url, '//' ) ? home_url( $url ) : $url;
	}

	/** A `public/` file path as its direct `wp-content/` URL, falling back to {@see absolute()}. */
	private static function public_asset_url( string $url ): string {
		if ( str_starts_with( $url, '/' ) && ! str_starts_with( $url, '//' ) ) {
			$plugin = self::$instance?->plugin ?? Plugin::instance();
			if ( null !== $plugin ) {
				$resolved = PublicFiles::url( $plugin, $url );
				if ( null !== $resolved ) {
					return $resolved;
				}
			}
			return home_url( $url );
		}
		return $url;
	}

	/**
	 * A same-site URL path as a link to it is written: a page's path at its one address
	 * ({@see canonical()}), so a link or a `rel="canonical"` never points at a redirect. Its query
	 * and fragment are kept; anything else is as it is.
	 */
	public static function href( string $url ): string {
		if ( ! str_starts_with( $url, '/' ) || str_starts_with( $url, '//' ) ) {
			return $url;
		}
		$path = substr( $url, 0, strcspn( $url, '?#' ) );
		return ( self::$instance?->canonical( Address::of( $path ) ) ?? $path ) . substr( $url, strlen( $path ) );
	}

	/** `<meta name="viewport">`: the metadata's own, else the responsive default. */
	private static function viewport( array $head ): void {
		$viewport = HeadFields::viewport( $head['viewport'] ?? null ) ?? '';
		$viewport = '' !== $viewport ? $viewport : 'width=device-width, initial-scale=1';
		echo '<meta name="viewport" content="' . esc_attr( $viewport ) . "\">\n";
	}

	/**
	 * The head's Open Graph and Twitter card tags and its extra `<link>`s, from `metadata.openGraph`,
	 * `metadata.twitter` and `metadata.links` (without its module preloads). Open Graph's title and description default to the
	 * page's own, and its URL is `openGraph.url`, else the canonical one; a path is made absolute,
	 * as the protocol wants.
	 *
	 * @param array<string, mixed> $head
	 */
	public static function social( array $head ): string {
		$out   = '';
		$graph = is_array( $head['openGraph'] ?? null ) ? $head['openGraph'] : null;
		$meta  = static function ( string $attribute, string $name, mixed $content, bool $url = false ) use ( &$out ): void {
			if ( is_int( $content ) ) {
				$content = (string) $content;
			}
			if ( is_string( $content ) && '' !== $content ) {
				$out .= '<meta ' . $attribute . '="' . $name . '" content="' . ( $url ? esc_url( $content ) : esc_attr( $content ) ) . "\">\n";
			}
		};
		$asset = static fn ( mixed $url ): ?string => is_string( $url ) && '' !== $url ? self::public_asset_url( $url ) : null;
		if ( null !== $graph ) {
			$meta( 'property', 'og:type', $graph['type'] ?? 'website' );
			$meta( 'property', 'og:site_name', $graph['siteName'] ?? null );
			$meta( 'property', 'og:locale', $graph['locale'] ?? null );
			$meta( 'property', 'og:title', $graph['title'] ?? $head['title'] ?? null );
			$meta( 'property', 'og:description', $graph['description'] ?? $head['description'] ?? null );
			$url = $graph['url'] ?? $head['canonical'] ?? null;
			$meta( 'property', 'og:url', is_string( $url ) ? self::absolute( self::href( $url ) ) : null, true );
			$image = $asset( $graph['image'] ?? null );
			if ( null !== $image ) {
				$meta( 'property', 'og:image', $image, true );
				$meta( 'property', 'og:image:width', $graph['imageWidth'] ?? null );
				$meta( 'property', 'og:image:height', $graph['imageHeight'] ?? null );
				$meta( 'property', 'og:image:alt', $graph['imageAlt'] ?? null );
				$meta( 'property', 'og:image:type', $graph['imageType'] ?? null );
			}
			$video = $asset( $graph['video'] ?? null );
			if ( null !== $video ) {
				$meta( 'property', 'og:video', $video, true );
				if ( str_starts_with( $video, 'https://' ) ) {
					$meta( 'property', 'og:video:secure_url', $video, true );
				}
				$meta( 'property', 'og:video:type', $graph['videoType'] ?? null );
				$meta( 'property', 'og:video:width', $graph['videoWidth'] ?? null );
				$meta( 'property', 'og:video:height', $graph['videoHeight'] ?? null );
			}
		}
		$twitter = is_array( $head['twitter'] ?? null ) ? $head['twitter'] : null;
		if ( null !== $twitter ) {
			$meta( 'name', 'twitter:card', $twitter['card'] ?? null );
			$meta( 'name', 'twitter:site', $twitter['site'] ?? null );
			$meta( 'name', 'twitter:title', $twitter['title'] ?? null );
			$meta( 'name', 'twitter:description', $twitter['description'] ?? null );
			$image = $asset( $twitter['image'] ?? null );
			$meta( 'name', 'twitter:image', $image, true );
			if ( null !== $image ) {
				$meta( 'name', 'twitter:image:alt', $twitter['imageAlt'] ?? null );
			}
		}
		$meta( 'name', 'theme-color', $head['themeColor'] ?? null );
		$out .= $head['tags'] ?? HeadFields::tags( $head );
		foreach ( is_array( $head['meta'] ?? null ) ? $head['meta'] : array() as $tag ) {
			$attribute = isset( $tag['property'] ) ? 'property' : 'name';
			$out      .= HeadFields::meta( $attribute, (string) ( $tag[ $attribute ] ?? '' ), $tag['content'] ?? null, $tag['media'] ?? null );
		}
		return $out . self::links( $head, false ) . self::json_ld( $head );
	}

	/**
	 * The `<link>`s of `metadata.links`: only its module preloads, which go after the import map
	 * ({@see \SpacePress\Assets::module_preload_hook()}), or all the others.
	 *
	 * @param array<string, mixed> $head
	 */
	private static function links( array $head, bool $modules ): string {
		$out = '';
		foreach ( is_array( $head['links'] ?? null ) ? $head['links'] : array() as $link ) {
			if ( ! is_array( $link ) || ! is_string( $link['rel'] ?? null ) || ! is_string( $link['href'] ?? null ) || '' === $link['rel'] || '' === $link['href']
				|| ( 1 === preg_match( '/(?<!\S)modulepreload(?!\S)/i', $link['rel'] ) ) !== $modules ) {
				continue;
			}
			$attributes = '';
			foreach ( array( 'type', 'hreflang', 'title', 'sizes', 'as', 'media', 'color', 'fetchpriority' ) as $name ) {
				if ( is_string( $link[ $name ] ?? null ) && '' !== $link[ $name ] ) {
					$attributes .= ' ' . $name . '="' . esc_attr( $link[ $name ] ) . '"';
				}
			}
			// `crossorigin` with no value is `anonymous`, as fonts are fetched.
			if ( is_string( $link['crossorigin'] ?? null ) ) {
				$attributes .= '' === $link['crossorigin'] ? ' crossorigin' : ' crossorigin="' . esc_attr( $link['crossorigin'] ) . '"';
			}
			$out .= '<link rel="' . esc_attr( $link['rel'] ) . '" href="' . esc_url( self::public_asset_url( $link['href'] ) ) . '"' . $attributes . ">\n";
		}
		return $out;
	}

	/**
	 * `metadata.jsonLd`: each document in its own `<script type="application/ld+json">`, printed
	 * through WordPress so CSP filters see it. `<`, `>` and `&` are escaped inside the JSON, so no
	 * value can close the script or open a comment.
	 *
	 * @param array<string, mixed> $head
	 */
	private static function json_ld( array $head ): string {
		$out = '';
		foreach ( is_array( $head['jsonLd'] ?? null ) ? $head['jsonLd'] : array() as $entry ) {
			$document = is_object( $entry ) ? $entry : ( is_string( $entry ) ? json_decode( $entry ) : null );
			if ( ! is_object( $document ) ) {
				continue;
			}
			$json = wp_json_encode( $document, JSON_HEX_TAG | JSON_HEX_AMP | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE );
			if ( is_string( $json ) ) {
				$out .= wp_get_inline_script_tag( $json, array( 'type' => 'application/ld+json' ) );
			}
		}
		return $out;
	}

	// ------------------------------------------------------------------ output

	/** @param array<string, string> $headers */
	private function emit( int $status, array $headers, string|\Closure $body ): never {
		if ( $body instanceof \Closure || ( $status >= 400 && 'private, no-store' === ( $headers['Cache-Control'] ?? null ) ) ) {
			// Remove whole-page buffers and stray plugin output. Leave the host's
			// chunked output handlers in place to enforce its response policy.
			while ( ob_get_level() > 0 ) {
				$buffer = ob_get_status();
				if ( $buffer['chunk_size'] > 0 || ! ( $buffer['flags'] & PHP_OUTPUT_HANDLER_REMOVABLE ) ) {
					break;
				}
				ob_end_clean();
			}
		}
		$cc          = null;
		$has_etag    = false;
		$sets_cookie = false;
		foreach ( $headers as $name => $value ) {
			$lower = strtolower( (string) $name );
			if ( 'cache-control' === $lower ) {
				$cc = (string) $value;
				unset( $headers[ $name ] ); // Cache::guard() sends it.
			} elseif ( 'etag' === $lower ) {
				$has_etag = true;
			} elseif ( 'set-cookie' === $lower ) {
				$sets_cookie = true;
			}
		}
		if ( ! $sets_cookie && preg_grep( '/^set-cookie:/i', headers_list() ) !== array() ) {
			$sets_cookie = true;
		}
		$method    = strtoupper( (string) ( $_SERVER['REQUEST_METHOD'] ?? 'GET' ) );
		$has_auth  = ( $_SERVER['HTTP_AUTHORIZATION'] ?? '' ) !== ''
			|| ( $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '' ) !== ''
			|| isset( $_SERVER['PHP_AUTH_USER'] );
		$is_public = 200 === $status
			&& ! $this->rewritten_miss
			&& ( 'GET' === $method || 'HEAD' === $method )
			&& is_string( $cc )
			&& str_starts_with( strtolower( trim( $cc ) ), 'public' )
			&& ! \SpacePress\Render\Cache::refuses( $cc )
			&& preg_match( '/(?:s-maxage|max-age)=([1-9]\d*)/i', $cc ) === 1
			&& ! $sets_cookie
			&& ! \SpacePress\Render\Cache::asked()
			&& ! $has_auth
			&& ! ( function_exists( 'is_user_logged_in' ) && is_user_logged_in() )
			&& ! isset( $_COOKIE['pll_language'] )
			&& ! isset( $_COOKIE['wp_lang'] )
			&& ! \SpacePress\Render\Cache::viewerCookie()
			&& ! ( function_exists( 'get_option' )
				&& ! RoutePlan::sitePublic() );
		if ( $body instanceof \Closure ) {
			// A verified attachment already has a digest. Never buffer it in Batcache
			// or advertise a private request as a publicly reusable download.
			if ( \SpacePress\Validator::matches( $headers['ETag'] ) ) {
				$status    = 304;
				$body      = '';
				$is_public = false;
				unset( $headers['Content-Length'], $headers['Content-Range'] );
			}
			if ( ! $is_public ) {
				$cc = \SpacePress\Render\Cache::PRIVATE;
			}
		}
		// On public cacheable GET/HEAD route.ts responses, emit ETag + edge-safe 304 Not Modified
		// and advertise `A8C-Edge-Cache: cache` so WP Cloud Edge CDN caches them off PHP.
		if ( $is_public && is_string( $body ) && '' !== $body && ! $has_etag ) {
			$etag = \SpacePress\Validator::bytes( $body );
			if ( \SpacePress\Validator::matches( $etag ) ) {
				status_header( 304 );
				\SpacePress\Render\Cache::guard( \SpacePress\Render\Cache::PRIVATE, false );
				foreach ( $headers as $name => $value ) {
					$lower = strtolower( (string) $name );
					if ( 'vary' === $lower || str_starts_with( $lower, 'access-control-' ) ) {
						header( $name . ': ' . $value, true );
					}
				}
				header( 'ETag: ' . $etag, true );
				exit;
			}
			$headers['ETag'] = $etag;
		}
		status_header( $status );
		\SpacePress\Render\Cache::guard( $cc, $is_public );
		foreach ( $headers as $name => $value ) {
			header( $name . ': ' . $value, true );
		}
		if ( $body instanceof \Closure && function_exists( 'batcache_cancel' ) ) {
			batcache_cancel();
		}
		if ( 'HEAD' !== $method ) {
			\SpacePress\Response::emit( $body );
		}
		exit;
	}

	/** @param array<string, mixed> $head */
	private function document( int $status, array $head, string $body ): never {
		status_header( $status );
		if ( str_starts_with( $this->cacheControl, 'private' ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			self::private_response( \SpacePress\Render\Prebuilt::prerendering() );
		} else {
			\SpacePress\Render\Cache::guard( $this->cacheControl, true, true ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		}
		// Never store non-200 documents (such as short-TTL public 404s) in origin Batcache.
		if ( 200 !== $status && function_exists( 'batcache_cancel' ) ) {
			batcache_cancel();
		}
		if ( \SpacePress\Render\Prebuilt::prerendering() ) {
			// The prebuild writes a file only from an answer the router rendered for it.
			header( 'X-SpacePress-Prerendered: 1' );
		}
		header( 'Content-Type: text/html; charset=' . get_option( 'blog_charset' ) );
		// SpacePress writes the only <title> and canonical for its pages.
		remove_action( 'wp_head', '_wp_render_title_tag', 1 );
		remove_action( 'wp_head', '_block_template_render_title_tag', 1 );
		remove_action( 'wp_head', 'rel_canonical' );
		// Capability-driven <head>: strip blog/XML-RPC defaults that the app does not declare.
		$has_native_posts = $this->plugin->schema->has_native_posts();
		$has_comments     = $this->plugin->schema->has_comments();
		if ( ! $this->plugin->schema->xmlrpc() ) {
			remove_action( 'wp_head', 'rsd_link' );
		}
		if ( ! $has_native_posts || ! is_singular( 'post' ) ) {
			remove_action( 'wp_head', 'wp_shortlink_wp_head', 10 );
		}
		if ( ! $has_native_posts ) {
			remove_action( 'wp_head', 'feed_links', 2 );
		}
		foreach ( is_array( $head['links'] ?? null ) ? $head['links'] : array() as $link ) {
			if ( ! is_array( $link ) || ! is_string( $link['rel'] ?? null ) || ! is_string( $link['href'] ?? null ) || '' === $link['href'] ) {
				continue;
			}
			$relations = preg_split( '/[\x09\x0a\x0c\x0d ]+/', strtolower( $link['rel'] ), -1, PREG_SPLIT_NO_EMPTY );
			if ( in_array( 'preload', $relations, true ) && is_string( $link['as'] ?? null ) && 'font' === strtolower( $link['as'] ) ) {
				\SpacePress\Assets::disable_auto_font_preload();
			}
			// A page that declares its own icons owns them: WordPress's site icon would repeat them.
			if ( array() !== array_intersect( array( 'icon', 'apple-touch-icon', 'apple-touch-icon-precomposed' ), $relations ) ) {
				// Only what this page took away comes back if it fails (a plugin may have unhooked it).
				$this->own_icons = remove_action( 'wp_head', 'wp_site_icon', 99 ) || $this->own_icons;
			}
			// A declared site feed replaces only core's posts link. Keep comments and contextual feeds.
			if ( $has_native_posts && in_array( 'alternate', $relations, true ) && is_string( $link['type'] ?? null )
				&& 0 === strcasecmp( trim( explode( ';', $link['type'], 2 )[0] ), feed_content_type() ) ) {
				$this->hide_posts_feed ??= static fn (): bool => false;
				add_filter( 'feed_links_show_posts_feed', $this->hide_posts_feed );
			}
		}
		if ( ! $has_native_posts && ! $has_comments ) {
			remove_action( 'wp_head', 'feed_links_extra', 3 );
		}
		if ( ! $has_comments ) {
			add_filter( 'feed_links_show_comments_feed', '__return_false' );
			add_filter( 'feed_links_extra_show_post_comments_feed', '__return_false' );
		}
		if ( isset( $head['icons'] ) ) {
			$this->own_icons = remove_action( 'wp_head', 'wp_site_icon', 99 ) || $this->own_icons;
		}
		if ( isset( $head['tags'] ) ) {
			remove_filter( 'wp_robots', 'wp_robots_max_image_preview_large' );
			// The Markdown copy keeps its address and `Link` header. The head has what the app wrote.
			remove_action( 'wp_head', array( MarkdownTwins::class, 'linkTag' ), 1 );
		}
		$robots = $head['robots'] ?? null;
		$robots = is_string( $robots ) ? array( 'rules' => $robots ) : $robots;
		if ( isset( $robots['rules'] ) ) {
			// Rules written as text say which ones they are, so nothing WordPress adds joins them.
			add_filter(
				'wp_robots',
				static fn ( array $r ): array => empty( $r['noindex'] ) ? HeadFields::directives( $robots ) : $r + HeadFields::directives( $robots ),
				PHP_INT_MAX
			);
		}
		if ( \SpacePress\Render\SearchView::marked() || \SpacePress\Commerce\Module::privateRequest( $this->plugin ) ) {
			// A results page is no page to index: as the header and the meta tag.
			$robots = array( 'index' => false ) + ( is_array( $robots ) ? $robots : array() );
			header( 'X-Robots-Tag: noindex' );
		}
		if ( is_array( $robots ) || 200 !== $status ) {
			add_filter(
				'wp_robots',
				static function ( array $r ) use ( $robots, $status ): array {
					$noindex = 200 !== $status || ( $robots['index'] ?? true ) === false || ! empty( $r['noindex'] );
					if ( $noindex ) {
						$r['noindex'] = true;
						unset( $r['index'], $r['max-image-preview'] );
					} elseif ( ( $robots['index'] ?? null ) === true ) {
						$r = array( 'index' => true ) + $r;
					}
					if ( ( $robots['follow'] ?? true ) === false ) {
						$r['nofollow'] = true;
						unset( $r['follow'] );
					} elseif ( ( $robots['follow'] ?? null ) === true && empty( $r['nofollow'] ) ) {
						$r = array_slice( $r, 0, (int) isset( $r['index'] ), true ) + array( 'follow' => true ) + $r;
					}
					// `maxImagePreview` replaces WordPress's own (large on a public site); never on a noindex page.
					if ( ! $noindex && is_string( $robots['maxImagePreview'] ?? null ) ) {
						$r['max-image-preview'] = $robots['maxImagePreview'];
					}
					return $r + array_diff_key( HeadFields::directives( $robots ), array_flip( array( 'index', 'noindex', 'follow', 'nofollow', ...( $noindex ? array( 'max-image-preview' ) : array() ) ) ) );
				}
			);
		}
		[$styles, $preloads] = $head['block_assets'] ?? array( array(), array() );
		\SpacePress\Assets::enqueue( array_values( array_unique( array_merge( $this->styles, $styles ) ) ), array_merge( $this->preloads, $preloads ) );
		add_action( 'wp_head', array( ThemeStyles::class, 'global_styles' ), 2 );
		\SpacePress\Render\Live::enqueue();
		$pages = array_filter( $this->app['routes'], static fn ( array $route ): bool => null !== ( $route['page'] ?? null ) );
		Navigation::enqueue( plugins_url( 'sp/Render/client/router.js', Runtime::file() ), array_values( array_unique( array_merge( array(), ...array_values( array_map( $this->declared( ... ), $pages ) ) ) ) ) );
		\SpacePress\Islands::registerClient();
		\SpacePress\Islands::enqueue();
		\SpacePress\Render\Ui::enqueue();
		$this->scripts( $head );
		if ( ( $_SERVER['REQUEST_METHOD'] ?? 'GET' ) === 'HEAD' ) {
			\SpacePress\Render\Cache::complete();
			exit;
		}
		\SpacePress\Render\Forms::expire( 'document' );
		$this->plain( $head, $body, $status );
	}

	/**
	 * Issue a WordPress redirect and validate the final post-filter `wp_redirect` location and
	 * `wp_redirect_status` before emitting shared edge cache headers.
	 */
	private static function send_filtered_redirect( string $location, int $status, bool $safe, bool $shareable, int $window = \SpacePress\Render\Cache::WINDOW, bool $private_on_cancel = true ): bool {
		$final_location = $location;
		$final_status   = $status;
		$observe_loc    = static function ( mixed $loc ) use ( &$final_location ): mixed {
			$final_location = is_string( $loc ) ? $loc : '';
			return $loc;
		};
		$observe_status = static function ( mixed $code ) use ( &$final_status ): mixed {
			$final_status = (int) $code;
			return $code;
		};
		add_filter( 'wp_redirect', $observe_loc, PHP_INT_MAX, 1 );
		add_filter( 'wp_redirect_status', $observe_status, PHP_INT_MAX, 1 );
		try {
			$sent = $safe ? wp_safe_redirect( $location, $status ) : wp_redirect( $location, $status );
		} finally {
			remove_filter( 'wp_redirect', $observe_loc, PHP_INT_MAX );
			remove_filter( 'wp_redirect_status', $observe_status, PHP_INT_MAX );
		}
		if ( ! $sent ) {
			if ( $private_on_cancel ) {
				self::send_redirect_cache( false, $window );
			}
			return false;
		}
		$final_shareable = $shareable
			&& '' !== $final_location
			&& ! str_contains( $final_location, '?' )
			&& in_array( $final_status, array( 301, 308 ), true );
		self::send_redirect_cache( $final_shareable, $window );
		return true;
	}

	private static function send_redirect_cache( bool $shareable, int $window = \SpacePress\Render\Cache::WINDOW ): void {
		if ( $shareable ) {
			[$control] = \SpacePress\Render\Cache::policy( 200, true, false, $window );
			\SpacePress\Render\Cache::guard( $control, true );
			// Batcache's redirect hit path drops response headers and mishandles 308: keep redirects on the edge cache only.
			if ( function_exists( 'batcache_cancel' ) ) {
				batcache_cancel();
			}
			return;
		}
		self::private_response();
	}

	private static function private_response( bool $hold = false ): void {
		nocache_headers();
		\SpacePress\Render\Cache::guard( \SpacePress\Render\Cache::PRIVATE, false, $hold );
	}

	/** The languages written right to left when their tag names no script. */
	private const RTL_LANGUAGES = array( 'acm', 'acq', 'afb', 'ajp', 'apc', 'ar', 'arb', 'arc', 'ars', 'ary', 'arz', 'ayn', 'azb', 'bal', 'bcc', 'bgn', 'ckb', 'dv', 'fa', 'glk', 'haz', 'he', 'iw', 'ks', 'lah', 'lrc', 'luz', 'mzn', 'nqo', 'pbt', 'pbu', 'pes', 'pnb', 'prs', 'ps', 'rhg', 'sd', 'sdh', 'skr', 'syr', 'ug', 'ur', 'uzs', 'yi' );
	/** Regions that change the script a language is written in, and whether that one is right to left. */
	private const RTL_REGIONS = array(
		'az-iq' => true,
		'az-ir' => true,
		'ku-iq' => true,
		'ku-ir' => true,
		'pa-pk' => true,
		'sd-in' => false,
		'uz-af' => true,
	);

	/**
	 * Whether a language tag is written right to left. WordPress knows this only for the locale it
	 * runs in. A script in the tag decides (`az-Arab`), then a region (`pa-PK`), then the language.
	 */
	private static function right_to_left( string $tag ): bool {
		$parts  = explode( '-', strtolower( str_replace( '_', '-', $tag ) ) );
		$region = null;
		foreach ( array_slice( $parts, 1 ) as $part ) {
			if ( 1 === strlen( $part ) ) {
				break; // An extension follows: `ar-EG-u-nu-latn` is Arabic with Latin digits.
			}
			if ( 1 === preg_match( '/\A[a-z]{4}\z/', $part ) ) {
				return in_array( $part, array( 'adlm', 'arab', 'aran', 'hebr', 'mand', 'nkoo', 'rohg', 'samr', 'syrc', 'thaa' ), true );
			}
			$region ??= 2 === strlen( $part ) ? $part : null;
		}
		return self::RTL_REGIONS[ "$parts[0]-$region" ] ?? in_array( $parts[0], self::RTL_LANGUAGES, true );
	}

	/**
	 * Print the HTML document for a SpacePress page.
	 *
	 * @param array<string, mixed> $head
	 */
	private function plain( array $head, string $body, int $status ): never {
		$lang = is_string( $head['lang'] ?? null ) && '' !== trim( $head['lang'] ) ? trim( $head['lang'] ) : null;
		if ( null !== $lang ) {
			add_filter(
				'language_attributes',
				static fn ( string $attributes ): string => trim( ( self::right_to_left( $lang ) ? 'dir="rtl" ' : '' ) . 'lang="' . esc_attr( $lang ) . '" ' . preg_replace( '/\b(?:dir|(?:xml:)?lang)="[^"]*"\s*/', '', $attributes ) ),
				0
			);
		}
		$attributes = get_language_attributes();
		if ( is_string( $head['htmlClass'] ?? null ) && '' !== $head['htmlClass'] ) {
			$attributes .= ' class="' . esc_attr( $head['htmlClass'] ) . '"';
		}
		if ( isset( $head['tags'] ) ) {
			// An imported app's own styles may use the names WordPress gives a body, such as `page`.
			$own = array( ...( is_user_logged_in() ? array( 'logged-in' ) : array() ), ...( is_admin_bar_showing() ? array( 'admin-bar' ) : array() ) );
			add_filter( 'body_class', static fn ( array $classes, array $given ): array => array( ...$own, ...$given ), PHP_INT_MIN, 2 );
		}
		$body_class = array( 'spacepress-app', ...preg_split( '/\s+/', is_string( $head['bodyClass'] ?? null ) ? $head['bodyClass'] : '', -1, PREG_SPLIT_NO_EMPTY ) );
		echo "<!DOCTYPE html>\n<html " . $attributes . ">\n<head>\n<meta charset=\"" . esc_attr( (string) get_option( 'blog_charset' ) ) . "\">\n";
		self::viewport( $head );
		echo \SpacePress\Render\ContentImages::STYLE . "\n";
		if ( null !== $head['title'] ) {
			echo '<title>' . esc_html( (string) $head['title'] ) . "</title>\n";
		}
		// The enqueue phase wp_head would run first (priority 1), run now and once: what plugins set
		// up there (a CSP nonce for inline scripts, say) applies to the tags printed before wp_head.
		if ( ! did_action( 'wp_enqueue_scripts' ) ) {
			wp_enqueue_scripts();
		}
		remove_action( 'wp_head', 'wp_enqueue_scripts', 1 );
		// Blocking classic scripts before any link (a stylesheet in `metadata.links` included).
		if ( null !== $this->headScripts ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Matches the headTags property.
			remove_action( 'wp_head', $this->headScripts, 2 ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Matches the headTags property.
			( $this->headScripts )(); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Matches the headTags property.
		}
		$description = is_string( $head['description'] ?? null ) ? $head['description'] : '';
		if ( '' !== $description ) {
			echo '<meta data-sp-description name="description" content="' . esc_attr( $description ) . "\">\n";
		}
		// Next.js swaps its canonical and sharing tags with the page. Only mark
		// tags we printed, so plugins retain their own tags on navigation.
		$next_head = null;
		if ( isset( $head['tags'] ) ) {
			$next_head = array(
				'canonical' => '',
				'meta'      => array(),
			);
			$tags      = new \WP_HTML_Tag_Processor( $head['tags'] );
			while ( $tags->next_tag( 'meta' ) ) {
				$property = $tags->get_attribute( 'property' );
				$name     = $tags->get_attribute( 'name' );
				if ( ! str_starts_with( (string) $property, 'og:' ) && ! str_starts_with( (string) $name, 'twitter:' ) ) {
					continue;
				}
				$tags->set_attribute( 'data-sp-next', '' );
				$next_head['meta'][] = array( $property ?? $name, $tags->get_attribute( 'content' ) );
			}
			$head['tags'] = $tags->get_updated_html();
		}
		if ( is_string( $head['canonical'] ?? null ) && '' !== $head['canonical'] ) {
			$canonical = self::absolute( self::href( $head['canonical'] ) );
			if ( null !== $next_head ) {
				$next_head['canonical'] = esc_url_raw( $canonical );
				echo '<link data-sp-next rel="canonical" href="' . esc_url( $canonical ) . "\">\n";
			} else {
				echo '<link rel="canonical" href="' . esc_url( $canonical ) . "\">\n";
			}
		}
		// Print metadata links, Open Graph, and JSON-LD at wp_head priority 3, right after
		// bundled font preloads (priority 2) and before stylesheets (priority 8).
		add_action(
			'wp_head',
			static function () use ( $head ): void {
				echo self::social( $head );
			},
			3
		);
		$modules = self::links( $head, true );
		if ( '' !== $modules ) {
			add_action(
				\SpacePress\Assets::module_preload_hook(),
				static function () use ( $modules ): void {
					echo $modules;
				},
				11
			);
		}
		wp_head();
		echo "</head>\n<body class=\"" . esc_attr( implode( ' ', get_body_class( $body_class ) ) ) . "\" data-sp-template=\"document\">\n";
		wp_body_open();
		echo Navigation::region( language: $attributes, description: $head['matched']['description'] ?? $description, title: $head['matched']['title'] ?? null, next_head: $next_head ) . $body . Navigation::END . "\n" . Navigation::ready();
		wp_footer();
		echo "</body>\n</html>\n";
		// Code blocks are kept between requests only from a page everyone may see.
		if ( \SpacePress\Render\Cache::complete() && 200 === $status ) {
			\SpacePress\Content\Code::cache_public_blocks( (string) ob_get_contents() );
		}
		exit;
	}
}
