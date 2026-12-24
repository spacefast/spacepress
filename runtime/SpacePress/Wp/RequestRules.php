<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\QueryString;
use SpacePress\RegExp;
use SpacePress\Render\Cache;
use SpacePress\Schema;

/**
 * The config's `headers`, `redirects`, `rewrites` and `trailingSlash`, before anything reads the request.
 *
 * The order is Next.js's: one spelling of the address, headers, redirects, `beforeFiles`, then pages
 * and files at exactly this address, `afterFiles`, pages with parameters, and `fallback`. A rewrite
 * changes the request itself, so the router, its Markdown copies and prebuilt files all see the page
 * it leads to. src/request_rules.rs compiles the rules.
 *
 * WordPress's own entry points (wp-admin, sign-in, REST, cron) are left alone, as no page is there.
 */
final class RequestRules {

	/** First path segments that are never the app's: {@see AppRouter::reserved()} has no page there either. */
	private const OWN = array( 'wp-admin', 'wp-json', 'wp-content', 'wp-includes', 'wp-login.php', 'wp-signup.php', 'wp-activate.php', 'wp-cron.php', 'wp-trackback.php', 'wp-comments-post.php', 'wp-mail.php', 'wp-config.php', 'xmlrpc.php', '__sp', '__spacefast', 'identity' );

	/** Headers that only say how a browser treats a page. A picture or a script needs none of them. */
	private const FOR_PAGES = array( 'x-frame-options', 'referrer-policy', 'permissions-policy', 'x-dns-prefetch-control', 'strict-transport-security' );

	private static bool $dots = false;
	/** @var array<string, string> header name in lower case => the line to send */
	private static array $headers = array();

	/** Whether an address that looks like a file's never ends in a slash (`trailingSlash: true`). */
	public static function keeps_dots(): bool {
		return self::$dots;
	}

