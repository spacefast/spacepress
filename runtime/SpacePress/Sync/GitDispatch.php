<?php

declare(strict_types=1);

namespace SpacePress\Sync;

use SpacePress\Env;
use SpacePress\HttpError;
use SpacePress\Http;
use SpacePress\Jobs\Jobs;

final class GitDispatch {

	public const JOB               = 'spacepress.git-dispatch';
	public const EVENT             = 'spacepress-content-changed';
	public const SECRET            = 'sp/github-dispatch-token';
	public const REPOSITORY_OPTION = 'sp_git_dispatch_repository';
	private const KEY              = 'dispatch';
	private const WINDOW_S         = 60;
	private const NO_SECRETS       = 'SP_GITHUB_DISPATCH_TOKEN is not set, and this WordPress has no Secrets API to keep one (it is in WordPress 7.2): saves send nothing, and the hourly sync still runs';
	private const UNAVAILABLE      = 'SP_GITHUB_DISPATCH_TOKEN is not set, and the Secrets API is unavailable (its provider or key is broken), so a stored token cannot be read';
	private const NO_TOKEN         = 'no token is set: wp spacepress git-dispatch set --token, or SP_GITHUB_DISPATCH_TOKEN';
	private const USAGE            = 'Usage: git-dispatch status | set --repo=<owner/name> [--token] (the token on stdin) | clear [--token]';

	private static bool $quiet = false;

	public static function spec(): array {
		return array(
			'input'   => array(),
			'handler' => self::deliver( ... ),
			'retries' => 5,
			'agents'  => false,
		);
	}

	public static function quietly( callable $fn ): mixed { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Preserve the existing PHP parameter name.
		$was         = self::$quiet;
		self::$quiet = true;
		try {
			return $fn();
		} finally {
			self::$quiet = $was;
		}
	}

	public static function written( string $op, string $collection, array $row, ?array $previous ): void {
		if ( self::$quiet || ( \SpacePress\db()->schema()->collection( $collection )['sync'] ?? null ) === null || self::problem() !== null ) {
			return;
		}
		$window = Env::get( 'SP_GITHUB_DISPATCH_WINDOW' );
		$delay  = null !== $window && preg_match( '/^\d{1,5}$/D', $window ) ? (int) $window : self::WINDOW_S;
		Jobs::enqueue(
			self::JOB,
			array(),
			array(
				'key'   => self::KEY,
				'delay' => $delay,
			)
		);
	}

	public static function repository(): ?string {
		$repo = Env::get( 'SP_GITHUB_REPOSITORY' );
		if ( null === $repo || '' === $repo ) {
			$repo = function_exists( 'get_option' ) ? get_option( self::REPOSITORY_OPTION, '' ) : '';
		}

		return is_string( $repo ) && self::valid_repository( $repo ) ? $repo : null;
	}

	private static function valid_repository( string $repo ): bool {
		return preg_match( '#^[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+$#D', $repo ) === 1 && ! preg_match( '#(^|/)\.{1,2}(/|$)#', $repo );
	}

	private static function problem(): ?string {
		if ( self::repository() === null ) {
			return 'no repository is set: wp spacepress git-dispatch set --repo=<owner/name>';
		}
		if ( ( Env::get( 'SP_GITHUB_DISPATCH_TOKEN' ) ?? '' ) === '' && ! function_exists( 'wp_get_secret' ) ) {
			return self::NO_SECRETS;
		}

		return null;
	}

	private static function secrets_available(): bool {
		return function_exists( 'wp_is_secrets_api_available' ) && wp_is_secrets_api_available() && function_exists( 'wp_get_secret' );
	}

