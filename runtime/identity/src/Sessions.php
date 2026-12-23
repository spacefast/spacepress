<?php

declare(strict_types=1);

namespace SpacePress\Identity;

final class Sessions {

	public const COOKIE = 'zi_session';
	/** Seconds a reopened session's previous secret stays valid ({@see reopen()}). */
	public const REOPEN_GRACE = 60;
	/** Seconds after a sign-in or reverification that a session may change credentials ({@see recent()}). */
	public const RECENT = 300;
	/**
	 * Sibling hosts under a shared parent domain can plant Domain-scoped cookies; the __Host-
	 * prefix makes the browser refuse any such cookie under this name. The prefix requires
	 * Secure and Path=/, so plain-HTTP development keeps the bare name.
	 */
	public static function cookieName( string $name = self::COOKIE ): string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return is_ssl() ? '__Host-' . $name : $name;
	}
	public function __construct( private DB $db, private Security $security ) {}
	/** Hooks the session cookie into the scoped REST surface ({@see Plugin::boot()} calls it once). */
	public function register(): void {
		// Session cookies on the scoped REST surface are opt-in: a host serving its own frontend
		// (`sp_identity_rest_cookie_auth`).
		add_filter(
			'rest_authentication_errors',
			function ( $result ) {
				if ( is_wp_error( $result ) || is_user_logged_in() || ( null !== $result && true !== $result ) ) {
					return $result; }
				// SpacePress's API, the REST namespace spacepress/v1 (identity loads without SpacePress, so
				// the namespace is literal), and any route the app names as its own
				// (`sp_identity_rest_cookie_route`: the runtime adds its abilities' run routes).
				$route = untrailingslashit( (string) ( $GLOBALS['wp']->query_vars['rest_route'] ?? '' ) );
				$path  = strtolower( $route );
				$api   = '/spacepress/v1' === $path || str_starts_with( $path, '/spacepress/v1/' );
				if ( ! (bool) apply_filters( 'sp_identity_rest_cookie_route', $api, $route ) ) {
					return $result; }
				try {
					$session = $this->rest_cookie_session();
				} catch ( Failure $e ) {
					return $e->wpError();
				}
				if ( ! $session ) {
					return $result; }
				// A write proves intent by coming from the site's own pages or by the session's CSRF token.
				// WordPress applies `?_method=` and X-HTTP-Method-Override after authentication: a request
				// is a read only when its method and every override it carries are reads.
				$origin  = (string) ( $_SERVER['HTTP_ORIGIN'] ?? '' );
				$methods = array_map( static fn ( $m ) => strtoupper( (string) $m ), array_filter( array( $_SERVER['REQUEST_METHOD'] ?? 'GET', $_GET['_method'] ?? null, $_SERVER['HTTP_X_HTTP_METHOD_OVERRIDE'] ?? null ), static fn ( $m ) => is_string( $m ) && '' !== $m ) );
				if ( array_diff( $methods, array( 'GET', 'HEAD', 'OPTIONS' ) ) !== array() && '' === $origin
				&& ! hash_equals( (string) $session['csrf'], (string) ( $_SERVER['HTTP_X_IDENTITY_CSRF'] ?? '' ) ) ) {
					return new \WP_Error( 'invalid_csrf', 'Refresh the page and try again.', array( 'status' => 403 ) );
				}
				wp_set_current_user( (int) $session['wp_user_id'] );
				// A page cache keyed only on the URL (Batcache) must never store this user's answer.
				if ( function_exists( 'batcache_cancel' ) ) {
					batcache_cancel(); }
				return true;
			},
			110
		);
		// A response to a request carrying the session cookie is that user's: never a shared copy.
		add_filter(
			'rest_send_nocache_headers',
			static fn ( $send ) => $send
			|| ( self::rest_cookie_auth() && '' !== (string) ( $_COOKIE[ self::cookieName() ] ?? '' ) )
		);
	}
	/** The session this browser's cookie lends to the scoped REST surface, where the host opted in. */
	public function rest_cookie_session(): ?array {
		// The cookie is ambient: it lends no identity to another origin's request (a sibling
		// host under the same site), a cross-site fetch, or a JSONP script include.
		$origin = (string) ( $_SERVER['HTTP_ORIGIN'] ?? '' );
		if ( ! self::rest_cookie_auth() || ( '' !== $origin && self::siteOrigin() !== $origin ) || isset( $_GET['_jsonp'] )
			|| ! in_array( (string) ( $_SERVER['HTTP_SEC_FETCH_SITE'] ?? '' ), array( '', 'same-origin', 'none' ), true ) ) {
			return null;
		}

		return $this->find( (string) ( $_COOKIE[ self::cookieName() ] ?? '' ) );
	}
	private static function rest_cookie_auth(): bool {
		return (bool) apply_filters( 'sp_identity_rest_cookie_auth', false );
	}
	/**
	 * Whether this request comes from the site's own pages: an `Origin` that is the site's, or
	 * (where the browser sends no `Origin`, a GET) `Sec-Fetch-Site: same-origin`. A request that
	 * says neither (a server-side client, an old browser) isn't treated as the site's.
	 */
	public static function fromSite(): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$origin = (string) ( $_SERVER['HTTP_ORIGIN'] ?? '' );
		if ( '' !== $origin ) {
			return $origin === self::siteOrigin(); // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
		}
		return 'same-origin' === (string) ( $_SERVER['HTTP_SEC_FETCH_SITE'] ?? '' );
	}
	/** The site's own origin (scheme://host[:port] of home_url()). */
	public static function siteOrigin(): string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Match Identity camelCase helper naming.
		return (string) OAuth::origin( home_url() );
	}
	/**
	 * A new identity session for $uid. A session opened from a WordPress sign-in
	 * ({@see Plugin::browserSession}) passes that WordPress session's verifier as `$wpToken`, when
	 * its sign-in happened as `$verifiedAt` and when it ends as `$until`: it is never fresher, nor
	 * longer-lived, than what it came from, and it ends when that WordPress session ends.
	 */
	public function create( int $uid, ?int $verifiedAt = null, ?int $until = null, ?string $wpToken = null ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		return $this->db->transaction(
			function () use ( $uid, $verifiedAt, $until, $wpToken ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				$this->db->lock( $uid );
				$secret  = Security::token();
				$now     = (int) floor( microtime( true ) * 1000 );
				$session = array(
					// Starts with the time in milliseconds, as a UUIDv7 does ({@see began()}).
					'id'          => sprintf( '%012x', $now ) . bin2hex( random_bytes( 10 ) ),
					'wp_user_id'  => $uid,
					'secret_hash' => self::digest( $secret ),
					'csrf'        => bin2hex( random_bytes( 32 ) ),
					'created_at'  => intdiv( $now, 1000 ),
					'expires_at'  => min( time() + 86400, $until ?? PHP_INT_MAX ),
					'verified_at' => min( time(), $verifiedAt ?? PHP_INT_MAX ), // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
					'label'       => substr(
						sanitize_text_field(
							$_SERVER['HTTP_USER_AGENT'] ?? 'Server session',
						),
						0,
						200,
					),
				);
				if ( null !== $wpToken ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
					$session['wp_token'] = $wpToken; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				}
				$this->db->insert( 'sessions', $session );
				$this->security->event( $uid, 'session.created' );
				return array(
					'secret'  => $secret,
					'session' => $session,
				);
			}
		);
	}
	/**
	 * When a session began, in seconds with a fraction. `created_at` has whole seconds; for a session whose
	 * id doesn't hold its time (an earlier build opened it) this is the end of that second.
	 */
	public static function began( array $session ): float {
		$milliseconds = hexdec( substr( (string) $session['id'], 0, 12 ) );
		$created      = (int) $session['created_at'];

		return intdiv( (int) $milliseconds, 1000 ) === $created ? $milliseconds / 1000 : $created + 1.0;
	}
	public static function digest( string $secret ): string {
		return hash( 'sha256', "spacepress-identity-session-v1\0" . $secret );
	}
	public function find( string $secret ): ?array {
		if ( '' === $secret || strlen( $secret ) > 512 || ! Schema::ready() ) {
			return null;
		}
		if ( preg_match( '/\\A[A-Za-z0-9_]{1,56}\\z/', $this->db->prefix ) !== 1 ) {
			throw new \InvalidArgumentException( 'Invalid identity table prefix' );
		}
		// A session a pre-release build opened stored its secret's digest under that build's domain:
		// found by it, it is kept signed in, and its row takes the current digest from then on.
		$digest  = self::digest( $secret );
		$earlier = Legacy::sessionDigest( $secret );
		$session = $this->db->row(
			"SELECT s.* FROM {$this->db->prefix}sessions s JOIN {$this->db->prefix}accounts a ON a.wp_user_id=s.wp_user_id WHERE s.secret_hash IN (%s, %s) AND s.revoked_at IS NULL AND s.expires_at>%d AND a.status='active'",
			$digest,
			$earlier,
			time(),
		);
		if ( $session && hash_equals( (string) $session['secret_hash'], $earlier ) ) {
			$this->db->run( "UPDATE {$this->db->prefix}sessions SET secret_hash=%s WHERE id=%s AND secret_hash=%s", $digest, $session['id'], $earlier );
			$session['secret_hash'] = $digest;
		} elseif ( $session && ! hash_equals( (string) $session['secret_hash'], $digest ) ) {
			$session = null;
		}
		// A secret {@see reopen()} replaced a moment ago (parallel first requests of one browser),
		// under either digest: a pre-release build's reopen, or one of a session it opened.
		if ( ! $session ) {
			$session = $this->db->row(
				"SELECT s.* FROM {$this->db->prefix}sessions s JOIN {$this->db->prefix}accounts a ON a.wp_user_id=s.wp_user_id WHERE s.previous_secret_hash IN (%s, %s) AND s.previous_until>%d AND s.revoked_at IS NULL AND s.expires_at>%d AND a.status='active'",
				$digest,
				$earlier,
				time(),
				time(),
			);
			if ( $session && ! hash_equals( (string) $session['previous_secret_hash'], $digest ) && ! hash_equals( (string) $session['previous_secret_hash'], $earlier ) ) {
				$session = null;
			}
		}
		// Opened from a WordPress sign-in: it ends with that WordPress session.
		if ( $session && ! self::linked( $session ) ) {
			self::endUnlinked( $this->db, (string) $session['id'] );
			return null;
		}
		return $session;
	}
	/** Ends a session whose WordPress session has ended ({@see linked()}), and its tokens with it. */
	public static function endUnlinked( DB $db, string $id ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Match Identity camelCase helper naming.
		$db->run( "UPDATE {$db->prefix}sessions SET revoked_at=%d WHERE id=%s AND revoked_at IS NULL", time(), $id );
		$db->run( "UPDATE {$db->prefix}tokens SET revoked=1 WHERE session_id=%s", $id );
	}
	/**
	 * Whether a session opened from a WordPress sign-in still has it: the WordPress session exists
	 * (WordPress drops it at its own expiry). Every other session is its own.
	 *
	 * The identity session's 24-hour expiry is not part of this: it bounds the browser's cookie
	 * ({@see find()} reads only unexpired sessions), not the application families started from it,
	 * which live until they are revoked, as they do for a session made by Identity's own sign-in.
	 * A family started through wp-login.php ends when its WordPress session does.
	 */
	public static function linked( array $session ): bool {
		$verifier = $session['wp_token'] ?? null;
		if ( ! is_string( $verifier ) || '' === $verifier ) {
			return true;
		}
		return WordPressSessions::find( (int) $session['wp_user_id'], $verifier ) !== null;
	}
	/**
	 * The open session this browser already has for a WordPress session, given a new secret so a
	 * browser that lost its identity cookie gets the same row back instead of a new one.
	 */
	public function reopen( int $uid, string $verifier ): ?array {
		if ( ! Schema::ready() ) {
			return null;
		}
		return $this->db->transaction(
			function () use ( $uid, $verifier ) {
				$this->db->lock( $uid );
				$row = $this->db->row(
					"SELECT * FROM {$this->db->prefix}sessions WHERE wp_user_id=%d AND wp_token=%s AND revoked_at IS NULL AND expires_at>%d ORDER BY created_at DESC LIMIT 1 FOR UPDATE",
					$uid,
					$verifier,
					time(),
				);
				if ( ! $row ) {
					return null;
				}
				// The row's secret isn't stored, only its digest, so the browser gets a new one. Parallel
				// first requests each do this: the session keeps the digest it had until the replacement
				// was made, for a short grace, so a cookie set a moment ago keeps working.
				$secret = Security::token();
				$this->db->run(
					"UPDATE {$this->db->prefix}sessions SET previous_secret_hash=secret_hash, previous_until=%d, secret_hash=%s WHERE id=%s",
					time() + self::REOPEN_GRACE,
					self::digest( $secret ),
					$row['id'],
				);
				return array(
					'secret'  => $secret,
					'session' => array( 'secret_hash' => self::digest( $secret ) ) + $row,
				);
			}
		);
	}
	public function require( ?string $csrf = null ): array {
		// This browser's session as the hosted screens see it ({@see Plugin::browserSession}): one
		// whose user isn't the browser's WordPress user gives way to the WordPress sign-in. Only a
		// request from this site's own pages opens one from the WordPress cookie: an application
		// origin (CORS with credentials, a same-site subdomain) needs the identity cookie itself,
		// or a WordPress sign-in alone would hand it the account's CSRF token.
		$session = Plugin::browserSession( self::fromSite() );
		if ( ! $session ) {
			throw new Failure( 'unauthenticated', 'Sign in to continue.', 401 );
		}
		if ( null !== $csrf && ! hash_equals( $session['csrf'], $csrf ) ) {
			throw new Failure(
				'invalid_csrf',
				'Refresh the page and try again.',
				403,
			);
		}
		return $session;
	}
	public function recent( array $session ): void {
		if ( (int) $session['verified_at'] < time() - self::RECENT ) {
			throw new Failure(
				'reverification_required',
				'Confirm it is you before continuing.',
				403,
			);
		}
	}
	public function reverify( array $s ): void {
		$this->db->transaction(
			function () use ( $s ) {
				if ( null === $this->db->liveSession( (string) $s['id'], (int) $s['wp_user_id'], false ) ) {
					throw new Failure(
						'unauthenticated',
						'This session expired or was revoked.',
						401,
					);
				}
				$this->db->run(
					"UPDATE {$this->db->prefix}sessions SET verified_at=%d WHERE id=%s",
					time(),
					$s['id'],
				);
			}
		);
	}
	/**
	 * Revokes one session ($id) or all of a user's. One session opened from a WordPress sign-in also
	 * ends that WordPress session, unless `$withWordPress` is false: a request that may end the
	 * identity session but has no say over the browser's WordPress sign-in (an RP logout from a
	 * client holding no cookie of this site).
	 */
	public function revoke( int $uid, ?string $id = null, bool $withWordPress = true ): void { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$linked = $this->db->transaction(
			function () use ( $uid, $id ) {
				$this->db->run(
					"SELECT wp_user_id FROM {$this->db->prefix}accounts WHERE wp_user_id=%d FOR UPDATE",
					$uid,
				);
				$this->db->run(
					"UPDATE {$this->db->prefix}sessions SET revoked_at=%d WHERE wp_user_id=%d" .
					( null === $id ? '' : ' AND id=%s' ),
					...null === $id ? array( time(), $uid ) : array( time(), $uid, $id ),
				);
				if ( null === $id ) {
					// Sign-ins waiting on a second factor started before this revocation end too,
					// including one whose challenge was just consumed and is waiting on this lock.
					$this->db->run(
						"UPDATE {$this->db->prefix}challenges SET expires_at=0 WHERE wp_user_id=%d AND purpose='mfa' AND expires_at>0",
						$uid,
					);
					return null;
				}
				return $this->db->row( "SELECT wp_token FROM {$this->db->prefix}sessions WHERE id=%s AND wp_user_id=%d", $id, $uid )['wp_token'] ?? null;
			}
		);
		if ( null === $id ) {
			\WP_Session_Tokens::get_instance( $uid )->destroy_all();
		} elseif ( $withWordPress && is_string( $linked ) && '' !== $linked ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			// One sign-in: the WordPress session this one was opened from ends with it.
			WordPressSessions::end( $uid, $linked );
		}
		$this->security->event(
			$uid,
			null === $id ? 'session.global_revoked' : 'session.revoked',
		);
	}
	/**
	 * Sets one of identity's cookies (the session's, or a short-lived binding such as `zi_factor`):
	 * Path=/, HttpOnly, and Secure over HTTPS, so {@see cookieName()}'s __Host- prefix applies.
	 */
	public static function cookie( string $value, int $expires, string $name = self::COOKIE, string $samesite = 'Lax' ): void {
		setcookie(
			self::cookieName( $name ),
			$value,
			array(
				'expires'  => $expires,
				'path'     => '/',
				'secure'   => is_ssl(),
				'httponly' => true,
				'samesite' => $samesite,
			)
		);
	}
	/** Expires the browser's session cookie; with `$forget`, this request stops reading it too. */
	public static function clearCookie( bool $forget = false ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Match Identity camelCase helper naming.
		self::cookie( '', time() - 3600 );
		if ( $forget ) {
			unset( $_COOKIE[ self::cookieName() ] );
		}
	}
}
