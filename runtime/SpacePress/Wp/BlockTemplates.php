<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Html;

final class BlockTemplates {

	public const NAMESPACE   = 'sp';
	public const PAGE        = 'sp-page';
	public const BLANK       = 'sp-blank';
	public const LOGIN       = 'sp-login';
	public const NOT_FOUND   = '404';
	public const PAGE_BLOCK  = 'sp/page';
	public const LOGIN_BLOCK = 'sp/login-form';

	private static ?string $token = null;
	private static bool $placed   = false;

	private static ?Plugin $plugin = null;

	public static function register( Plugin $plugin ): void {
		$app = $plugin->schema->app();
		if ( ! is_array( $app ) || null !== self::$plugin ) {
			return;
		}
		self::$plugin = $plugin;
		add_action( 'init', self::blocks( ... ), 5 );
		add_action( 'init', self::templates( ... ), 20 );
		if ( is_array( $app['notFound'] ?? null ) ) {
			add_filter( 'get_block_file_template', static fn ( mixed $template ): mixed => self::not_found_file( $template ), 10, 1 );
			add_filter(
				'get_block_templates',
				static function ( array $templates ): array {
					foreach ( $templates as $template ) {
						self::not_found_file( $template );
					}
					return $templates;
				},
				10,
				1
			);
		}
	}

	public static function blocks(): void {
		$registry = \WP_Block_Type_Registry::get_instance();
		if ( ! $registry->is_registered( self::PAGE_BLOCK ) ) {
			register_block_type(
				self::PAGE_BLOCK,
				array(
					'title'           => __( 'Page content' ),
					'description'     => __( 'What the app renders for the address: its page, inside its layouts.' ),
					'category'        => 'theme',
					'supports'        => array(
						'html'         => false,
						'multiple'     => false,
						'reusable'     => false,
						'autoRegister' => true,
					),
					'render_callback' => static fn (): string => self::page(),
				)
			);
		}
		if ( ! $registry->is_registered( self::LOGIN_BLOCK ) ) {
			register_block_type(
				self::LOGIN_BLOCK,
				array(
					'title'           => __( 'Login form' ),
					'description'     => __( 'The sign-in form: it posts to wp-login.php, which runs the sign-in.' ),
					'category'        => 'theme',
					'attributes'      => array(
						'submitLabel' => array(
							'type'    => 'string',
							'default' => '',
						),
						'notices'     => array(
							'type'    => 'boolean',
							'default' => true,
						),
						'links'       => array(
							'type'    => 'boolean',
							'default' => true,
						),
					),
					'supports'        => array(
						'html'         => false,
						'autoRegister' => true,
					),
					'render_callback' => static fn ( array $attrs ): string => \SpacePress\Render\LoginView::form(
						$attrs['className'] ?? null,
						( $attrs['submitLabel'] ?? '' ) !== '' ? $attrs['submitLabel'] : null,
						$attrs['notices'] ?? true,
						$attrs['links'] ?? true,
					)->html(),
				)
			);
		}
	}

	public static function templates(): void {
		if ( ! function_exists( 'register_block_template' ) || null === self::$plugin ) {
			return;
		}
		$app       = self::$plugin->schema->app();
		$templates = array(
			self::PAGE  => array( __( 'App page' ), __( 'A page of the app, between the theme\'s header and footer.' ), self::markup( true, self::block( self::PAGE_BLOCK ) ) ),
			self::BLANK => array( __( 'App page without header and footer' ), __( 'A page of the app whose layout draws its own header and footer.' ), self::markup( false, self::block( self::PAGE_BLOCK ) ) ),
			self::LOGIN => array(
				__( 'Sign in' ),
				__( 'wp-login.php\'s sign-in view.' ),
				self::markup(
					self::chrome( $app['login'] ?? null ),
					self::block( is_array( $app['login'] ?? null ) ? self::PAGE_BLOCK : self::LOGIN_BLOCK ),
				),
			),
		);
		if ( is_array( $app['notFound'] ?? null ) ) {
			$templates[ self::NOT_FOUND ] = array( __( 'Page: 404' ), __( 'The page for an address nothing is published at.' ), self::markup( self::chrome( $app['notFound'] ), self::block( self::PAGE_BLOCK ) ) );
		}
		foreach ( $templates as $slug => [$title, $description, $content] ) {
			$name = self::NAMESPACE . '//' . $slug;
			if ( ! \WP_Block_Templates_Registry::get_instance()->is_registered( $name ) ) {
				register_block_template(
					$name,
					array(
						'title'       => $title,
						'description' => $description,
						'content'     => $content,
					)
				);
			}
		}
	}