	public static function run( Plugin $plugin, AppRouter $router ): void {
		$rules      = $plugin->schema->requests();
		self::$dots = true === ( $plugin->schema->raw()['trailingSlash'] ?? null );
		$uri        = $_SERVER['REQUEST_URI'] ?? null; // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- Matched as it was sent.
		if ( array() === $rules || ! is_string( $uri ) || 'cli' === PHP_SAPI || is_admin() || wp_doing_cron()
			|| ! empty( $_GET['rest_route'] ) || ! empty( $_POST['rest_route'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification -- WordPress's REST API answers these.
			return;
		}
		$base          = AppRouter::homePath();
		[$path, $text] = array_pad( explode( '?', $uri, 2 ), 2, null );
		$path          = self::ascii( '' === $path ? '/' : $path );
		if ( '' !== $base ) {
			if ( $path !== $base && ! str_starts_with( $path, $base . '/' ) ) {
				return;
			}
			$path = '/' . ltrim( substr( $path, strlen( $base ) ), '/' );
		}
		if ( in_array( strtolower( rawurldecode( explode( '/', ltrim( $path, '/' ), 2 )[0] ) ), self::OWN, true ) ) {
			return;
		}
		// Two spellings of one address would let the second one past its rules.
		$clean = (string) preg_replace( '#/{2,}#', '/', strtr( $path, '\\', '/' ) );
		if ( $clean !== $path ) {
			self::redirect( 308, $base . $clean . ( null === $text ? '' : '?' . $text ) );
		}
		$query = self::query( (string) $text );
		foreach ( $rules['headers'] ?? array() as $rule ) {
			$params = self::matches( $rule, $path, $query );
			foreach ( null === $params ? array() : $rule['set'] as [$name, $value] ) {
				self::set( self::fill( $name, $params ), self::fill( $value, $params ) );
			}
		}
		$found = self::resolve( $rules, $router, $path, $query );
		// Next.js has no Markdown copies. One is as open as its page: the page's rules decide.
		if ( null !== $found && array( $path, $query ) === $found && str_ends_with( $path, '.md' ) && ! $router->has( $path ) ) {
			$page  = '/index.md' === $path ? '/' : substr( $path, 0, -3 );
			$found = self::resolve( $rules, $router, $page, $query );
			if ( null !== $found ) {
				$found[0] = $page === $found[0] ? $path : ( '/' === $found[0] ? '/index' : $found[0] ) . '.md';
			}
		}
		if ( null === $found ) {
			self::redirect( self::$moved[0], ( str_starts_with( self::$moved[1], '/' ) ? $base : '' ) . self::$moved[1] );
		}
		self::send();
		if ( array( $path, $query ) !== $found ) {
			self::become( $base . $router->canonical( $found[0] ), $found[1] );
			// A write purges the address the page has, and never this one.
			Cache::ask();
		}
	}

	/** @var array{int, string} the redirect resolve() found: its status and address */
	private static array $moved = array( 0, '' );
	/** Whether a signed-out visitor's plain request is being worked out, and not the one being answered. */
	private static bool $plain = false;
	/** @var array<string, bool> */
	private static array $hides = array();

	/**
	 * Whether the rules send a signed-out visitor somewhere else from a page's address, so nothing may
	 * list the page or show a copy of it.
	 */
	public static function hides( Plugin $plugin, AppRouter $router, string $path ): bool {
		$rules = $plugin->schema->requests();
		if ( array() === $rules ) {
			return false;
		}
		if ( ! isset( self::$hides[ $path ] ) ) {
			$before      = self::$plain;
			self::$plain = true;
			$path_sent   = self::ascii( '/' === $path ? '/' : AppRouter::address( $path ) );
			try {
				self::$hides[ $path ] = array( $path_sent, array() ) !== self::resolve( $rules, $router, $path_sent, array() );
			} finally {
				self::$plain = $before;
			}
		}
		return self::$hides[ $path ];
	}

	/**
	 * The path and query a page is chosen by, or null for a redirect ({@see $moved}).
	 *
	 * @param array<string, string|list<string>> $query
	 * @return ?array{string, array<string, string|list<string>>}
	 */
	private static function resolve( array $rules, AppRouter $router, string $path, array $query ): ?array {
		foreach ( $rules['redirects'] ?? array() as $rule ) {
			$params = self::matches( $rule, $path, $query );
			if ( null !== $params ) {
				self::$moved = array( $rule['status'], self::address( $rule['to'], $params, $query ) );
				return null;
			}
		}
		$rewrite = static function ( array $rule ) use ( &$path, &$query ): bool {
			$params = self::matches( $rule, $path, $query );
			if ( null === $params ) {
				return false;
			}
			$added = self::filled( $rule['to']['query'] ?? array(), $params );
			if ( array() === array_intersect( array_keys( $params ), $rule['to']['uses'] ) ) {
				$added += $params;
			}
			$path  = self::ascii( explode( '#', self::build( $rule['to']['path'], $params ), 2 )[0] );
			$query = array_replace( $query, $added );
			return true;
		};
		foreach ( $rules['beforeFiles'] ?? array() as $rule ) {
			$rewrite( $rule );
		}
		if ( $router->has( $path, false ) ) {
			return array( $path, $query );
		}
		foreach ( array( 'afterFiles', 'fallback' ) as $group ) {
			foreach ( $rules[ $group ] ?? array() as $rule ) {
				if ( $rewrite( $rule ) && $router->has( $path ) ) {
					return array( $path, $query );
				}
			}
			if ( $router->has( $path ) ) {
				break;
			}
		}
		return array( $path, $query );
	}

	/**
	 * Whether the web server must leave a public file to PHP: a rule changes what its address answers.
	 * Conditions count as met, since only a request can tell.
	 */
	public static function touches( Schema $schema, string $path ): bool {
		$path = self::ascii( implode( '/', array_map( rawurlencode( ... ), explode( '/', $path ) ) ) );
		$page = 1 === preg_match( '/\.(html?|pdf|svg|xml)$/i', $path );
		foreach ( $schema->requests() as $kind => $rules ) {
			// The file wins over these.
			if ( 'afterFiles' === $kind || 'fallback' === $kind ) {
				continue;
			}
			foreach ( $rules as $rule ) {
				$only = 'headers' === $kind && ! $page && array() === array_filter( $rule['set'], static fn ( array $header ): bool => ! in_array( strtolower( $header[0] ), self::FOR_PAGES, true ) );
				if ( ! $only && null !== self::values( $rule, $path ) ) {
					return true;
				}
			}
		}
		return false;
	}

	// ------------------------------------------------------------------ matching

	/**
	 * The values a rule takes from the request, or null when it isn't about it.
	 *
	 * @param array<string, string|list<string>> $query
	 * @return ?array<string, string|list<string>>
	 */
	private static function matches( array $rule, string $path, array $query ): ?array {
		$params = self::values( $rule, $path );
		if ( null === $params ) {
			return null;
		}
		foreach ( array( 'has', 'missing' ) as $kind ) {
			foreach ( $rule[ $kind ] ?? array() as [$type, $key, $value] ) {
				if ( ! self::$plain && ( 'header' === $type || 'cookie' === $type ) ) {
					// Whatever the answer, another visitor's could differ.
					Cache::ask();
				}
				$found = self::condition( $type, $key, $value, $query );
				if ( ( null !== $found ) !== ( 'has' === $kind ) ) {
					return null;
				}
				$params = array_replace( $params, $found ?? array() );
			}
		}
		return $params;
	}

	/** @return ?array<string, string|list<string>> the values in the path, or null when the pattern doesn't fit */
	private static function values( array $rule, string $path ): ?array {
		// `/%61dmin` is `/admin` to WordPress, so it is to a rule.
		$spellings = array_unique( array( $path, self::plain( $path ) ) );
		if ( isset( $rule['path'] ) ) {
			return in_array( $rule['path'], array_map( strtolower( ... ), $spellings ), true ) ? array() : null;
		}
		$regex = new RegExp( $rule['regex'], 'i' );
		foreach ( $spellings as $spelling ) {
			$match = $regex->matchAt( $spelling, 0 );
			if ( null === $match ) {
				continue;
			}
			$params = array();
			foreach ( $rule['groups'] as $i => [$name, $between] ) {
				$value = $match[2][ $i ] ?? null;
				if ( null !== $name && null !== $value ) {
					$params[ $name ] = null === $between ? $value : ( '' === $between ? mb_str_split( $value ) : explode( $between, $value ) );
				}
			}
			return $params;
		}
		return null;
	}

	/** One `has` or `missing` condition: the values it gives, or null when the request doesn't meet it. */
	private static function condition( string $type, string $key, ?string $value, array $query ): ?array {
		$found = match ( $type ) {
			'header' => self::$plain ? null : Facade::headers()[ $key ] ?? null,
			'cookie' => self::$plain ? null : self::cookies()[ $key ] ?? null,
			'query' => $query[ $key ] ?? null,
			default => strtolower( explode( ':', (string) ( $_SERVER['HTTP_HOST'] ?? '' ), 2 )[0] ), // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- Compared only.
		};
		if ( null === $found || '' === $found ) {
			return null;
		}
		if ( null === $value ) {
			return array( (string) preg_replace( '/[^A-Za-z]/', '', $key ) => $found );
		}
		$last  = is_array( $found ) ? (string) end( $found ) : $found;
		$match = ( new RegExp( '^' . $value . '$' ) )->matchAt( mb_scrub( $last, 'UTF-8' ), 0 );
		if ( null === $match ) {
			return null;
		}
		$named = array_filter( $match[3], is_string( ... ) );
		return array() === $match[3] && 'host' === $type ? array( 'host' => $last ) : $named;
	}

	/** @return array<string, string> the request's cookies. PHP changes some of their names in `$_COOKIE`. */
	public static function cookies(): array {
		$out = array();
		foreach ( explode( ';', (string) ( $_SERVER['HTTP_COOKIE'] ?? '' ) ) as $part ) { // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- Compared only.
			[$name, $value] = array_pad( explode( '=', $part, 2 ), 2, null );
			$name           = trim( $name );
			if ( null === $value || '' === $name || isset( $out[ $name ] ) ) {
				continue;
			}
			$value        = trim( $value );
			$value        = strlen( $value ) > 1 && str_starts_with( $value, '"' ) ? substr( $value, 1, -1 ) : $value;
			$decoded      = 1 === preg_match( '/%(?![0-9A-Fa-f]{2})/', $value ) ? $value : rawurldecode( $value );
			$out[ $name ] = mb_check_encoding( $decoded, 'UTF-8' ) ? $decoded : mb_scrub( $value, 'UTF-8' );
		}
		return $out;
	}

	/** @return array<string, string|list<string>> a list for a name given more than once */
	private static function query( string $text ): array {
		$out = array();
		foreach ( QueryString::parse( $text ) as [$name, $value] ) {
			$out[ $name ] = array_key_exists( $name, $out ) ? array( ...(array) $out[ $name ], $value ) : $value;
		}
		return $out;
	}

	/** A path with every byte that isn't printable ASCII percent-encoded, as browsers send it. */
	private static function ascii( string $path ): string {
		return (string) preg_replace_callback( '/[^\x21-\x7E]/', static fn ( array $m ): string => rawurlencode( $m[0] ), $path );
	}

	/** A path without escapes of characters that need none. */
	private static function plain( string $path ): string {
		return (string) preg_replace_callback( '/%(?:4[1-9A-F]|5[0-9A]|6[1-9A-F]|7[0-9AE]|3[0-9]|2[DE]|5F)/i', static fn ( array $m ): string => rawurldecode( $m[0] ), $path );
	}

	// ------------------------------------------------------------------ building

	/** A destination's path or host with its values. */
	private static function build( array $tokens, array $params, bool $encode = false ): string {
		$out = '';
		foreach ( $tokens as $token ) {
			if ( is_string( $token ) ) {
				$out .= $token;
				continue;
			}
			[$name, $prefix, $suffix, $modifier] = $token;
			foreach ( (array) ( $params[ $name ] ?? array() ) as $value ) {
				$out .= $prefix . ( $encode ? self::encode( $value ) : $value ) . $suffix;
			}
			if ( ! isset( $params[ $name ] ) && '' !== $name && ! in_array( $modifier, array( '?', '*' ), true ) ) {
				throw new \RuntimeException( "A rule's destination needs :$name, and this address has none" );
			}
		}
		return $out;
	}

	/** Text with `:name` replaced. A name the rule has no value for stays as written. */
	private static function fill( string $text, array $params ): string {
		if ( array() === $params || ! str_contains( $text, ':' ) ) {
			return $text;
		}
		// A `/` before the name goes with each value of one that repeats, also at the start of the text.
		return substr(
			(string) preg_replace_callback(
				'~([./]?):(\w+)([*+?]?)~',
				static fn ( array $m ): string => isset( $params[ $m[2] ] ) ? $m[1] . implode( '' === $m[1] ? '/' : $m[1], (array) $params[ $m[2] ] ) : $m[0],
				'/' . $text
			),
			1
		);
	}

	/** @return array<string, string|list<string>> */
	private static function filled( array $pairs, array $params ): array {
		$out = array();
		foreach ( $pairs as [$name, $value] ) {
			$value        = self::fill( $value, $params );
			$out[ $name ] = array_key_exists( $name, $out ) ? array( ...(array) $out[ $name ], $value ) : $value;
		}
		return $out;
	}

	/** Where a redirect goes: its own query names win over the visitor's. */
	private static function address( array $to, array $params, array $query ): string {
		[$path, $hash] = array_pad( explode( '#', self::build( $to['path'], $params ), 2 ), 2, '' );
		$path          = (string) preg_replace( '#/{2,}#', '/', strtr( $path, '\\', '/' ) );
		$origin        = '';
		if ( isset( $to['host'] ) ) {
			$origin = $to['scheme'] . '://' . self::build( $to['host'], $params, true ) . ( isset( $to['port'] ) ? ':' . $to['port'] : '' );
		}
		// Next.js leaves what the rule itself says as it is written.
		$sent  = array_merge( array_map( strval( ... ), array_keys( $query ) ), ...array_map( static fn ( $value ): array => (array) $value, array_values( $query ) ) );
		$write = static fn ( string $part ): string => in_array( $part, $sent, true ) ? self::encode( $part ) : str_replace( '#', '%23', $part );
		$pairs = array();
		foreach ( array_replace( $query, self::filled( $to['query'] ?? array(), $params ) ) as $name => $values ) {
			foreach ( (array) $values as $value ) {
				$pairs[] = $write( (string) $name ) . '=' . $write( $value );
			}
		}
		return $origin . str_replace( '?', '%3F', $path ) . ( array() === $pairs ? '' : '?' . implode( '&', $pairs ) ) . ( '' === $hash ? '' : '#' . $hash );
	}

	/** `encodeURIComponent` */
	private static function encode( string $text ): string {
		return strtr(
			rawurlencode( $text ),
			array(
				'%21' => '!',
				'%27' => "'",
				'%28' => '(',
				'%29' => ')',
				'%2A' => '*',
			)
		);
	}

	// ------------------------------------------------------------------ answering

	private static function redirect( int $status, string $location ): never {
		$location = self::ascii( $location );
		if ( function_exists( 'batcache_cancel' ) ) {
			batcache_cancel(); // It keeps a redirect without its headers.
		}
		status_header( $status );
		header( 'Location: ' . $location );
		if ( 308 === $status ) {
			header( 'Refresh: 0;url=' . $location );
		}
		header( 'Content-Type: text/plain; charset=utf-8' );
		if ( 'HEAD' !== ( $_SERVER['REQUEST_METHOD'] ?? 'GET' ) ) {
			echo $location; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Plain text.
		}
		exit;
	}

	/** Makes the rest of WordPress see another address, as if the visitor had asked for it. */
	private static function become( string $path, array $query ): void {
		$pairs = array();
		foreach ( $query as $name => $values ) {
			foreach ( (array) $values as $value ) {
				$pairs[] = self::encode( (string) $name ) . '=' . self::encode( $value );
			}
		}
		$text                    = implode( '&', $pairs );
		$_SERVER['REQUEST_URI']  = $path . ( '' === $text ? '' : '?' . $text );
		$_SERVER['QUERY_STRING'] = $text;
		unset( $_SERVER['PATH_INFO'] );
		$gone = $_GET; // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Replaced, not read.
		parse_str( $text, $_GET ); // WordPress adds its slashes to these after plugins load.
		$_REQUEST = array_replace( array_diff_key( $_REQUEST, $gone ), $_GET, $_POST ); // phpcs:ignore WordPress.Security.NonceVerification -- As PHP fills it.
	}

	private static function set( string $name, string $value ): void {
		$value = trim( (string) preg_replace( '/[\r\n\0]+/', ' ', $value ) );
		if ( 1 !== preg_match( '/\A[!#$%&\'*+.^_`|~0-9A-Za-z-]+\z/', $name ) ) {
			return;
		}
		if ( 'set-cookie' === strtolower( $name ) ) {
			header( "$name: $value", false );
			return;
		}
		if ( 'cache-control' === strtolower( $name ) && Cache::refuses( $value ) ) {
			Cache::ask();
		}
		self::$headers[ strtolower( $name ) ] = "$name: $value";
	}

	/** A rule's header wins over the one an answer sets, so they are sent once more as the answer leaves. */
	private static function send(): void {
		if ( array() === self::$headers ) {
			return;
		}
		$write = static function ( bool $last ): void {
			foreach ( self::$headers as $name => $line ) {
				if ( 'cache-control' === $name ) {
					$sent = implode( ', ', preg_grep( '/^cache-control:/i', headers_list() ) );
					// A rule never makes an answer public that has to stay private.
					if ( ! $last || ( Cache::refuses( substr( $sent, strlen( 'cache-control:' ) ) ) && ! Cache::refuses( substr( $line, strlen( 'cache-control:' ) ) ) ) ) {
						continue;
					}
				}
				header( $line );
			}
		};
		$write( false );
		header_register_callback( static fn () => $write( true ) );
	}
}
