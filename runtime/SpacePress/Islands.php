<?php

declare(strict_types=1);

namespace SpacePress;

final class Islands {

	private static array $used = array();

	private static array $used_react = array();

	private static array $react_links = array();

	public static function reset(): void {
		self::$used        = array();
		self::$used_react  = array();
		self::$react_links = array();
		self::$client_used = false;
	}

	public static function useReactIsland( string $namespace ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.namespaceFound -- Matches existing camelCase public API and context() parameter name.
		self::$used_react[ $namespace ] = true;
		static $hooked                  = false;
		if ( ! $hooked && function_exists( 'add_action' ) ) {
			$hooked = true;
			add_action( 'wp_footer', array( self::class, 'enqueue' ), 1 );
		}
	}

	// phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Matches existing camelCase public API on Islands.
	public static function usedReactIslands(): array {
		return array_keys( self::$used_react );
	}

	// phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Matches existing camelCase public API on Islands.
	public static function reactSsrKey( mixed $props, bool $has_children ): string {
		$canonical = self::canonicalize_json( $props );
		if ( array() === $canonical ) {
			$json = '{}';
		} else {
			$json = (string) json_encode( $canonical, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE );
		}

		return substr( hash( 'sha256', ( $has_children ? '1:' : '0:' ) . $json ), 0, 16 );
	}

	private static function canonicalize_json( mixed $value ): mixed {
		$is_object = false;
		if ( $value instanceof JsObject ) {
			$value     = $value->p;
			$is_object = true;
		} elseif ( $value instanceof JsArray ) {
			$value = $value->a;
		} elseif ( $value instanceof \stdClass ) {
			$value     = (array) $value;
			$is_object = true;
		}
		if ( ! is_array( $value ) ) {
			return $value;
		}
		if ( array() === $value ) {
			return $is_object ? new \stdClass() : array();
		}
		if ( ! $is_object && array_is_list( $value ) ) {
			return array_map( array( self::class, 'canonicalize_json' ), $value );
		}
		ksort( $value );
		$out = array();
		foreach ( $value as $k => $v ) {
			if ( JsUndefined::Value === $v ) {
				continue;
			}
			$out[ (string) $k ] = self::canonicalize_json( $v );
		}

		return (object) $out;
	}

	public static function react( string $namespace, mixed $props = null, ?string $loading = null, ?string $ssr_html = null ): Html { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.namespaceFound -- Matches context() parameter name.
		self::useReactIsland( $namespace );
		$raw_props = array();
		if ( $props instanceof JsObject ) {
			$raw_props = $props->p;
		} elseif ( is_array( $props ) ) {
			$raw_props = $props;
		} elseif ( is_object( $props ) ) {
			$raw_props = (array) $props;
		}

		$raw_children    = $raw_props['children'] ?? null;
		$scalar_children = is_string( $raw_children ) || is_int( $raw_children ) || is_float( $raw_children ) || is_bool( $raw_children );
		$has_children    = array_key_exists( 'children', $raw_props ) && null !== $raw_children && JsUndefined::Value !== $raw_children && ! $scalar_children;
		$children_html   = $has_children ? Html::child( $raw_children ) : '';
		$data_props      = array();
		foreach ( $raw_props as $key => $value ) {
			if ( 'key' === $key || JsUndefined::Value === $value ) {
				continue;
			}
			if ( 'children' === $key && ! $scalar_children ) {
				continue;
			}
			$data_props[ (string) $key ] = $value;
		}

		$props_json = (string) Js::jsonStringify( new JsObject( $data_props ) );
		$plugin     = Wp\Runtime::plugin();
		$spec       = $plugin?->schema->reactIslands()[ $namespace ] ?? null;
		if ( null === $ssr_html && is_array( $spec ) && is_array( $spec['ssr'] ?? null ) ) {
			$key      = self::reactSsrKey( $data_props, $has_children );
			$ssr_html = is_string( $spec['ssr'][ $key ] ?? null ) ? $spec['ssr'][ $key ] : null;
		}
		$effective_loading = $loading ?? ( is_string( $spec['loading'] ?? null ) ? $spec['loading'] : null );

		$attrs = array(
			'data-sp-react-island' => $namespace,
			'data-sp-props'        => $props_json,
		);
		if ( $has_children ) {
			$attrs['data-sp-has-children'] = '1';
		}
		if ( null !== $effective_loading && '' !== $effective_loading && 'eager' !== $effective_loading ) {
			$attrs['data-sp-loading'] = $effective_loading;
		}

		if ( null !== $ssr_html ) {
			$body    = $ssr_html;
			$use_ssr = true;
			if ( $has_children ) {
				$spliced = preg_replace(
					'#<sp-slot\b[^>]*data-sp-slot[^>]*></sp-slot>#',
					'<sp-slot style="display:contents">' . str_replace( array( '\\', '$' ), array( '\\\\', '\\$' ), $children_html ) . '</sp-slot>',
					$body,
					1,
					$count
				);
				if ( is_string( $spliced ) && $count > 0 ) {
					$body = $spliced;
				} else {
					$use_ssr = false;
				}
			}

			if ( $use_ssr ) {
				$attrs['data-sp-ssr'] = '1';

				return Html::element( 'div', $attrs, Html::raw( $body ) );
			}
		}

		$inner = $has_children
			? Html::raw( '<sp-slot style="display:contents">' . $children_html . '</sp-slot>' )
			: null;

		return Html::element( 'div', $attrs, $inner );
	}

