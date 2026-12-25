<?php

declare(strict_types=1);

namespace SpacePress;

/**
 * Compiled `"use client"` components on a page (docs/decisions/2026-11-08-tsx-to-php.md,
 * generator B). The server HTML of each one calls context() for its root element, which records
 * its namespace; enqueue() then loads the store module of every namespace the page rendered, and
 * nothing for pages that rendered none.
 *
 * WordPress's own directive pass (`wp_interactivity_process_directives`) never runs on these
 * elements: the compiler already printed every value, with JavaScript's own formatting.
 */
final class Islands {

	/** @var array<string, true> namespaces rendered by this request */
	private static array $used = array();

	/** @var array<string, true> Tier 3 React 19 island namespaces rendered by this request */
	private static array $used_react = array();

	/** @var array<string, array{rel: string, href: string}> link tags queued for React 19 islands */
	private static array $react_links = array();

	/**
	 * The islands around what is being rendered, from the outside in, each as its namespace and props. Null when nobody
	 * can say: only a page's own render starts outside of every island ({@see around()}).
	 *
	 * @var ?list<string>
	 */
	private static ?array $around = null;

	/**
	 * Renders with these islands around it. Content that is rendered before its place on the page is known, such as a
	 * block inside another block, says null.
	 *
	 * @param ?list<string> $around
	 */
	public static function around( ?array $around, \Closure $render ): mixed {
		$was          = self::$around;
		self::$around = $around;
		try {
			return $render();
		} finally {
			self::$around = $was;
		}
	}

	/** Resets per-request island tracking (used by tests). */
	public static function reset(): void {
		self::$used        = array();
		self::$used_react  = array();
		self::$react_links = array();
		self::$client_used = false;
		self::$around      = null;
	}

	/**
	 * Runs a render nobody sees, such as one that only asks whether a layout shows its page. What
	 * it used is forgotten, so the page this request prints loads no script for it.
	 */
	public static function apart( \Closure $render ): mixed {
		$was = array( self::$used, self::$used_react, self::$react_links, self::$client_used );
		try {
			return Render\Live::apart( static fn (): mixed => Render\Ui::apart( $render ) );
		} finally {
			[self::$used, self::$used_react, self::$react_links, self::$client_used] = $was;
		}
	}

	/** Records that this request needs a Tier 3 React 19 island's frontend hydration bundle. */
	public static function useReactIsland( string $namespace ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.namespaceFound -- Matches existing camelCase public API and context() parameter name.
		self::$used_react[ $namespace ] = true;
		// It moves between pages with the WordPress router (client/router.js), as `<Link>` does.
		if ( true === ( Wp\Runtime::plugin()?->schema->reactIslands()[ $namespace ]['router'] ?? null ) ) {
			Render\Navigation::used();
		}
		static $hooked = false;
		if ( ! $hooked && function_exists( 'add_action' ) ) {
			$hooked = true;
			add_action( 'wp_footer', array( self::class, 'enqueue' ), 1 );
		}
	}

	/** @return list<string> */
	// phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Matches existing camelCase public API on Islands.
	public static function usedReactIslands(): array {
		return array_keys( self::$used_react );
	}

	/**
	 * Deterministic canonical digest for looking up build-time `renderToString` SSR HTML.
	 * Matches `loader::react_ssr_key` in Rust byte for byte.
	 */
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

	/** Recursively normalizes associative arrays / JsObjects to key-sorted plain values for JSON hashing. */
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

