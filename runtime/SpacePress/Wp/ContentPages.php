<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Html;
use SpacePress\JsObject;
use SpacePress\Render\Halt;
use SpacePress\Seam;
use SpacePress\Sync\Markdown;

final class ContentPages {

	public const META = '_sp_route';
	private const HISTORY = 8;

	private static ?self $instance = null;
	private ?array $byPost = null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Preserve the existing PHP property name.

	/** @param array<string, array{path: string, slug: string, title: string, description: ?string, status: string, digest: string}> $pages */
	private function __construct( private readonly Plugin $plugin, private readonly array $pages ) {
	}

	public static function register( Plugin $plugin ): void {
		$pages = $plugin->schema->app()['content'] ?? array();
		if ( array() === $pages || null !== self::$instance ) {
			return;
		}
		$self = self::$instance = new self( $plugin, $pages ); // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
		if ( Runtime::installs() ) {
			add_action( 'init', array( $self, 'store' ), 2 );
		}
		add_filter( 'page_link', array( $self, 'link' ), 10, 2 );
		add_action( 'template_redirect', array( $self, 'canonical' ), 0 );
		add_filter( 'sp_markdown_twin', static fn ( bool $has, \WP_Post $post ): bool => $has && $self->routeOf( $post->ID ) === null, 10, 2 );
	}

	private function option(): string {
		return 'sp_' . $this->plugin->schema->name() . '_content';
	}

	private function state( bool $fresh = false ): array {
		if ( $fresh ) {
			wp_cache_delete( $this->option(), 'options' );
			wp_cache_delete( 'alloptions', 'options' );
		}
		$state = get_option( $this->option() );

		return is_array( $state ) ? $state + array(
			'builds' => array(),
			'pages'  => array(),
		) : array(
			'builds' => array(),
			'pages'  => array(),
		);
	}

	private function build(): string {
		return substr( hash( 'sha256', (string) wp_json_encode( $this->pages ) ), 0, 16 );
	}

	public static function install(): void {
		self::$instance?->store();
	}

	public static function plan(): array {
		$self = self::$instance;
		if ( null === $self || in_array( $self->build(), $self->state( true )['builds'], true ) ) {
			return array();
		}
		$state = $self->state( true );
		$steps = array();
		foreach ( $self->pages as $route => $page ) {
			$entry = $state['pages'][ $route ] ?? null;
			if ( in_array( $page['digest'], $entry['applied'] ?? array(), true ) ) {
				continue;
			}
			$was   = $entry['status'] ?? 'publish';
			$post  = null !== $entry ? get_post( $entry['post'] ) : $self->lost( $route );
			$hides = $post instanceof \WP_Post && 'publish' === $was && 'publish' !== $page['status'] && 'publish' === $post->post_status;
			if ( null === $entry && $post instanceof \WP_Post ) {
				$steps[] = Runtime::step( $hides ? 'page.adopt-hide' : 'page.adopt', 'content:' . $route, array( 'post' => $post->ID ) );
			} elseif ( null !== $entry && ( ! $post instanceof \WP_Post || self::fingerprint( $post ) !== $entry['stored'] ) ) {
				if ( $hides ) {
					$steps[] = Runtime::step( 'page.hide', 'content:' . $route, array( 'post' => $post->ID ) );
				}
			} else {
				$steps[] = $post instanceof \WP_Post ? Runtime::step( 'page.update', 'content:' . $route, array( 'post' => $post->ID ) ) : Runtime::step( 'page.create', 'content:' . $route );
			}
		}

		return $steps;
	}

	public function store(): void {
		if ( $this->plugin->unavailable() !== null || in_array( $this->build(), $this->state()['builds'], true ) ) {
			return;
		}
		Migrator::upgrade(
			$this->plugin->connection(),
			$this->option(),
			fn (): bool => in_array( $this->build(), $this->state( true )['builds'], true ),
			fn () => $this->apply(),
		);
		$this->byPost = null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
	}