	public static function context( string $namespace, array $context ): string { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.namespaceFound -- Preserve the existing PHP parameter name.
		self::$used[ $namespace ] = true;
		return (string) Js::jsonStringify( new JsObject( $context ) );
	}

	/**
	 * The server render of a reactive list or conditional's items: each top-level element marked
	 * `data-wp-each-child="<namespace>::<path>"`, so the Interactivity runtime takes the elements
	 * over as the template's children instead of rendering a second copy (WordPress 6.9 +).
	 */
	// phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the method name used by compiled PHP.
	public static function eachChild( mixed $rendered, string $source ): Html {
		$html = Html::child( $rendered );
		if ( '' === $html || ! class_exists( \WP_HTML_Tag_Processor::class ) ) {
			return Html::raw( $html );
		}
		$p     = new \WP_HTML_Tag_Processor( $html );
		$depth = 0;
		while ( $p->next_token() ) {
			if ( $p->get_token_type() !== '#tag' ) {
				continue;
			}
			if ( $p->is_tag_closer() ) {
				--$depth;
				continue;
			}
			if ( 0 === $depth ) {
				$p->set_attribute( 'data-wp-each-child', $source );
			}
			if ( ! $p->has_self_closing_flag() && ! in_array( $p->get_tag(), self::VOID, true ) ) {
				++$depth;
			}
		}

		return Html::raw( $p->get_updated_html() );
	}

	/** HTML void elements: they have no closer, so they never open a level. */
	private const VOID = array( 'AREA', 'BASE', 'BR', 'COL', 'EMBED', 'HR', 'IMG', 'INPUT', 'LINK', 'META', 'SOURCE', 'TRACK', 'WBR' );

	public static function template( string $each, string $path, mixed $content, ?string $key = null ): Html {
		$attributes = ' ' . $each . '="' . Html::escape( $path ) . '"' . ( null === $key ? '' : ' data-wp-each-key="' . Html::escape( $key ) . '"' );

		return Html::raw( '<template' . $attributes . '>' . Html::child( $content ) . '</template>' );
	}

	public static function used(): array {
		return array_keys( self::$used );
	}

	public const CLIENT = '@spacepress/client';

