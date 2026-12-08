<?php

declare(strict_types=1);

namespace SpacePress\Abilities;

use SpacePress\Extensions;
use SpacePress\HttpError;
use SpacePress\Wp\Abilities\Invoke;
use SpacePress\Wp\Abilities\Register;

final class Module {

	private static ?\Closure $enqueue = null;

	public static function jobs( callable $enqueue ): void {
		self::$enqueue = $enqueue( ... );
	}

	public static function enqueuer(): ?\Closure {
		return self::$enqueue;
	}

	public static function register(): void {
		if ( ! function_exists( 'wp_register_ability' ) ) {
			return;
		}
		add_action( 'wp_abilities_api_categories_init', array( Register::class, 'categories' ) );
		add_action( 'wp_abilities_api_init', array( Register::class, 'abilities' ) );
		add_action( 'mcp_adapter_init', array( Register::class, 'mcp' ) );
		add_filter( 'mcp_adapter_create_default_server', static fn ( mixed $create ): bool => (bool) $create && \SpacePress\Wp\Facade::path() === null );
		add_filter( 'wp_ability_validate_input', array( Register::class, 'validate' ), 10, 3 );
		add_filter( 'rest_pre_dispatch', array( Register::class, 'jsonInput' ), -1, 3 );
		add_filter( 'rest_pre_dispatch', array( Register::class, 'startSanitizing' ), 0, 3 );
		add_filter( 'rest_pre_dispatch', array( Register::class, 'discardShortCircuit' ), PHP_INT_MAX, 3 );
		add_filter( 'rest_request_before_callbacks', array( Register::class, 'beginCallbacks' ), 0, 3 );
		add_filter( 'rest_request_before_callbacks', array( Register::class, 'beforePermission' ), PHP_INT_MAX, 3 );
		add_filter( 'rest_dispatch_request', array( Register::class, 'beforeExecute' ), PHP_INT_MAX, 2 );
		add_filter( 'rest_post_dispatch', array( Register::class, 'dispatched' ), 0, 3 );
		add_filter( 'sp_identity_rest_cookie_route', array( Register::class, 'cookieRoute' ), 10, 2 );
		// An internal dispatch (rest_do_request, the API's run of an action) skips rest_post_dispatch:
		// the operation's own headers go on the run response here.
		add_filter( 'rest_request_after_callbacks', array( Register::class, 'answered' ), 0, 3 );
		Extensions::cli( 'abilities', static fn (): array => array_map( Register::describe( ... ), Register::operations() ) );
		Extensions::cli( 'run', self::run( ... ) );
	}

	private static function run( array $args, array $flags ): mixed {
		$name    = $args[0] ?? throw HttpError::invalidInput( 'Usage: wp spacepress run <ability> [--input=<json>]' );
		$ability = wp_get_ability( $name ) ?? throw HttpError::notFound( "Unknown ability '$name'" );
		$input   = null;
		if ( isset( $flags['input'] ) ) {
			try {
				$input = \SpacePress\Js::decodeJson( (string) $flags['input'] );
			} catch ( \JsonException $e ) {
				throw new HttpError( 400, 'invalid_json', '--input is not valid JSON: ' . $e->getMessage(), '/input' );
			}
		}
		$result = $ability->execute( $input );

		return $result instanceof \WP_Error ? Invoke::throw( $result ) : $result;
	}
}
