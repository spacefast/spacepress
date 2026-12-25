<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\App;
use SpacePress\FetchHeaders;
use SpacePress\FetchResponse;
use SpacePress\JsArray;
use SpacePress\JsJobs;
use SpacePress\JsObject;
use SpacePress\JsUndefined;
use SpacePress\QueryString;
use SpacePress\RegExp;
use SpacePress\Render\Cache;
use SpacePress\Render\Prebuilt;
use SpacePress\Schema;
use SpacePress\Seam;
use SpacePress\Timers;

/**
 * The config's `headers`, `redirects`, `rewrites` and `trailingSlash`, and `app/proxy.ts`, before anything
 * reads the request.
 *
 * The order is Next.js's: one spelling of the address, headers, redirects, the proxy, `beforeFiles`, then pages
 * and files at exactly this address, `afterFiles`, pages with parameters, and `fallback`. A rewrite
 * changes the request itself, so the router, its Markdown copies and prebuilt files all see the page
 * it leads to. src/request_rules.rs compiles the rules.
 *
 * WordPress's own entry points (wp-admin, sign-in, REST, cron) are left alone, as no page is there.
 *
 * A proxy may be where the app checks who may see a page. So nothing shows a page, a copy of it or its
 * name without asking the rules for that page's own address: {@see hides()}.
 */
final class RequestRules {

	/** First path segments that are never the app's: {@see AppRouter::reserved()} has no page there either. */
	private const OWN = array( 'wp-admin', 'wp-json', 'wp-content', 'wp-includes', 'wp-login.php', 'wp-signup.php', 'wp-activate.php', 'wp-cron.php', 'wp-trackback.php', 'wp-comments-post.php', 'wp-mail.php', 'wp-config.php', 'xmlrpc.php', '__sp', '__spacefast', 'identity' );

	/** Headers that only say how a browser treats a page. A picture or a script needs none of them. */
	private const FOR_PAGES = array( 'x-frame-options', 'referrer-policy', 'permissions-policy', 'x-dns-prefetch-control', 'strict-transport-security' );

	private static bool $dots = false;
	/** Without `trailingSlash`, a rule means a page at either spelling of its address: WordPress shows it at the one with a slash. */
	private static bool $either = true;
	/** @var array<string, string> header name in lower case => the line to send */
	private static array $headers = array();

	/** Whether an address that looks like a file's never ends in a slash (`trailingSlash: true`). */
	public static function keeps_dots(): bool {
		return self::$dots;
	}

