<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Schema;

/**
 * Which of WordPress's own kinds a site offers (docs/decisions/2026-12-24-posts-are-opt-in.md).
 *
 * - Posts, with their categories and tags (which stay where another post type uses them), are on when the app declares them (`extend("posts")`) or
 *   its code reads `db.posts`. Any other app gets them only on a site that already had posts of its
 *   own. While they are off WordPress keeps the post type, without an address, a feed, a sitemap, an
 *   admin screen or a REST route, and {@see Listings} leaves its rows out of every list.
 * - SpacePress's API offers `users` and `menus` only on a site that ran the app before they became
 *   optional. An app that declares or reads `users` has its own kind of that name, and `menus` stays
 *   where a theme or plugin registers a menu location: a separate front end reads its navigation there.
 * - The installer's "Hello world!" is nobody's post: until someone saves it, no page or list shows it.
 *   Core's REST route still has it by id, for whoever may edit or delete it.
 *
 * The site's side is decided once, under the deploy's lock, and saved: a post a plugin writes later
 * doesn't turn a blog on. Until then everything is on, as before. Nothing is deleted either way.
 */
final class BuiltIns {

	/** The kinds a site may go without. */
	public const OPTIONAL = array( 'posts', 'categories', 'tags', 'users', 'menus' );

	/** Post statuses that hold no one's work. */
	private const NO_WORK = "'auto-draft', 'inherit'";

	/** WordPress's own taxonomies, by the name of their kind. */
	private const TAXONOMIES = array(
		'categories' => 'category',
		'tags'       => 'post_tag',
	);

	/** The query variables of the archives that list posts by category or tag, by kind. */
	private const TERMS = array(
		'categories' => array( 'cat', 'category_name' ),
		'tags'       => array( 'tag', 'tag_id' ),
	);

	/** Query variables of a request for something else, which WordPress answers whatever term it also names. */
	private const OTHER = array( 'name', 'pagename', 'p', 'page_id', 'attachment', 'attachment_id', 's' );

	/** @var array<string, bool> kind => whether a post type besides `post` uses its taxonomy */
	private static array $shared = array();

	/** @var array<int, bool> sites whose installer's post is gone, which WordPress would look up each time */
	private static array $gone = array();

	private static function option( Schema $schema ): string {
		return 'sp_' . $schema->name() . '_builtins';
	}

	/** @return ?array{posts?: bool, ask?: true, api: bool, sample: bool} what was decided for this site, or null before that */
	private static function saved( Schema $schema ): ?array {
		$saved = get_option( self::option( $schema ) );

		return is_array( $saved ) ? $saved : null;
	}

	/** Read the option from the database next: another request may have decided while this one waited. */
	private static function refresh(): void {
		wp_cache_delete( 'alloptions', 'options' );
		wp_cache_delete( 'notoptions', 'options' );
	}

	/** Whether this site offers WordPress's own kind of that name. */
	public static function on( Schema $schema, string $kind ): bool {
		return match ( $kind ) {
			'posts' => $schema->has_native_posts() || ( self::saved( $schema )['posts'] ?? true ),
			'categories', 'tags' => self::on( $schema, 'posts' ) || ( self::$shared[ $kind ] ?? false ),
			'users' => self::saved( $schema )['api'] ?? true,
			'menus' => ( self::saved( $schema )['api'] ?? true ) || array() !== get_registered_nav_menus(),
			default => true,
		};
	}

	/** Whether everything this build needs decided is. Only a deploy asks again ({@see ask_again()}), never a request. */
	public static function decided( Schema $schema, bool $fresh = false ): bool {
		if ( $fresh ) {
			self::refresh();
		}
		$saved = self::saved( $schema );

		return null !== $saved && ( $schema->has_native_posts() || isset( $saved['posts'] ) );
	}

	/**
	 * Called by each deploy, under its lock. An answer stands until a post is saved while the app
	 * declares posts ({@see ask_again()}): an app that then stops declaring them keeps what was written.
	 * A host prepares a build while another one is live, so a build that declares posts leaves the
	 * answer for the live one alone.
	 *
	 * @param bool $existing the app ran on this site before this deploy
	 */
	public static function decide( Schema $schema, bool $existing ): void {
		self::refresh();
		$saved = self::saved( $schema );
		$next  = array(
			'api'    => $saved['api'] ?? $existing,
			'sample' => Editing::untouched_starter_post( get_post( 1 ) ),
		);
		if ( $schema->has_native_posts() ) {
			$next += array_intersect_key( (array) $saved, array( 'posts' => true, 'ask' => true ) ); // phpcs:ignore WordPress.Arrays.ArrayDeclarationSpacing.AssociativeArrayFound -- Two keys.
		} else {
			$next['posts'] = isset( $saved['posts'] ) && ! isset( $saved['ask'] ) ? $saved['posts'] : self::authored();
		}
		if ( $next !== $saved ) {
			update_option( self::option( $schema ), $next, true );
			if ( $existing && null === $saved ) {
				// A cache may hold a page this answer takes away. A host's caches can be ready only after `init`.
				if ( did_action( 'wp_loaded' ) ) {
					Purges::everything();
				} else {
					add_action( 'wp_loaded', array( Purges::class, 'everything' ), 10, 0 );
				}
			}
		}
	}