	private static function not_found_file( mixed $template ): mixed {
		if ( ! $template instanceof \WP_Block_Template || self::NOT_FOUND !== $template->slug || 'theme' !== $template->source || 'wp_template' !== $template->type ) {
			return $template;
		}
		$app               = self::$plugin?->schema->app();
		$template->content = self::markup( self::chrome( $app['notFound'] ?? null ), self::block( self::PAGE_BLOCK ) );
		return $template;
	}

	private static function block( string $name ): string {
		return "<!-- wp:$name /-->";
	}

	public static function markup( bool $parts, string $inner ): string {
		if ( ! $parts ) {
			return $inner . "\n";
		}
		return "<!-- wp:template-part {\"slug\":\"header\",\"tagName\":\"header\"} /-->\n"
			. $inner . "\n"
			. "<!-- wp:template-part {\"slug\":\"footer\",\"tagName\":\"footer\"} /-->\n";
	}

	private static function chrome( ?array $route ): bool {
		return ( $route['template'] ?? 'theme' ) !== 'blank';
	}

	public static function slug( string $choice ): string {
		return match ( $choice ) {
			'theme' => self::PAGE,
			'blank' => self::BLANK,
			default => $choice,
		};
	}

	public static function resolve( string $slug ): ?\WP_Block_Template {
		$template = self::published( $slug );
		$login = self::LOGIN === $slug && is_array( self::$plugin?->schema->app()['login'] ?? null );
		if ( $template instanceof \WP_Block_Template ) {
			$slots = self::LOGIN === $slug
				? ( $login ? array( self::PAGE_BLOCK, self::LOGIN_BLOCK ) : array( self::LOGIN_BLOCK ) )
				: array( self::PAGE_BLOCK );
			if ( self::NOT_FOUND === $slug || self::contains_slot( (string) $template->content, $slots ) ) {
				return $template;
			}
		}
		if ( self::LOGIN === $slug && $template instanceof \WP_Block_Template ) {
			error_log( 'SpacePress: the "' . self::LOGIN . '" block template has no sign-in form' . ( $login ? '' : ' (the app has no login.tsx, so it needs the Login form block)' ) . '; its default content renders instead' );
		} elseif ( self::PAGE !== $slug && self::NOT_FOUND !== $slug && self::LOGIN !== $slug ) {
			error_log( "SpacePress: the block template \"$slug\" has no Page content block; the page renders in \"" . self::PAGE . '" instead' );
		}
		if ( self::LOGIN === $slug ) {
			$app               = self::$plugin?->schema->app();
			$fallback          = new \WP_Block_Template();
			$fallback->id      = get_stylesheet() . '//' . self::LOGIN;
			$fallback->slug    = self::LOGIN;
			$fallback->content = self::markup( self::chrome( $app['login'] ?? null ), self::block( is_array( $app['login'] ?? null ) ? self::PAGE_BLOCK : self::LOGIN_BLOCK ) );
			return $fallback;
		}
		return self::PAGE === $slug ? null : self::resolve( self::PAGE );
	}

