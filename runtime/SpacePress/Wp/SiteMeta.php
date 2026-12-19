<?php

declare(strict_types=1);

namespace SpacePress\Wp;

/**
 * `defineConfig({ meta })`: the site's public identity. It is what anyone may see, even on a private
 * Space, so it renders on the sign-in screen as well as on pages. The title and description are the
 * defaults a page's own `metadata` overrides (`AppRouter::head`); omitted fields keep their WordPress defaults.
 */
final class SiteMeta {

	/** @var array<string, mixed> */
	private static array $meta = array();

	public static function register( Plugin $plugin ): void {
		self::$meta = $plugin->schema->meta();
		if ( array() === self::$meta ) {
			return;
		}
		// Read through the active build. Switching builds leaves saved WordPress options intact.
		foreach ( array(
			'blogname'        => 'title',
			'blogdescription' => 'description',
		) as $option => $key ) {
			if ( isset( self::$meta[ $key ] ) ) {
				add_filter( 'pre_option_' . $option, static fn () => self::$meta[ $key ] );
			}
		}
		if ( isset( self::$meta['favicon'] ) ) {
			add_filter( 'get_site_icon_url', static fn ( $url ) => self::absolute_url( 'favicon' ) ?? $url );
			add_filter( 'site_icon_meta_tags', array( self::class, 'icon_tags' ) );
		}
		if ( isset( self::$meta['logo'] ) ) {
			add_filter( 'get_custom_logo', array( self::class, 'logo' ) );
			add_action( 'login_enqueue_scripts', array( self::class, 'login_logo' ) );
		}
	}

	/**
	 * The site metadata defaults merged below every route's own (`AppRouter::head` takes them first).
	 *
	 * @return array<string, mixed>
	 */
	public static function defaults(): array {
		$out = array();
		// The site title is a default title (`{ default }`): a layout's `title.template` doesn't wrap it.
		if ( is_string( self::$meta['title'] ?? null ) && '' !== self::$meta['title'] ) {
			$out['title'] = array( 'default' => self::$meta['title'] );
		}
		if ( is_string( self::$meta['description'] ?? null ) && '' !== self::$meta['description'] ) {
			$out['description'] = self::$meta['description'];
		}
		$image = self::url( 'ogImage' );
		if ( null !== $image ) {
			$out['openGraph'] = array( 'image' => $image );
		}

		return $out;
	}

	/**
	 * A resolved image's URL: an `https://` URL as written, a `public/` file by its site path, or an
	 * app asset's URL in the app plugin. Null when the image isn't set.
	 */
	public static function url( string $key ): ?string {
		$image = self::$meta[ $key ] ?? null;
		if ( ! is_array( $image ) || ! is_string( $image['url'] ?? null ) ) {
			return null;
		}
		return match ( $image['kind'] ?? null ) {
			'url'    => str_starts_with( $image['url'], 'https://' ) ? $image['url'] : null,
			'public', 'route' => str_starts_with( $image['url'], '/' ) ? $image['url'] : null,
			'asset'  => is_string( $image['asset'] ?? null ) ? \SpacePress\Assets::url( $image['asset'] ) : null,
			default  => null,
		};
	}

	private static function absolute_url( string $key ): ?string {
		$url = self::url( $key );
		if ( null === $url || ! str_starts_with( $url, '/' ) ) {
			return $url;
		}
		$plugin = Runtime::plugin();
		return ( null !== $plugin ? PublicFiles::url( $plugin, $url ) : null ) ?? home_url( $url );
	}

	/**
	 * WordPress prints the site icon at four sizes, as a touch icon and a tile image too. That
	 * fits a raster image. An `.ico` or `.svg` favicon is one browser-tab icon: iOS and Windows
	 * need a PNG, so core's other three tags would point at a file they can't use. Only those
	 * exact tags go; anything a plugin adds stays.
	 *
	 * @param list<string> $tags
	 * @return list<string>
	 */
	public static function icon_tags( array $tags ): array {
		$url = self::absolute_url( 'favicon' );
		if ( null === $url ) {
			return $tags;
		}
		$extension = strtolower( pathinfo( (string) wp_parse_url( $url, PHP_URL_PATH ), PATHINFO_EXTENSION ) );
		if ( 'ico' !== $extension && 'svg' !== $extension ) {
			return $tags;
		}
		// As wp_site_icon() writes them: get_site_icon_url() at 192, 180 and 270 is this favicon.
		$href = esc_url( $url );
		$core = array(
			sprintf( '<link rel="icon" href="%s" sizes="192x192" />', $href ),
			sprintf( '<link rel="apple-touch-icon" href="%s" />', $href ),
			sprintf( '<meta name="msapplication-TileImage" content="%s" />', $href ),
		);
		return array_values( array_filter( $tags, static fn ( $tag ): bool => ! in_array( $tag, $core, true ) ) );
	}

	public static function logo( string $html ): string {
		$url = self::absolute_url( 'logo' );
		if ( null === $url ) {
			return $html;
		}
		return '<a href="' . esc_url( home_url( '/' ) ) . '" class="custom-logo-link" rel="home"><img class="custom-logo" src="' . esc_url( $url ) . '" alt="' . esc_attr( get_bloginfo( 'name' ) ) . '"></a>';
	}

	public static function login_logo(): void {
		$url = self::absolute_url( 'logo' );
		if ( null !== $url ) {
			wp_add_inline_style( 'login', 'body.login h1 a{background-image:url("' . esc_url_raw( $url ) . '")}' );
		}
	}
}
