<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Schema;

/**
 * Which of WordPress's own kinds a site offers (docs/decisions/2026-12-24-posts-are-opt-in.md).
 *
 * - Posts, with their categories and tags, are on when the app declares them (`extend("posts")`) or
 *   its code reads `db.posts`. Any other app gets them only on a site that already had posts of its
 *   own. While they are off WordPress keeps the post type, without an address, a feed, a sitemap, an
 *   admin screen or a REST route, and {@see Listings} leaves its rows out of every list.
 * - SpacePress's API offers `users` and `menus` only on a site that ran the app before they became
 *   optional. An app that declares or reads `users` has its own kind of that name, and `menus` stays
 *   where a theme or plugin registers a menu location: a separate front end reads its navigation there.
 * - The installer's "Hello world!" is nobody's post: until someone saves it, no page or list shows it.
 *   Core's REST route still has it by id, for whoever wants to edit or delete it.
 *
 * The site's side is decided once, under the deploy's lock, and saved: a post a plugin writes later
 * doesn't turn a blog on. Until then everything is on, as before. Nothing is deleted either way.
 */
final class BuiltIns {

	/** The kinds a site may go without. */
	public const OPTIONAL = array( 'posts', 'categories', 'tags', 'users', 'menus' );

	/** Post statuses that hold no one's work. */
	private const NO_WORK = "'auto-draft', 'inherit'";

	/** The query variables of the archives that list posts by category or tag. */
	private const TERMS = array( 'cat', 'category_name', 'tag', 'tag_id' );

	private static function option( Schema $schema ): string {
		return 'sp_' . $schema->name() . '_builtins';
	}

	/** @return ?array{posts?: bool, api: bool, sample: bool} what was decided for this site, or null before that */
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
			'posts', 'categories', 'tags' => $schema->has_native_posts() || ( self::saved( $schema )['posts'] ?? true ),
			'users' => self::saved( $schema )['api'] ?? true,
			'menus' => ( self::saved( $schema )['api'] ?? true ) || array() !== get_registered_nav_menus(),
			default => true,
		};
	}

	/** Whether everything this build needs decided is. */
	public static function decided( Schema $schema, bool $fresh = false ): bool {
		if ( $fresh ) {
			self::refresh();
		}
		$saved = self::saved( $schema );

		return null !== $saved && ( $schema->has_native_posts() || isset( $saved['posts'] ) );
	}

	/**
	 * Called by each deploy, under its lock. An answer stands until the app declares posts; one that
	 * stops declaring them is asked again, so what was written meanwhile stays.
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
		if ( ! $schema->has_native_posts() ) {
			$next['posts'] = $saved['posts'] ?? self::authored();
		}
		if ( $next !== $saved ) {
			update_option( self::option( $schema ), $next, true );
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
		return ( self::saved( $schema )['sample'] ?? false ) && Editing::untouched_starter_post( get_post( 1 ) );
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
				if ( is_array( $args ) && self::sample( $schema ) ) {
					$args['post__not_in'] = array( ...( $args['post__not_in'] ?? array() ), 1 );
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
		add_filter(
			'register_taxonomy_args',
			static fn ( array $args, string $taxonomy ): array => ! in_array( $taxonomy, array( 'category', 'post_tag' ), true ) || self::on( $schema, 'posts' ) ? $args : array(
				'public'             => false,
				// WordPress drops the variables of a taxonomy it can't query, and shows the home page at
				// its addresses. request() answers them.
				'publicly_queryable' => true,
				'show_in_rest'       => false,
			) + $args,
			PHP_INT_MAX,
			2
		);
		// After KindUrls (10) and Feeds (20), which say which kind an address belongs to.
		add_filter( 'request', static fn ( array $vars ): array => self::on( $schema, 'posts' ) || ! self::lists_posts( $vars ) ? $vars : array( 'error' => '404' ), 30 );
	}

	/** Whether a front-end request asks for the posts feed, or for posts by category or tag. */
	private static function lists_posts( array $vars ): bool {
		if ( is_admin() || ! empty( $vars['rest_route'] ) || ! in_array( $vars['post_type'] ?? '', array( '', 'post', array( 'post' ) ), true ) ) {
			return false;
		}
		if ( array_any( self::TERMS, static fn ( string $name ): bool => ! in_array( $vars[ $name ] ?? '', array( '', '0', 0 ), true ) ) ) {
			return true;
		}
		$feed = $vars['feed'] ?? '';

		return is_string( $feed ) && '' !== $feed && ! str_contains( $feed, 'comments-' ) && AppRouter::instance()?->feed_page() !== true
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