	/** Whether the site has a post besides the installer's own, in the trash too. */
	private static function authored(): bool {
		global $wpdb;
		$first  = get_post( 1 );
		$sample = Editing::untouched_starter_post( $first ) || self::discarded( $first );

		return null !== $wpdb->get_var( $wpdb->prepare( "SELECT ID FROM {$wpdb->posts} WHERE post_type = 'post' AND ID <> %d AND post_status NOT IN (" . self::NO_WORK . ') LIMIT 1', $sample ? 1 : 0 ) ); // phpcs:ignore WordPress.DB.PreparedSQL.NotPrepared -- A constant.
	}

	/** The installer's post, moved to the trash as it was. Trashing it changes its dates and name, so the text tells. */
	private static function discarded( ?\WP_Post $post ): bool {
		return null !== $post && 'trash' === $post->post_status && 'publish' === get_post_meta( $post->ID, '_wp_trash_meta_status', true )
			&& Editing::is_starter_post_text( $post );
	}

	/** Whether the installer's post is still untouched, so that it counts as no post. */
	public static function sample( Schema $schema ): bool {
		$site = get_current_blog_id();
		if ( ! ( self::saved( $schema )['sample'] ?? false ) || isset( self::$gone[ $site ] ) ) {
			return false;
		}
		$post = get_post( 1 );
		if ( null === $post ) {
			self::$gone[ $site ] = true;
		}

		return Editing::untouched_starter_post( $post );
	}

	/** Whether {@see sample()} has to be asked at all. */
	public static function may_have_sample( Schema $schema ): bool {
		return self::saved( $schema )['sample'] ?? false;
	}

	/** What a 404 for a kind this site goes without says beside its name. */
	public static function hint( string $kind ): string {
		return match ( $kind ) {
			'posts', 'categories', 'tags' => '. To turn on WordPress posts, export `extend("posts")` from the app\'s schema',
			'users' => '. To offer users, export `extend("users")` from the app\'s schema',
			default => '',
		};
	}

	public static function register( Schema $schema ): void {
		add_filter(
			'rest_post_query',
			static function ( mixed $args ) use ( $schema ): mixed {
				if ( is_array( $args ) && self::sample( $schema ) && ( empty( $args['post__in'] ) || ! current_user_can( 'edit_post', 1 ) ) ) {
					$args['post__not_in'] = array( ...( $args['post__not_in'] ?? array() ), 1 );
					if ( ! empty( $args['post__in'] ) ) { // WordPress reads only one of the two.
						$args['post__in'] = array_values( array_diff( array_map( intval( ... ), (array) $args['post__in'] ), array( 1 ) ) ) ?: array( 0 ); // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- An empty list means every post to WordPress.
					}
				}
				return $args;
			},
			PHP_INT_MAX
		);
		// Core registers both again on `init`, after this plugin loaded, and when the locale changes.
		add_filter(
			'register_post_type_args',
			static fn ( array $args, string $type ): array => 'post' !== $type || self::on( $schema, 'posts' ) ? $args : array(
				'public'            => false,
				'show_in_rest'      => false,
				'show_in_abilities' => false,
			) + $args,
			PHP_INT_MAX,
			2
		);
		// Once every post type is registered, and again when a new locale registers both anew.
		add_action( 'init', static fn () => self::hide_terms( $schema, true ), PHP_INT_MAX, 0 );
		add_action( 'change_locale', static fn () => self::hide_terms( $schema, false ), PHP_INT_MAX, 0 );
		add_filter(
			'rest_request_before_callbacks',
			static fn ( mixed $response, mixed $handler, mixed $request ): mixed => null === $response && $request instanceof \WP_REST_Request
				&& 1 === preg_match( '#^/wp/v2/posts/0*1(?:/|$)#i', $request->get_route() ) && self::sample( $schema ) && ! current_user_can( 'edit_post', 1 )
				? new \WP_Error( 'rest_post_invalid_id', __( 'Invalid post ID.' ), array( 'status' => 404 ) ) : $response,
			PHP_INT_MAX,
			3
		);
		// No link leads to a feed that isn't there, and WordPress's dashboard offers no draft nobody would find.
		add_filter( 'feed_links_show_posts_feed', static fn ( mixed $show ): mixed => self::on( $schema, 'posts' ) ? $show : false );
		add_action( 'wp_dashboard_setup', static fn () => self::on( $schema, 'posts' ) || remove_meta_box( 'dashboard_quick_press', 'dashboard', 'side' ), PHP_INT_MAX, 0 );
		if ( $schema->has_native_posts() ) {
			// A host can go back to this build without a deploy. What is written now outlives an earlier "off".
			add_action( 'save_post_post', static fn () => self::ask_again( $schema ), 10, 0 );
		}
		// After KindUrls (10) and Feeds (20), which say which kind an address belongs to.
		add_filter( 'request', static fn ( array $vars ): array => self::on( $schema, 'posts' ) || ! self::lists_posts( $schema, $vars ) ? $vars : array( 'error' => '404' ), 30 );
	}