	/**
	 * An island's `data-wp-key`. The WordPress router matches a page's elements to the next page's by
	 * key, else by place. Matched by place, it reuses an island's element for other content (or the
	 * reverse) and changes nodes React owns, so React fails when it unmounts and empties the element.
	 * An island with build-time HTML also has a key per shape of that HTML. The router edits it in place:
	 * other text and attributes are what React then draws from the new props, and the island keeps its
	 * state, but elements it adds or removes are React's own.
	 * The author's own `key` tells islands of one list apart.
	 */
	public static function routerKey( string $namespace, ?string $ssr_html = null, mixed $key = null ): string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.namespaceFound -- Matches existing camelCase public API and context() parameter name.
		// React escapes `>` in attributes. Its comments stay: each one splits a text in two.
		$shape = null === $ssr_html ? '' : 'html:' . preg_replace( array( '#<(/?[a-zA-Z][^\s/>]*)[^>]*>#', '#(^|>)[^<]+#' ), array( '<$1>', '$1.' ), $ssr_html );
		$parts = $shape . ( Js::isNullish( $key ) ? '' : '|key:' . Js::str( $key ) );

		return '' === $parts ? $namespace : $namespace . '-' . substr( hash( 'sha256', $parts ), 0, 12 );
	}

	/** An island's props with the author's `key`, which {@see react()} takes out again. */
	public static function withKey( JsObject $props, mixed $key ): JsObject { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Matches existing camelCase public API.
		return new JsObject( array( 'key' => $key ) + $props->p );
	}

	/** An island as the block editor saved it, with its {@see routerKey()}. */
	public static function keyed( string $saved, string $namespace ): string { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.namespaceFound -- Matches context() parameter name.
		if ( ! class_exists( \WP_HTML_Tag_Processor::class ) ) {
			return $saved;
		}
		$tags = new \WP_HTML_Tag_Processor( $saved );
		if ( $tags->next_tag() ) {
			$tags->set_attribute( 'data-wp-key', self::routerKey( $namespace, $saved ) );
		}

		return $tags->get_updated_html();
	}

	/**
	 * The build's HTML for these props. A project written by hand has it by {@see reactSsrKey()}. An imported app
	 * has it by the props in their own order (`packages/frontend/src/draw.mjs`): for any place, for these islands
	 * around it when it reads a context from them, and for any address or for this one.
	 *
	 * @param array<string, string> $drawings
	 * @return array{0: string, 1: ?string} its key, and the HTML
	 */
	private static function drawn( array $drawings, array $props, string $json, bool $has_children ): array {
		$digest = static fn ( string $text ): string => substr( hash( 'sha256', $text ), 0, 16 );
		$own    = $digest( ( $has_children ? '1=' : '0=' ) . $json );
		$places = null === self::$around ? array( $own ) : array( $own, $own . '~' . $digest( implode( '', self::$around ) ) );
		$at     = '@' . ( Wp\AppRouter::current() ?? '' );
		foreach ( array( self::reactSsrKey( $props, $has_children ), ...$places ) as $key ) {
			foreach ( array( $key, $key . $at ) as $found ) {
				if ( isset( $drawings[ $found ] ) ) {
					return array( $found, self::drawing( $drawings[ $found ] ) );
				}
			}
		}
		return array( '', null );
	}

	/** A long drawing is a file of its own, since schema.php is read for every request. */
	private static function drawing( string $html ): ?string {
		if ( 1 !== preg_match( '#^file:([0-9a-f]{16})$#D', $html, $file ) ) {
			return $html;
		}
		$path = Wp\Runtime::plugin()?->dir . '/sp/app/drawn/' . $file[1] . '.php';
		$html = is_file( $path ) ? require $path : null;
		return is_string( $html ) ? $html : null;
	}

	/**
	 * Renders a Tier 3 React 19 `"use client"` island wrapper on the server:
	 * - Serializes JSON props (excluding `children`) into `data-sp-props`.
	 * - Preserves RSC-style server-rendered PHP `children` inside `<sp-slot style="display:contents">`.
	 * - Uses build-time `renderToString` SSR HTML when present (`data-sp-ssr="1"` -> `hydrateRoot`),
	 *   splicing live server-rendered `children` into its `<sp-slot>` placeholder.
	 * - Records the island so `Islands::enqueue()` loads its hashed Vite ES module + CSS.
	 */
	public static function react( string $namespace, mixed $props = null, ?string $loading = null, ?string $ssr_html = null ): Html { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.namespaceFound -- Matches context() parameter name.
		// Only once it is placed is it known which islands are around it.
		return Html::syncComponent( static fn (): Html => self::placed( $namespace, $props, $loading, $ssr_html ), null );
	}

	private static function placed( string $namespace, mixed $props, ?string $loading, ?string $ssr_html ): Html { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.namespaceFound -- Matches context() parameter name.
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
			[$found, $ssr_html] = self::drawn( $spec['ssr'], $data_props, $props_json, $has_children );
			$redraw             = in_array( $found, $spec['redraw'] ?? array(), true );
			if ( in_array( $found, $spec['query'] ?? array(), true ) && Wp\AppRouter::queried() ) {
				$ssr_html = null;
			}
		}
		$effective_loading = $loading ?? ( is_string( $spec['loading'] ?? null ) ? $spec['loading'] : null );
		$children_html     = '';
		if ( $has_children ) {
			// One that starts later leaves the islands inside it to themselves.
			$inside        = null === self::$around || ! in_array( $effective_loading, array( null, '', 'eager' ), true ) ? null : array( ...self::$around, $namespace . "\n" . $props_json . "\n" );
			$children_html = self::around( $inside, static fn (): string => Html::child( $raw_children ) );
		}

		// Pages with `islandRouter` islands show each other in place, so one with other props starts again, as
		// on a page of its own: the router's edits to a list React drew could leave items in the wrong place.
		$key = $raw_props['key'] ?? null;
		if ( true === ( $spec['router'] ?? null ) ) {
			$key = Js::isNullish( $key ) ? $props_json : Js::str( $key ) . '|' . $props_json;
		}
		$attrs = array(
			'data-sp-react-island' => $namespace,
			'data-wp-key'          => self::routerKey( $namespace, null, $key ),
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
					// SSR output omitted the children slot (e.g. closed modal/disclosure); fall back
					// to the non-SSR slot wrapper so server-rendered children are never dropped.
					$use_ssr = false;
				}
			}

			if ( $use_ssr ) {
				$attrs['data-sp-ssr'] = '1';
				if ( $redraw ?? false ) {
					$attrs['data-sp-redraw'] = '1';
				}
				$attrs['data-wp-key'] = self::routerKey( $namespace, $ssr_html, $key );
				// The WordPress router removes comments from the page. React finds its way without the ones
				// between two texts, but not without the ones around a Suspense boundary.
				if ( str_contains( str_replace( '<!-- -->', '', $ssr_html ), '<!--' ) ) {
					$attrs['data-sp-comments'] = '1';
				}

				return Html::element( 'div', $attrs, Html::raw( $body ) );
			}
		}

		$inner = $has_children
			? Html::raw( '<sp-slot style="display:contents">' . $children_html . '</sp-slot>' )
			: null;

		return Html::element( 'div', $attrs, $inner );
	}

	/**
	 * The `data-wp-context` value of a component's root: its state and props as JSON, in the shape
	 * the store reads with getContext(). Records that the page needs the namespace's store.
	 *
	 * @param array<string, mixed> $context
	 * @param array<string, mixed> $server_props Props rendered once, also used to detect Live changes.
	 */
	public static function context( string $namespace, array $context, array $server_props = array() ): string { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.namespaceFound -- Preserve the existing PHP parameter name.
		self::$used[ $namespace ] = true;
		if ( array() !== $server_props && Render\Live::rendering() ) {
			$context += $server_props;
		}
		return (string) Js::jsonStringify( new JsObject( $context ) );
	}

	/**
	 * The server render of a reactive list or conditional's items: each top-level element marked
	 * `data-wp-each-child="<namespace>::<path>"`, so the Interactivity runtime takes the elements
	 * over as the template's children instead of rendering a second copy (WordPress 6.9 +).
	 */
	// phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the method name used by compiled PHP.
	public static function eachChild( mixed $rendered, string $source ): Html {
		$html = self::around( null, static fn (): string => Html::child( $rendered ) );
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

	/**
	 * The `<template>` a reactive list or conditional renders from in the browser: `$each` is the
	 * directive's name (`data-wp-each--item`), `$path` the state it reads, `$key` how each item is
	 * keyed. Its content is the item's element with every browser-computed value left empty.
	 */
	public static function template( string $each, string $path, mixed $content, ?string $key = null ): Html {
		$attributes = ' ' . $each . '="' . Html::escape( $path ) . '"' . ( null === $key ? '' : ' data-wp-each-key="' . Html::escape( $key ) . '"' );

		return Html::raw( '<template' . $attributes . '>' . self::around( null, static fn (): string => Html::child( $content ) ) . '</template>' );
	}

	/** @return list<string> */
	public static function used(): array {
		return array_keys( self::$used );
	}

	/** The script module id of the app's typed client in the browser. */
	public const CLIENT = '@spacepress/client';

	/**
	 * Registers the app's typed client (`sp/_generated/client/client.js`, built into the app
	 * plugin) as the script module `@spacepress/client`, for modules that import it. Registering doesn't
	 * load it: a page loads it only when a module it enqueues depends on it.
	 */
	public static function registerClient(): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		static $registered = array();
		$plugin = Wp\Runtime::plugin();
		if ( null !== $plugin && isset( $registered[ $plugin->dir ] ) ) {
			return true;
		}
		if ( null === $plugin || ! function_exists( 'wp_register_script_module' ) || ! is_file( $plugin->dir . '/sp/app/client/spacepress-client.js' ) ) {
			return false;
		}
		// The file has a fixed name: its version is a digest of its bytes, written by `spacepress build`.
		$version = is_file( $plugin->dir . '/sp/app/client-version.php' ) ? (string) require $plugin->dir . '/sp/app/client-version.php' : null;
		// The client runs each operation as an Ability at core's run route, with what the page prints
		// for it ({@see clientData()}): it needs no other module or script.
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
		$registered[ $plugin->dir ] = true;

		return true;
	}

	/**
	 * {@see clientData()} on a page with a router region where no module imports the client: the
	 * first page's data is what a client created after a client-side navigation reads (and what
	 * `spacepress export --site` points at the hosted site). A page that does import it gets
	 * WordPress's own copy.
	 */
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

	/**
	 * What `createClient()` reads on the page (`wp-script-module-data-@spacepress/client`): the REST
	 * root as a path on this site, the app API's namespace, and for a signed-in visitor the REST
	 * nonce and the account the client keeps to ({@see refuse_other_user()}). A signed-out render is
	 * cached, prebuilt and exported, so it carries neither, and no
	 * origin (`spacepress export --site` points `root` at the hosted site). Where Identity's cookie may
	 * still sign its visitor in on the REST API, `session` is where the client asks who that is before
	 * its first write ({@see client_session()}).
	 *
	 * @return array{root: string, api: string, nonce?: string, user?: int, session?: string, nonceEndpoint?: string, nonceSession?: string}
	 */
	public static function clientData( array $data ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$data += array(
			'root' => self::on_this_site( rest_url() ),
			'api'  => '/' . Wp\Facade::apiNamespace(),
			'sse'  => Wp\SyncTransport::sse_enabled(),
		);
		if ( is_user_logged_in() ) {
			$data['nonce'] = wp_create_nonce( 'wp_rest' );
			$data['user']  = get_current_user_id();
			$session       = self::client_nonce_session();
			if ( null !== $session ) {
				$data['nonceEndpoint'] = admin_url( 'admin-ajax.php?action=spacepress_rest_nonce' );
				$data['nonceSession']  = $session;
			}
		} elseif ( Wp\IdentityBridge::cookie_auth() ) {
			$data['session'] = self::on_this_site( admin_url( 'admin-ajax.php?action=spacepress_client' ) );
		}

		return $data;
	}

	/** A URL of this site as a path, which a cached or exported page uses on whatever origin serves it. */
	private static function on_this_site( string $url ): string {
		$parts = wp_parse_url( $url );

		return ( $parts['path'] ?? '/' ) . ( isset( $parts['query'] ) ? '?' . $parts['query'] : '' );
	}

	/**
	 * {@see clientData()} for a page WordPress didn't render (a static homepage, a PWA's shell), which
	 * `createClient()` asks for before its first request, with `user` 0 for a signed-out one; and for a
	 * cached page, which names nobody, before its first write. `age` is how many seconds ago the page was
	 * opened: a login that began since is refused, as the page may have been opened as someone else.
	 */
	public static function client_session(): void {
		$age    = $_GET['age'] ?? null;
		$opened = is_string( $age ) && is_numeric( $age ) ? (float) $_SERVER['REQUEST_TIME_FLOAT'] - (float) $age : null;
		// admin-ajax.php also accepts the wp-admin cookie, which signs nobody in to the REST API; nor does
		// the login cookie for a cached page, which has no nonce. A user neither names was signed in by the host.
		$user = get_current_user_id();
		if ( wp_validate_auth_cookie( '', 'logged_in' ) === $user ? null !== $opened : wp_validate_auth_cookie( '', is_ssl() ? 'secure_auth' : 'auth' ) === $user ) {
			wp_set_current_user( 0 );
		}
		$data = array();
		if ( ! is_user_logged_in() ) {
			// Identity's cookie signs in on the REST API alone, where it needs no nonce.
			$user = Wp\IdentityBridge::cookie_user( $opened );
			if ( is_wp_error( $user ) ) {
				$changed = 'sp_session_changed' === $user->get_error_code();
				wp_send_json( array( 'code' => $changed ? 'session_changed' : $user->get_error_code() ), $changed ? 409 : 503 );
			}
			if ( null !== $user ) {
				$data['user'] = $user;
			}
		}
		wp_send_json( self::clientData( $data ), 200, JSON_UNESCAPED_SLASHES );
	}

	/**
	 * rest_authentication_errors, after every sign-in: a client that says which account it belongs to
	 * is refused once the browser is signed in as another. Core's nonce covers only its own login
	 * cookie, not a person the host signed in. An application password or Bearer is the caller's own
	 * choice of account.
	 */
	public static function refuse_other_user( mixed $result ): mixed {
		$user = $_SERVER['HTTP_X_SPACEPRESS_USER'] ?? null;
		if ( null === $user || (string) get_current_user_id() === $user
			|| ( is_wp_error( $result ) && 'rest_cookie_invalid_nonce' !== $result->get_error_code() )
			|| null !== rest_get_authenticated_app_password() || Wp\IdentityBridge::bearer()
			|| ( ! is_user_logged_in() && Wp\IdentityBridge::bearer_failed() ) ) {
			return $result;
		}

		return self::session_changed();
	}

	/** The refusal of a page opened under another login. */
	public static function session_changed(): \WP_Error {
		return new \WP_Error( 'sp_session_changed', 'The WordPress login session changed. Reload the page.', array( 'status' => 409 ) );
	}

	/** The page can renew its nonce for the WordPress login session that rendered it. */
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

	/** Whether a module this page enqueues imports the client (WordPress then prints its data itself). */
	private static bool $client_used = false;

	/** A module this page enqueues imports the client. */
	public static function useClient(): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		self::$client_used = true;
	}

	/**
	 * The version of the runtime's fixed-name modules (`live.js`, `router.js`): a digest of the
	 * runtime's files, so a new runtime's module is never an old cached copy. A build mounted from
	 * the build store has no `spacepress-runtime.php` and no digest constant; its runtime URLs already
	 * name the runtime revision, so the release version is enough there.
	 */
	public static function runtimeVersion(): string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return defined( 'SP_RUNTIME_HASH' ) ? (string) SP_RUNTIME_HASH : Wp\Runtime::VERSION;
	}

	/** The script module id of the glue `useLive` stores import (`Render/client/live.js`). */
	public const LIVE = '@spacepress/live';

	/** Registers `@spacepress/live` (and the typed client it imports) once; false when the app has no client. */
	private static function register_live(): bool {
		static $done = null;
		if ( null !== $done ) {
			return $done;
		}
		if ( ! self::registerClient() ) {
			return $done = false; // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
		}
		wp_register_script_module( self::LIVE, plugins_url( 'sp/Render/client/live.js', Wp\Runtime::file() ), array( self::CLIENT ), self::runtimeVersion() );
		// The live reads go as the visitor, with the nonce the page prints for a signed-in one.
		self::useClient();

		return $done = true; // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
	}

	/**
	 * A `useLive(kind, args)` field's first value: the read answered now, as the visitor, by the
	 * subscription endpoint's own evaluation (`Live\Module::evaluate`). The browser starts from it
	 * and subscribes with its descriptor and token, so its first poll is answered "not modified"
	 * unless something changed since the render. `{ data, error, loading }` with the read beside it
	 * (`$live`), as context the store reads.
	 */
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
		// The browser asks for the same read through the typed client (`first.<kind>.<op>(query)`),
		// which builds the same descriptor from the same query, so the token answers it.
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

	/** Registers and enqueues each rendered component's store, React 19 islands, and the typed client when needed. */
	public static function enqueue(): void {
		$plugin = Wp\Runtime::plugin();
		if ( ( array() === self::$used && array() === self::$used_react ) || null === $plugin || ! function_exists( 'wp_register_script_module' ) ) {
			return;
		}
		$islands = $plugin->schema->islands();
		$defer   = false;
		$app     = null;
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
			// A store that calls a server action imports the typed client, which runs it as the
			// action's Ability (`client.actions.<name>()`) with the nonce the page prints for it.
			$viaClient = ( $island['client'] ?? false ) === true; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			if ( $viaClient && self::registerClient() ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				// Dynamic dependencies still get an import map entry and module data.
				$deps[] = ( $island['lazyClient'] ?? false )
					? array(
						'id'     => self::CLIENT,
						'import' => 'dynamic',
					)
					: self::CLIENT;
				self::useClient();
			}
			$file = $island['file'];
			if ( isset( $island['entry'] ) ) {
				$implementation = '@spacepress/islands/' . $file;
				wp_register_script_module( $implementation, $plugin->url( 'sp/app/client/' . $file ), $deps, null );
				if ( ! $defer ) {
					$defer = true;
					wp_register_script_module( '@spacepress/defer', plugins_url( 'sp/Render/client/defer.js', Wp\Runtime::file() ), array( '@wordpress/interactivity' ), self::runtimeVersion() );
				}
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
			// Each action the store calls, by name. A store that runs them through the typed client
			// gets its Ability's run route (`spacepress export` reads it to refuse or keep the call on
			// --site). One built before that (no `client`) posts to the API's action URL itself, with
			// the REST nonce, and reads `{ data }` back.
			$config = array();
			if ( ( $island['actions'] ?? array() ) !== array() ) {
				$app   ??= Wp\Abilities\Register::kebab( $plugin->schema->name() );
				$actions = array();
				foreach ( $island['actions'] as $action ) {
					$actions[ $action ] = $viaClient // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
						? rest_url( 'wp-abilities/v1/abilities/' . $app . '/' . Wp\Abilities\Register::kebab( (string) $action ) . '/run' )
						: Wp\Facade::url( '/actions/' . rawurlencode( (string) $action ) );
				}
				$config['actions'] = (object) $actions;
				// Only a signed-in visitor needs one: a signed-out page is cached and prebuilt, past a
				// nonce's lifetime, and an expired one would refuse its calls.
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

		// Tier 3 React 19 islands bundled under `public/spacepress-islands/`.
		$styles        = array();
		$react_islands = $plugin->schema->reactIslands();
		foreach ( array_keys( self::$used_react ) as $namespace ) {
			$island = $react_islands[ $namespace ] ?? null;
			if ( ! is_array( $island ) ) {
				continue;
			}
			// Without client navigation support: client/router.js loads them for a page it shows.
			foreach ( self::script_urls( $plugin, $namespace, $island ) as $handle => $url ) {
				wp_register_script_module( $handle, $url, array(), null );
				wp_enqueue_script_module( $handle );
			}
			array_push( $styles, ...array_filter( $island['styles'] ?? array(), is_string( ... ) ) );
			foreach ( is_array( $island['links'] ?? null ) ? $island['links'] : array() as $link ) {
				if ( ! is_array( $link ) || ! is_string( $link['rel'] ?? null ) || ! is_string( $link['href'] ?? null ) ) {
					continue;
				}
				// An app built before islands had `styles`.
				if ( 'stylesheet' === $link['rel'] && str_starts_with( $link['href'], '/' ) ) {
					$styles[] = $link['href'];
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
		// The page links them in its own order. This adds the ones of an island it got some other way, after its own.
		if ( array() !== $styles ) {
			Assets::enqueue( array_values( array_unique( $styles ) ) );
		}
		if ( array() !== self::$react_links ) {
			static $links_hooked = false;
			if ( ! $links_hooked && function_exists( 'add_action' ) ) {
				$links_hooked = true;
				add_action( Assets::module_preload_hook(), array( self::class, 'printReactLinks' ), 11 );
			}
		}
	}

	/**
	 * @param array<string, mixed> $island its entry in schema.php
	 * @return array<string, string> each script's URL by its script module id
	 */
	private static function script_urls( Wp\Plugin $plugin, string $namespace, array $island ): array { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.namespaceFound -- Matches context() parameter name.
		$urls = array();
		foreach ( is_array( $island['scripts'] ?? null ) ? $island['scripts'] : array() as $src ) {
			if ( is_string( $src ) && '' !== $src ) {
				$handle          = 'spacepress-react-island-' . substr( md5( $namespace . '|' . $src ), 0, 12 );
				$urls[ $handle ] = str_starts_with( $src, '/' ) ? ( Wp\PublicFiles::script_url( $plugin, $src ) ?? home_url( $src ) ) : $src;
			}
		}

		return $urls;
	}

	/** @return list<string> the addresses a page loads the scripts of this request's React islands from */
	public static function reactScripts(): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Matches existing camelCase public API on Islands.
		$plugin = Wp\Runtime::plugin();
		$urls   = array();
		foreach ( null === $plugin ? array() : array_keys( self::$used_react ) as $namespace ) {
			foreach ( self::script_urls( $plugin, $namespace, $plugin->schema->reactIslands()[ $namespace ] ?? array() ) as $handle => $url ) {
				// As WordPress prints it: from another address, a browser would run a second copy with its own React.
				$url = apply_filters( 'script_module_loader_src', $url, $handle );
				if ( is_string( $url ) && '' !== $url ) {
					$urls[] = str_replace( ' ', '%20', $url );
				}
			}
		}

		return array_values( array_unique( $urls ) );
	}

	/** Prints modulepreload `<link>` tags queued for Tier 3 React 19 islands. */
	// phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Matches existing camelCase public API on Islands.
	public static function printReactLinks(): void {
		foreach ( self::$react_links as $link ) {
			echo '<link rel="' . esc_attr( $link['rel'] ) . '" href="' . esc_url( $link['href'] ) . "\">\n";
		}
	}
}
