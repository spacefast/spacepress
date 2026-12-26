<?php

declare(strict_types=1);

namespace SpacePress\Wp;

/**
 * Hidden, code-owned WordPress Pages for static `sp/app/` routes (docs/spec/rendering.md §7).
 *
 * Each `page.tsx` route without parameters has one Page. The router renders the route; the Page is
 * the identity the rest of WordPress uses for it, so menus, SEO plugins and `get_permalink()` see a
 * normal published Page:
 *
 * - its permalink and canonical URL are the route's URL, and `/` is the front page (`page_on_front`);
 * - it keeps one ID per route across builds (the route ID is its `_sp_route` meta and the key of
 *   the option below), so a menu item that points at it keeps working;
 * - a route with a page or layout guard, or one the config's request rules lead away from or app/proxy.ts runs for, stores its Page private, so search, feeds, the REST API and the
 *   sitemap never list it. WordPress answers 404 for a private front page, so with a guard on `/` the
 *   site has no front page and the router alone answers there;
 * - it is absent from the wp-admin Pages list, its counts and REST `context=edit` lists, and
 *   `edit_post`/`delete_post` are denied on it; a write that bypasses capabilities keeps the
 *   stored fields;
 * - another URI for it (its slug, `?page_id=`) redirects to the route.
 *
 * A Page whose route is gone is moved to the trash, never deleted. A URL another published Page
 * already owns, or a front page the site chose itself, is never taken over: the route still
 * renders, without a Page, and the log says why.
 *
 * `page.md` routes own real Pages of their own ({@see ContentPages}); they are not handled here.
 */
final class RoutePages {

	/** Who owns a Page this class wrote: the route ID, so a lost option never duplicates Pages. */
	public const META = ContentPages::META;
	/** Marks a Page as code-owned, beside `_sp_route` (which `page.md` Pages carry too). */
	public const OWNER = '_sp_code_page';

	private static ?self $instance = null;
	private static bool $writing   = false;

	/** @param array<string, array{pattern: string, title: string, status: string}> $routes route ID => route */
	private function __construct( private readonly Plugin $plugin, private readonly array $routes ) {
	}

	public static function instance(): ?self {
		return self::$instance;
	}

	public static function register( Plugin $plugin ): void {
		$app = $plugin->schema->app();
		if ( ! is_array( $app ) || null !== self::$instance ) {
			return;
		}
		$routes = array();
		foreach ( $app['routes'] ?? array() as $route ) {
			$page    = $route['page'] ?? null;
			$pattern = (string) $route['pattern'];
			if ( ! is_string( $page ) || str_ends_with( $page, '.md' ) || str_contains( $pattern, ':' ) || str_contains( $pattern, '*' ) ) {
				continue;
			}
			$routes[ (string) $route['id'] ] = array(
				'pattern' => $pattern,
				'title'   => self::title( $app['files'][ $page ] ?? array(), $pattern ),
				'status'  => array() !== $route['guards'] || RequestRules::proxied( $plugin->schema, Address::of( $pattern ) ) || RequestRules::hides( $plugin, AppRouter::instance(), Address::of( $pattern ) ) ? 'private' : 'publish',
			);
		}
		if ( array() === $routes ) {
			return;
		}
		$self = self::$instance = new self( $plugin, $routes ); // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
		// After the app's post types (0) and its migrations (1). A managed
		// build reconciles from initialize ({@see install()}); its edit protection below is registered
		// on every request either way.
		if ( Runtime::installs() ) {
			add_action( 'init', array( $self, 'reconcile' ), 2 );
		}
		// A route's Page trashed, restored or deleted by hand: the next request checks the Pages again.
		if ( ! Runtime::managed() ) {
			$changed = static fn ( int $id ) => $self->routeOf( $id ) !== null && InstallMarker::forget();
			add_action( 'transition_post_status', static fn ( string $new, string $old, \WP_Post $post ) => $new !== $old && $changed( $post->ID ), 10, 3 ); // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.newFound -- Preserve the existing PHP parameter name.
			add_action( 'deleted_post', $changed, 10, 1 );
		}
		add_filter( 'page_link', array( $self, 'link' ), 10, 2 );
		add_filter( 'get_canonical_url', array( $self, 'canonicalUrl' ), 10, 2 );
		add_filter( 'map_meta_cap', array( $self, 'lock' ), 10, 4 );
		add_filter( 'wp_insert_post_data', array( $self, 'preserve' ), PHP_INT_MAX, 2 );
		add_action( 'pre_get_posts', array( $self, 'hideFromAdmin' ) );
		add_filter( 'rest_page_query', array( $self, 'hideFromRest' ), 10, 2 );
		add_filter( 'wp_count_posts', array( $self, 'count' ), 10, 2 );
		// Before the app router (1) serves the route: WordPress's own address for the Page goes there.
		add_action( 'template_redirect', array( $self, 'canonical' ), 0 );
		// The app's sitemap and llms.txt list the route already (with its robots); the Page is not listed twice.
		add_filter( 'wp_sitemaps_posts_query_args', array( $self, 'unlisted' ), 10, 2 );
		add_filter( 'sp_markdown_twin', fn ( bool $has, \WP_Post $post ): bool => $has && $self->routeOf( $post->ID ) === null, 10, 2 );
	}

