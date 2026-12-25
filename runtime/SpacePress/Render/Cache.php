<?php

declare(strict_types=1);

namespace SpacePress\Render;

use SpacePress\Extensions;
use SpacePress\SystemTables;
use SpacePress\Wp\CompositeStore;
use SpacePress\Wp\LockBusy;
use SpacePress\Wp\Plugin;

use function SpacePress\db;

/**
 * Cache policy and URL purges for `sp/app/` pages (docs/spec/rendering.md §6.1, §6.2).
 *
 * Policy, per response, from what the render was:
 * - an anonymous visitor's 200 render of a page no layout guards, to a request with no viewer cookie
 *   ({@see viewerCookie()}), is **cacheable**:
 *   `Cache-Control: public, max-age=0, s-maxage=<window>, must-revalidate` and
 *   `A8C-Edge-Cache: cache`, so Batcache and the edge (WP Cloud's included) keep it for everyone (a
 *   twin is always rendered as an anonymous visitor too). `s-maxage` comes after `max-age`: Batcache
 *   reads the last `max-age` in the header as its own window;
 * - anything else (a signed-in viewer, a viewer cookie, a guarded section, an error, a 404, a
 *   response that sets a cookie or whose code asked for no caching, {@see asked()}) is
 *   `private, no-store` with `A8C-Edge-Cache: no-cache`, and calls `batcache_cancel()` where
 *   Batcache runs ({@see send()}).
 *
 * Purges: each cacheable render records the rows it read in `sp__app_reads` (kind, id or `*`
 * for a listing, URL path with its query), under the address WordPress serves the page at
 * (`user_trailingslashit`), whichever spelling the visitor typed. A global it read is recorded as
 * the kind `global:<name>` with `*`. On a write to a kind, the URLs that read that row, and every
 * URL that listed the kind, join the write's other purges (`Wp\Purges::recorded`): one
 * `sp_purge_urls` call after the commit, with their `.md` twins; a write to a global announces the
 * URLs that read it ({@see globalWritten()}).
 * Nothing is recorded or announced when no host listens (`has_action('sp_purge_urls')`); the
 * runtime listens itself where Batcache, the VIP edge cache or Jetpack Boost runs (`Wp\PageCaches`).
 *
 * Query strings ({@see shareable()}, {@see record()}): a URL is shared only when every parameter
 * in its query is one the page declares (`export const search`), since a cache keeps each query
 * string as a page of its own and only a recorded URL can be purged. A page's recorded query
 * variants are capped at MAX_VARIANTS; one more is answered privately.
 */
final class Cache {

	/** The edge window for a cacheable page, in seconds; `sp_app_cache_window` changes it. */
	public const WINDOW = 300;
	/** Seconds a page that shows a private file's link may be shared: the link works for `Files::TTL`. */
	private const EXPIRING = 60;
	/** Rows recorded per render; a page that reads more records its kinds as listings. */
	public const MAX_IDS = 500;
	/**
	 * Query variants of one path recorded at a time (`/catalog/?media=nvme`, `?media=ssd`, …). Each
	 * is a URL of its own to purge, with its twin: 20 variants of a listing are 40 of the
	 * `Wp\Purges::PURGE_LIMIT` paths one write may name before it purges the whole host.
	 */
	public const MAX_VARIANTS = 20;
	/** Named locks that admit query variants; a path always takes the same one. */
	private const LOCK_BUCKETS = 16;
	/** The unique index covers the first 191 characters. Longer keys can alias another URL. */
	private const MAX_URL = 191;
	/** Rows per insert when recording reads (at most about 900 bytes each). */
	private const BATCH = 100;

	public static function register(): void {
		$text = 'COLLATE utf8mb4_bin';
		$tail = 'ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin';
		// `item` is the row's id as text, or `*` for "this URL listed the kind".
		SystemTables::register(
			'__sp_app_reads',
			array(
				"CREATE TABLE IF NOT EXISTS `{prefix}sp__app_reads` (`kind` VARCHAR(191) $text NOT NULL, `item` VARCHAR(191) $text NOT NULL, `url` VARCHAR(512) $text NOT NULL, `seenAt` CHAR(24) NOT NULL, PRIMARY KEY (`kind`, `item`, `url`(191)), KEY `url` (`url`(191))) $tail",
			)
		);
		Extensions::onWritten( self::written( ... ) );
	}

	/** A host's page cache listens for purges, or prebuilt pages need to know what changed. */
	private static function listening(): bool {
		return function_exists( 'has_action' ) && ( has_action( 'sp_purge_urls' ) !== false || Prebuilt::active() );
	}