	public static function loginCustomized(): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( ! function_exists( 'wp_is_block_theme' ) || ! wp_is_block_theme() ) {
			return false;
		}
		$template = self::published( self::LOGIN );
		return $template instanceof \WP_Block_Template && 'custom' === $template->source;
	}

	/**
	 * The active theme's template for `$slug`, or null. `get_block_template()` also returns a saved
	 * template that is trashed or a draft; only a published one renders, so the theme's file or
	 * the registered template answers in its place.
	 */
	private static function published( string $slug ): ?\WP_Block_Template {
		$template = get_block_template( get_stylesheet() . '//' . $slug );
		if ( $template instanceof \WP_Block_Template && 'custom' === $template->source && 'publish' !== $template->status ) {
			$template = get_block_file_template( get_stylesheet() . '//' . $slug );
		}
		return $template instanceof \WP_Block_Template ? $template : null;
	}

	private static function contains_slot( string $content, array $slots, int $depth = 0 ): bool {
		foreach ( $slots as $slot ) {
			if ( has_block( $slot, $content ) ) {
				return true;
			}
		}
		if ( $depth >= 4 || ! str_contains( $content, 'wp:template-part' ) ) {
			return false;
		}
		foreach ( parse_blocks( $content ) as $block ) {
			foreach ( self::parts( $block ) as $slug ) {
				$part = get_block_template( get_stylesheet() . '//' . $slug, 'wp_template_part' );
				if ( $part instanceof \WP_Block_Template && self::contains_slot( (string) $part->content, $slots, $depth + 1 ) ) {
					return true;
				}
			}
		}
		return false;
	}

	private static function parts( array $block ): array {
		$out = ( $block['blockName'] ?? null ) === 'core/template-part' && is_string( $block['attrs']['slug'] ?? null ) ? array( $block['attrs']['slug'] ) : array();
		foreach ( $block['innerBlocks'] ?? array() as $inner ) {
			$out = array( ...$out, ...self::parts( $inner ) );
		}
		return $out;
	}

	/**
	 * The template's HTML, as `template-canvas.php` gets it, with the page in place of the
	 * `sp/page` block. The page is put in after WordPress's template filters ran (shortcodes,
	 * texturize, smilies, content tags), so they never rewrite what the app rendered.
	 */
	public static function html( \WP_Block_Template $template, string $page ): ?string {
		global $_wp_current_template_id, $_wp_current_template_content;
		$_wp_current_template_id      = $template->id;
		$_wp_current_template_content = $template->content;
		self::$token                  = '<!-- spacepress-page-' . bin2hex( random_bytes( 8 ) ) . ' -->';
		self::$placed                 = false;
		try {
			$html = get_the_block_template_html();
		} finally {
			$token       = self::$token;
			self::$token = null;
		}
		$at = strpos( $html, $token );
		if ( false === $at && ( self::LOGIN === $template->slug || self::NOT_FOUND === $template->slug ) ) {
			return $html;
		}
		if ( false === $at ) {
			error_log( 'SpacePress: the block template "' . $template->slug . '" rendered no Page content block; the page renders without it' );
			return null;
		}
		return substr_replace( $html, $page, $at, strlen( $token ) );
	}

	private static function page(): string {
		if ( null !== self::$token ) {
			if ( self::$placed ) {
				return '';
			}
			self::$placed = true;
			return self::$token;
		}
		return '<div class="spacepress-page-placeholder"><p>' . esc_html__( 'The page the app renders for each address appears here.' ) . '</p></div>';
	}

	public static function part( mixed $slug, mixed $tag, mixed $class ): Html { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.classFound -- Preserve the existing PHP parameter name.
		$attrs = array( 'slug' => (string) $slug );
		if ( is_string( $tag ) && '' !== $tag ) {
			$attrs['tagName'] = $tag;
		}
		if ( is_string( $class ) && '' !== $class ) {
			$attrs['className'] = $class;
		}
		if ( ! function_exists( 'render_block' ) ) {
			return Html::raw( '' );
		}
		// As a parsed block, never as markup: an attribute value can't close the block comment.
		return Html::raw(
			render_block(
				array(
					'blockName'    => 'core/template-part',
					'attrs'        => $attrs,
					'innerBlocks'  => array(),
					'innerHTML'    => '',
					'innerContent' => array(),
				)
			)
		);
	}
}
