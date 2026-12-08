<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Html;
use SpacePress\Js;
use SpacePress\JsArray;
use SpacePress\JsObject;
use SpacePress\JsUndefined;
use SpacePress\Render\Halt;
use SpacePress\Render\Navigation;
use SpacePress\Render\Reads;
use SpacePress\Render\RoutePlan;
use SpacePress\Seam;
use SpacePress\Viewer;

final class AppRouter {

	private static ?self $instance = null;
	private array $app;

	public static function register( Plugin $plugin ): void {
		add_action( 'wp_ajax_spacepress_rest_nonce', array( \SpacePress\Islands::class, 'renewClientNonce' ) );
		add_action( 'wp_ajax_nopriv_spacepress_rest_nonce', array( \SpacePress\Islands::class, 'renewClientNonce' ) );
		$app = $plugin->schema->app();
		if ( ! is_array( $app ) || null !== self::$instance ) {
			return;
		}
		self::$instance = new self( $plugin, $app );
		add_filter( 'do_parse_request', array( self::$instance, 'handlers' ), 0 );
		add_filter( 'wp_login_errors', array( self::$instance, 'login' ), PHP_INT_MAX, 2 );
		add_action( 'template_redirect', array( self::$instance, 'claim' ), 1 );
		add_filter( 'pre_handle_404', array( self::$instance, 'paged' ), 10, 2 );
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
		$path  = $this->path();
		$match = null === $path || $this->reserved( $path ) ? null : $this->match_path( $path );
		if ( null === $match || ( $match['route']['page'] ?? null ) === null || $this->kind_type( $match['route'] ) !== $query->post->post_type ) {
			return $preempt;
		}
		status_header( 200 );
		return true;
	}

	private ?string $template = BlockTemplates::PAGE;
	private array $templates = array();
	private ?\Closure $headTags = null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Preserve the existing PHP property name.
	private ?\Closure $viewportTag = null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Matches the headTags property.
	private ?\Closure $headScripts = null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Matches the headTags property.
	private array $styles = array();
	private array $preloads = array();
	private string $cacheControl = 'private, no-store, max-age=0'; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Preserve the existing PHP property name.

	public static function instance(): ?self {
		return self::$instance;
	}

	private function __construct( private readonly Plugin $plugin, array $app ) {
		$this->app = $app;
	}

	private function match_path( string $path ): ?array {
		return self::match( $this->app['routes'], $path, $this->app['routeIndex'] );
	}

	public static function match( array $routes, string $path, array $index ): ?array {
		$segments = array();
		foreach ( explode( '/', trim( $path, '/' ) ) as $raw ) {
			if ( '' === $raw ) {
				continue;
			}
			if ( preg_match( '/%(?![0-9A-Fa-f]{2})/', $raw ) === 1 ) {
				return null;
			}
			$decoded = rawurldecode( $raw );
			if ( '.' === $decoded || '..' === $decoded || str_contains( $decoded, '/' ) || ! mb_check_encoding( $decoded, 'UTF-8' ) ) {
				return null;
			}
			$segments[] = $decoded;
		}
		$literal = $index['literal'][ '/' . implode( '/', $segments ) ] ?? null;
		if ( null !== $literal ) {
			return array(
				'route'  => $routes[ $literal ],
				'params' => array(),
			);
		}
		foreach ( $index['dynamic'] as $candidate ) {
			$route   = $routes[ $candidate ];
			$pattern = '/' === $route['pattern'] ? array() : explode( '/', trim( (string) $route['pattern'], '/' ) );
			$params  = array();
			$ok      = true;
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
			$last     = end( $pattern );
			$catchAll = is_string( $last ) && str_starts_with( $last, '*' ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			if ( $ok && ( $catchAll || count( $pattern ) === count( $segments ) ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				return array(
					'route'  => $route,
					'params' => $params,
				);
			}
		}
		return null;
	}

	private function reserved( string $path ): bool {
		$first = strtolower( rawurldecode( explode( '/', ltrim( $path, '/' ), 2 )[0] ) );
		return in_array( $first, $this->app['reserved'] ?? array(), true ) || str_starts_with( $first, 'wp-sitemap' );
	}

	/**
	 * The request's path, as WordPress and WooCommerce read it: `//host/shop/` is the path
	 * `/host/shop/`, not `/shop/` on another host. Every reader of the request path uses this one,
	 * so no two of them take the same request for different pages. `$uri` is a request URI other
	 * than this request's (the page cache's read index names a URL by it).
	 */
	public static function requestPath( ?string $uri = null ): string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return (string) ( wp_parse_url( '/' . ltrim( $uri ?? (string) ( $_SERVER['REQUEST_URI'] ?? '/' ), '/' ), PHP_URL_PATH ) ?? '/' );
	}

	private static function untag( string $uri, array $declared ): string {
		$untagged = \SpacePress\Render\Cache::untracked( $uri, $declared );
		if ( $untagged === $uri ) {
			return $uri;
		}
		$query                   = (string) ( wp_parse_url( $untagged, PHP_URL_QUERY ) ?? '' );
		$_SERVER['REQUEST_URI']  = $untagged;
		$_SERVER['QUERY_STRING'] = $query;
		parse_str( $query, $kept );
		foreach ( array_diff_key( $_GET, $kept ) as $name => $value ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Reads only the names to drop.
			unset( $_GET[ $name ] ); // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Removes tags, reads nothing.
			if ( ( $_REQUEST[ $name ] ?? null ) === $value ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- The tag's copy, not a posted field.
				unset( $_REQUEST[ $name ] );
			}
		}
		return $untagged;
	}

	private function declared( array $route ): array {
		return $route['plan']['search'] ?? array_keys( $this->file( $route['page'] )['search'] ?? array() );
	}

	private function path(): ?string {
		$path = self::requestPath();
		$base = rtrim( (string) ( wp_parse_url( home_url( '/' ), PHP_URL_PATH ) ?? '/' ), '/' );
		if ( '' !== $base ) {
			if ( $path !== $base && ! str_starts_with( $path, $base . '/' ) ) {
				return null;
			}
			$path = substr( $path, strlen( $base ) ) ?: '/'; // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
		}
		return $path;
	}

	private function file( ?string $path ): ?array {
		return null === $path ? null : ( $this->app['files'][ $path ] ?? null );
	}

	private function layouts( array $route ): array {
		$layouts = array_map( fn ( string $l ): array => $this->file( $l ) + array( 'path' => $l ), $route['layouts'] ?? array() );
		if ( array() !== $layouts && self::rootLayout( $layouts[0]['path'] ) && ( $layouts[0]['template'] ?? null ) === null
			&& 'theme' === $route['template'] && self::themed() ) {
			$layouts[0]['chrome'] = false;
		}
		return $layouts;
	}

	public static function rootLayout( string $path ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return preg_match( '#\Aapp/(?:\([^/]+\)/)*layout\.tsx\z#', $path ) === 1;
	}

	private array $linkPages = array(); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Preserve the existing PHP property name.

	private function link_page( string $path ): ?array {
		if ( array_key_exists( $path, $this->linkPages ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			return $this->linkPages[ $path ]; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		}
		$route = $this->reserved( $path ) ? null : ( $this->match_path( $path )['route'] ?? null );
		if ( ( $route['page'] ?? null ) === null
			|| ( strpbrk( $route['pattern'], ':*' ) !== false && PublicFiles::serves( $this->plugin, $path ) ) ) {
			$route = null;
		}
		return $this->linkPages[ $path ] = $route; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase, Squiz.PHP.DisallowMultipleAssignments.Found -- Preserve the existing PHP property name. Keep the assignment and its test together.
	}

	/** A query at the home path can ask WordPress for a post, an archive or an endpoint. */
	public static function wordPressHomeQuery( string $url ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		global $wp;
		$query = wp_parse_url( $url, PHP_URL_QUERY );
		if ( ! is_string( $query ) || '' === $query ) {
			return false;
		}
		parse_str( $query, $vars );
		return array_intersect( array_keys( $vars ), $wp->public_query_vars ?? array() ) !== array();
	}

	public function linkRequiresLogin( string $path ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$route = $this->link_page( $path );
		return ! empty( $route['loginRequired'] ) && ! $this->root_kind( $route );
	}

	public function templateFor( string $path ): ?string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( array_key_exists( $path, $this->templates ) ) {
			return $this->templates[ $path ];
		}
		$route = $this->link_page( $path );
		$template = match ( true ) {
			null === $route || $this->root_kind( $route ) => null,
			! self::themed() => 'document',
			default => BlockTemplates::slug( $route['template'] ),
		};
		return $this->templates[ $path ] = $template; // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
	}

	public function linkTemplateFor( string $path ): ?string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$target = $this->templateFor( $path );
		if ( $this->template === BlockTemplates::LOGIN && $target !== ( self::themed() ? BlockTemplates::LOGIN : 'document' ) ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
			return null;
		}
		return $target;
	}