	public static function secretsWritable(): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return function_exists( 'wp_is_secrets_api_available' ) && wp_is_secrets_api_available()
			&& ( ! function_exists( 'wp_secrets_provider_is_writable' ) || wp_secrets_provider_is_writable() );
	}

	private static function token(): array {
		$token = Env::get( 'SP_GITHUB_DISPATCH_TOKEN' );
		if ( null !== $token && '' !== $token ) {
			return array( $token, 'environment' );
		}
		if ( ! self::secrets_available() ) {
			return array( null, function_exists( 'wp_get_secret' ) ? self::UNAVAILABLE : self::NO_SECRETS );
		}
		$secret = wp_get_secret( self::SECRET );
		if ( null === $secret ) {
			return array( null, self::NO_TOKEN );
		}
		if ( function_exists( 'is_wp_error' ) && is_wp_error( $secret ) ) {
			throw new \RuntimeException( 'the dispatch token is stored but unreadable: ' . $secret->get_error_message() );
		}

		return array( (string) $secret->reveal(), 'secrets' );
	}

	public static function deliver( array $input, array $ctx ): void {
		$repo = self::repository();
		if ( null === $repo ) {
			return;
		}
		[$token, $why] = self::token();
		if ( null === $token ) {
			throw new \RuntimeException( "content changed but the repository can't be told: $why" );
		}
		$api      = rtrim( Env::get( 'SP_GITHUB_API_URL' ) ?? 'https://api.github.com', '/' );
		$body     = \SpacePress\Js::jsonStringify(
			array(
				'event_type'     => self::EVENT,
				'client_payload' => array( 'site' => function_exists( 'home_url' ) ? home_url() : '' ),
			)
		) ?? '{}';
		$response = Http::post(
			"$api/repos/$repo/dispatches",
			$body,
			array(
				'Accept'               => 'application/vnd.github+json',
				'Authorization'        => 'Bearer ' . $token,
				'Content-Type'         => 'application/json',
				'User-Agent'           => 'spacepress-runtime',
				'X-GitHub-Api-Version' => '2022-11-28',
			)
		);
		if ( $response['status'] < 200 || $response['status'] > 299 ) {
			$hint = in_array( $response['status'], array( 401, 403, 404 ), true ) ? ' (the token needs contents: write on ' . $repo . ')' : '';
			throw new \RuntimeException( "GitHub answered {$response['status']} to the repository_dispatch$hint" );
		}
	}

	public static function cli( array $args, array $flags ): array {
		$usage = static fn () => new HttpError( 400, 'invalid_command', self::USAGE );

		return match ( $args[0] ?? '' ) {
			'status' => self::status(),
			'set' => self::set( $flags ),
			'clear' => self::clear( isset( $flags['token'] ) ),
			default => throw $usage(),
		};
	}

	private static function status(): array {
		$env        = Env::get( 'SP_GITHUB_DISPATCH_TOKEN' );
		$stored     = false;
		$unreadable = null;
		if ( ( null === $env || '' === $env ) && self::secrets_available() ) {
			$secret     = wp_get_secret( self::SECRET );
			$stored     = null !== $secret && ! ( function_exists( 'is_wp_error' ) && is_wp_error( $secret ) );
			$unreadable = null !== $secret && ! $stored ? 'the dispatch token is stored but unreadable: ' . $secret->get_error_message() : null;
		}

		$token = ( $env ?? '' ) !== '' ? 'environment' : ( $stored ? 'secrets' : null );

		return array(
			'repository'     => self::repository(),
			'repositoryFrom' => ( Env::get( 'SP_GITHUB_REPOSITORY' ) ?? '' ) !== '' ? 'environment' : 'option',
			'token'          => $token,
			'secretsApi'     => function_exists( 'wp_is_secrets_api_available' ) ? wp_is_secrets_api_available() : null,
			'event'          => self::EVENT,
			'problem'        => self::problem() ?? ( null !== $token ? null : ( ! self::secrets_available() ? self::UNAVAILABLE : ( $unreadable ?? self::NO_TOKEN ) ) ),
		);
	}

	private static function set( array $flags ): array {
		$repo = $flags['repo'] ?? null;
		if ( null !== $repo ) {
			if ( ! is_string( $repo ) || ! self::valid_repository( $repo ) ) {
				throw HttpError::invalidInput( '--repo must be owner/name', '/repo' );
			}
			update_option( self::REPOSITORY_OPTION, $repo, false );
		}
		if ( isset( $flags['token'] ) ) {
			if ( true !== $flags['token'] ) {
				// A value on the command line would be in the shell's history and the process list.
				throw HttpError::invalidInput( '--token takes no value: pipe the token on stdin', '/token' );
			}
			self::storeToken( defined( 'STDIN' ) ? trim( (string) stream_get_contents( STDIN ) ) : '' );
		}
		if ( null === $repo && ! isset( $flags['token'] ) ) {
			throw HttpError::invalidInput( self::USAGE );
		}

		return self::status();
	}

	public static function storeToken( string $token ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( ! self::secretsWritable() ) {
			throw new HttpError( 409, 'secrets_unavailable', 'This WordPress has no writable Secrets API, so the token is never stored in the database: set SP_GITHUB_DISPATCH_TOKEN in the environment or wp-config.php instead.' );
		}
		if ( '' === $token || preg_match( '/\s/', $token ) ) {
			throw HttpError::invalidInput( 'the token on stdin is empty or has whitespace in it', '/token' );
		}
		$done = wp_set_secret( self::SECRET, $token );
		if ( function_exists( 'is_wp_error' ) && is_wp_error( $done ) ) {
			throw new HttpError( 500, 'secrets_error', 'The Secrets API refused the token: ' . $done->get_error_message() );
		}
	}

	private static function clear( bool $token ): array {
		delete_option( self::REPOSITORY_OPTION );
		if ( $token && function_exists( 'wp_delete_secret' ) && self::secretsWritable() ) {
			wp_delete_secret( self::SECRET );
		}

		return self::status();
	}
}
