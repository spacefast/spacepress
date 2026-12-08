<?php

declare(strict_types=1);

namespace SpacePress\Render;

final class Navigation {

	public const NAMESPACE = 'sp/router';
	public const REGION    = 'sp/main';
	public const END          = '</div><!-- /sp/main -->';
	private static bool $used = false;

	public static function used(): void {
		self::$used = true;
	}

	public static function active(): bool {
		return self::$used;
	}

	public static function reset(): void {
		self::$used = false;
	}

	public static function region( string $class = 'wp-site-blocks' ): string { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.classFound -- Preserve the existing PHP parameter name.
		return '<div class="' . esc_attr( $class ) . '" data-wp-interactive="' . esc_attr( self::NAMESPACE ) . '" data-wp-router-region="' . esc_attr( self::REGION ) . '">';
	}

	/**
	 * On a page that renders a link: the store module, and core's processing of the router region.
	 * Core's directive pass runs over the region's empty wrapper only, so its router-region
	 * processor seeds `core/router`'s `state.url`, enqueues the navigation animation styles and
	 * prints the loading bar in the footer, as on a block theme's page. The page's HTML is final
	 * already (compiled components print their own values), so it is not processed again.
	 */
	public static function enqueue( string $url ): void {
		if ( ( ! self::$used && ! Forms::marked() ) || ! function_exists( 'wp_register_script_module' ) ) {
			return;
		}
		wp_register_script_module(
			'spacepress-router',
			$url,
			array(
				array(
					'id'     => '@wordpress/interactivity',
					'import' => 'static',
				),
				array(
					'id'     => '@wordpress/interactivity-router',
					'import' => 'dynamic',
				),
			),
			\SpacePress\Islands::runtimeVersion()
		);
		wp_enqueue_script_module( 'spacepress-router' );
		wp_interactivity_config(
			self::NAMESPACE,
			array(
				'failed'    => __( 'Something went wrong sending this form. Reload the page to see whether it went through.' ),
				'overtaken' => __( 'Another form on this page was sent after this one, and its result is the one shown.' ),
			)
		);
		wp_interactivity_process_directives( self::region() . '</div>' );
	}
}