	public static function run( Plugin $plugin, AppRouter $router ): void {
		$rules        = $plugin->schema->requests();
		self::$dots   = array() !== $rules && $plugin->schema->trailing_slash_set() && $plugin->schema->trailing_slash();
		self::$either = ! $plugin->schema->trailing_slash_set();
		$uri          = $_SERVER['REQUEST_URI'] ?? null; // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- Matched as it was sent.
		if ( array() === $rules || ! is_string( $uri ) || 'cli' === PHP_SAPI || is_admin() || wp_doing_cron()
			|| ! empty( $_GET['rest_route'] ) || ! empty( $_POST['rest_route'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification -- WordPress's REST API answers these.
			return;
		}
		$base          = AppRouter::homePath();
		[$sent, $text] = array_pad( explode( '?', $uri, 2 ), 2, null );
		// Two spellings of one address would let the second one past its rules.
		$clean = (string) preg_replace( '#/{2,}#', '/', '/' . strtr( $sent, '\\', '/' ) );
		if ( $clean !== $sent && '' !== $sent ) {
			self::redirect( 308, $clean . ( null === $text ? '' : '?' . $text ) );
		}
		// The router's own reading of the address, so that no two parts of a request see different pages.
		$path = AppRouter::requestPath();
		if ( '' !== $base ) {
			if ( $path !== $base && ! str_starts_with( $path, $base . '/' ) ) {
				return;
			}
			$path = substr( $path, strlen( $base ) );
		}
		// The web server's own copies of pages. A file has no address there.
		$inner = NginxStatic::unwrapRewrittenPath( $path );
		$path  = $inner ?? $path;
		$path  = self::plain( self::ascii( '' === $path ? '/' : $path ) );
		if ( in_array( strtolower( rawurldecode( explode( '/', ltrim( $path, '/' ), 2 )[0] ) ), self::OWN, true ) ) {
			return;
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
		if ( $plugin->schema->wordpress_urls() && null !== $found && array( $path, $query ) === $found && str_ends_with( $path, '.md' ) && ! $router->has( $path, false ) ) {
			$page  = '/index.md' === $path ? '/' : substr( $path, 0, -3 );
			$found = self::resolve( $rules, $router, $page, $query );
			if ( null !== $found ) {
				$found[0] = $page === $found[0] ? $path : ( '/' === $found[0] ? '/index' : $found[0] ) . '.md';
			}
		}
		if ( array( $path, $query ) !== $found ) {
			// The page at this address isn't what a visitor without cookies gets, so no file may hold it for the others.
			Prebuilt::unrecorded( Prebuilt::RULED );
		}
		if ( null === $found && null === self::$answer ) {
			self::redirect( self::$moved[0], ( str_starts_with( self::$moved[1], '/' ) ? $base : '' ) . self::$moved[1] );
		}
		if ( null !== self::$answer ) {
			self::pass_on( self::$answer );
		}
		self::send();
		if ( null === $found ) {
			self::reply( self::$answer, $base );
		}
		self::$passed = null === $inner ? $found[0] : null;
		if ( array( $path, $query ) !== $found ) {
			self::$original = $uri;
			self::become( $base . $router->canonical( $found[0] ), $found[1] );
			// A write purges the address the page has, and never this one.
			Cache::ask();
		}
	}

	/** @var array{int, string} the redirect resolve() found: its status and address */
	private static array $moved = array( 0, '' );
	/** Whether a signed-out visitor's plain request is being worked out, and not the one being answered. */
	private static bool $plain = false;
	/** Whether another address than this request's is being worked out. */
	private static bool $asking = false;
	/** @var array<string, bool> */
	private static array $hides = array();

	/** What the proxy last answered, when it ran. @var ?array{status: ?int, headers: list<array{string, string}>, body: string, rewrite: ?string, request: ?array<string, string>, cookies: ?array<string, string>} */
	private static ?array $answer = null;
	/** The path below the home URL that the rules let this request through to. */
	private static ?string $passed = null;
	/** The address as it was sent, when a rule leads somewhere else. */
	private static ?string $original = null;

	/**
	 * Whether the rules send someone who asks for a page's address somewhere else, so nothing may list the
	 * page or show a copy of it. By default for a signed-out visitor with no cookies, since a list or a copy
	 * is the same for everyone. Without `$plain`, for the visitor of this request, with the address's query.
	 */
	public static function hides( Plugin $plugin, AppRouter $router, string $path, bool $plain = true, string $query = '' ): bool {
		$rules = $plugin->schema->requests();
		if ( array() === $rules ) {
			return false;
		}
		$key = ( $plain ? '' : ' ' ) . $path . '?' . $query;
		if ( ! isset( self::$hides[ $key ] ) ) {
			$before = array( self::$plain, self::$moved, self::$answer, self::$seen, self::$asking );
			$asked  = array( self::plain( self::ascii( '/' === $path ? '/' : AppRouter::address( $path ) ) ), self::query( $query ) );
			try {
				self::$plain         = $plain;
				self::$asking        = true;
				self::$seen          = null;
				self::$hides[ $key ] = self::resolve( $rules, $router, ...$asked ) !== $asked;
			} finally {
				[self::$plain, self::$moved, self::$answer, self::$seen, self::$asking] = $before;
			}
		}
		return self::$hides[ $key ];
	}

	/**
	 * Renders a page for something other than a request for its address, with the `headers()` and
	 * `cookies()` the proxy would pass on there: for `$plain`, those of a visitor who sends none, as what
	 * is made is the same for everyone.
	 */
	public static function within( Plugin $plugin, AppRouter $router, string $path, bool $plain, \Closure $render, string $query = '' ): mixed {
		$rules = $plugin->schema->requests();
		if ( array() === $rules && ! $plain ) {
			return $render();
		}
		$before = array( self::$plain, self::$moved, self::$answer, self::$seen, self::$asking );
		try {
			self::$plain  = $plain;
			self::$asking = true;
			self::$seen   = null;
			self::$answer = null;
			self::resolve( $rules, $router, self::plain( self::ascii( '/' === $path ? '/' : AppRouter::address( $path ) ) ), self::query( $query ) );
			if ( null !== self::$answer ) {
				self::pass_on( self::$answer );
			}
			return $render();
		} finally {
			[self::$plain, self::$moved, self::$answer, self::$seen, self::$asking] = $before;
		}
	}

	/** Whether the proxy runs for a page's address, whatever it then decides. */
	public static function proxied( Schema $schema, string $path ): bool {
		$proxy = $schema->requests()['proxy'] ?? null;
		return null !== $proxy && self::fits( $proxy, self::plain( self::ascii( $path ) ), null );
	}

	/** The path the rules let this request through to, or null when they didn't run for it, as for REST. */
	public static function passed(): ?string {
		return self::$passed;
	}

	/** The address this request now has, for a caller that still holds the one it came with. */
	public static function rewritten( string $uri ): string {
		return self::$original === $uri ? (string) $_SERVER['REQUEST_URI'] : $uri; // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- Built by become().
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
				self::$moved  = array( $rule['status'], self::address( $rule['to'], $params, $query ) );
				self::$answer = null;
				return null;
			}
		}
		if ( isset( $rules['proxy'] ) && self::fits( $rules['proxy'], $path, $query ) ) {
			self::$answer = self::proxy( $rules['proxy']['run'], $path, $query );
			if ( null !== self::$answer['status'] ) {
				return null;
			}
			if ( null !== self::$answer['rewrite'] ) {
				[$path, $more] = array_pad( explode( '?', explode( '#', self::$answer['rewrite'], 2 )[0], 2 ), 2, '' );
				$path          = self::plain( self::ascii( $path ) );
				$query         = self::query( $more );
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
			if ( 'proxy' === $kind ) {
				if ( self::fits( $rules, $path, null ) ) {
					return true;
				}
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
				if ( ! self::$plain && ( 'header' === $type || 'cookie' === $type || ( 'query' === $type && Cache::tracks( $key ) ) ) ) {
					// Whatever the answer, another visitor's could differ, and a cache may take both for one address.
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
		$spellings = array( $path, self::plain( $path ) );
		if ( self::$either && '/' !== $path ) {
			$spellings[] = rtrim( $spellings[1], '/' );
		}
		// `/a%2Bb.pdf` and `/a+b.pdf` are one file.
		$spellings[] = (string) preg_replace_callback( '/%(?:2[14678ABC]|3[ABD]|40)/i', static fn ( array $m ): string => rawurldecode( $m[0] ), $spellings[1] );
		$spellings   = array_unique( $spellings );
		if ( isset( $rule['path'] ) ) {
			return in_array( $rule['path'], array_map( strtolower( ... ), $spellings ), true ) ? array() : null;
		}
		$regex = self::regex( $rule['regex'], 'i' );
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

	/** @var array<string, RegExp> */
	private static array $compiled = array();

	private static function regex( string $source, string $flags = '' ): RegExp {
		return self::$compiled[ $flags . '/' . $source ] ??= new RegExp( $source, $flags );
	}

	/** One `has` or `missing` condition: the values it gives, or null when the request doesn't meet it. */
	private static function condition( string $type, string $key, ?string $value, array $query ): ?array {
		$found = match ( $type ) {
			'header' => self::$plain ? null : Facade::headers()[ $key ] ?? null,
			'cookie' => self::$plain ? null : self::cookies( Facade::headers()['cookie'] ?? '' )[ $key ] ?? null,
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
		$match = self::regex( '^' . $value . '$' )->matchAt( mb_scrub( $last, 'UTF-8' ), 0 );
		if ( null === $match ) {
			return null;
		}
		$named = array_filter( $match[3], is_string( ... ) );
		return array() === $match[3] && 'host' === $type ? array( 'host' => $last ) : $named;
	}

	/**
	 * The cookies in a header for a rule's conditions: the first one of a name, as in Next.js. PHP changes some of
	 * the names in `$_COOKIE`.
	 *
	 * @return array<string, string>
	 */
	private static function cookies( string $header ): array {
		$out = array();
		foreach ( explode( ';', $header ) as $part ) {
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

	/**
	 * The cookies in a header for the app: the last one of a name. files/next-proxy.js reads them the same way, so a
	 * page can't see another value than the one its proxy checked.
	 *
	 * @return array<string, string>
	 */
	private static function own_cookies( string $header ): array {
		$out = array();
		foreach ( (array) preg_split( '/; */', $header ) as $pair ) {
			if ( '' === $pair ) {
				continue;
			}
			[$name, $value] = array_pad( explode( '=', (string) $pair, 2 ), 2, 'true' );
			$decoded        = rawurldecode( $value );
			if ( 1 !== preg_match( '/%(?![0-9A-Fa-f]{2})/', $value ) && mb_check_encoding( $decoded, 'UTF-8' ) ) {
				$out[ $name ] = $decoded;
			}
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

	// ------------------------------------------------------------------ the proxy

	/** Whether the proxy's `matcher` fits. Without a query, its conditions count as met. */
	private static function fits( array $proxy, string $path, ?array $query ): bool {
		if ( null === $proxy['matcher'] ) {
			return true;
		}
		$plain = rawurldecode( $path );
		foreach ( $proxy['matcher'] as $rule ) {
			$regex = self::regex( $rule['regex'] );
			if ( null === $regex->matchAt( $path, 0 ) && ( ! mb_check_encoding( $plain, 'UTF-8' ) || null === $regex->matchAt( $plain, 0 ) ) ) {
				continue;
			}
			if ( null === $query || null !== self::matches( array( 'path' => strtolower( $path ) ) + $rule, $path, $query ) ) {
				return true;
			}
		}
		return false;
	}

	/**
	 * Runs `app/proxy.ts` for an address. An error in it answers 500, as nothing it protects may show then.
	 *
	 * @return array{status: ?int, headers: list<array{string, string}>, body: string, rewrite: ?string, request: ?array<string, string>, cookies: ?array<string, string>}
	 */
	private static function proxy( string $run, string $path, array $query ): array {
		if ( ! self::$plain ) {
			// It may answer the next visitor otherwise.
			Cache::ask();
		}
		$headers = self::given( self::$plain ? self::plain_headers() : Facade::headers() );
		$text    = self::text( $query );
		$method  = self::$asking ? 'GET' : strtoupper( (string) ( $_SERVER['REQUEST_METHOD'] ?? 'GET' ) ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- Compared only.
		$body    = in_array( $method, array( 'GET', 'HEAD' ), true ) ? '' : (string) file_get_contents( 'php://input' );
		$request = new JsObject(
			array(
				'method'  => $method,
				'url'     => RouteRequest::url( (string) ( $headers['host'] ?? '' ), $path . ( '' === $text ? '' : '?' . $text ) ),
				'path'    => $path,
				'params'  => new JsObject( array() ),
				'query'   => QueryString::toJs( QueryString::parse( RouteRequest::query( $text ) ) ),
				'headers' => new JsObject( array_map( static fn ( string $value ): string => mb_scrub( $value, 'UTF-8' ), $headers ) ),
				'body'    => $body,
			)
		);
		try {
			Plugin::required()->app();
			App::ensureFunction( $run );
			$fn = '\\SpacePressApp\\' . $run;
			return self::result( Timers::run( static fn (): mixed => JsJobs::run( static fn (): mixed => $fn( $request ), array() ) ), $headers['host'] ?? '' );
		} catch ( \Throwable $error ) {
			error_log( 'SpacePress app/proxy.ts failed: ' . $error::class . ': ' . $error->getMessage() ); // phpcs:ignore WordPress.PHP.DevelopmentFunctions.error_log_error_log -- An operator reads why the site answers 500.
			return array(
				'status'  => 500,
				'headers' => array( array( 'content-type', 'text/plain' ) ),
				'body'    => 'Internal Server Error',
				'rewrite' => null,
				'request' => null,
				'cookies' => null,
			);
		}
	}

	/** What the proxy returned, checked. */
	private static function result( mixed $value, string $host ): array {
		$out = array(
			'status'  => null,
			'headers' => array(),
			'body'    => '',
			'rewrite' => null,
			'request' => null,
			'cookies' => null,
		);
		if ( null === $value || JsUndefined::Value === $value ) {
			return $out;
		}
		$given = $value instanceof FetchResponse ? $value->to_route_array() : Seam::container( $value );
		if ( $value instanceof FetchResponse ) {
			$cookies = $value->headers->get_set_cookie()->a;
			unset( $given['headers']['set-cookie'] );
			$given['headers'] = array( ...array_map( null, array_map( strval( ... ), array_keys( $given['headers'] ) ), array_values( $given['headers'] ) ), ...array_map( static fn ( string $cookie ): array => array( 'set-cookie', $cookie ), $cookies ) );
		}
		$given = array_filter( is_array( $given ) ? $given : throw new \UnexpectedValueException( 'it returned neither a Response nor an object' ), static fn ( mixed $part ): bool => null !== $part && JsUndefined::Value !== $part );
		if ( isset( $given['status'] ) ) {
			$status = $given['status'];
			if ( ! is_numeric( $status ) || $status < 200 || $status > 599 ) {
				throw new \UnexpectedValueException( 'it returned an invalid status' );
			}
			$out['status'] = (int) $status;
		}
		$pairs = $given['headers'] ?? array();
		$pairs = $pairs instanceof JsArray ? array_map( static fn ( mixed $pair ): array => Seam::container( $pair ), $pairs->a ) : Seam::container( $pairs );
		if ( ! array_is_list( $pairs ) ) {
			$pairs = array_map( null, array_map( strval( ... ), array_keys( $pairs ) ), array_values( $pairs ) );
		}
		foreach ( $pairs as [$name, $line] ) {
			if ( in_array( strtolower( $name ), array( 'content-length', 'content-encoding', 'transfer-encoding', 'connection', 'keep-alive', 'keepalive', 'accept-encoding', 'expect' ), true ) ) {
				continue; // They describe the bytes the web server sends.
			}
			if ( ! is_string( $line ) || 1 !== preg_match( '/\A[!#$%&\'*+.^_`|~0-9A-Za-z-]+\z/', $name ) || 1 === preg_match( '/[\r\n\0]/', $line ) ) {
				throw new \UnexpectedValueException( 'it returned an invalid header' );
			}
			$out['headers'][] = array( strtolower( $name ), $line );
		}
		$out['body'] = (string) ( $given['body'] ?? '' );
		if ( isset( $given['rewrite'] ) ) {
			$out['rewrite'] = self::own( (string) $given['rewrite'], $host );
			if ( ! str_starts_with( $out['rewrite'], '/' ) ) {
				throw new \UnexpectedValueException( 'it rewrites to another site' );
			}
		}
		if ( isset( $given['requestHeaders'] ) ) {
			$out['request'] = array_change_key_case( array_map( strval( ... ), Seam::container( $given['requestHeaders'] ) ), CASE_LOWER );
		}
		if ( isset( $given['requestCookies'] ) ) {
			$out['cookies'] = array_map( strval( ... ), Seam::container( $given['requestCookies'] ) );
		}
		return $out;
	}

	/** An address on this site as a path, and any other as it is. `//b.test` and `/\b.test` are other sites. */
	private static function own( string $url, string $host ): string {
		if ( 1 === preg_match( '#\Ahttps?://([^/?\#\\\\]*)(.*)\z#is', $url, $match ) && self::hostname( $match[1] ) === self::hostname( $host ) ) {
			$url = '/' . ltrim( strtr( $match[2], '\\', '/' ), '/' );
		}
		return $url;
	}

	private static function hostname( string $host ): string {
		$name = strtolower( rtrim( (string) preg_replace( '/:\d+\z/', '', $host ), '.' ) );
		// Next.js calls this machine by one name.
		return 1 === preg_match( '/\A(?:127(?:\.\d{1,3}){3}|\[::1\])\z/', $name ) ? 'localhost' : $name;
	}

	/** What a visitor with no cookies sends. */
	private static function plain_headers(): array {
		return array(
			'accept' => 'text/html',
			'host'   => (string) wp_parse_url( home_url( '/' ), PHP_URL_HOST ),
		);
	}

	/** Gives the rest of the request what the proxy changed. */
	private static function pass_on( array $answer ): void {
		$headers = $answer['request'] ?? self::given( self::$plain ? self::plain_headers() : Facade::headers() );
		$made    = array();
		foreach ( $answer['headers'] as [$name, $line] ) {
			if ( 'set-cookie' === $name ) {
				$made = array_replace( $made, self::own_cookies( explode( ';', $line, 2 )[0] ) );
			} elseif ( null === $answer['status'] ) {
				// As in Next.js, a page reads the headers its proxy answers with.
				$headers[ $name ] = $line;
			}
			if ( ! self::$asking ) {
				self::set( $name, $line );
			}
		}
		// Next.js reads a cookie its proxy emptied or deleted as one without a value.
		$made       = null === $answer['cookies'] ? $made : array_map( static fn ( string $value ): ?string => '' === $value ? null : $value, $answer['cookies'] );
		self::$seen = array( $headers, array_replace( self::own_cookies( $headers['cookie'] ?? '' ), $made ) );
	}

	/** Sends the proxy's own answer. */
	private static function reply( array $answer, string $base ): never {
		$status   = $answer['status'];
		$location = null;
		foreach ( $answer['headers'] as [$name, $line] ) {
			$location = 'location' === $name ? $line : $location;
		}
		if ( null !== $location && in_array( $status, array( 301, 302, 303, 307, 308 ), true ) ) {
			$to = self::own( $location, (string) ( $_SERVER['HTTP_HOST'] ?? '' ) ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- Compared only.
			// The app writes its addresses without the folder WordPress is in.
			self::$headers = array_diff_key( self::$headers, array( 'location' => true ) );
			self::redirect( $status, ( str_starts_with( $to, '/' ) && ! str_starts_with( $to, '//' ) && '' !== $base && ! str_starts_with( $to, $base . '/' ) ? $base : '' ) . $to );
		}
		status_header( $status );
		header( 'Cache-Control: ' . Cache::PRIVATE );
		if ( ! isset( self::$headers['content-type'] ) ) {
			self::untyped();
		}
		ini_set( 'default_charset', '' ); // phpcs:ignore WordPress.PHP.IniSet.Risky -- PHP would add a charset to the type the app chose.
		if ( 'HEAD' !== ( $_SERVER['REQUEST_METHOD'] ?? 'GET' ) ) {
			echo $answer['body']; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- The app's own answer.
		}
		exit;
	}

	// ------------------------------------------------------------------ what the app reads

	/** The headers and cookies the app reads, when the proxy has run. @var ?array{array<string, string>, array<string, ?string>} */
	private static ?array $seen = null;

	/** Headers of Next.js's own router, which neither a proxy nor `headers()` sees there. A check can't go by them. */
	private const ROUTER_HEADERS = array( 'rsc', 'next-router-state-tree', 'next-router-prefetch', 'next-hmr-refresh', 'next-router-segment-prefetch' );

	/**
	 * What Next.js gives a proxy and `headers()`: without its router's names, and with where the request came from
	 * when no server in front of it has said so.
	 *
	 * @param array<string, string> $headers
	 * @return array<string, string>
	 */
	private static function given( array $headers ): array {
		$headers = array_diff_key( $headers, array_flip( self::ROUTER_HEADERS ) );
		if ( self::$plain ) {
			return $headers;
		}
		$host = (string) ( $headers['host'] ?? '' );
		return $headers + array(
			'x-forwarded-host'  => $host,
			'x-forwarded-port'  => (string) ( wp_parse_url( 'http://' . $host, PHP_URL_PORT ) ?? ( is_ssl() ? 443 : 80 ) ),
			'x-forwarded-proto' => is_ssl() ? 'https' : 'http',
			'x-forwarded-for'   => (string) ( $_SERVER['REMOTE_ADDR'] ?? '' ), // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- Set by the web server.
		);
	}

	/** The request's headers as the app reads them. @return array<string, string> */
	public static function seen(): array {
		return self::$seen[0] ?? ( self::$plain ? self::plain_headers() : Facade::headers() );
	}

	/** `headers()` in compiled code. */
	public static function headers_seen(): FetchHeaders {
		self::read( 'headers' );
		return FetchHeaders::received( array_map( static fn ( string $value ): string => mb_scrub( $value, 'UTF-8' ), self::given( self::seen() ) ) );
	}

	/** `cookies()` in compiled code. */
	public static function cookies_seen(): JsObject {
		self::read( 'cookies' );
		$all    = self::$seen[1] ?? self::own_cookies( self::seen()['cookie'] ?? '' );
		$cookie = static fn ( string $name, ?string $value ): JsObject => new JsObject(
			array(
				'name'  => $name,
				'value' => $value ?? JsUndefined::Value,
			)
		);
		return new JsObject(
			array(
				'get'    => static fn ( mixed $name ): mixed => self::is_key( $name, $all ) ? $cookie( (string) $name, $all[ $name ] ) : JsUndefined::Value,
				'getAll' => static fn (): JsArray => new JsArray( array_map( $cookie, array_map( strval( ... ), array_keys( $all ) ), array_values( $all ) ) ),
				'has'    => static fn ( mixed $name ): bool => self::is_key( $name, $all ),
			)
		);
	}

	private static function is_key( mixed $name, array $all ): bool {
		return ( is_string( $name ) || is_int( $name ) ) && array_key_exists( $name, $all );
	}

	/** One visitor's headers or cookies are in what is made now: it is theirs alone, and no file for everyone. */
	private static function read( string $call ): void {
		if ( ! self::$plain ) {
			Prebuilt::viewerCall( $call );
			Cache::ask();
		}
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
		if ( Cache::asked() ) {
			header( 'Cache-Control: ' . Cache::PRIVATE ); // A cache may keep a 301 or 308 that says nothing.
		}
		header( 'Location: ' . $location );
		if ( 308 === $status ) {
			header( 'Refresh: 0;url=' . $location );
		}
		self::untyped();
		if ( 'HEAD' !== ( $_SERVER['REQUEST_METHOD'] ?? 'GET' ) ) {
			echo $location; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Plain text.
		}
		exit;
	}

	/** Sends no Content-Type, as Next.js does for an answer that names none. PHP adds one otherwise. */
	private static function untyped(): void {
		ini_set( 'default_mimetype', '' ); // phpcs:ignore WordPress.PHP.IniSet.Risky -- Only for this answer.
		header_remove( 'Content-Type' );
	}

	private static function text( array $query ): string {
		$pairs = array();
		foreach ( $query as $name => $values ) {
			foreach ( (array) $values as $value ) {
				$pairs[] = self::encode( (string) $name ) . '=' . self::encode( $value );
			}
		}
		return implode( '&', $pairs );
	}

	/** Makes the rest of WordPress see another address, as if the visitor had asked for it. */
	private static function become( string $path, array $query ): void {
		$text                    = self::text( $query );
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
			$status = http_response_code();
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
			// PHP makes any answer with a Location a 302, and the proxy's own status counts.
			if ( isset( self::$headers['location'] ) && is_int( $status ) ) {
				http_response_code( $status );
			}
		};
		$write( false );
		header_register_callback( static fn () => $write( true ) );
	}
}
