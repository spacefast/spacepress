<?php

declare(strict_types=1);

namespace SpacePress\Render;

/**
 * Region navigation for `<Link>` (docs/spec/rendering.md §4.3): the root layout's content region is
 * a router region, and a link click fetches the next page and swaps that region with
 * `@wordpress/interactivity-router`. The store module is enqueued only on pages that render a link.
 */
final class Navigation {

	public const NAMESPACE = 'sp/router';
	public const REGION    = 'sp/main';
	/** The router region's closing tag, marked so tools that read a page can find where it ends. */
	public const END          = '</div><!-- /sp/main -->';
	private static bool $used = false;

	public static function used(): void {
		self::$used = true;
	}

	/** Whether this page renders a router region the Interactivity router may swap a later page into. */
	public static function active(): bool {
		return self::$used;
	}

	public static function reset(): void {
		self::$used = false;
	}

	/**
	 * Open the region containing the page and its React layouts. A `<Link>` navigation swaps this
	 * region and keeps the first page's `<html>`, so the region carries what this page's `<html>` says
	 * of its language and direction, as data the router module copies there (client/router.js).
	 *
	 * @param ?string $language the attributes this page's `<html>` has
	 */
	public static function region( string $class = 'wp-site-blocks', ?string $language = null ): string { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.classFound -- Preserve the existing PHP parameter name.
		$data = '';
		foreach ( null === $language ? array() : array( 'lang', 'dir' ) as $name ) {
			$value = preg_match( '/(?:^|\s)' . $name . '=(["\'])(.*?)\1/', $language, $m ) === 1 ? $m[2] : '';
			$data .= ' data-sp-' . $name . '="' . esc_attr( html_entity_decode( $value, ENT_QUOTES ) ) . '"';
		}
		return '<div class="' . esc_attr( $class ) . '"' . $data . ' data-wp-interactive="' . esc_attr( self::NAMESPACE ) . '" data-wp-router-region="' . esc_attr( self::REGION ) . '">';
	}

	/**
	 * On a page that renders a link: the store module, and core's processing of the router region.
	 * Core's directive pass runs over the region's empty wrapper only, so its router-region
	 * processor seeds `core/router`'s `state.url`, enqueues the navigation animation styles and
	 * prints the loading bar in the footer, as on a block theme's page. The page's HTML is final
	 * already (compiled components print their own values), so it is not processed again.
	 */
	public static function enqueue( string $url ): void {
		// The module also removes a form's one-use flash marker from the address bar.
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
		// What a form says when its post may have reached the server but no page came back.
		wp_interactivity_config(
			self::NAMESPACE,
			array(
				'failed'    => __( 'Something went wrong sending this form. Reload the page to see whether it went through.' ),
				// And when another form on the page was sent after it, whose answer is the one shown.
				'overtaken' => __( 'Another form on this page was sent after this one, and its result is the one shown.' ),
				// When a file of the form could not be uploaded: the form itself was not sent.
				'upload'    => __( 'The file could not be uploaded. Send the form again to continue.' ),
				'choose'    => __( "The connection dropped, and the site can't say whether it has the file. Choose the file again, then send the form." ),
				'attach'    => __( "Your file was saved, but this form couldn't attach it. Keep your answers and contact the site owner before trying again." ),
				'uploading' => __( 'Uploading' ),
			)
		);
		wp_interactivity_process_directives( self::region() . '</div>' );
	}
}