	public static function registerClient(): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$plugin = Wp\Runtime::plugin();
		if ( null === $plugin || ! function_exists( 'wp_register_script_module' ) || ! is_file( $plugin->dir . '/sp/app/client/spacepress-client.js' ) ) {
			return false;
		}
		$version = is_file( $plugin->dir . '/sp/app/client-version.php' ) ? (string) require $plugin->dir . '/sp/app/client-version.php' : null;
		wp_register_script_module( self::CLIENT, $plugin->url( 'sp/app/client/spacepress-client.js' ), array(), $version );
		// WordPress prints a module's data only on a page that imports the module. The Interactivity
		// router swaps a later page in without its head, so a page with a router region prints it
		// itself when nothing on it imports the client ({@see printClientData()}).
		add_filter( 'script_module_data_' . self::CLIENT, array( self::class, 'clientData' ) );
		static $hooked = false;
		if ( ! $hooked ) {
			$hooked = true;
			add_action( 'wp_footer', array( self::class, 'printClientData' ), 1 );
		}

		return true;
	}

	public static function printClientData(): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( self::$client_used || ! Render\Navigation::active() ) {
			return;
		}
		$data = self::clientData( array() );
		wp_print_inline_script_tag(
			(string) wp_json_encode( $data, JSON_HEX_TAG | JSON_HEX_AMP | JSON_UNESCAPED_SLASHES ),
			array(
				'type' => 'application/json',
				'id'   => 'wp-script-module-data-' . self::CLIENT,
			),
		);
	}

	public static function clientData( array $data ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$root     = rest_url();
		$parts    = wp_parse_url( $root );
		$relative = ( $parts['path'] ?? '/' ) . ( isset( $parts['query'] ) ? '?' . $parts['query'] : '' );
		$data    += array(
			'root' => $relative,
			'api'  => '/' . Wp\Facade::apiNamespace(),
			'sse'  => Wp\SyncTransport::sse_enabled(),
		);
		if ( is_user_logged_in() ) {
			$data['nonce'] = wp_create_nonce( 'wp_rest' );
			$session       = self::client_nonce_session();
			if ( null !== $session ) {
				$data['nonceEndpoint'] = admin_url( 'admin-ajax.php?action=spacepress_rest_nonce' );
				$data['nonceSession']  = $session;
			}
		}

		return $data;
	}

	public static function renewClientNonce(): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$session = self::client_nonce_session();
		if ( null === $session || ! hash_equals( $session, (string) ( $_SERVER['HTTP_X_SPACEPRESS_REST_SESSION'] ?? '' ) )
			|| wp_validate_auth_cookie( '', 'logged_in' ) !== get_current_user_id() ) {
			wp_die( '', '', array( 'response' => 409 ) );

			return;
		}

		wp_die( wp_create_nonce( 'wp_rest' ), '', array( 'response' => 200 ) );
	}

	private static function client_nonce_session(): ?string {
		$token = wp_get_session_token();
		$user  = get_current_user_id();

		return '' === $token || 0 === $user ? null : wp_hash( "spacepress_rest_nonce|$user|$token", 'nonce', 'sha256' );
	}

	private static bool $client_used = false;

	public static function useClient(): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		self::$client_used = true;
	}

	public static function runtimeVersion(): string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return defined( 'SP_RUNTIME_HASH' ) ? (string) SP_RUNTIME_HASH : Wp\Runtime::VERSION;
	}

	public const LIVE = '@spacepress/live';

	private static function register_live(): bool {
		static $done = null;
		if ( null !== $done ) {
			return $done;
		}
		if ( ! self::registerClient() ) {
			return $done = false; // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
		}
		wp_register_script_module( self::LIVE, plugins_url( 'sp/Render/client/live.js', Wp\Runtime::file() ), array( self::CLIENT ), self::runtimeVersion() );
		self::useClient();

		return $done = true; // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
	}

	public static function live( string $kind, mixed $args, bool $enabled, string $op = 'list', mixed $id = null ): JsObject {
		$skipped = ! $enabled
			|| 'skip' === $args
			|| false === $args
			|| null === $args
			|| $args instanceof JsUndefined
			|| ( 'get' === $op && ( null === $id || false === $id || 'skip' === $id || $id instanceof JsUndefined ) );
		if ( $skipped ) {
			return new JsObject(
				array(
					'data'    => JsUndefined::Value,
					'error'   => JsUndefined::Value,
					'loading' => false,
					'$live'   => null,
				)
			);
		}
		$wire       = Seam::toWire( $args );
		$descriptor = array(
			'kind' => $kind,
			'op'   => $op,
			'args' => is_array( $wire ) ? $wire : (array) $wire,
		);
		if ( is_int( $id ) || is_string( $id ) ) {
			$descriptor['id'] = $id;
		}
		$plugin = Wp\Runtime::plugin();
		$viewer = Wp\CoreAccess::viewer();
		$result = null === $plugin || null === $viewer
			? array(
				'error' => array(
					'code'   => 'unavailable',
					'detail' => 'No app',
				),
			)
			: Live\Module::evaluate( $plugin->app()->db, $viewer, array( $descriptor ) )[0];
		$live_meta = array(
			'kind'  => $kind,
			'op'    => $op,
			'query' => $args,
			'token' => $result['token'] ?? null,
		);
		if ( null !== $id ) {
			$live_meta['id'] = $id;
		}
		$live = new JsObject( $live_meta );
		if ( isset( $result['error'] ) ) {
			return new JsObject(
				array(
					'data'    => JsUndefined::Value,
					'error'   => new JsObject(
						array(
							'code'    => (string) ( $result['error']['code'] ?? 'error' ),
							'message' => (string) ( $result['error']['detail'] ?? '' ),
						)
					),
					'loading' => false,
					'$live'   => $live,
				)
			);
		}

		return new JsObject(
			array(
				'data'    => Js::decodeJson( (string) ( $result['json'] ?? 'null' ) ),
				'error'   => JsUndefined::Value,
				'loading' => false,
				'$live'   => $live,
			)
		);
	}

	public static function enqueue(): void {
		$plugin = Wp\Runtime::plugin();
		if ( ( array() === self::$used && array() === self::$used_react ) || null === $plugin || ! function_exists( 'wp_register_script_module' ) ) {
			return;
		}
		$islands = $plugin->schema->islands();
		foreach ( array_keys( self::$used ) as $namespace ) {
			$island = $islands[ $namespace ] ?? null;
			if ( ! is_array( $island ) ) {
				continue;
			}
			$handle = 'spacepress-island-' . sanitize_key( str_replace( '/', '-', $namespace ) );
			$deps   = array( '@wordpress/interactivity' );
			if ( ( $island['live'] ?? false ) === true && self::register_live() ) {
				$deps[] = self::LIVE;
			}
			$viaClient = ( $island['client'] ?? false ) === true; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			if ( $viaClient && self::registerClient() ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				$deps[] = self::CLIENT;
				self::useClient();
			}
			$file = $island['file'];
			if ( isset( $island['entry'] ) ) {
				$implementation = '@spacepress/islands/' . $file;
				wp_register_script_module( $implementation, $plugin->url( 'sp/app/client/' . $file ), $deps, null );
				wp_register_script_module( '@spacepress/defer', plugins_url( 'sp/Render/client/defer.js', Wp\Runtime::file() ), array( '@wordpress/interactivity' ), self::runtimeVersion() );
				$file = $island['entry'];
				$deps = array(
					'@wordpress/interactivity',
					'@spacepress/defer',
					array(
						'id'     => $implementation,
						'import' => 'dynamic',
					),
				);
			}
			wp_register_script_module( $handle, $plugin->url( 'sp/app/client/' . $file ), $deps, null );
			wp_enqueue_script_module( $handle );
			// A <Link> that swaps the router region onto this page loads the store then
			// (core marks the tag `data-wp-router-options`), and merges this page's config.
			wp_interactivity()->add_client_navigation_support_to_script_module( $handle );
			$config = array();
			if ( ( $island['actions'] ?? array() ) !== array() ) {
				$app     = Wp\Abilities\Register::kebab( $plugin->schema->name() );
				$actions = array();
				foreach ( $island['actions'] as $action ) {
					$actions[ $action ] = $viaClient // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
						? rest_url( 'wp-abilities/v1/abilities/' . $app . '/' . Wp\Abilities\Register::kebab( (string) $action ) . '/run' )
						: Wp\Facade::url( '/actions/' . rawurlencode( (string) $action ) );
				}
				$config['actions'] = (object) $actions;
				if ( ! $viaClient && is_user_logged_in() ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
					$config['nonce'] = wp_create_nonce( 'wp_rest' );
				}
			}
			if ( is_array( $island['assets'] ?? null ) && array() !== $island['assets'] ) {
				$assets = array();
				foreach ( $island['assets'] as $name => $entry ) {
					if ( is_string( $entry ) ) {
						$assets[ $name ] = Assets::url( $entry );
					} elseif ( is_array( $entry ) && is_string( $entry['file'] ?? null ) ) {
						$assets[ $name ] = array(
							'src'    => Assets::url( $entry['file'] ),
							'width'  => (int) ( $entry['width'] ?? 0 ),
							'height' => (int) ( $entry['height'] ?? 0 ),
							'format' => (string) ( $entry['format'] ?? '' ),
						);
					}
				}
				$config['assets'] = (object) $assets;
			}
			if ( array() !== $config ) {
				wp_interactivity_config( $namespace, $config );
			}
		}

		$react_islands = $plugin->schema->reactIslands();
		foreach ( array_keys( self::$used_react ) as $namespace ) {
			$island = $react_islands[ $namespace ] ?? null;
			if ( ! is_array( $island ) ) {
				continue;
			}
			foreach ( is_array( $island['scripts'] ?? null ) ? $island['scripts'] : array() as $src ) {
				if ( ! is_string( $src ) || '' === $src ) {
					continue;
				}
				$handle = 'spacepress-react-island-' . substr( md5( $namespace . '|' . $src ), 0, 12 );
				$url    = str_starts_with( $src, '/' )
					? ( Wp\PublicFiles::script_url( $plugin, $src ) ?? home_url( $src ) )
					: $src;
				wp_register_script_module( $handle, $url, array(), null );
				wp_enqueue_script_module( $handle );
				if ( function_exists( 'wp_interactivity' ) ) {
					wp_interactivity()->add_client_navigation_support_to_script_module( $handle );
				}
			}
			foreach ( is_array( $island['links'] ?? null ) ? $island['links'] : array() as $link ) {
				if ( ! is_array( $link ) || ! is_string( $link['rel'] ?? null ) || ! is_string( $link['href'] ?? null ) ) {
					continue;
				}
				$href = str_starts_with( $link['href'], '/' )
					? ( Wp\PublicFiles::url( $plugin, $link['href'] ) ?? home_url( $link['href'] ) )
					: $link['href'];
				if ( 'stylesheet' === $link['rel'] && function_exists( 'wp_enqueue_style' ) ) {
					wp_enqueue_style( 'spacepress-react-island-css-' . substr( md5( $href ), 0, 12 ), $href, array(), null );
				} else {
					self::$react_links[ $link['rel'] . '|' . $href ] = array(
						'rel'  => $link['rel'],
						'href' => $href,
					);
				}
			}
		}
		if ( array() !== self::$react_links ) {
			static $links_hooked = false;
			if ( ! $links_hooked && function_exists( 'add_action' ) ) {
				$links_hooked = true;
				add_action( 'wp_head', array( self::class, 'printReactLinks' ), 5 );
			}
		}
	}

	// phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Matches existing camelCase public API on Islands.
	public static function printReactLinks(): void {
		foreach ( self::$react_links as $link ) {
			echo '<link rel="' . esc_attr( $link['rel'] ) . '" href="' . esc_url( $link['href'] ) . "\">\n";
		}
	}
}