	private function apply(): void {
		$bodies = require $this->plugin->dir . '/sp/app/content.php';
		$state  = $this->state( true );
		foreach ( $this->pages as $route => $page ) {
			$entry   = $state['pages'][ $route ] ?? null;
			$applied = $entry['applied'] ?? array();
			if ( in_array( $page['digest'], $applied, true ) ) {
				continue;
			}
			$file    = 'the page.md at ' . $route;
			$history = array_slice( array( ...$applied, $page['digest'] ), -self::HISTORY );
			$was  = $entry['status'] ?? 'publish';
			$post = null !== $entry ? get_post( $entry['post'] ) : $this->lost( $route );
			if ( null === $entry && $post instanceof \WP_Post ) {
				$state['pages'][ $route ] = array(
					'post'    => $post->ID,
					'applied' => $history,
					'stored'  => '',
					'status'  => $page['status'],
				);
				$this->hide( $post, $was, $page['status'] );
				$this->keep( $state );
				continue;
			}
			if ( null !== $entry && ( ! $post instanceof \WP_Post || self::fingerprint( $post ) !== $entry['stored'] ) ) {
				error_log( "[spacepress] $file changed, but its Page was edited on the site; the site keeps its version" );
				$state['pages'][ $route ]['applied'] = $history;
				$state['pages'][ $route ]['status']  = $page['status'];
				if ( $post instanceof \WP_Post ) {
					$this->hide( $post, $was, $page['status'] );
				}
				$this->keep( $state );
				continue;
			}
			try {
				$content = Markdown::toBlocks( (string) ( $bodies[ $route ] ?? '' ) );
			} catch ( \SpacePress\HttpError $error ) {
				error_log( "[spacepress] $file was not stored: " . $error->getMessage() );
				continue;
			}
			$fields                   = array(
				'post_title'   => $page['title'],
				'post_excerpt' => (string) ( $page['description'] ?? '' ),
				'post_content' => $content,
				'post_status'  => $page['status'],
			);
			$id                       = self::save(
				$post instanceof \WP_Post ? array( 'ID' => $post->ID ) + $fields : $fields + array(
					'post_type'      => 'page',
					'post_name'      => $page['slug'],
					'comment_status' => 'closed',
					'ping_status'    => 'closed',
					'meta_input'     => array( self::META => $route ),
				)
			);
			$state['pages'][ $route ] = array(
				'post'    => $id,
				'applied' => $history,
				'stored'  => self::fingerprint( get_post( $id ) ),
				'status'  => $page['status'],
			);
			$this->keep( $state );
		}
		$state['builds'] = array_slice( array( ...$state['builds'], $this->build() ), -self::HISTORY );
		$this->keep( $state );
	}

	private function keep( array $state ): void {
		update_option( $this->option(), $state, true );
	}

	private function hide( \WP_Post $post, string $was, string $status ): void {
		if ( 'publish' === $was && 'publish' !== $status && 'publish' === $post->post_status ) {
			self::save(
				array(
					'ID'          => $post->ID,
					'post_status' => $status,
				)
			);
		}
	}

	private function lost( string $route ): ?\WP_Post {
		$found = get_posts(
			array(
				'post_type'        => 'page',
				'post_status'      => array( 'publish', 'draft', 'pending', 'private', 'future', 'trash' ),
				'numberposts'      => 1,
				'orderby'          => 'ID',
				'order'            => 'ASC',
				'meta_key'         => self::META,
				'meta_value'       => $route,
				'suppress_filters' => true,
			)
		);

		return $found[0] ?? null;
	}

	/**
	 * Writes the Page as the build has it. The Markdown is the developer's own, like the code, so
	 * it is stored whole whoever's request triggers the write (kses would otherwise run for a
	 * signed-out visitor).
	 *
	 * @param array<string, mixed> $post
	 */
	private static function save( array $post ): int {
		kses_remove_filters();
		try {
			$id = EditorSave::asSystem(
				static fn () => isset( $post['ID'] ) ? wp_update_post( wp_slash( $post ), true ) : wp_insert_post( wp_slash( $post ), true ),
				'page',
				isset( $post['ID'] ) ? (int) $post['ID'] : null,
			);
		} finally {
			kses_init();
		}
		if ( $id instanceof \WP_Error ) {
			throw new \RuntimeException( 'cannot store a content page: ' . $id->get_error_message() );
		}

		return (int) $id;
	}

	private static function fingerprint( ?\WP_Post $post ): string {
		return null === $post ? '' : substr( hash( 'sha256', (string) wp_json_encode( array( $post->post_title, $post->post_excerpt, $post->post_content, $post->post_status ) ) ), 0, 16 );
	}

	private function routeOf( int $post ): ?string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( null === $this->byPost ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			$this->byPost = array(); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			foreach ( $this->state()['pages'] as $route => $entry ) {
				if ( isset( $this->pages[ $route ] ) ) {
					$this->byPost[ (int) $entry['post'] ] = (string) $route; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
				}
			}
		}

