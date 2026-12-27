<?php

declare(strict_types=1);

namespace SpacePress\Wp;

/**
 * `wordpressUrls: false`: WordPress stops answering at addresses the app never gave it. Feeds, search,
 * embeds, author, term and date archives, `?p=1` and its other query names, sitemaps, its robots.txt
 * and, from SpacePress, `/llms.txt` and the Markdown copies.
 *
 * What the app declares itself stays (a kind's address and feed), and so do Pages and posts at their own
 * address, wp-admin, REST and an editor's previews. `/favicon.ico` is the app's icon in both modes.
 */
final class WordPressUrls {

	/** What core's rewrite rules set for the addresses above. */
	private const ANSWERS = array( 'feed', 'embed', 'tb', 'attachment', 'author_name', 'category_name', 'tag', 's', 'year', 'monthnum', 'day', 'paged', 'cpage', 'robots', 'favicon', 'sitemap', 'sitemap-stylesheet', 'post_format' );
	/** What a kind's own rules set ({@see KindUrls}). */
	private const KINDS = array( 'sp_kind', 'sp_term', 'sp_feed' );
	/** What core prints about them. */
	private const LINKS = array( 'feed_links', 'feed_links_extra', 'wp_oembed_add_discovery_links', 'rest_output_link_wp_head', 'wp_shortlink_wp_head', 'wp_generator' );

	/** @var array{array<string, mixed>, array<string, mixed>} */
	private static array $held = array( array(), array() );

	public static function register( Plugin $plugin ): void {
		add_action( 'do_faviconico', static fn () => self::favicon( $plugin ) );
		if ( $plugin->schema->wordpress_urls() ) {
			return;
		}
		add_filter( 'do_parse_request', array( self::class, 'hold' ), PHP_INT_MAX );
		add_filter( 'request', static fn ( array $vars ): array => self::release( $vars, $plugin ), PHP_INT_MIN );
		add_filter( 'wp_sitemaps_enabled', '__return_false', PHP_INT_MAX );
		add_action(
			'wp',
			static function (): void {
				foreach ( self::LINKS as $callback ) {
					// Core adds one of them at two priorities.
					while ( false !== ( $priority = has_action( 'wp_head', $callback ) ) ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.FoundInWhileCondition -- Keep the assignment and its test together.
						remove_action( 'wp_head', $callback, $priority );
					}
				}
				remove_action( 'template_redirect', 'rest_output_link_header', 11 );
				remove_action( 'template_redirect', 'wp_shortlink_header', 11 );
				remove_filter( 'wp_robots', 'wp_robots_max_image_preview_large' );
			}
		);
	}

	/** Whether this request is WordPress's, whatever its address: an editor's preview, or REST. */
	private static function excepted(): bool {
		// phpcs:disable WordPress.Security.NonceVerification -- Asks whose request this is.
		return is_admin() || ! empty( $_GET['rest_route'] ) || ! empty( $_POST['rest_route'] )
			|| ( ! empty( $_GET['preview'] ) && current_user_can( 'edit_posts' ) );
		// phpcs:enable WordPress.Security.NonceVerification
	}

	/** `do_parse_request`, last: WordPress reads its names from the query and from a posted form right after this. */
	public static function hold( bool $parse ): bool {
		global $wp;
		if ( $parse && ! self::excepted() ) {
			self::$held = array( $_GET, $_POST ); // phpcs:ignore WordPress.Security.NonceVerification -- Put back as they were.
			$names      = array_flip( $wp->public_query_vars );
			$_GET       = array_diff_key( $_GET, $names ); // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Names only.
			$_POST      = array_diff_key( $_POST, $names ); // phpcs:ignore WordPress.Security.NonceVerification.Missing -- Names only.
		}
		return $parse;
	}

	/** `request`, first: what its rewrite rules made of the path. */
	private static function release( array $vars, Plugin $plugin ): array {
		if ( self::excepted() ) {
			return $vars;
		}
		[$get, $post] = self::$held;
		$_GET        += $get;
		$_POST       += $post;
		self::$held   = array( array(), array() );
		if ( array() !== array_intersect_key( $vars, array_flip( self::KINDS ) ) || ( isset( $vars['favicon'] ) && null !== self::icon( $plugin ) ) ) {
			return $vars;
		}
		return array() === array_intersect_key( $vars, array_flip( self::ANSWERS ) ) ? $vars : array( 'error' => '404' );
	}

	/** The app's own `.ico`, as a file. */
	private static function icon( Plugin $plugin ): ?string {
		$icon = $plugin->schema->meta()['favicon'] ?? null;
		$file = match ( $icon['kind'] ?? null ) {
			'asset'  => $plugin->dir . '/' . \SpacePress\Assets::DIR . $icon['asset'],
			'public' => ( PublicFiles::publicDir( $plugin ) ?? '' ) . $icon['url'],
			default  => '',
		};
		return str_ends_with( strtolower( $file ), '.ico' ) && is_file( $file ) ? $file : null;
	}

	/** `do_faviconico`: browsers ask for `/favicon.ico` by themselves. Core redirects them to the site icon. */
	private static function favicon( Plugin $plugin ): void {
		$file = self::icon( $plugin );
		if ( null === $file ) {
			return;
		}
		status_header( 200 );
		header_remove( 'Expires' );
		header( 'Content-Type: image/x-icon' );
		header( 'Content-Length: ' . (string) filesize( $file ) );
		header( 'Cache-Control: ' . ( \SpacePress\Render\Cache::asked() ? \SpacePress\Render\Cache::PRIVATE : 'public, max-age=300' ) );
		if ( 'HEAD' !== ( $_SERVER['REQUEST_METHOD'] ?? 'GET' ) ) {
			readfile( $file ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_system_operations_readfile -- A small file of the app's.
		}
		exit;
	}
}
