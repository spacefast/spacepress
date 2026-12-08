<?php

declare(strict_types=1);

namespace SpacePress\Wp;

final class SiteMeta {

	private static array $meta = array();

	public static function register( Plugin $plugin ): void {
		self::$meta = $plugin->schema->meta();
		if ( array() === self::$meta ) {
			return;
		}
		if ( is_string( self::$meta['title'] ?? null ) ) {
			add_filter( 'option_blogname', static fn ( $value ) => '' === $value || false === $value ? self::$meta['title'] : $value );
		}
		if ( is_string( self::$meta['description'] ?? null ) ) {
			add_filter( 'option_blogdescription', static fn ( $value ) => '' === $value || false === $value ? self::$meta['description'] : $value );
		}
		if ( null !== self::url( 'favicon' ) ) {
			foreach ( array( 'wp_head', 'login_head', 'admin_head' ) as $hook ) {
				add_action( $hook, array( self::class, 'favicon' ), 98 );
			}
		}
	}

	public static function defaults(): array {
		$out = array();
		if ( is_string( self::$meta['title'] ?? null ) && '' !== self::$meta['title'] ) {
			$out['title'] = array( 'default' => get_bloginfo( 'name' ) );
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

	public static function url( string $key ): ?string {
		$image = self::$meta[ $key ] ?? null;
		if ( ! is_array( $image ) || ! is_string( $image['url'] ?? null ) ) {
			return null;
		}
		return match ( $image['kind'] ?? null ) {
			'url'    => str_starts_with( $image['url'], 'https://' ) ? $image['url'] : null,
			'public' => str_starts_with( $image['url'], '/' ) ? $image['url'] : null,
			'asset'  => is_string( $image['asset'] ?? null ) ? \SpacePress\Assets::url( $image['asset'] ) : null,
			default  => null,
		};
	}

	public static function favicon(): void {
		if ( has_site_icon() ) {
			return;
		}
		$url = self::url( 'favicon' );
		if ( null === $url ) {
			return;
		}
		if ( str_starts_with( $url, '/' ) ) {
			$plugin = Runtime::plugin();
			$url    = ( null !== $plugin ? PublicFiles::url( $plugin, $url ) : null ) ?? home_url( $url );
		}
		echo '<link rel="icon" href="' . esc_url( $url ) . "\">\n";
	}
}