	/**
	 * The `Cache-Control` for a router response, and whether Batcache may keep it.
	 *
	 * @return array{string, bool}
	 */
	public static function policy( int $status, bool $anonymous, bool $guarded, int $window = self::WINDOW ): array {
		// A prerender (Prebuilt) is recorded like a cacheable render, and kept by no shared cache:
		// the file it becomes is the copy that is served.
		if ( 200 === $status && $anonymous && ! $guarded && Prebuilt::prerendering() ) {
			return array( self::PRIVATE, true );
		}
		if ( 200 === $status && $anonymous && ! $guarded ) {
			// WP Cloud edge keys on host+path+query without HTTP method: never share non-GET/HEAD responses.
			if ( ! self::reading() ) {
				return array( self::PRIVATE, false );
			}
			$window = max( 0, (int) apply_filters( 'sp_app_cache_window', $window ) );
			$left   = null === self::$until ? null : max( 1, self::$until - time() );
			$window = min( $window, $left ?? $window );
			// Stale-while-revalidate: enabled by default on WP Cloud edge hosts (where
			// `edge_cache_purge_uris` is active) or via `SP_APP_STALE_WHILE_REVALIDATE`,
			// and overridable (including 0 to disable) via `sp_app_stale_while_revalidate`.
			// Placed BEFORE `s-maxage` so Batcache's greedy `.*max-?age=(\d+)` regex still parses `$window`.
			$swr      = max( 0, (int) apply_filters( 'sp_app_stale_while_revalidate', self::default_swr( $window ), $window ) );
			$swr      = null === $left ? $swr : min( $swr, $left - $window );
			$swr_part = $swr > 0 ? " stale-while-revalidate=$swr," : '';
			return array( "public, max-age=0,{$swr_part} s-maxage=$window, must-revalidate", true );
		}
		return array( self::PRIVATE, false );
	}

	/**
	 * The `Cache-Control` for a shareable 404 response: short edge TTL, never prerendered,
	 * and always paired with `batcache_cancel()` so misses never fill origin Batcache.
	 */
	public static function not_found_policy( bool $anonymous, bool $guarded ): string {
		if ( ! $anonymous || $guarded || Prebuilt::prerendering() ) {
			return self::PRIVATE;
		}
		return self::reading() ? self::NOT_FOUND : self::PRIVATE;
	}

	/** @var ?int when what the page shows is out of date */
	private static ?int $until = null;

	/** What the page shows is out of date at $until: no shared cache may keep this response longer, whatever a filter says. */
	public static function limit( int $until ): void {
		self::$until = min( $until, self::$until ?? $until );
	}

	/**
	 * The page shows a link that works for a few minutes ({@see \SpacePress\Media\Files::present()}). Batcache
	 * may keep it for one of them. The WP Cloud edge may not, as it can serve a copy past its `s-maxage`
	 * (`Wp\PageCaches`), and nor may a prebuilt file. A feed that shows one is not shared at all.
	 */
	public static function expiring(): void {
		self::limit( time() + self::EXPIRING );
		headers_sent() || header( self::EDGE_HEADER . ': no-cache' );
		self::feeding() && self::guard( self::PRIVATE, false );
		Prebuilt::unrecorded( Prebuilt::EXPIRING );
	}

	/** Whether WordPress is printing a feed that shared caches may keep: its open answer has no policy of ours ({@see guard()}). */
	public static function feeding(): bool {
		return null !== self::$answer && null === self::$answer[1];
	}

	public static function limited(): bool {
		return null !== self::$until;
	}

	/** Whether the request is a GET or HEAD, the only methods a shared copy may answer. */
	private static function reading(): bool {
		return in_array( strtoupper( (string) ( $_SERVER['REQUEST_METHOD'] ?? 'GET' ) ), array( 'GET', 'HEAD' ), true );
	}

	/** Default stale-while-revalidate seconds for public cacheable routes. */
	private static function default_swr( int $window ): int {
		if ( $window <= 0 ) {
			return 0;
		}
		if ( defined( 'SP_APP_STALE_WHILE_REVALIDATE' ) ) {
			$const = SP_APP_STALE_WHILE_REVALIDATE;
			if ( false === $const || '' === $const ) {
				return 0;
			}
			if ( is_numeric( $const ) ) {
				return max( 0, (int) $const );
			}
		}
		$env = getenv( 'SP_APP_STALE_WHILE_REVALIDATE' );
		if ( is_string( $env ) && '' !== $env ) {
			if ( in_array( strtolower( trim( $env ) ), array( 'false', 'off', 'no' ), true ) ) {
				return 0;
			}
			if ( is_numeric( $env ) ) {
				return max( 0, (int) $env );
			}
		}
		if ( function_exists( 'has_action' ) && has_action( 'edge_cache_purge_uris' ) !== false ) {
			return min( $window, 60 );
		}
		return 0;
	}