	/** Posts stay off for a build that doesn't declare them, until the next deploy of one asks again. */
	public static function ask_again( Schema $schema ): void {
		$saved = self::saved( $schema );
		if ( false === ( $saved['posts'] ?? null ) && ! isset( $saved['ask'] ) ) {
			update_option( self::option( $schema ), $saved + array( 'ask' => true ), true );
		}
	}

	/** Categories and tags go with posts, unless another post type uses them too. */
	private static function hide_terms( Schema $schema, bool $look ): void {
		if ( ! $look && array() === self::$shared ) {
			return; // A locale changed before `init` was done: the types aren't all there yet.
		}
		foreach ( self::TAXONOMIES as $kind => $name ) {
			$taxonomy = get_taxonomy( $name );
			if ( ! $taxonomy instanceof \WP_Taxonomy ) {
				continue;
			}
			if ( $look ) {
				// A change of locale registers the taxonomy for `post` alone again: ask the types as well.
				// WordPress takes any value a plugin gives for a type's taxonomies.
				self::$shared[ $kind ] = array() !== array_diff( $taxonomy->object_type, array( 'post' ) )
					|| array_any( get_post_types( array(), 'objects' ), static fn ( \WP_Post_Type $type ): bool => 'post' !== $type->name && in_array( $name, (array) $type->taxonomies, true ) );
			}
			if ( self::on( $schema, $kind ) ) {
				continue;
			}
			// Its query variables stay: without them WordPress shows the home page at its addresses, and
			// lists_posts() answers those.
			foreach ( array( 'public', 'show_ui', 'show_in_menu', 'show_in_nav_menus', 'show_tagcloud', 'show_in_quick_edit', 'show_admin_column', 'show_in_rest' ) as $flag ) {
				$taxonomy->$flag = false;
			}
		}
	}

	/** Whether a front-end request asks for the posts feed, or for posts by category or tag. */
	private static function lists_posts( Schema $schema, array $vars ): bool {
		if ( is_admin() || ! empty( $vars['rest_route'] ) || ! in_array( $vars['post_type'] ?? '', array( '', 'post', array( 'post' ) ), true ) ) {
			return false;
		}
		$asks = static fn ( string $name ): bool => ! in_array( $vars[ $name ] ?? '', array( '', '0', 0 ), true );
		if ( array_any( self::OTHER, $asks ) ) {
			return false;
		}
		foreach ( self::TERMS as $kind => $names ) {
			if ( array_any( $names, $asks ) ) {
				return ! self::on( $schema, $kind );
			}
		}
		$feed = $vars['feed'] ?? '';

		return is_string( $feed ) && '' !== $feed && Feeds::core( $feed ) && ! str_contains( $feed, 'comments-' ) && AppRouter::instance()?->feed_page() !== true
			&& array() === array_diff_key( $vars, array_flip( array( 'feed', 'paged', 'post_type' ) ) );
	}

	/**
	 * For `spacepress doctor`: why posts are on or off. Only someone who can read every post learns that
	 * some are out of sight.
	 *
	 * @return array{posts: 'declared'|'kept'|'off', hidden?: bool}
	 */
	public static function report( Schema $schema ): array {
		if ( $schema->has_native_posts() ) {
			return array( 'posts' => 'declared' );
		}
		if ( self::on( $schema, 'posts' ) ) {
			return array( 'posts' => 'kept' );
		}

		return array( 'posts' => 'off' ) + ( current_user_can( 'edit_others_posts' ) && current_user_can( 'read_private_posts' ) ? array( 'hidden' => self::authored() ) : array() );
	}
}