	public static function themed(): bool {
		return function_exists( 'wp_is_block_theme' ) && wp_is_block_theme();
	}

	public function handlers( bool $parse ): bool {
		if ( ! $parse ) {
			return $parse;
		}
		$path = $this->path();
		if ( null === $path || $this->reserved( $path ) ) {
			return $parse;
		}
		$method = strtoupper( (string) ( $_SERVER['REQUEST_METHOD'] ?? 'GET' ) );
		$match  = $this->match_path( $path );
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
			if ( $page && ( 'POST' !== $method || $this->root_kind( $route ) ) ) {
				return $parse;
			}
			$this->emit(
				405,
				array(
					'Content-Type' => 'application/problem+json',
					'Allow'        => implode( ', ', array_keys( $methods + ( $page ? array( 'GET' => true ) : array() ) ) ),
				),
				(string) Js::jsonStringify(
					array(
						'type'   => 'about:blank',
						'title'  => 'Method not allowed',
						'status' => 405,
						'code'   => 'method_not_allowed',
						'detail' => "$method is not allowed on $path",
					)
				)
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
		$headers = array();
		foreach ( $_SERVER as $key => $value ) {
			if ( is_string( $value ) && str_starts_with( (string) $key, 'HTTP_' ) ) {
				$headers[ strtolower( str_replace( '_', '-', substr( (string) $key, 5 ) ) ) ] = $value;
			}
		}
		foreach ( array(
			'CONTENT_TYPE'   => 'content-type',
			'CONTENT_LENGTH' => 'content-length',
		) as $key => $name ) {
			if ( isset( $_SERVER[ $key ] ) && is_string( $_SERVER[ $key ] ) ) {
				$headers[ $name ] = $_SERVER[ $key ];
			}
		}
		try {
			$user = RouteRequest::caller( $method, $headers );
		} catch ( \SpacePress\HttpError $error ) {
			$problem = \SpacePress\App::problem( $error );
			$this->emit( $problem['status'], array( 'Content-Type' => 'application/problem+json' ), (string) Js::jsonStringify( $problem ) );
		}
		$params = array_map( static fn ( $v ) => is_array( $v ) ? implode( '/', $v ) : $v, $match['params'] );
		$spec  = array(
			'handler'   => $methods[ $lookup ],
			'access'    => $file['handlerGuard'] ?? array( 'allow' => false ),
			'signature' => $file['signature'] ?? null,
		);
		$query = RouteRequest::query( (string) ( $_SERVER['QUERY_STRING'] ?? ( wp_parse_url( (string) ( $_SERVER['REQUEST_URI'] ?? '/' ), PHP_URL_QUERY ) ?? '' ) ) );
		$url   = RouteRequest::url( (string) ( $_SERVER['HTTP_HOST'] ?? ( wp_parse_url( home_url( '/' ), PHP_URL_HOST ) ?? '' ) ), (string) ( $_SERVER['REQUEST_URI'] ?? '/' ) );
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
				$headers,
				$user,
				$url,
			)
		);
		$this->emit( $status, $out, $body );
	}

	public function claim(): void {
		if ( is_admin() || wp_doing_ajax() || ( defined( 'REST_REQUEST' ) && REST_REQUEST ) || ! in_array( $_SERVER['REQUEST_METHOD'] ?? 'GET', array( 'GET', 'HEAD' ), true ) ) {
			return;
		}
		if ( is_feed() || is_robots() || is_trackback() || is_favicon() || is_embed() ) {
			return;
		}
		$path = $this->path();
		if ( null === $path || $this->reserved( $path ) ) {
			return;
		}
		$match = $this->match_path( \SpacePress\Commerce\Module::routePath( $this->plugin, $path ) );
		$page  = null === $match ? null : ( $match['route']['page'] ?? null );
		if ( null === $page ) {
			if ( is_404() ) {
				$this->notFound();
			}
			return;
		}
		// The root route is the front page only: `/` also carries `?p=`, `?s=` and other queries
		// WordPress resolves itself.
		if ( '/' === $match['route']['pattern'] && ! ( is_front_page() || is_home() ) ) {
			return;
		}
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
		$moved = null;
		if ( $this->canonical( $path ) !== $path && ! \SpacePress\Render\Prebuilt::prerendering() && ! \SpacePress\Render\Forms::marked() ) {
			$query = (string) ( wp_parse_url( (string) ( $_SERVER['REQUEST_URI'] ?? '/' ), PHP_URL_QUERY ) ?? '' );
			$moved = home_url( $this->canonical( $path ) ) . ( '' !== $query ? '?' . $query : '' );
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
		$viewer = \SpacePress\Render\Prebuilt::prerendering() ? new Viewer( null ) : CoreAccess::viewer();
		if ( null === $viewer ) {
			$this->notFound();
		}
		$this->serve( $match['route'], $match['params'], $viewer, 200, $moved );
	}

	public function moveTo( string $url ): ?bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$path = (string) ( wp_parse_url( $url, PHP_URL_PATH ) ?? '/' );
		$base = rtrim( (string) ( wp_parse_url( home_url( '/' ), PHP_URL_PATH ) ?? '/' ), '/' );
		if ( '' !== $base && str_starts_with( $path, $base ) ) {
			$path = substr( $path, strlen( $base ) ) ?: '/'; // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
		}
		$match = $this->reserved( $path ) ? null : $this->match_path( $path );
		if ( null === $match || ( $match['route']['page'] ?? null ) === null ) {
			return null;
		}
		$viewer = \SpacePress\Render\Forms::marked() ? null : CoreAccess::viewer();
		if ( null !== $viewer && $this->renders( $match['route'], $match['params'], $path, $viewer ) ) {
			if ( array() !== $match['route']['guards'] ) {
				self::private_response();
			}
			wp_safe_redirect( $url, 301 );
			exit;
		}
		return true;
	}

	private function renders( array $route, array $params, string $path, Viewer $viewer ): bool {
		if ( ! $this->page_allowed( $route['guards'], $viewer ) ) {
			return false;
		}
		$this->plugin->app();
		$page    = $this->file( $route['page'] );
		$layouts = array_map( fn ( string $l ): array => $this->file( $l ) + array( 'path' => $l ), $route['layouts'] );
		try {
			return Reads::during(
				function () use ( $route, $params, $path, $viewer, $page, $layouts ): bool {
					$props = new JsObject(
						array(
							'params' => new JsObject( array_map( static fn ( $v ) => is_array( $v ) ? new \SpacePress\JsArray( $v ) : $v, $params ) ),
							'user'   => self::user_prop( $viewer ),
						)
					);
					if ( ( $page['search'] ?? null ) !== null ) {
						$props->p['search'] = $this->search( $page['search'] );
					}
					if ( null !== ( $route['kind'] ?? null ) && $this->root_kind( $route ) ) {
						$item = Seam::asViewer( $viewer, fn () => $this->item( $route['kind'], $params, $path ) );
						if ( null === $item ) {
							return false;
						}
					}
					Seam::asViewer( $viewer, fn (): array => $this->render( $page, $layouts, $props ) );
					return true;
				}
			);
		} catch ( Halt $halt ) {
			return null !== $halt->location;
		} catch ( \Throwable ) {
			return false;
		}
	}

	public function canonical( string $path ): string {
		return $this->link_page( $path ) === null ? $path : self::address( $path );
	}

	public static function address( string $path ): string {
		if ( '' === $path || '/' === $path || str_ends_with( $path, '.md' ) ) {
			return '' === $path ? '/' : $path;
		}
		$path = rtrim( $path, '/' );
		if ( ! isset( $GLOBALS['wp_rewrite'] ) ) {
			return str_ends_with( Hardening::PERMALINKS, '/' ) ? $path . '/' : $path;
		}
		return user_trailingslashit( $path );
	}

	private function root_kind( array $route ): bool {
		$name = $route['kind']['name'] ?? null;
		return is_string( $name ) && ( $this->plugin->schema->collection( $name )['url'] ?? null ) === '/:path';
	}

	private function root_item_queried( array $route ): bool {
		$post = get_queried_object();
		return is_singular() && $post instanceof \WP_Post && $post->post_type === $this->kind_type( $route );
	}

	private function kind_type( array $route ): ?string {
		$name = $route['kind']['name'] ?? null;
		return is_string( $name ) ? ( $this->plugin->schema->collection( $name )['wp']['postType'] ?? null ) : null;
	}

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

	private function notFound( bool $sharedItemMiss = false ): never { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP variable name.
		global $wp_query;
		$wp_query->set_404();
		$route  = $this->app['notFound'] ?? null;
		$viewer = CoreAccess::viewer() ?? new Viewer( null );
		if ( ! is_array( $route ) ) {
			$this->template = BlockTemplates::NOT_FOUND;
			if ( $sharedItemMiss && null === $viewer->user ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				$this->cacheControl = 'public, max-age=0, s-maxage=60, must-revalidate'; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			}
			$this->document(
				404,
				array(
					'title'     => __( 'Page not found' ),
					'coreTitle' => true,
				),
				'<h1>' . esc_html__( 'Page not found' ) . '</h1>'
			);
		}
		$this->serve( $route, array(), $viewer, 404 );
	}

	private static function found(): void {
		global $wp_query;
		if ( $wp_query instanceof \WP_Query && $wp_query->is_404() ) {
			$wp_query->is_404 = false;
			status_header( 200 );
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
		if ( ! is_array( $route ) && ! BlockTemplates::loginCustomized() ) {
			return $errors;
		}
		$login = '';
		if ( isset( $_POST['log'] ) && is_string( $_POST['log'] ) && in_array( $errors->get_error_code(), array( 'incorrect_password', 'empty_password' ), true ) ) {
			$login = wp_unslash( $_POST['log'] );
		}
		try {
			$this->plugin->app();
			\SpacePress\Render\LoginView::capture( $errors, is_string( $redirectTo ) ? $redirectTo : '', $login ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			$viewer         = CoreAccess::viewer() ?? new Viewer( null );
			$this->template = BlockTemplates::LOGIN;
			if ( is_array( $route ) ) {
				$page = $this->file( $route['page'] );
				$layouts       = $this->layouts( $route );
				[$head, $body] = Seam::asViewer( $viewer, fn (): array => $this->render( $page, $layouts, \SpacePress\Render\LoginView::props() ) );
			} else {
				[$head, $body] = array( array( 'title' => __( 'Log In' ) ), '' );
			}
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

	private function serve( array $route, array $params, Viewer $viewer, int $status, ?string $moved = null ): never {
		$this->styles   = $route['styles'] ?? array();
		$this->preloads = $route['preloads'] ?? array();
		if ( 404 !== $status ) {
			self::found();
		}
		$this->template = 404 === $status ? BlockTemplates::NOT_FOUND : BlockTemplates::slug( $route['template'] );
		$guards         = $route['guards'];
		$plan           = $route['plan'] ?? array();
		$uri            = (string) ( $_SERVER['REQUEST_URI'] ?? '/' );
		$missingItem    = false; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( null !== $moved && ( $plan['class'] ?? null ) === 'immutable'
			&& null === $viewer->user
			&& RoutePlan::requestAllowsSharing( $this->plugin ) && \SpacePress\Render\Cache::shareable( $uri, array() ) ) {
			if ( wp_safe_redirect( $moved, 301 ) ) {
				[$control] = \SpacePress\Render\Cache::policy( 200, true, false, (int) $plan['window'] );
				\SpacePress\Render\Cache::send( $control );
				exit;
			}
		}
		try {
			$allowed = $this->page_allowed( $guards, $viewer );
			if ( ! $allowed && null === $viewer->user ) {
				$query = (string) ( wp_parse_url( (string) ( $_SERVER['REQUEST_URI'] ?? '/' ), PHP_URL_QUERY ) ?? '' );
				$back  = home_url( $this->canonical( (string) ( $this->path() ?? '/' ) ) ) . ( '' !== $query ? '?' . $query : '' );
				self::private_response();
				wp_redirect( wp_login_url( $back ) );
				exit;
			}
			if ( ! $allowed ) {
				$this->document( 403, array( 'title' => __( 'Forbidden' ) ), '<h1>' . esc_html__( 'You do not have access to this page.' ) . '</h1>' );
			}
			$page     = $this->file( $route['page'] );
			$declared = $this->declared( $route );
			$uri = self::untag( $uri, $declared );

			$layouts = $this->layouts( $route );
			$app     = $this->plugin->app();
			$props   = new JsObject(
				array(
					'params' => new JsObject( array_map( static fn ( $v ) => is_array( $v ) ? new \SpacePress\JsArray( $v ) : $v, $params ) ),
					'user'   => self::user_prop( $viewer ),
				)
			);
			if ( ( $page['search'] ?? null ) !== null ) {
				$props->p['search'] = $this->search( $page['search'] );
			}
			[$head, $body] = \SpacePress\Render\Live::page(
				$app->db,
				200 === $status ? $viewer : null,
				function () use ( $route, $params, $viewer, $props, $page, $layouts, &$missingItem ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
					if ( null !== ( $route['kind'] ?? null ) && $this->root_kind( $route ) ) {
						$item = Seam::asViewer( $viewer, fn () => $this->item( $route['kind'], $params ) );
						if ( null === $item ) {
							$missingItem = true; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
							throw Halt::notFoundSignal();
						}
					}
					return Seam::asViewer( $viewer, fn (): array => $this->render( $page, $layouts, $props ) );
				},
				$reads,
				$also
			);
		} catch ( Halt $halt ) {
			if ( null !== $halt->location ) {
				self::private_response();
				wp_redirect( str_starts_with( $halt->location, '/' ) && ! str_starts_with( $halt->location, '//' ) ? home_url( self::href( $halt->location ) ) : $halt->location, $halt->status );
				exit;
			}
			if ( 404 === $status ) {
				$this->document( 404, array( 'title' => __( 'Page not found' ) ), '<h1>' . esc_html__( 'Page not found' ) . '</h1>' );
			}
			$this->notFound( ( $missingItem || null !== ( $route['kind'] ?? null ) ) && null === $moved && $this->shareable_item_miss( $route, $params, $viewer, $uri ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		} catch ( \SpacePress\HttpError $error ) {
			if ( 401 === $error->status || 403 === $error->status || 404 === $error->status ) {
				$this->notFound();
			}
			$this->failed( $route, $error, $viewer );
		} catch ( \Throwable $error ) {
			$this->failed( $route, $error, $viewer );
		}
		if ( null !== $moved ) {
			\SpacePress\Render\Cache::send( \SpacePress\Render\Cache::PRIVATE );
			wp_safe_redirect( $moved, 301 );
			exit;
		}
		$anonymous                     = null === $viewer->user && RoutePlan::requestAllowsSharing( $this->plugin )
			&& ! \SpacePress\Render\Forms::marked() && ! \SpacePress\Render\SearchView::marked() && ! \SpacePress\Render\LoginView::private()
			&& \SpacePress\Render\Cache::shareable( $uri, $declared );
		[$this->cacheControl, $shared] = \SpacePress\Render\Cache::policy( // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			$status,
			$anonymous,
			array() !== $guards || ( $plan['class'] ?? null ) === 'request-private',
			(int) ( $plan['window'] ?? \SpacePress\Render\Cache::WINDOW ),
		);
		if ( $shared && ! RoutePlan::covers( $plan, (string) $route['pattern'], $uri, $reads, $also ) ) {
			$shared = \SpacePress\Render\Cache::record( $uri, $reads, $also, $declared );
		}
		if ( ! $shared ) {
			$this->cacheControl = \SpacePress\Render\Cache::PRIVATE; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			if ( 200 === $status ) {
				\SpacePress\Render\Prebuilt::unrecorded();
			}
		}
		do_action( 'sp_app_rendered', (string) $route['id'], (string) ( $_SERVER['REQUEST_URI'] ?? '/' ), $reads );
		$this->document( $status, $head, $body );
	}

	/** Core purges the canonical address when a public post is published or moves here. */
	private function shareable_item_miss( array $route, array $params, Viewer $viewer, string $uri ): bool {
		if ( ( $route['plan']['class'] ?? null ) !== 'anonymous-public' || null !== $viewer->user
			|| \SpacePress\Render\Forms::marked()
			|| \SpacePress\Render\Prebuilt::prerendering() || ! RoutePlan::requestAllowsSharing( $this->plugin )
			|| ! \SpacePress\Render\Cache::shareable( $uri, array() ) ) {
			return false;
		}
		$spec = $this->plugin->schema->collection( $route['kind']['name'] );
		$path = $this->path();
		$slug = $params[ $route['kind']['params']['slug'] ?? '' ] ?? null;
		return array_keys( $route['kind']['params'] ) === array( 'slug' ) && isset( $spec['wp']['postType'] )
			&& empty( $spec['hierarchical'] ) && ! isset( $spec['commerce'] )
			&& ! \SpacePress\Locale\Module::localized( $route['kind']['name'] )
			&& null !== $path && $uri === wp_parse_url( home_url( $this->canonical( $path ) ), PHP_URL_PATH ) // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
			&& is_string( $slug ) && preg_match( '/^[a-z0-9-]+$/D', $slug ) === 1
			&& get_page_by_path( $slug, OBJECT, array( $spec['wp']['postType'] ) ) === null;
	}

	private function item( array $kind, array $params, ?string $path = null ): ?\SpacePress\JsObject {
		$name  = $kind['name'];
		$spec  = $this->plugin->schema->collection( $name );
		$value = static fn ( string $param ) => is_array( $params[ $param ] ?? null ) ? implode( '/', $params[ $param ] ) : (string) ( $params[ $param ] ?? '' );
		$where = null;
		foreach ( $kind['params'] as $field => $param ) {
			if ( 'id' === $field && ctype_digit( $value( $param ) ) ) {
				$where = array( $spec['primaryKey'] => (int) $value( $param ) );
			} elseif ( 'path' === $field && ( $spec['hierarchical'] ?? false ) && empty( $spec['taxonomy'] ) ) {
				$post = get_page_by_path( $value( $param ), OBJECT, (string) $spec['wp']['postType'] );
				if ( ! $post instanceof \WP_Post ) {
					return null;
				}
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
		$locale = \SpacePress\Locale\Module::localized( $name ) ? array( 'locale' => '*' ) : array();
		try {
			$row = Reads::named( $name, static fn () => Seam::kindGet( $name, array( 'where' => $where ), $locale, false ) );
		} catch ( \SpacePress\HttpError ) {
			return null;
		}
		if ( null === $row ) {
			return null;
		}
		$id   = (int) ( $row->p[ $spec['primaryKey'] ] ?? 0 );
		$urls = KindUrls::instance();
		if ( null !== $urls ) {
			// Both sides without the home path: under a subdirectory install the request path
			// starts with it (`/blog/notes/a`), and the item's path never does (`/notes/a`).
			if ( ! empty( $spec['taxonomy'] ) ) {
				$term = get_term( $id, $spec['wp']['taxonomy'] );
				if ( ! $term instanceof \WP_Term ) {
					return null; }
				$want = $urls->termPath( $name, $term );
			} else {
				$post = get_post( $id );
				$want = $post instanceof \WP_Post ? $urls->path( $name, $post ) : null;
			}
			$have = '/' . trim( (string) ( $path ?? $this->path() ), '/' );
			if ( null !== $want && rawurldecode( $have ) !== rawurldecode( $want ) ) {
				return null;
			}
		}
		if ( ( $reader = Seam::viewer() ) !== null && ( $spec['wp']['postType'] ?? null ) !== null // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
			&& \SpacePress\Extensions::constraintReadsSafe() ) {
			CoreAccess::readable( $name, array( $id ), $reader );
		}
		return $row;
	}

	public function pages(): array {
		$out = array();
		foreach ( $this->app['routes'] as $route ) {
			if ( ( $route['page'] ?? null ) === null || str_contains( (string) $route['pattern'], ':' ) || str_contains( (string) $route['pattern'], '*' ) ) {
				continue;
			}
			if ( array() !== $route['guards'] ) {
				continue;
			}
			$twin = $this->twin( home_url( $route['pattern'] ) );
			if ( null === $twin || 200 !== $twin[0] ) {
				continue;
			}
			$title = preg_match( '/^# (.+)$/m', $twin[1], $m ) === 1 ? $m[1] : (string) $route['pattern'];
			$out[] = array( (string) $route['pattern'], $title );
		}
		return $out;
	}

	public function serves( string $url ): bool {
		$route = $this->twin_route( $url );
		return null !== $route;
	}

	public function untagged( string $url ): string {
		$match = $this->twin_route( $url );
		return null === $match ? $url : \SpacePress\Render\Cache::untracked( $url, $this->declared( $match['route'] ) );
	}

	public function guarded( string $path, ?string $postType = null ): bool { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$match = $this->reserved( $path ) ? null : $this->match_path( $path );
		if ( null === $match || ( $match['route']['page'] ?? null ) === null ) {
			return false;
		}
		$route = $match['route'];
		if ( array() === $route['guards'] ) {
			return false;
		}
		return null === $postType || ! $this->root_kind( $route ) || $this->kind_type( $route ) === $postType; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
	}

	private function twin_route( string $url ): ?array {
		$path = (string) ( wp_parse_url( $url, PHP_URL_PATH ) ?? '/' );
		$base = rtrim( (string) ( wp_parse_url( home_url( '/' ), PHP_URL_PATH ) ?? '/' ), '/' );
		if ( '' !== $base && str_starts_with( $path, $base ) ) {
			$path = substr( $path, strlen( $base ) ) ?: '/'; // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
		}
		if ( $this->reserved( $path ) || \SpacePress\Commerce\Module::privatePath( $this->plugin, $path ) ) {
			return null;
		}
		$match = $this->match_path( $path );
		if ( null === $match || ( $match['route']['page'] ?? null ) === null ) {
			return null;
		}
		if ( array() !== $match['route']['guards'] ) {
			return null;
		}
		return $match;
	}

	public function twin( string $url, ?array &$reads = null, ?array &$also = null, ?array &$search = null ): ?array {
		$reads  = array();
		$also   = array();
		$search = array();
		$match  = $this->twin_route( $url );
		if ( null === $match ) {
			return null;
		}
		$this->plugin->app();
		$viewer  = new Viewer( null );
		$route   = $match['route'];
		$page    = $this->file( $route['page'] );
		$search  = array_keys( $page['search'] ?? array() );
		$layouts = array_map( fn ( string $l ): array => $this->file( $l ) + array( 'path' => $l ), $route['layouts'] );
		try {
			$rendered = Reads::during(
				function () use ( $match, $route, $page, $layouts, $viewer ): ?array {
					$props = new JsObject(
						array(
							'params' => new JsObject( array_map( static fn ( $v ) => is_array( $v ) ? new \SpacePress\JsArray( $v ) : $v, $match['params'] ) ),
							'user'   => self::user_prop( $viewer ),
						)
					);
					if ( ( $page['search'] ?? null ) !== null ) {
						$props->p['search'] = $this->search( $page['search'] );
					}
					if ( null !== ( $route['kind'] ?? null ) && $this->root_kind( $route ) ) {
						$item = Seam::asViewer( $viewer, fn () => $this->item( $route['kind'], $match['params'] ) );
						if ( null === $item ) {
							return ! $this->root_item_queried( $route ) ? array( 'wordpress' => true ) : null;
						}
					}
					return Seam::asViewer( $viewer, fn (): array => $this->render( $page, $layouts, $props, false ) );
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
		} catch ( Halt $halt ) {
			return null === $halt->location ? array( 404, "# Not found\n\nNothing is published at this address.\n" ) : null;
		} catch ( \Throwable $error ) {
			error_log( 'SpacePress page twin ' . ( $route['id'] ?? '?' ) . ' failed: ' . $error::class . ': ' . $error->getMessage() );
			return array( 500, "# Something went wrong\n" );
		}
		$markdown = trim( \SpacePress\Sync\Markdown::fromRenderedHtml( $body ) );
		$title    = trim( (string) $head['title'] );
		$doc      = ( '' !== $title && ! str_starts_with( $markdown, '# ' ) ? '# ' . $title . "\n\n" : '' ) . $markdown;
		return array( 200, rtrim( $doc ) . "\n" );
	}

	public function liveRegion( string $url, string $region, Viewer $viewer ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$path  = (string) ( wp_parse_url( $url, PHP_URL_PATH ) ?? '/' );
		$query = (string) ( wp_parse_url( $url, PHP_URL_QUERY ) ?? '' );
		$base = rtrim( (string) ( wp_parse_url( home_url( '/' ), PHP_URL_PATH ) ?? '/' ), '/' );
		if ( '' !== $base && str_starts_with( $path, $base . '/' ) ) {
			$path = substr( $path, strlen( $base ) ) ?: '/'; // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
		}
		$match = $this->reserved( $path ) ? null : $this->match_path( $path );
		if ( null === $match || ( $match['route']['page'] ?? null ) === null ) {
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
		$saved                   = array( $_SERVER['QUERY_STRING'] ?? null, $_SERVER['REQUEST_URI'] ?? null );
		$_SERVER['QUERY_STRING'] = $query;
		$_SERVER['REQUEST_URI']  = $url;
		try {
			$captured = \SpacePress\Render\Live::capture(
				$region,
				function () use ( $page, $layouts, $match, $viewer ): void {
					$props = new JsObject(
						array(
							'params' => new JsObject( array_map( static fn ( $v ) => is_array( $v ) ? new \SpacePress\JsArray( $v ) : $v, $match['params'] ) ),
							'user'   => self::user_prop( $viewer ),
						)
					);
					if ( ( $page['search'] ?? null ) !== null ) {
						$props->p['search'] = $this->search( $page['search'] );
					}
					Seam::asViewer(
						$viewer,
						function () use ( $page, $layouts, $props ): void {
							$this->render_region( $page, $layouts, $props );
						}
					);
				}
			);
		} catch ( Halt ) {
			throw new \SpacePress\HttpError( 404, 'not_found', 'Nothing is shown at ' . $path );
		} catch ( \SpacePress\HttpError | \SpacePress\JsError $error ) {
			throw $error;
		} catch ( \Throwable $error ) {
			error_log( 'SpacePress live region ' . ( $route['id'] ?? '?' ) . "#$region failed: " . $error::class . ': ' . $error->getMessage() );
			throw new \SpacePress\HttpError( 500, 'internal', 'This live region failed to render' );
		} finally {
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

	private function failed( array $route, \Throwable $error, Viewer $viewer ): never {
		error_log( 'SpacePress page ' . ( $route['id'] ?? '?' ) . ' failed: ' . $error::class . ': ' . $error->getMessage() );
		$file = $this->file( $route['error'] ?? null );
		if ( null !== $file ) {
			try {
				$layouts       = $this->layouts( $route );
				$props         = new JsObject(
					array(
						'params' => new JsObject(),
						'user'   => self::user_prop( $viewer ),
					)
				);
				[$head, $body] = Seam::asViewer( $viewer, fn (): array => $this->render( $file, $layouts, $props ) );
				$this->document( 500, $head, $body );
			} catch ( \Throwable $again ) {
				error_log( 'SpacePress error page failed too: ' . $again->getMessage() );
			}
		}
		$this->document( 500, array( 'title' => __( 'Something went wrong' ) ), '<h1>' . esc_html__( 'Something went wrong.' ) . '</h1>' );
	}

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
			$this->plugin->app();
		}
		$result = \SpacePress\Access::evaluate( $rule, $viewer, 'read' );
		return true === $result;
	}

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
				$out += \SpacePress\Schema::normalizeFields( array( $name => $field ), array(), '' );
			}
		}
		return Seam::toJs( $out, $fields );
	}

	private function render( ?array $page, array $layouts, JsObject $props, bool $wrap = true ): array {
		Navigation::reset();
		\SpacePress\Render\Forms::reset();
		$metadata = array();
		foreach ( $wrap ? array( ...$layouts, $page ) : array( $page ) as $file ) {
			$meta = $file['metadata'] ?? null;
			if ( is_array( $meta ) && isset( $meta['fn'] ) ) {
				$fn   = '\\SpacePressApp\\' . $meta['fn'];
				$meta = self::metadata_value( $fn( $props ) );
			}
			$metadata[] = is_array( $meta ) ? self::resolve_metadata_assets( $meta ) : array();
		}
		$fn   = '\\SpacePressApp\\' . $page['component'];
		$html = Html::component( $fn( ... ), $props );
		foreach ( $wrap ? array_reverse( $layouts ) : array() as $layout ) {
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
			$layoutFn    = '\\SpacePressApp\\' . $layout['component']; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			$html        = Html::component( $layoutFn( ... ), $layoutProps ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		}
		$body = Html::child( $html );
		return array( self::head( $metadata ), $body );
	}

	private function render_region( array $page, array $layouts, JsObject $props ): void {
		Navigation::reset();
		\SpacePress\Render\Forms::reset();
		$fn   = '\\SpacePressApp\\' . $page['component'];
		$html = Html::component( $fn( ... ), $props );
		Html::child( $html );
		if ( \SpacePress\Render\Live::captured_found() || array() === $layouts ) {
			return;
		}
		foreach ( array_reverse( $layouts ) as $layout ) {
			if ( ( $layout['chrome'] ?? true ) === false ) {
				continue;
			}
			$layout_props = new JsObject(
				array(
					'params'   => $props->p['params'],
					'user'     => $props->p['user'] ?? null,
					'children' => Html::raw( '' ),
				)
			);
			$layout_fn    = '\\SpacePressApp\\' . $layout['component'];
			Html::child( Html::component( $layout_fn( ... ), $layout_props ) );
			if ( \SpacePress\Render\Live::captured_found() ) {
				return;
			}
		}
	}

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
			$meta['jsonLd'] = array_map( static fn ( JsObject $document ): string => (string) Js::jsonStringify( $document ), $list );
		}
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

	private static function metadata_problem( array $meta ): ?string {
		$strings = static fn ( mixed $group, array $keys, array $numbers = array() ): bool => is_array( $group ) && array() === array_filter(
			$group,
			static fn ( mixed $value, mixed $key ): bool => ! ( ( in_array( $key, $keys, true ) && is_string( $value ) )
				|| ( in_array( $key, $numbers, true ) && is_int( $value ) && $value > 0 ) ),
			ARRAY_FILTER_USE_BOTH
		);
		$checks  = array(
			'viewport'   => static fn ( mixed $v ): bool => is_string( $v ),
			'themeColor' => static fn ( mixed $v ): bool => is_string( $v ),
			'openGraph'  => static fn ( mixed $v ): bool => $strings( $v, array( 'title', 'description', 'image', 'type', 'siteName', 'locale', 'imageAlt', 'imageType', 'video', 'videoType' ), array( 'imageWidth', 'imageHeight', 'videoWidth', 'videoHeight' ) ),
			'twitter'    => static fn ( mixed $v ): bool => $strings( $v, array( 'card', 'site', 'title', 'description', 'image', 'imageAlt' ) ),
			'robots'     => static fn ( mixed $v ): bool => is_array( $v ) && array() === array_filter(
				$v,
				static fn ( mixed $value, mixed $key ): bool => ! ( ( in_array( $key, array( 'index', 'follow' ), true ) && is_bool( $value ) )
					|| ( 'maxImagePreview' === $key && in_array( $value, array( 'none', 'standard', 'large' ), true ) ) ),
				ARRAY_FILTER_USE_BOTH
			),
		);
		foreach ( $checks as $field => $ok ) {
			if ( array_key_exists( $field, $meta ) && null !== $meta[ $field ] && ! $ok( $meta[ $field ] ) ) {
				return "`metadata.$field` has a value a literal `metadata` would refuse to build";
			}
		}
		return null;
	}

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
			if ( ! ( $value instanceof JsObject && JsUndefined::Value === $item ) && ! self::plain_json( $item, $path ) ) {
				return false;
			}
		}
		unset( $path[ $value ] );
		return true;
	}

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

	public static function head( array $metadata ): array {
		$template = null;
		$title    = null;
		$out      = array();
		foreach ( array( SiteMeta::defaults(), ...$metadata ) as $meta ) {
			foreach ( $meta as $key => $value ) {
				if ( JsUndefined::Value === $value ) {
					continue;
				}
				if ( 'title' === $key ) {
					if ( is_array( $value ) ) {
						$template              = $value['template'] ?? null;
						$title                 = $value['default'] ?? $title;
						$out['titleIsDefault'] = true;
					} elseif ( is_string( $value ) ) {
						$title                 = $value;
						$out['titleIsDefault'] = false;
					}
					continue;
				}
				if ( ( 'scripts' === $key || 'jsonLd' === $key ) && is_array( $value ) ) {
					$out[ $key ] = self::once(
						array( ...( $out[ $key ] ?? array() ), ...array_values( $value ) ),
						'jsonLd' === $key ? static fn ( mixed $text ): mixed => is_string( $text ) ? self::sorted_keys( json_decode( $text ) ) : $text : null
					);
					continue;
				}
				if ( 'links' === $key && is_array( $value ) ) {
					$links        = array( ...( $out['links'] ?? array() ), ...array_values( $value ) );
					$seen         = array();
					$out['links'] = array();
					foreach ( $links as $link ) {
						$key = $link;
						if ( is_array( $key ) ) {
							if ( ( $key['rel'] ?? null ) === 'stylesheet' && ( $key['type'] ?? null ) === 'text/css' ) {
								unset( $key['type'] );
							}
							ksort( $key );
						}
						$key = json_encode( $key, JSON_INVALID_UTF8_SUBSTITUTE ) ?: serialize( $key ); // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
						if ( ! isset( $seen[ $key ] ) ) {
							$seen[ $key ]   = true;
							$out['links'][] = $link;
						}
					}
					continue;
				}
				if ( ( 'openGraph' === $key || 'twitter' === $key || 'robots' === $key ) && is_array( $value ) ) {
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
		unset( $out['titleIsDefault'] );
		$out['title'] = $title ?? get_bloginfo( 'name' );
		return $out;
	}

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

	private static function sorted_keys( mixed $value ): mixed {
		if ( $value instanceof \stdClass ) {
			$fields = array_map( self::sorted_keys( ... ), get_object_vars( $value ) );
			ksort( $fields, SORT_STRING );
			return array( 'object' => $fields );
		}
		return is_array( $value ) ? array_map( self::sorted_keys( ... ), $value ) : $value;
	}

	private static function resolve_metadata_assets( array $meta ): array {
		foreach ( array( array( 'openGraph', 'image' ), array( 'openGraph', 'video' ), array( 'twitter', 'image' ) ) as [$group, $field] ) {
			if ( is_array( $meta[ $group ] ?? null ) && is_array( $meta[ $group ][ $field ] ?? null )
				&& is_string( $meta[ $group ][ $field ]['$spAsset'] ?? null ) ) {
				$meta[ $group ][ $field ] = \SpacePress\Assets::url( $meta[ $group ][ $field ]['$spAsset'] );
			}
		}
		if ( is_array( $meta['links'] ?? null ) ) {
			foreach ( $meta['links'] as $i => $link ) {
				if ( is_array( $link ) && is_array( $link['href'] ?? null ) && is_string( $link['href']['$spAsset'] ?? null ) ) {
					$meta['links'][ $i ]['href'] = \SpacePress\Assets::url( $link['href']['$spAsset'] );
				}
			}
		}
		if ( is_array( $meta['scripts'] ?? null ) ) {
			foreach ( $meta['scripts'] as $i => $src ) {
				if ( is_array( $src ) && is_string( $src['$spAsset'] ?? null ) ) {
					$meta['scripts'][ $i ] = \SpacePress\Assets::url( $src['$spAsset'] );
				} elseif ( is_array( $src ) && is_array( $src['src'] ?? null ) && is_string( $src['src']['$spAsset'] ?? null ) ) {
					$meta['scripts'][ $i ]['src'] = \SpacePress\Assets::url( $src['src']['$spAsset'] );
				}
			}
		}
		return $meta;
	}

	private static function script_src( mixed $src ): bool {
		return is_string( $src ) && ( ( str_starts_with( $src, '/' ) && ! str_starts_with( $src, '//' ) )
			|| str_starts_with( $src, 'https://' )
			|| \SpacePress\Assets::is_plugin_url( $src ) );
	}

	private function scripts( array $head ): void {
		$classic = array();
		foreach ( is_array( $head['scripts'] ?? null ) ? $head['scripts'] : array() as $entry ) {
			if ( is_array( $entry ) ) {
				$entry = self::classic_entry( $entry );
				if ( null === $entry ) {
					continue;
				}
				$key  = isset( $entry['inline'] ) ? 'inline:' . $entry['inline'] : 'src:' . $entry['src'];
				$rank = array_flip( array( 'async', 'defer', 'blocking' ) );
				if ( ! isset( $classic[ $key ] ) || $rank[ $entry['strategy'] ] > $rank[ $classic[ $key ]['strategy'] ] ) {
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
			$client = Plugin::instance()?->schema->commerce() !== null && \SpacePress\Islands::registerClient();
			wp_register_script_module( $handle, $url, $client ? array( \SpacePress\Islands::CLIENT ) : array(), null );
			wp_enqueue_script_module( $handle );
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
			$this->headScripts = static function () use ( $blocking ): void { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Matches the headTags property.
				foreach ( $blocking as $print ) {
					$print();
				}
			};
			add_action( 'wp_head', $this->headScripts, 2 ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Matches the headTags property.
		}
	}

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

	private static function absolute( string $url ): string {
		return str_starts_with( $url, '/' ) && ! str_starts_with( $url, '//' ) ? home_url( $url ) : $url;
	}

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

	public static function href( string $url ): string {
		if ( ! str_starts_with( $url, '/' ) || str_starts_with( $url, '//' ) ) {
			return $url;
		}
		$path = substr( $url, 0, strcspn( $url, '?#' ) );
		return ( self::$instance?->canonical( $path ) ?? $path ) . substr( $url, strlen( $path ) );
	}

	private static function viewport( array $head ): void {
		$viewport = is_string( $head['viewport'] ?? null ) && '' !== $head['viewport'] ? $head['viewport'] : 'width=device-width, initial-scale=1';
		echo '<meta name="viewport" content="' . esc_attr( $viewport ) . "\">\n";
	}

	/**
	 * The head's Open Graph and Twitter card tags and its extra `<link>`s, from `metadata.openGraph`,
	 * `metadata.twitter` and `metadata.links`. Open Graph's title and description default to the
	 * page's own, and its URL is the canonical one; a path is made absolute, as the protocol wants.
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
			$meta( 'property', 'og:url', is_string( $head['canonical'] ?? null ) && '' !== $head['canonical'] ? self::absolute( self::href( $head['canonical'] ) ) : null, true );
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
		foreach ( is_array( $head['links'] ?? null ) ? $head['links'] : array() as $link ) {
			if ( ! is_array( $link ) || ! is_string( $link['rel'] ?? null ) || ! is_string( $link['href'] ?? null ) || '' === $link['rel'] || '' === $link['href'] ) {
				continue;
			}
			$attributes = '';
			foreach ( array( 'type', 'hreflang', 'title', 'sizes', 'as' ) as $name ) {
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
		return $out . self::json_ld( $head );
	}

	private static function json_ld( array $head ): string {
		$out = '';
		foreach ( is_array( $head['jsonLd'] ?? null ) ? $head['jsonLd'] : array() as $text ) {
			$document = is_string( $text ) ? json_decode( $text ) : null;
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

	private function emit( int $status, array $headers, string $body ): never {
		status_header( $status );
		foreach ( $headers as $name => $value ) {
			header( $name . ': ' . $value, true );
		}
		echo $body;
		exit;
	}

	/**
	 * The page inside a block template, as `template-canvas.php` prints one: the template's blocks
	 * render first (so their styles reach `wp_head`), then the document around them. WordPress
	 * writes the `<title>` from the page's metadata (`pre_get_document_title`); SpacePress adds the
	 * description, canonical and social tags to `wp_head`. The router region holds the page only,
	 * so `<Link>` navigation swaps it and the theme's header and footer stay.
	 *
	 * @param array<string, mixed> $head
	 */
	private function templated( \WP_Block_Template $template, array $head, string $body, int $status ): never {
		// A non-empty pre_get_document_title is printed as it is, without core's escaping. The
		// router's own fallback pages (WordPress's 404) keep core's title ("Page not found – Site").
		if ( ! ( $head['coreTitle'] ?? false ) ) {
			add_filter( 'pre_get_document_title', static fn (): string => esc_html( (string) $head['title'] ), PHP_INT_MAX );
		}
		$this->viewportTag = static fn () => self::viewport( $head ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Matches the headTags property.
		add_action( 'wp_head', $this->viewportTag, 0 ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Matches the headTags property.
		add_action( 'wp_head', '_block_template_render_title_tag', 1 );
		add_action(
			'wp_head',
			$this->headTags = static function () use ( $head ): void { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
				if ( is_string( $head['description'] ?? null ) && '' !== $head['description'] ) {
					echo '<meta name="description" content="' . esc_attr( $head['description'] ) . "\">\n";
				}
				if ( is_string( $head['canonical'] ?? null ) && '' !== $head['canonical'] ) {
					echo '<link rel="canonical" href="' . esc_url( self::absolute( self::href( $head['canonical'] ) ) ) . "\">\n";
				}
				echo self::social( $head );
			},
			2
		);
		$queued = self::queued();
		$html   = BlockTemplates::html( $template, Navigation::region( 'sp-page' ) . $body . Navigation::END );
		if ( null === $html ) {
			self::dequeue_since( $queued );
			$fallback = $template->slug === BlockTemplates::PAGE ? null : BlockTemplates::resolve( BlockTemplates::PAGE ); // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
			$html     = null === $fallback ? null : BlockTemplates::html( $fallback, Navigation::region( 'sp-page' ) . $body . Navigation::END );
			if ( null === $html ) {
				self::dequeue_since( $queued );
			}
			if ( null === $html ) {
				$this->template = null;
				$this->plain( $head, $body, $status );
			}
			$template = $fallback;
		}
		$this->private_if_login_fields();
		echo "<!DOCTYPE html>\n<html " . get_language_attributes() . ">\n<head>\n<meta charset=\"" . esc_attr( (string) get_option( 'blog_charset' ) ) . "\">\n";
		wp_head();
		echo "</head>\n<body class=\"" . esc_attr( implode( ' ', get_body_class( 'spacepress-app' ) ) ) . '" data-sp-template="' . esc_attr( $template->slug ) . "\">\n";
		wp_body_open();
		echo $html, "\n";
		wp_footer();
		echo "</body>\n</html>\n";
		$this->finishPage( $status );
		exit;
	}

	private function document( int $status, array $head, string $body ): never {
		status_header( $status );
		if ( str_starts_with( $this->cacheControl, 'private' ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			self::private_response();
		}
		\SpacePress\Render\Cache::send( $this->cacheControl ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		if ( \SpacePress\Render\Prebuilt::prerendering() ) {
			header( 'X-SpacePress-Prerendered: 1' );
		}
		header( 'Content-Type: text/html; charset=' . get_option( 'blog_charset' ) );
		remove_action( 'wp_head', '_wp_render_title_tag', 1 );
		remove_action( 'wp_head', '_block_template_render_title_tag', 1 );
		remove_action( 'wp_head', 'rel_canonical' );
		$robots = $head['robots'] ?? null;
		if ( \SpacePress\Render\SearchView::marked() || \SpacePress\Commerce\Module::privateRequest( $this->plugin ) ) {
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
					if ( ! $noindex && is_string( $robots['maxImagePreview'] ?? null ) ) {
						$r['max-image-preview'] = $robots['maxImagePreview'];
					}
					return $r;
				}
			);
		}
		\SpacePress\Assets::enqueue( $this->styles, $this->preloads );
		\SpacePress\Render\Live::enqueue();
		Navigation::enqueue( plugins_url( 'sp/Render/client/router.js', Runtime::file() ) );
		\SpacePress\Islands::registerClient();
		\SpacePress\Islands::enqueue();
		\SpacePress\Render\Ui::enqueue();
		$this->scripts( $head );
		if ( ( $_SERVER['REQUEST_METHOD'] ?? 'GET' ) === 'HEAD' ) {
			exit;
		}
		if ( str_starts_with( $this->cacheControl, 'public' ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			ob_start();
		}
		$template = null !== $this->template && self::themed() ? BlockTemplates::resolve( $this->template ) : null;
		\SpacePress\Render\Forms::expire( $template?->slug ?? 'document' );
		if ( null !== $template ) {
			$this->templated( $template, $head, $body, $status );
		}
		$this->plain( $head, $body, $status );
	}

	private function finishPage( int $status ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( str_starts_with( $this->cacheControl, 'public' ) && ! headers_sent() ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			\SpacePress\Render\Cache::finishPage( $this->cacheControl, $status ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		}
	}

	private static function private_response(): void {
		nocache_headers();
		if ( function_exists( 'batcache_cancel' ) ) {
			batcache_cancel();
		}
	}

	private function private_if_login_fields(): void {
		if ( ! \SpacePress\Render\LoginView::private() || str_starts_with( $this->cacheControl, 'private' ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			return;
		}
		if ( headers_sent( $file, $line ) ) {
			error_log( "SpacePress: a Login form block made this page private, but output started at $file:$line, so its Cache-Control could not change" );
			return;
		}
		$this->cacheControl = 'private, no-store, max-age=0'; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		nocache_headers();
		\SpacePress\Render\Cache::send( $this->cacheControl ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		if ( function_exists( 'batcache_cancel' ) ) {
			batcache_cancel();
		}
		\SpacePress\Render\Prebuilt::viewerCall( 'login_form' );
	}

	private static function queued(): array {
		return array( wp_styles()->queue, wp_scripts()->queue, function_exists( 'wp_script_modules' ) ? wp_script_modules()->get_queue() : array() );
	}

	private static function dequeue_since( array $before ): void {
		[$styles, $scripts, $modules] = self::queued();
		foreach ( array_diff( $styles, $before[0] ) as $handle ) {
			wp_dequeue_style( $handle );
		}
		foreach ( array_diff( $scripts, $before[1] ) as $handle ) {
			wp_dequeue_script( $handle );
		}
		foreach ( array_diff( $modules, $before[2] ) as $id ) {
			wp_dequeue_script_module( $id );
		}
	}

	private function plain( array $head, string $body, int $status ): never {
		remove_action( 'wp_head', '_block_template_render_title_tag', 1 );
		if ( null !== $this->viewportTag ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Matches the headTags property.
			remove_action( 'wp_head', $this->viewportTag, 0 ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Matches the headTags property.
		}
		if ( null !== $this->headTags ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			remove_action( 'wp_head', $this->headTags, 2 ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		}
		echo "<!DOCTYPE html>\n<html " . get_language_attributes() . ">\n<head>\n<meta charset=\"" . esc_attr( (string) get_option( 'blog_charset' ) ) . "\">\n";
		self::viewport( $head );
		echo '<title>' . esc_html( (string) $head['title'] ) . "</title>\n";
		// The enqueue phase wp_head would run first (priority 1), run now and once: what plugins set
		// up there (a CSP nonce for inline scripts, say) applies to the tags printed before wp_head.
		if ( ! did_action( 'wp_enqueue_scripts' ) ) {
			wp_enqueue_scripts();
		}
		remove_action( 'wp_head', 'wp_enqueue_scripts', 1 );
		if ( null !== $this->headScripts ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Matches the headTags property.
			remove_action( 'wp_head', $this->headScripts, 2 ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Matches the headTags property.
			( $this->headScripts )(); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Matches the headTags property.
		}
		if ( is_string( $head['description'] ?? null ) && '' !== $head['description'] ) {
			echo '<meta name="description" content="' . esc_attr( $head['description'] ) . "\">\n";
		}
		if ( is_string( $head['canonical'] ?? null ) && '' !== $head['canonical'] ) {
			echo '<link rel="canonical" href="' . esc_url( self::absolute( self::href( $head['canonical'] ) ) ) . "\">\n";
		}
		echo self::social( $head );
		wp_head();
		echo "</head>\n<body class=\"" . esc_attr( implode( ' ', get_body_class( 'spacepress-app' ) ) ) . "\" data-sp-template=\"document\">\n";
		wp_body_open();
		echo Navigation::region() . $body . Navigation::END . "\n";
		wp_footer();
		echo "</body>\n</html>\n";
		$this->finishPage( $status );
		exit;
	}
}