	/**
	 * Sends a router response's `Cache-Control` with the WP Cloud edge's own directive beside it. That
	 * edge stores a PHP response only with `A8C-Edge-Cache: cache` and a positive shared TTL, and
	 * `no-cache` keeps it from storing one whatever else says it may; other hosts ignore the header.
	 * Derived from the `Cache-Control` sent, so the two never disagree.
	 */
	public static function send( string $cacheControl ): void { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		// A response that sets a cookie is this visitor's (Batcache refuses to keep one too), and so is
		// one whose code asked for no caching before this.
		if ( self::asked() || ( str_starts_with( $cacheControl, 'public' ) && null !== self::sent( 'Set-Cookie' ) ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			$cacheControl = self::PRIVATE; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		}
		if ( ! str_starts_with( $cacheControl, 'public' ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			self::withhold( $cacheControl ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			return;
		}
		// Strip stale nocache Expires (for example from WordPress's WP::handle_404() on parameterized routes).
		header_remove( 'Expires' );
		header( 'Cache-Control: ' . $cacheControl ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		header( self::EDGE_HEADER . ': cache' );
	}

	/** @var ?array{0: ?string, 1: ?bool, 2: int|bool, 3: bool, 4: bool} the open answer: its policy, whether it is shared, its status, whether it is whole, whether it is a page printed in full, which gets an ETag */
	private static ?array $answer = null;

	/**
	 * Opens the answer about to be sent: {@see decide()} has the last word on its caches when it leaves,
	 * whatever headers other code sends until then. It stands as private meanwhile, so an answer that
	 * loses its buffer is not shared. Another call can only make an open answer private.
	 *
	 * @param ?string $policy the `Cache-Control` it leaves with, unless code asked for no caching
	 * @param ?bool   $shared whether shared caches may keep it; null leaves the headers alone unless code asked
	 * @param bool    $hold   other code still prints it: held until {@see complete()}. Anything else passes through as it is written.
	 */
	public static function guard( ?string $policy, ?bool $shared, bool $hold = false ): void {
		// Known from here on: decide() may not look anything up.
		self::asked();
		self::personal();
		Prebuilt::prerendering();
		class_exists( \SpacePress\Validator::class );
		if ( headers_sent() || ( null !== self::$answer && false !== $shared ) ) {
			return;
		}
		if ( true === $shared ) {
			header_remove( 'Expires' ); // WordPress's, for an address it has no post for.
		}
		if ( null !== $policy ) {
			self::$core = self::MARKED;
			header( 'Cache-Control: ' . self::$core );
		}
		$open         = null !== self::$answer;
		self::$answer = array( $policy, $shared, http_response_code(), ! $hold, $hold && 'HEAD' !== ( $_SERVER['REQUEST_METHOD'] ?? 'GET' ) );
		$open || ob_start( self::decide( ... ), $hold ? 0 : 1 );
	}

	/** The open answer is whole: one that stops before this is never shared. True when it is to be shared as it stands. */
	public static function complete(): bool {
		if ( null === self::$answer ) {
			return false;
		}
		self::$answer[3] = true;
		return true === self::$answer[1] && http_response_code() === self::$answer[2] && ! self::personal();
	}

	/** This answer is one visitor's: it shows their state, sets a cookie, or its code asked for no caching. */
	private static function personal(): bool {
		return self::visitorPrivate() || null !== self::sent( 'Set-Cookie' );
	}

	/**
	 * The one decision about an answer's caches, made as its bytes leave, and again while an outer buffer
	 * (Batcache's) still holds its headers. PHP runs this inside its output layer: no query, hook, output
	 * or buffer call here.
	 */
	private static function decide( string $body, int $phase ): string {
		$answer  = self::$answer;
		$last    = 0 !== ( $phase & PHP_OUTPUT_HANDLER_FINAL );
		$cleaned = 0 !== ( $phase & PHP_OUTPUT_HANDLER_CLEAN );
		if ( $last ) {
			self::$answer = null;
		}
		if ( headers_sent() || null === $answer || ( $cleaned && ! $last ) ) {
			return $body;
		}
		[$policy, $shared, $status, $whole, $printed] = $answer;

		$whole = $whole && ! $cleaned; // Thrown away: what comes in its place is not this answer.
		$now   = http_response_code();
		if ( 200 === $now && ( ! $whole || self::asked() ) ) {
			Prebuilt::unrecorded( $whole ? null : 'exit' );
		}
		if ( true === $shared ) {
			$sent   = self::sent( 'Cache-Control' );
			$policy = null === $sent || self::$core === $sent ? $policy : $sent; // A plugin's own public policy stands.
			if ( $whole && $now === $status && ! self::personal() && stripos( $policy, 'public' ) === 0 ) {
				header( 'Cache-Control: ' . $policy );
				null === self::sent( self::EDGE_HEADER ) && header( self::EDGE_HEADER . ': cache' );
				// A page's validator is of its own body, whatever tag WordPress's headers had; a route handler sends its own.
				return $printed && 200 === $now && '' !== $body ? self::validated( $body ) : $body;
			}
			header_remove( 'ETag' );
			$policy = self::PRIVATE;
		} elseif ( self::asked() ) {
			$policy = null !== $policy && self::refuses( $policy ) ? $policy : self::PRIVATE;
		} elseif ( null === $shared ) {
			return $body;
		}
		self::withhold( $policy );
		if ( ! $last ) {
			self::$answer = array( $policy, false, $status, $whole, $printed ); // Part of it has left as private: so does the rest.
		}
		return $body;
	}

	/** Keeps an answer out of every shared cache. */
	private static function withhold( ?string $policy ): void {
		null === $policy || header( 'Cache-Control: ' . $policy );
		header( self::EDGE_HEADER . ': no-cache' );
		// Batcache reads only `max-age`, so it would keep this response for its default window.
		function_exists( 'batcache_cancel' ) && batcache_cancel();
	}

	/** A shared page with its ETag, or an empty 304 that no cache may keep and replay to other visitors. */
	private static function validated( string $body ): string {
		$etag = \SpacePress\Validator::bytes( $body );
		header( 'ETag: ' . $etag );
		if ( ! \SpacePress\Validator::matches( $etag ) ) {
			return $body;
		}
		header( wp_get_server_protocol() . ' 304 Not Modified', true, 304 );
		self::withhold( self::PRIVATE );
		return '';
	}

	/** A header set so far, its lines joined as HTTP does, or null. */
	private static function sent( string $name ): ?string {
		$lines = array_filter( headers_list(), static fn ( string $line ): bool => stripos( $line, $name . ':' ) === 0 );
		return array() === $lines ? null : implode( ', ', array_map( static fn ( string $line ): string => trim( substr( $line, strlen( $name ) + 1 ) ), $lines ) );
	}

	/** The marked `Cache-Control` nobody asked for: WordPress's own or the router's ({@see from_core()}), or an open answer's ({@see guard()}). */
	private static ?string $core = null;
	/** Code asked for no caching in this request, whatever replaced its header since. */
	private static bool $asked = false;

	/** Tells WordPress's own no-cache headers from the ones code asks for ({@see asked()}). */
	public static function watch(): void {
		add_action( 'shutdown', array( self::class, 'ended' ), PHP_INT_MAX, 0 );
		add_filter( 'nocache_headers', array( self::class, 'from_core' ), PHP_INT_MAX );
		add_filter( 'wp_headers', array( self::class, 'sending' ), PHP_INT_MAX );
		// After each hook that code can send a header on: the next one can replace it.
		foreach ( array( 'init', 'wp_loaded', 'send_headers', 'wp', 'wp_head', 'wp_body_open' ) as $hook ) {
			add_action( $hook, array( self::class, 'asked' ), PHP_INT_MAX, 0 );
		}
	}

	/** `shutdown`, last: a PHP worker that outlives a request starts the next one clean. */
	public static function ended(): void {
		if ( null !== self::$answer ) {
			return; // Still to be decided: a plugin took core's flush away.
		}
		self::$core  = null;
		self::$asked = false;
		self::$until = null;
	}

	/**
	 * `wp_headers`, last: what code has sent, which WordPress's headers can replace next, and what a filter
	 * returned. WordPress can send these and stop (a feed's 304), before any answer is open, so a request
	 * for no caching is kept here too.
	 */
	public static function sending( mixed $headers ): mixed {
		$policy = is_array( $headers ) ? array_change_key_case( $headers )['cache-control'] ?? null : null;
		if ( headers_sent() || ! ( self::asked() || self::noted( $policy ) ) ) {
			return $headers;
		}
		self::withhold( null );
		$ours = array( 'cache-control', strtolower( self::EDGE_HEADER ) );
		return array(
			'Cache-Control'   => is_string( $policy ) && self::refuses( $policy ) ? $policy : self::PRIVATE,
			self::EDGE_HEADER => 'no-cache',
		) + array_filter( (array) $headers, static fn ( $name ): bool => ! in_array( strtolower( (string) $name ), $ours, true ), ARRAY_FILTER_USE_KEY );
	}

	/**
	 * Whether code asked for no caching: a `Cache-Control` already set (`nocache_headers()` in a page, a
	 * shortcode or a plugin, PHP's `session_start()`) says `private`, `no-store` or `no-cache`. It only
	 * ever makes a response private; a `public` or `max-age` set there changes nothing. So does
	 * `DONOTCACHEPAGE`, which plugins define to keep page caches off a page.
	 */
	public static function asked(): bool {
		return self::$asked || ( defined( 'DONOTCACHEPAGE' ) && DONOTCACHEPAGE ) || self::noted( self::sent( 'Cache-Control' ) );
	}

	/** This answer depends on more of the request than its address, so no shared cache may keep it. */
	public static function ask(): void {
		// A prebuilt file is only looked up once the request's rules have run, so the file itself is the same for everyone.
		if ( ! Prebuilt::prerendering() ) {
			self::$asked = true;
			self::withhold( null );
		}
	}

	/** Keeps this answer out of shared caches, as if its code had asked. */
	public static function withdraw(): void {
		self::$asked = true;
	}

	/** Remembers a policy that asks for no caching, unless it is one nobody asked for. */
	private static function noted( mixed $policy ): bool {
		return self::$asked = is_string( $policy ) && self::$core !== $policy && self::refuses( $policy ); // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its result together.
	}

	/**
	 * `nocache_headers`, last: the `WP` class sends these headers for every address it has no post for,
	 * which many app pages have. Those are marked with a repeated `private`, so asked() can tell them
	 * from the same headers sent by anyone else. Its others (a signed-in visitor, a post with a
	 * password) count as asked for, and so does a value a filter gave another meaning. The router's own,
	 * for an answer it made private itself, are marked too. Any other call of `nocache_headers()` is
	 * remembered here, before a later header can replace what it sends.
	 */
	public static function from_core( mixed $headers ): mixed {
		$asked = self::asked();
		if ( ! is_array( $headers ) || ! is_string( $headers['Cache-Control'] ?? null ) ) {
			return $headers;
		}
		// phpcs:ignore WordPress.PHP.DevelopmentFunctions.error_log_debug_backtrace -- Only the caller tells WordPress's own call from a plugin's.
		$trace = debug_backtrace( DEBUG_BACKTRACE_IGNORE_ARGS, 8 );
		$at    = array_search( 'wp_get_nocache_headers', array_column( $trace, 'function' ), true );
		if ( false === $at ) {
			return $headers;
		}
		$caller = $trace[ $at + 1 ] ?? array();
		$sends  = 'nocache_headers' === ( $caller['function'] ?? '' );
		if ( $sends ) {
			$caller = $trace[ $at + 2 ] ?? array();
		}
		$class = $caller['class'] ?? '';
		$own   = \SpacePress\Wp\AppRouter::class === $class || ( \WP::class === $class && is_404() && ! is_user_logged_in()
			&& self::directives( self::unfiltered() ) === self::directives( $headers['Cache-Control'] ) );
		if ( $own && ! $asked ) {
			$headers['Cache-Control'] .= ', private';
			self::$core                = $headers['Cache-Control'];
		} elseif ( $sends && ! $own && self::refuses( $headers['Cache-Control'] ) ) {
			self::$asked = true;
		}
		return $headers;
	}

	/**
	 * What a `Cache-Control` says, whatever its order, case or repeats; a quoted argument stays whole.
	 * `no-transform` is left out: it forbids changing the body, and says nothing of who may keep it.
	 *
	 * @return list<string>
	 */
	private static function directives( string $policy ): array {
		preg_match_all( '/(?:"(?:[^"\\\\]|\\\\.)*"|[^\s,;])+/', strtolower( $policy ), $found );
		$directives = array_diff( array_unique( $found[0] ), array( 'no-transform' ) );
		sort( $directives );
		return $directives;
	}

	/** Whether a `Cache-Control` keeps the response out of shared caches: a directive of that name, with or without an argument. */
	public static function refuses( string $policy ): bool {
		$names = array_map( static fn ( string $directive ): string => explode( '=', $directive, 2 )[0], self::directives( $policy ) );
		return array() !== array_intersect( array( 'private', 'no-store', 'no-cache' ), $names );
	}

	/** WordPress's no-cache `Cache-Control` before any filter. */
	private static function unfiltered(): string {
		global $wp_filter;
		$hook = $wp_filter['nocache_headers'] ?? null;
		unset( $wp_filter['nocache_headers'] );
		try {
			return (string) ( wp_get_nocache_headers()['Cache-Control'] ?? '' );
		} finally {
			if ( null !== $hook ) {
				$wp_filter['nocache_headers'] = $hook; // phpcs:ignore WordPress.WP.GlobalVariablesOverride.Prohibited -- Put back as it was.
			}
		}
	}

	/**
	 * Whether this response shows one visitor's own state, so it is never shared or recorded: a page
	 * a form came back to (`?_flash=`), one that ran a search, the login page with its notices, or one
	 * whose code asked for no caching.
	 */
	public static function visitorPrivate(): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Matches the class's camelCase public API.
		return Forms::marked() || SearchView::marked() || LoginView::private() || self::asked();
	}

	/** The WP Cloud edge's per-response cache switch. */
	public const EDGE_HEADER = 'A8C-Edge-Cache';
	public const PRIVATE     = 'private, no-store, max-age=0';
	/** PRIVATE as an open answer carries it, with `private` repeated: {@see asked()} knows nobody asked for it. */
	public const MARKED = self::PRIVATE . ', private';
	/** Short shared edge cache for shareable 404 responses (Batcache is always cancelled). */
	public const NOT_FOUND = 'public, max-age=0, s-maxage=60, must-revalidate';

	/**
	 * The request carries a cookie a render may answer differently for: a WordPress or Identity
	 * sign-in, an unlocked password-protected post, a comment author's saved name and email, a login
	 * language. Such a request is never given, or served, a shared copy, whoever WordPress says it is.
	 */
	public static function viewerCookie(): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		foreach ( array_keys( $_COOKIE ) as $name ) {
			if ( preg_match( '/^(wordpress_logged_in_|wordpress_sec_|wp-postpass_|comment_author_|wp_lang$|zi_session$|__Host-zi_session$)/', (string) $name ) === 1 ) {
				return true;
			}
		}
		return false;
	}

	/**
	 * Campaign and click tags that links from ads, mail and social posts carry. A page never reads
	 * one it doesn't declare. WP Cloud's edge leaves tags such as `utm_source` and `fbclid` out of
	 * its key and Batcache keys a page without its query, so the untagged URL's purge reaches them;
	 * a cache that keys on the whole query keeps a tagged copy for one window at most.
	 */
	private const TRACKING = array( 'fbclid', 'gclid', 'gbraid', 'wbraid', 'dclid', 'msclkid', 'ttclid', 'twclid', 'li_fat_id', 'igshid', 'igsh', 'yclid', 'mc_cid', 'mc_eid', '_ga', '_gl', 'gad_source', 'gad_campaignid', 'gclsrc', 'srsltid', 'rdt_cid', 'epik', 'ScCid', '_hsenc', '_hsmi' );

	/** Whether a query parameter is one that shared caches may leave out of their key. */
	public static function tracks( string $name ): bool {
		return str_starts_with( $name, 'utm_' ) || in_array( $name, self::TRACKING, true );
	}

	/**
	 * `$uri` without the tracking tags ({@see TRACKING}, `utm_*`) the page doesn't declare: the
	 * request the page renders for, and the URL its reads are recorded under, so a tagged link is
	 * answered from the untagged page's copy and the untagged URL's purge reaches it. The other
	 * parameters keep their spelling and order, and the `?` stays unless nothing is left after it:
	 * `/notes/?&utm_source=x` is `/notes/?`, which a cache keeps apart from `/notes/`.
	 *
	 * @param list<string> $declared the page's `search` field names
	 */
	public static function untracked( string $uri, array $declared ): string {
		$at = strpos( $uri, '?' );
		if ( false === $at ) {
			return $uri;
		}
		$kept = array_filter(
			explode( '&', substr( $uri, $at + 1 ) ),
			static function ( string $sequence ) use ( $declared ): bool {
				// A segment's own leading `?` is part of its name (`??fbclid=1` names `?fbclid`), not a
				// tag a cache leaves out of its key; QueryString::parse() would strip it as a query's.
				if ( '' === $sequence || str_starts_with( $sequence, '?' ) ) {
					return true;
				}
				$name = \SpacePress\QueryString::parse( $sequence )[0][0] ?? '';
				return in_array( $name, $declared, true ) || ! self::tracks( $name );
			}
		);
		if ( count( $kept ) === substr_count( $uri, '&', $at ) + 1 ) {
			return $uri;
		}
		return substr( $uri, 0, $at ) . ( array() !== $kept ? '?' . implode( '&', $kept ) : '' );
	}

	/**
	 * Whether a response to `$uri` may be shared as far as its query string goes: every parameter is
	 * one the page declares, and the address fits the read index. A shared cache keeps each query
	 * string as its own page, so `/?junk=1` … `/?junk=500` would be 500 copies of one page, each
	 * needing its own purge. A request with any other parameter is answered, privately.
	 *
	 * @param list<string> $declared the page's `search` field names
	 * @param ?string       $path     {@see path()} of $uri, when the caller has it already
	 */
	public static function shareable( string $uri, array $declared, ?string $path = null ): bool {
		// A cache keeps the URI as sent, and a purge names the path the router served: `//shop/a/`
		// is the page `/shop/a/` to the router (AppRouter::requestPath) but another URL to a cache,
		// so no purge would reach that copy. Only a URI that starts with its own path is shared.
		if ( ! str_starts_with( $uri, '/' ) || str_starts_with( $uri, '//' ) ) {
			return false;
		}
		$pairs = \SpacePress\QueryString::parse( (string) ( wp_parse_url( $uri, PHP_URL_QUERY ) ?? '' ) );
		if ( array() === $pairs ) {
			// `/about/?` is another URL to a cache, and the index records it as `/about/`. So is
			// `/about/?&`, a query string that names no parameter.
			return ! str_contains( $uri, '?' ) && strlen( $path ?? self::path( $uri ) ) <= self::MAX_URL;
		}
		foreach ( $pairs as [$name] ) {
			if ( ! in_array( $name, $declared, true ) ) {
				return false;
			}
		}

		return strlen( $path ?? self::path( $uri ) ) <= self::MAX_URL;
	}

	/**
	 * Records what a cacheable render of `$uri` read, replacing what that URL read before. False
	 * when the URL can't be recorded, so it can't be purged and its response must not be shared: its
	 * query string is not the page's own ({@see shareable()}), or the path already has MAX_VARIANTS
	 * query variants on record.
	 *
	 * @param array<string, array{ids: list<int|string>, listed: bool}> $reads
	 * @param list<string> $also what the render read besides rows: `global:<name>` (Reads::during)
	 * @param list<string> $declared the page's `search` field names
	 * @param ?\Closure(): void $replacing runs, under the same lock, just before a different read set replaces a stored one
	 */
	public static function record( string $uri, array $reads, array $also = array(), array $declared = array(), ?\Closure $replacing = null ): bool {
		$url = self::path( $uri );
		if ( ! self::shareable( $uri, $declared, $url ) ) {
			return false;
		}
		// A prerender records what it read, so a write knows which prebuilt URLs it changed; other
		// renders only where a host's page cache listens for purges.
		if ( ! ( function_exists( 'has_action' ) && has_action( 'sp_purge_urls' ) !== false ) && ! Prebuilt::prerendering() ) {
			return true;
		}
		if ( ! str_contains( $url, '?' ) ) {
			return self::record_url( $url, $reads, $also, false, replacing: $replacing );
		}
		$store = db()->store();
		if ( ! $store instanceof CompositeStore ) {
			return false;
		}
		// Fast path for already-recorded query variants whose read set is unchanged and whose
		// freshness timestamp does not need bumping: avoids synchronous GET_LOCK/RELEASE_LOCK RTTs.
		// Reads from primary so replica lag can never skip a needed write and lose a cache purge.
		$wanted          = self::wanted_rows( $reads, $also, true );
		[$stored, $seen] = self::stored_rows( $url, true );
		if ( array() !== $stored && array_diff_key( $wanted, $stored ) === array() && array_diff_key( $stored, $wanted ) === array()
			&& null !== $seen && $seen >= self::ago( self::window() ) ) {
			return true;
		}
		// The limit counts URLs across rows. Admit variants under the same lock even when two
		// requests with different query strings arrive at the last free slot. The limit is per
		// path, so the lock is too: a variant of one page never waits on another page's. Paths
		// share LOCK_BUCKETS locks, which bounds the lock files beside a SQLite database.
		$bucket = crc32( substr( $url, 0, (int) strpos( $url, '?' ) ) ) % self::LOCK_BUCKETS;
		$lock   = $store->db->siteLockName( 'sp:page-variants:', (string) $bucket );
		try {
			return $store->db->locked( $lock, 0, static fn (): bool => self::record_url( $url, $reads, $also, true, $wanted ) );
		} catch ( LockBusy ) {
			return false;
		} catch ( \RuntimeException $error ) {
			// The lock itself failed (GET_LOCK answered NULL, the SQLite lock file can't be opened or
			// locked): the page has rendered, so it is answered, privately, rather than as an error.
			error_log( 'SpacePress: could not record the reads of ' . $url . ' for page cache purges: ' . $error->getMessage() );
			return false;
		}
	}

	/**
	 * @param array<string, array{ids: list<int|string>, listed: bool}> $reads
	 * @param list<string>                                             $also
	 * @return array<string, array{string, string}>
	 */
	private static function wanted_rows( array $reads, array $also, bool $variant ): array {
		$wanted = array();
		foreach ( $reads as $kind => $read ) {
			if ( $read['listed'] || count( $read['ids'] ) > self::MAX_IDS ) {
				$wanted[ $kind . "\0*" ] = array( (string) $kind, '*' );
			}
			if ( count( $read['ids'] ) <= self::MAX_IDS ) {
				foreach ( $read['ids'] as $id ) {
					$item                           = (string) $id;
					$wanted[ $kind . "\0" . $item ] = array( (string) $kind, $item );
				}
			}
		}
		foreach ( $also as $key ) {
			$wanted[ $key . "\0*" ] = array( $key, '*' );
		}
		if ( $variant ) {
			// Count an admitted query URL even if this render read no data.
			$wanted["\0*"] = array( '', '*' );
		}

		return $wanted;
	}

	/** @return array{array<string, true>, ?string} */
	private static function stored_rows( string $url, bool $on_primary = false ): array {
		$stored = array();
		$seen   = null;
		foreach ( self::run( 'SELECT "kind", "item", "seenAt" FROM {reads} WHERE "url" = ?', array( $url ), $on_primary ) as $row ) {
			$stored[ $row['kind'] . "\0" . $row['item'] ] = true;
			$seen = null === $seen ? (string) $row['seenAt'] : min( $seen, (string) $row['seenAt'] );
		}

		return array( $stored, $seen );
	}

	/** @param ?array<string, array{string, string}> $wanted */
	private static function record_url( string $url, array $reads, array $also, bool $variant, ?array $wanted = null, ?\Closure $replacing = null ): bool {
		$wanted ??= self::wanted_rows( $reads, $also, $variant );
		$now      = gmdate( 'Y-m-d\TH:i:s.000\Z' );
		// The same reads as the URL's last render (the usual case: a page re-rendered after its cache
		// window): nothing to write.
		[$stored, $seen] = self::stored_rows( $url, true );
		if ( array_diff_key( $wanted, $stored ) === array() && array_diff_key( $stored, $wanted ) === array() ) {
			// A query variant still being rendered keeps its place among its path's variants.
			if ( $variant && null !== $seen && $seen < self::ago( self::window() ) ) {
				self::run( 'UPDATE {reads} SET "seenAt" = ? WHERE "url" = ?', array( $now, $url ) );
			}
			return true;
		}
		if ( $variant && array() === $stored && ! self::room( $url ) ) {
			return false;
		}
		if ( array() !== $stored && null !== $replacing ) {
			$replacing();
		}
		self::run( 'DELETE FROM {reads} WHERE "url" = ?', array( $url ) );
		// Multi-row inserts, BATCH rows each. A row's parameters are at most (191 + 191 + 512)
		// characters of utf8mb4, 4 bytes each, plus the 24-byte timestamp: 3,600 bytes, so a statement
		// carries at most 100 × 3,600 = 360,000 bytes of parameters. That is below the default
		// max_allowed_packet of MySQL 8 (64 MiB) and MariaDB (16 MiB); it is not checked against the
		// server's own setting, so a server set below about 360 KB would refuse a full batch.
		foreach ( array_chunk( array_values( $wanted ), self::BATCH ) as $chunk ) {
			$params = array();
			foreach ( $chunk as [$kind, $item] ) {
				array_push( $params, $kind, $item, $url, $now );
			}
			self::run( 'INSERT IGNORE INTO {reads} ("kind", "item", "url", "seenAt") VALUES ' . implode( ', ', array_fill( 0, count( $chunk ), '(?, ?, ?, ?)' ) ), $params );
		}

		return true;
	}

	/**
	 * Whether a path has room for one more recorded query variant. At the limit, the variants no
	 * render has recorded or confirmed for two cache windows go first: no shared cache still holds a
	 * copy it considers fresh.
	 */
	private static function room( string $url ): bool {
		// Every recorded URL from `<path>?` up to, not including, `<path>@` (the byte after `?`).
		$path  = substr( $url, 0, (int) strpos( $url, '?' ) );
		$range = array( $path . '?', $path . '@' );
		$count = static fn (): int => (int) ( self::run( 'SELECT COUNT(DISTINCT "url") AS n FROM {reads} WHERE "url" >= ? AND "url" < ?', $range )[0]['n'] ?? 0 );
		if ( $count() < self::MAX_VARIANTS ) {
			return true;
		}
		self::run( 'DELETE FROM {reads} WHERE "url" >= ? AND "url" < ? AND "seenAt" < ?', array( ...$range, self::ago( 2 * self::window() ) ) );

		return $count() < self::MAX_VARIANTS;
	}

	/** The cache window in seconds, at least WINDOW: how long a shared copy may be served as fresh. */
	private static function window(): int {
		return max( self::WINDOW, (int) apply_filters( 'sp_app_cache_window', self::WINDOW ) );
	}

	private static function ago( int $seconds ): string {
		return gmdate( 'Y-m-d\TH:i:s.000\Z', time() - $seconds );
	}

	/**
	 * A global was written (`db.globals.<name>.update()`, the API, or its options page in wp-admin,
	 * all of which save its fields as options): the URLs whose render read it join the write's
	 * announcement, after the commit like a row's.
	 */
	public static function globalWritten( string $name ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( self::listening() ) {
			self::changed( 'global:' . $name, '*' );
		}
	}

	/** A compiled WordPress option was added, changed or deleted. */
	public static function optionWritten( string $name ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( self::listening() ) {
			self::changed( 'option:' . $name, '*' );
		}
	}

	/** What a native page's render read: the post it shows or takes its address from ({@see record()}). */
	public static function post_key( int $id ): string {
		return 'post:' . $id;
	}

	/** A post was written: the native pages that show it, or have it in their address, wherever they were when they rendered. */
	public static function post_written( int $id ): void {
		if ( self::listening() ) {
			self::changed( self::post_key( $id ), '*' );
		}
	}

	/** Extensions::onWritten: inside the write's transaction; Wp\Purges announces after commit. */
	public static function written( string $op, string $collection, array $row, ?array $previous ): void {
		if ( ! self::listening() ) {
			return;
		}
		$schema = db()->schema();
		$spec   = $schema->collections()[ $collection ] ?? $schema->taxonomies()[ $collection ] ?? null;
		if ( null === $spec ) {
			return;
		}
		$pk = $spec['primaryKey'] ?? 'id';
		self::changed( $collection, (string) ( $row[ $pk ] ?? $previous[ $pk ] ?? '' ) );
	}

	/**
	 * The lookup runs after the commit, on the primary: a first render can be recorded between the write's
	 * snapshot and its commit. By then the write stands, so a lookup that fails purges everything instead
	 * of failing it.
	 */
	private static function changed( string $key, string $item ): void {
		\SpacePress\Wp\Purges::recorded(
			static fn ( int $limit ): array => array(
				...RoutePlan::urls( Plugin::instance(), $key ),
				...self::readers( '"kind" = ? AND ("item" = ? OR "item" = ?)', array( $key, '*', $item ), $limit, true ),
			)
		);
	}

	/**
	 * The recorded URLs that match, absolute, and `/*` after $limit of them: which others changed isn't known.
	 *
	 * @param list<string> $params
	 * @return list<string>
	 */
	private static function readers( string $where, array $params, int $limit, bool $on_primary = false ): array {
		$found = self::run( 'SELECT DISTINCT "url" FROM {reads} WHERE ' . $where . ' LIMIT ' . ( $limit + 1 ), $params, $on_primary );
		$urls  = array_map( static fn ( array $r ): string => self::address( (string) $r['url'] ), $found );

		return count( $found ) > $limit ? array( ...$urls, '/*' ) : $urls;
	}

	/**
	 * The URLs whose cacheable render read row $id of $collection itself: the exact item, never the
	 * pages that listed the kind (`*`). For a change that only shows where the item is shown (its
	 * thread), not in a listing.
	 *
	 * @return list<string> absolute URLs, each recorded page at its one address ({@see readers()})
	 */
	public static function itemUrls( string $collection, int|string $id ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( ! self::listening() ) {
			return array();
		}

		return self::readers( '"kind" = ? AND "item" = ?', array( $collection, (string) $id ), \SpacePress\Wp\Purges::PURGE_LIMIT );
	}

	/**
	 * The page at $path itself changed, whatever its render read: its query variants on record
	 * (`/faq/?page=2`), its twin's included, join the write's announcement with its own address.
	 */
	public static function pageWritten( string $path ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Matches optionWritten().
		if ( ! self::listening() ) {
			return;
		}
		\SpacePress\Wp\Purges::recorded(
			static function () use ( $path ): array {
				$urls = array( home_url( self::canonical( $path ) ) );
				foreach ( array( self::canonical( $path ), ( '/' === $path ? '/index' : $path ) . '.md' ) as $address ) {
					$found = self::run( 'SELECT DISTINCT "url" FROM {reads} WHERE "url" >= ? AND "url" < ?', array( $address . '?', $address . '@' ), true );
					array_push( $urls, ...array_map( static fn ( array $r ): string => self::address( (string) $r['url'] ), $found ) );
				}

				return $urls;
			}
		);
	}

	private static function canonical( string $path ): string {
		return null === Images::source( $path ) ? \SpacePress\Wp\AppRouter::address( $path ) : $path;
	}

	/**
	 * The address a recorded URL is cached under, absolute: the page as WordPress links it, the one
	 * spelling the router answers (the other redirects there). A row recorded before addresses were
	 * stored canonically has the bare spelling, and gives the same address.
	 */
	private static function address( string $url ): string {
		$parts = wp_parse_url( $url ) ?: array(); // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- A malformed URL parses to false.
		$path  = (string) ( $parts['path'] ?? '/' );
		$query = (string) ( $parts['query'] ?? '' );
		return home_url( self::canonical( $path ) . ( '' !== $query ? '?' . $query : '' ) );
	}

	/**
	 * A request URI as stored: the path below the home path as WordPress links it (`/notes/a/` for a
	 * visit to `/notes/a`), with its query string. A `.md` twin keeps its own address. Never cut to
	 * fit the column: a URL longer than MAX_URL is not recorded at all ({@see shareable()}).
	 */
	private static function path( string $uri ): string {
		$base = \SpacePress\Wp\AppRouter::homePath();
		// The path the router served (`requestPath`), so a record is never filed under another page.
		$path  = \SpacePress\Wp\AppRouter::requestPath( $uri );
		$query = (string) ( wp_parse_url( $uri, PHP_URL_QUERY ) ?? '' );
		if ( '' !== $base && str_starts_with( $path, $base ) ) {
			$path = substr( $path, strlen( $base ) ) ?: '/'; // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
		}
		return self::canonical( $path ) . ( '' !== $query ? '?' . $query : '' );
	}

	/** @param list<int|float|string|null> $params @return list<array<string, mixed>> */
	private static function run( string $sql, array $params, bool $on_primary = false ): array {
		$store = db()->store();
		if ( ! $store instanceof CompositeStore ) {
			return array();
		}
		$table = $store->db->prefix() . 'sp__app_reads';
		$sql   = str_replace( '"', '`', str_replace( '{reads}', '"' . $table . '"', $sql ) );

		return $on_primary ? $store->db->run_on_primary( $sql, $params, $table ) : $store->db->run( $sql, $params );
	}
}