	/** The page's own literal `metadata.title`, else its last path segment; the root is "Home". */
	private static function title( array $file, string $pattern ): string {
		$title = $file['metadata']['title'] ?? null;
		if ( is_string( $title ) && '' !== $title ) {
			return $title;
		}
		if ( is_array( $title ) && is_string( $title['default'] ?? null ) ) {
			return $title['default'];
		}
		if ( '/' === $pattern ) {
			return 'Home';
		}
		$last = basename( $pattern );

		return ucfirst( str_replace( array( '-', '_' ), ' ', $last ) );
	}

	private function option(): string {
		return 'sp_' . $this->plugin->schema->name() . '_route_pages';
	}

	private function digest(): string {
		return substr( hash( 'sha256', (string) wp_json_encode( $this->routes ) ), 0, 16 );
	}

	/** @return array{digest: string, pages: array<string, int>} */
	private function state( bool $fresh = false ): array {
		if ( $fresh ) {
			wp_cache_delete( $this->option(), 'options' );
			wp_cache_delete( 'alloptions', 'options' );
		}
		$state = get_option( $this->option() );
		$state = is_array( $state ) ? $state : array();

		return array(
			'digest' => (string) ( $state['digest'] ?? '' ),
			'pages'  => array_map( 'intval', (array) ( $state['pages'] ?? array() ) ),
		);
	}

	/** @return array<string, int> route ID => Page ID */
	public function pages(): array {
		return $this->state()['pages'];
	}

	public function routeOf( int $post ): ?string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$route = array_search( $post, $this->pages(), true );

