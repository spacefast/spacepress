<?php
declare(strict_types=1);

namespace SpacePressPlugin;

final class Mount {

	private static ?array $mounted = null;
	private static ?string $error  = null;

	public static function run(): void {
		add_action( 'plugins_loaded', array( self::class, 'mount' ), 1 );
	}

	public static function mount(): void {
		Site::fileMods();
		try {
			[$build, $mode, $deployment] = self::selected();
			if ( null === $build ) {
				return;
			}
			$manifest = Site::manifest( $build );
			if ( null !== $manifest && Legacy::build( $manifest ) ) {
				throw new \RuntimeException( "SpacePress build $build was made by a pre-release SpacePress, which this plugin cannot run. Push the project again." );
			}
			if ( null === $manifest || ! Site::complete( $manifest ) ) {
				throw new \RuntimeException( "SpacePress build $build is not in the build store" );
			}
			Site::checkCommerce( $manifest );
			$root = (string) Site::root();
			require_once $root . '/runtime/' . $manifest['runtime'] . '/spacepress-loader.php';
			\SpacePress\Loader\Loader::load(
				$root,
				$build,
				array(
					'variables' => self::variables(),
					'url'       => Site::url(),
					'assetsDir' => Site::assets(),
					'inspect'   => 'inspect' === $mode || ( 'live' === $mode && Site::route() !== null ),
				)
			);
			if ( \SpacePress\Wp\Runtime::plugin() === null ) {
				throw new \RuntimeException( 'The build did not mount' );
			}
			self::$mounted = array(
				'build'      => $build,
				'mode'       => $mode,
				'deployment' => $deployment,
			);
			add_filter( 'sp_mail_transport', array( self::class, 'mail' ), PHP_INT_MAX, 2 );
		} catch ( \Throwable $error ) {
			self::$error = $error->getMessage();
			$missing     = array_column( array_filter( Requirements::checks(), static fn ( array $check ): bool => ! $check['ok'] && ! $check['optional'] ), 'label' );
			if ( array() !== $missing ) {
				self::$error = 'The app needs ' . implode( ', ', $missing ) . ', which ' . ( count( $missing ) === 1 ? 'is' : 'are' ) . ' missing or inactive on this site.';
			}
			error_log( '[spacepress] ' . self::$error );
		}
	}

	public static function mounted(): ?array {
		return self::$mounted;
	}

	public static function error(): ?string {
		return self::$error;
	}

	private static function selected(): array {
		$header = $_SERVER['HTTP_X_SPACEPRESS_DEPLOYMENT'] ?? null;
		if ( is_string( $header ) && preg_match( '/\A([0-9a-f]{32}):([0-9a-f]{64})\z/D', $header, $match ) === 1 ) {
			// WordPress REST dispatches the overridden method when an override is present.
			$mode = Site::overridden() ? null : match ( array( (string) ( $_SERVER['REQUEST_METHOD'] ?? '' ), Site::route() ) ) {
				array( 'GET', '/deployments/' . $match[1] . '/plan' ) => 'inspect',
				array( 'POST', '/deployments/' . $match[1] . '/activate' ) => 'activate',
				default => null,
			};
			$record = null === $mode ? null : ( Site::pending()[ $match[1] ] ?? null );
			if ( is_array( $record ) && is_string( $record['token'] ?? null ) && hash_equals( $record['token'], hash( 'sha256', $match[2] ) )
				&& (int) ( $record['expires'] ?? 0 ) > time() && Site::validId( $record['build'] ?? null ) ) {
				// Last, and only for a holder of the token: this resolves the request's user. It must
				// be an application password: a browser's cookie is only good with a REST nonce, which
				// WordPress checks only after plugins have loaded.
				// Core accepts an application password only once it knows the request is REST, which is
				// after plugins load: this one check accepts it now, for the holder of this deployment's
				// token on this deployment's own route. Every other request keeps core's rule.
				add_filter( 'application_password_is_api_request', '__return_true', PHP_INT_MAX );
				if ( ( $GLOBALS['current_user'] ?? null ) instanceof \WP_User && ! $GLOBALS['current_user']->exists() ) {
					$GLOBALS['current_user'] = null;
				}
				try {
					$allowed = Receiver::authorized( true ) === true && Receiver::password() !== null && ! Site::suspended( get_current_user_id() );
				} finally {
					remove_filter( 'application_password_is_api_request', '__return_true', PHP_INT_MAX );
					// WordPress keeps the user it resolved, and which password it accepted, for the rest of
					// the request. Forget both, so the routes resolve the user again, as REST does, with
					// every sign-in check the mounted build adds.
					$GLOBALS['current_user'] = null;
					rest_application_password_collect_status( null );
				}
				if ( $allowed ) {
					return array( $record['build'], $mode, $match[1] );
				}
			}
		}

		return array( Site::live(), 'live', null );
	}

	private static function variables(): array {
		$variables = defined( 'SP_VARIABLES' ) && is_array( SP_VARIABLES ) ? SP_VARIABLES : array();
		$variables = apply_filters( 'sp_variables', $variables );

		return array_filter( is_array( $variables ) ? $variables : array(), static fn ( $value, $name ): bool => is_string( $name ) && is_string( $value ), ARRAY_FILTER_USE_BOTH );
	}

	public static function mail( mixed $accepted, mixed $payload ): mixed {
		if ( null !== $accepted || ! is_array( $payload ) ) {
			return $accepted;
		}
		$mail      = \SpacePress\Mail::wpMailArguments( $payload );
		$alt       = $mail['alt'];
		$configure = static function ( $mailer ) use ( $alt ): void {
			if ( null !== $alt && is_object( $mailer ) ) {
				$mailer->AltBody = $alt; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			}
		};
		add_action( 'phpmailer_init', $configure );
		try {
			return wp_mail( $mail['to'], $mail['subject'], $mail['message'], $mail['headers'] ) === true;
		} finally {
			remove_action( 'phpmailer_init', $configure );
		}
	}
}