		return $this->byPost[ $post ] ?? null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
	}

	public static function pageId( string $route ): ?int { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return self::$instance?->post( $route )?->ID;
	}

	private function post( string $route ): ?\WP_Post {
		$id   = $this->state()['pages'][ $route ]['post'] ?? null;
		$post = null === $id ? null : get_post( (int) $id );

		return $post instanceof \WP_Post && 'page' === $post->post_type ? $post : null;
	}

	private function visible( string $route ): ?\WP_Post {
		$post = $this->post( $route );
		if ( null === $post || 'trash' === $post->post_status ) {
			return null;
		}
		$editor = self::editor( $post );
		$public = 'publish' === $post->post_status || ( 'private' === $post->post_status && ( $this->pages[ $route ]['status'] ?? null ) === 'private' );
		if ( ! $public && ! $editor ) {
			return null;
		}
		if ( $editor && (int) ( $_GET['preview_id'] ?? 0 ) === $post->ID && wp_verify_nonce( (string) ( $_GET['preview_nonce'] ?? '' ), 'post_preview_' . $post->ID ) !== false ) {
			_set_preview( $post );
		}

		return $post;
	}

	private static function editor( \WP_Post $post ): bool {
		$user = Seam::viewer()?->user['id'] ?? null;

		return null !== $user && user_can( (int) $user, 'edit_post', $post->ID );
	}

	public static function html( string $route ): Html {
		$post  = self::$instance?->visible( $route ) ?? Halt::notFound();
		$title = '<h1 class="wp-block-post-title">' . Html::escape( $post->post_title ) . '</h1>';
		if ( '' !== $post->post_password && ! self::editor( $post ) ) {
			return Html::raw( $title . '<div class="entry-content wp-block-post-content"><p>' . esc_html__( 'This content is password protected.' ) . '</p></div>' );
		}

		return Html::raw( $title . '<div class="entry-content wp-block-post-content">' . self::content( $post ) . '</div>' );
	}

	private static function content( \WP_Post $subject ): string {
		global $post;
		$previous = $post ?? null;
		$post     = $subject;
		setup_postdata( $subject );
		try {
			return (string) apply_filters( 'the_content', $subject->post_content );
		} finally {
			$post = $previous;
			if ( $previous instanceof \WP_Post ) {
				setup_postdata( $previous );
			} else {
				wp_reset_postdata();
			}
		}
	}

	public static function metadata( string $route, array $fixed ): JsObject {
		$out  = array_map( static fn ( mixed $v ): mixed => is_array( $v ) ? new JsObject( $v ) : $v, $fixed );
		$post = self::$instance?->visible( $route );
		if ( null !== $post ) {
			$out['title']       = $post->post_title;
			$out['canonical'] ??= AppRouter::address( self::$instance->pages[ $route ]['path'] );
			if ( '' !== $post->post_excerpt && '' === $post->post_password ) {
				$out['description'] = $post->post_excerpt;
			}
		}

		return new JsObject( $out );
	}

	public function link( string $link, int $post ): string {
		$route = $this->routeOf( $post );

		return null === $route ? $link : $this->url( $route );
	}

	private function url( string $route ): string {
		return home_url( AppRouter::address( $this->pages[ $route ]['path'] ) );
	}

	public function canonical(): void {
		$route = is_page() ? $this->routeOf( (int) get_queried_object_id() ) : null;
		if ( null === $route ) {
			return;
		}
		$have  = '/' . trim( (string) wp_parse_url( (string) ( $_SERVER['REQUEST_URI'] ?? '/' ), PHP_URL_PATH ), '/' );
		$want  = '/' . trim( (string) wp_parse_url( $this->url( $route ), PHP_URL_PATH ), '/' );
		$query = wp_unslash( array_filter( $_GET, 'is_string' ) );
		$own   = array_intersect_key(
			$query,
			array(
				'page_id'  => 1,
				'p'        => 1,
				'pagename' => 1,
			)
		);
		$base = rtrim( (string) wp_parse_url( home_url( '/' ), PHP_URL_PATH ), '/' );
		$path = '' !== $base && str_starts_with( $have, $base ) ? ( substr( $have, strlen( $base ) ) ?: '/' ) : $have; // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
		if ( array() === $own && \SpacePress\Commerce\Module::routePath( $this->plugin, $path ) !== $path ) {
			return;
		}
		$app = $this->plugin->schema->app();
		if ( array() === $own && rawurldecode( $have ) !== rawurldecode( $want ) && ( AppRouter::match( $app['routes'], $path, $app['routeIndex'] )['route']['page'] ?? null ) !== null ) {
			return;
		}
		if ( rawurldecode( $have ) === rawurldecode( $want ) && array() === $own ) {
			return;
		}
		wp_safe_redirect( add_query_arg( urlencode_deep( array_diff_key( $query, $own ) ), $this->url( $route ) ), 301 );
		exit;
	}
}