		return is_string( $route ) && isset( $this->routes[ $route ] ) ? $route : null;
	}

	/** Reconciles now, for a managed build's initialize; nothing without route Pages. */
	public static function install(): void {
		self::$instance?->reconcile();
	}

	/** Hides the Pages of guarded routes from WordPress's own lists, and changes nothing else: for a build about to go live again. */
	public static function close(): void {
		$self = self::$instance;
		foreach ( null === $self ? array() : $self->open_guarded() as $post ) {
			self::$writing = true;
			try {
				$result = EditorSave::asSystem(
					static fn () => wp_update_post(
						array(
							'ID'          => $post,
							'post_status' => 'private',
						),
						true
					),
					'page',
					$post
				);
			} finally {
				self::$writing = false;
			}
			if ( $result instanceof \WP_Error ) {
				error_log( '[spacepress] cannot hide the Page of a guarded route: ' . $result->get_error_message() );
			}
		}
	}

	/** @return array<string, int> route ID => the public Page of a route that has a guard */
	private function open_guarded(): array {
		$guarded = array_filter( $this->routes, static fn ( array $route ): bool => 'publish' !== $route['status'] );
		return array_filter( array_intersect_key( $this->state( true )['pages'], $guarded ), static fn ( int $post ): bool => 'publish' === get_post_status( $post ) );
	}

	/** What {@see close()} left undone. */
	public static function closes(): array {
		$steps = array();
		foreach ( self::$instance?->open_guarded() ?? array() as $id => $post ) {
			$steps[] = Runtime::step( 'page.hide', 'route:' . $id, array( 'post' => $post ) + array( 'closes' => true ) );
		}
		return $steps;
	}

	/**
	 * What {@see install()} would write, read without writing: one step per Page {@see apply()} would
	 * create, change, restore from the trash or trash, and one for the front-page options when they
	 * would change. Empty when the Pages match this build. A Page apply() would leave alone (another
	 * Page holds the address) is no step.
	 *
	 * @return list<array{kind: string, id: string, state: string}>
	 */
	public static function plan(): array {
		$self = self::$instance;
		if ( null === $self || $self->current( true ) ) {
			return array();
		}
		$mapped = $self->state( true )['pages'];
		$steps  = array();
		$root   = null;
		foreach ( $self->routes as $id => $route ) {
			$post = isset( $mapped[ $id ] ) ? get_post( $mapped[ $id ] ) : null;
			if ( ! $post instanceof \WP_Post || 'page' !== $post->post_type ) {
				$post = $self->adopt( (string) $id );
			}
			if ( $self->foreignOwner( $route['pattern'], $post?->ID ) !== null ) {
				continue;
			}
			$wanted = self::page_fields( $route );
			if ( ! $post instanceof \WP_Post ) {
				$steps[] = Runtime::step( 'page.create', 'route:' . $id );
			} elseif ( 'trash' === $post->post_status ) {
				$steps[] = Runtime::step( 'page.restore', 'route:' . $id, array( 'post' => $post->ID ) );
			} elseif ( ! isset( $mapped[ $id ] ) || get_post_meta( $post->ID, self::OWNER, true ) !== '1'
				|| array_diff_assoc( array_map( 'strval', $wanted ), array_map( 'strval', array_intersect_key( get_object_vars( $post ), $wanted ) ) ) !== array() ) {
				$steps[] = Runtime::step( 'page.update', 'route:' . $id, array( 'post' => $post->ID ) );
			}
			if ( '/' === $route['pattern'] && 'publish' === $route['status'] ) {
				$root = $post?->ID ?? 0;
			}
		}
		foreach ( $mapped as $id => $post ) {
			if ( ! isset( $self->routes[ $id ] ) && get_post( $post ) instanceof \WP_Post && get_post_status( $post ) !== 'trash' ) {
				$steps[] = Runtime::step( 'page.trash', 'route:' . $id, array( 'post' => $post ) );
			}
		}
		if ( $self->guarded_front( $mapped ) || null !== $root && ( 0 === $root || get_option( 'show_on_front' ) !== 'page' || (int) get_option( 'page_on_front' ) !== $root ) ) {
			$steps[] = Runtime::step( 'front-page', 'front-page' );
		}

		return $steps;
	}

	/** The Page fields a route's Page holds, as plan() compares them and apply() writes them. */
	private static function page_fields( array $route ): array {
		return array(
			'post_status'  => $route['status'],
			'post_title'   => $route['title'],
			'post_content' => '',
			'post_name'    => '/' === $route['pattern'] ? 'spacepress-home' : basename( $route['pattern'] ),
			'post_parent'  => 0,
		);
	}

	/** init: the Pages match this build's routes, once per build (or after something removed one). */
	public function reconcile(): void {
		if ( $this->plugin->unavailable() !== null || $this->current() ) {
			return;
		}
		Migrator::upgrade(
			$this->plugin->connection(),
			$this->option(),
			fn (): bool => $this->current( true ),
			function (): void {
				self::$writing = true;
				try {
					$this->apply();
				} finally {
					self::$writing = false;
				}
			}
		);
	}

	private function current( bool $fresh = false ): bool {
		$state = $this->state( $fresh );
		if ( $state['digest'] !== $this->digest() || $this->guarded_front( $state['pages'] ) ) {
			return false;
		}
		if ( array() !== $state['pages'] ) {
			_prime_post_caches( array_values( $state['pages'] ), false, false );
		}
		foreach ( $this->routes as $id => $route ) {
			$post = isset( $state['pages'][ $id ] ) ? get_post( $state['pages'][ $id ] ) : null;
			if ( $post instanceof \WP_Post && ( 'page' !== $post->post_type || $post->post_status !== $route['status'] ) ) {
				return false;
			}
		}

		return true;
	}

	private function apply(): void {
		$state  = $this->state( true );
		$mapped = $state['pages'];
		$wanted = array();
		foreach ( $this->routes as $id => $route ) {
			$post = isset( $mapped[ $id ] ) ? get_post( $mapped[ $id ] ) : null;
			if ( ! $post instanceof \WP_Post || 'page' !== $post->post_type ) {
				$post = $this->adopt( $id );
			}
			$owner = $this->foreignOwner( $route['pattern'], $post?->ID );
			if ( null !== $owner ) {
				error_log( "[spacepress] the route {$route['pattern']} has no Page: WordPress Page #$owner already has that address" );
				if ( $post instanceof \WP_Post ) {
					$wanted[ $id ] = $post->ID;
				}
				continue;
			}
			$fields = array( 'post_type' => 'page' ) + self::page_fields( $route ) + array(
				'comment_status' => 'closed',
				'ping_status'    => 'closed',
			);
			$result = EditorSave::asSystem(
				static fn () => $post instanceof \WP_Post
					? wp_update_post( wp_slash( array( 'ID' => $post->ID ) + $fields ), true )
					: wp_insert_post(
						wp_slash(
							$fields + array(
								'meta_input' => array(
									self::META  => $id,
									self::OWNER => '1',
								),
							)
						),
						true
					),
				'page',
				$post instanceof \WP_Post ? $post->ID : null,
			);
			if ( $result instanceof \WP_Error ) {
				throw new \RuntimeException( "cannot store the Page for {$route['pattern']}: " . $result->get_error_message() );
			}
			update_post_meta( (int) $result, self::META, $id );
			update_post_meta( (int) $result, self::OWNER, '1' );
			$wanted[ $id ] = (int) $result;
		}
		// A route that is gone: its Page goes to the trash, never deleted.
		foreach ( $mapped as $id => $post ) {
			if ( ! isset( $this->routes[ $id ] ) && get_post( $post ) instanceof \WP_Post && get_post_status( $post ) !== 'trash' ) {
				EditorSave::asSystem( static fn () => wp_trash_post( $post ), 'page', (int) $post );
			}
		}
		update_option(
			$this->option(),
			array(
				'digest' => $this->digest(),
				'pages'  => $wanted,
			),
			true
		);
		$root = null;
		foreach ( $this->routes as $id => $route ) {
			if ( '/' === $route['pattern'] && 'publish' === $route['status'] && isset( $wanted[ $id ] ) ) {
				$root = $wanted[ $id ];
			}
		}
		if ( null !== $root && $this->foreignOwner( '/', $root ) === null ) {
			update_option( 'show_on_front', 'page' );
			update_option( 'page_on_front', $root );
		} elseif ( $this->guarded_front( $wanted ) ) {
			update_option( 'page_on_front', 0 );
			// WordPress shows the posts page only while the site's front is a page.
			if ( ! get_option( 'page_for_posts' ) ) {
				update_option( 'show_on_front', 'posts' );
			}
		}
	}

	/** Whether the site's front page is the private Page of a guarded `/`. @param array<string, int> $pages */
	private function guarded_front( array $pages ): bool {
		foreach ( $this->routes as $id => $route ) {
			if ( '/' === $route['pattern'] ) {
				return 'private' === $route['status'] && isset( $pages[ $id ] )
					&& 'page' === get_option( 'show_on_front' ) && (int) get_option( 'page_on_front' ) === $pages[ $id ];
			}
		}

		return false;
	}

	/** A Page this app wrote for the route before the site lost its record of it. The database may ignore capitals. */
	private function adopt( string $id ): ?\WP_Post {
		$found = get_posts(
			array(
				'post_type'              => 'page',
				'post_status'            => array( 'publish', 'private', 'draft', 'pending', 'trash' ),
				'numberposts'            => -1,
				'orderby'                => 'ID',
				'order'                  => 'ASC',
				'suppress_filters'       => true,
				'no_found_rows'          => true,
				'update_post_term_cache' => false,
				'meta_query'             => array(
					array(
						'key'   => self::META,
						'value' => $id,
					),
					array(
						'key'     => self::OWNER,
						'compare' => 'EXISTS',
					),
				),
			)
		);

		foreach ( $found as $post ) {
			if ( get_post_meta( $post->ID, self::META, true ) === $id ) {
				return $post;
			}
		}

		return null;
	}

	/** Another published Page at this path, or a front page the site chose that isn't this app's. */
	private function foreignOwner( string $pattern, ?int $mine ): ?int { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$ours = array_values( $this->state()['pages'] );
		if ( null !== $mine ) {
			$ours[] = $mine;
		}
		if ( '/' === $pattern ) {
			$front   = (int) get_option( 'page_on_front' );
			$is_ours = in_array( $front, $ours, true ) || get_post_meta( $front, self::OWNER, true ) === '1';

			return get_option( 'show_on_front' ) === 'page' && $front > 0 && get_post( $front ) instanceof \WP_Post && ! $is_ours ? $front : null;
		}
		$page = get_page_by_path( ltrim( $pattern, '/' ), OBJECT, 'page' );
		if ( $page instanceof \WP_Post && 'publish' === $page->post_status && ! in_array( $page->ID, $ours, true )
			&& get_post_meta( $page->ID, self::OWNER, true ) !== '1' ) {
			return $page->ID;
		}

		return null;
	}

	/** @param list<string> $caps */
	public function lock( array $caps, string $cap, int $user, array $args ): array {
		if ( self::$writing || ! in_array( $cap, array( 'edit_post', 'delete_post', 'edit_page', 'delete_page', 'publish_post' ), true ) ) {
			return $caps;
		}

		return $this->routeOf( (int) ( $args[0] ?? 0 ) ) !== null ? array( 'do_not_allow' ) : $caps;
	}

	/** A write that bypassed capability checks keeps the Page as this class stored it. */
	public function preserve( array $data, array $postarr ): array {
		$id = (int) ( $postarr['ID'] ?? 0 );
		if ( self::$writing || 0 === $id || $this->routeOf( $id ) === null ) {
			return $data;
		}
		$stored = get_post( $id );
		if ( $stored instanceof \WP_Post ) {
			foreach ( array( 'post_content', 'post_title', 'post_status', 'post_name', 'post_parent', 'post_type', 'post_password' ) as $field ) {
				$data[ $field ] = $stored->$field;
			}
		}

		return $data;
	}

	public function hideFromAdmin( \WP_Query $query ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( is_admin() && ! self::$writing && $query->get( 'post_type' ) === 'page' && $this->pages() !== array() ) {
			$query->set( 'post__not_in', $this->excluding( (array) $query->get( 'post__not_in' ) ) );
		}
	}

	/** $ids plus this build's route Pages, as a `post__not_in` value. */
	private function excluding( array $ids ): array {
		return array( ...$ids, ...array_values( $this->pages() ) );
	}

	/** @param array<string, mixed> $args */
	public function hideFromRest( array $args, \WP_REST_Request $request ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( $request->get_param( 'context' ) === 'edit' && $this->pages() !== array() ) {
			$args['post__not_in'] = $this->excluding( $args['post__not_in'] ?? array() );
		}

		return $args;
	}

	public function count( object $counts, string $type ): object {
		if ( 'page' !== $type || ! is_admin() ) {
			return $counts;
		}
		$pages = array_values( $this->pages() );
		if ( array() === $pages ) {
			return $counts;
		}
		_prime_post_caches( $pages, false, false );
		$counts = clone $counts;
		foreach ( $pages as $id ) {
			$status = get_post_status( $id );
			if ( is_string( $status ) && isset( $counts->$status ) ) {
				$counts->$status = max( 0, (int) $counts->$status - 1 );
			}
		}

		return $counts;
	}

	/**
	 * @param array<string, mixed> $args
	 * @return array<string, mixed>
	 */
	public function unlisted( array $args, string $type ): array {
		if ( 'page' === $type && $this->pages() !== array() ) {
			$args['post__not_in'] = $this->excluding( $args['post__not_in'] ?? array() );
		}

		return $args;
	}

	public function link( string $link, int $post ): string {
		$route = $this->routeOf( $post );

		return null === $route ? $link : home_url( AppRouter::address( $this->routes[ $route ]['pattern'] ) );
	}

	public function canonicalUrl( string|false $url, \WP_Post $post ): string|false { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$route = $this->routeOf( $post->ID );

		return null === $route ? $url : home_url( AppRouter::address( $this->routes[ $route ]['pattern'] ) );
	}

	/** template_redirect: WordPress's own address for a code Page (its slug, `?page_id=`) goes to the route. */
	public function canonical(): void {
		$route = ( is_page() || is_front_page() ) ? $this->routeOf( (int) get_queried_object_id() ) : null;
		if ( null === $route ) {
			return;
		}
		$here  = Address::here() ?? Address::of( '/' );
		$asked = $here->at( rtrim( $here->path, '/' ) ?: '/' ); // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
		$query = wp_unslash( array_filter( $_GET, 'is_string' ) );
		// The front page can declare one of these names for itself.
		$own = '/' === $asked->path && ! AppRouter::wordPressHomeQuery( $here ) ? array() : array_intersect_key(
			$query,
			array(
				'page_id'  => 1,
				'p'        => 1,
				'pagename' => 1,
			)
		);
		// Pages of `/about` and `/home/about` both want the slug `about`, so WordPress can find either
		// one for `/about`. An address the app has a page for is that page's.
		if ( array() === $own && ( rawurldecode( $asked->path ) === $this->routes[ $route ]['pattern'] || null !== AppRouter::instance()?->templateFor( $asked ) ) ) {
			return;
		}
		wp_safe_redirect( add_query_arg( urlencode_deep( array_diff_key( $query, $own ) ), home_url( AppRouter::address( $this->routes[ $route ]['pattern'] ) ) ), 301 );
		exit;
	}
}
