<?php

declare(strict_types=1);

namespace SpacePress\Render;

use SpacePress\Html;
use SpacePress\HttpError;
use SpacePress\Js;
use SpacePress\JsObject;

final class Forms {

	public const RETURN = '_sp_return';
	public const MARKER = '_flash';
	public const FORM = '_sp_form';
	public const TTL = 120;
	private const MAX_BYTES = 3000;
	private const COOKIE    = 'sp_flash_';

	private static ?array $flash = null;
	private static ?string $name = null;
	private static array $opened = array();

	public static function expire( ?string $template ): void {
		$name = self::$name;
		if ( null === $name || headers_sent() ) {
			return;
		}
		self::$name = null;
		$from = $_SERVER['HTTP_X_SP_TEMPLATE'] ?? null;
		$page = $_SERVER['HTTP_X_SP_FROM'] ?? null;
		if ( is_string( $from ) && '' !== $from && null !== $template && $from !== $template
			&& is_string( $page ) && $page !== self::without_marker( (string) ( $_SERVER['REQUEST_URI'] ?? '/' ) ) ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
			return;
		}
		header( 'Set-Cookie: ' . $name . '=; Max-Age=0; Path=/; HttpOnly; SameSite=Lax' . ( is_ssl() ? '; Secure' : '' ), false );
	}

	public static function reset(): void {
		self::$opened = array();
	}

	public static function attributes( string $action ): array {
		self::$opened[ $action ] = ( self::$opened[ $action ] ?? 0 ) + 1;

		return array(
			'method' => 'post',
			'action' => \SpacePress\Wp\Facade::url( '/actions/' . rawurlencode( $action ) ),
		) + self::enhanced() + self::outcome( $action );
	}

	private static function mine( string $action ): ?array {
		$flash = self::read()[ $action ] ?? null;
		if ( null === $flash ) {
			return null;
		}
		$form = (int) ( $flash['form'] ?? 1 );

		return $form === ( self::$opened[ $action ] ?? 0 ) ? $flash : null; // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
	}

	public static function outcome( string $action ): array {
		$flash = self::mine( $action );

		return null === $flash ? array() : array( 'data-sp-form-state' => is_array( $flash['error'] ?? null ) ? 'error' : 'success' );
	}

	public static function control( string $action, string $name, string $mode, ?string $option = null ): array {
		$flash = self::mine( $action );
		$error = $flash['error'] ?? null;
		if ( ! is_array( $error ) ) {
			return array();
		}
		$key    = str_ends_with( $name, '[]' ) ? substr( $name, 0, -2 ) : $name;
		$out    = array_key_exists( $key, (array) ( $error['fields'] ?? array() ) ) ? array( 'aria-invalid' => 'true' ) : array();
		$values = (array) ( $flash['values'] ?? array() );
		if ( 'value' === $mode && isset( $values[ $key ] ) && is_string( $values[ $key ] ) ) {
			$out['value'] = $values[ $key ];
		} elseif ( 'checked' === $mode ) {
			$sent = (array) ( $flash['lists'][ $key ] ?? ( isset( $values[ $key ] ) ? array( $values[ $key ] ) : array() ) );
			$out['checked'] = in_array( $option ?? 'on', $sent, true );
		}

		return $out;
	}

	public static function enhanced(): array {
		Navigation::used();

		return array(
			'data-wp-interactive' => Navigation::NAMESPACE,
			'data-wp-on--submit'  => 'actions.submit',
		);
	}

	public static function fields( string $action ): Html {
		$uri = (string) ( $_SERVER['REQUEST_URI'] ?? '/' );
		$out = array(
			Html::element(
				'input',
				array(
					'type'  => 'hidden',
					'name'  => self::RETURN,
					'value' => self::without_marker( $uri ),
				)
			),
		);
		if ( isset( self::$opened[ $action ] ) ) {
			$out[] = Html::element(
				'input',
				array(
					'type'  => 'hidden',
					'name'  => self::FORM,
					'value' => (string) self::$opened[ $action ],
				)
			);
		}
		if ( function_exists( 'is_user_logged_in' ) && is_user_logged_in() ) {
			$out[] = Html::element(
				'input',
				array(
					'type'  => 'hidden',
					'name'  => '_wpnonce',
					'value' => wp_create_nonce( 'wp_rest' ),
				)
			);
		}

		return Html::children( ...$out );
	}

	public static function posted(): bool {
		$type = strtolower( trim( explode( ';', (string) ( $_SERVER['CONTENT_TYPE'] ?? $_SERVER['HTTP_CONTENT_TYPE'] ?? '' ) )[0] ) );

		return 'application/x-www-form-urlencoded' === $type || 'multipart/form-data' === $type;
	}

	public static function decode( array $fields, string $body ): string {
		if ( str_starts_with( strtolower( (string) ( $_SERVER['CONTENT_TYPE'] ?? '' ) ), 'multipart/form-data' ) ) {
			throw new HttpError( 415, 'unsupported_media_type', 'A form that posts to an action is sent form-encoded; uploads go through the media API' );
		}
		$given = array();
		foreach ( \SpacePress\QueryString::parse( $body ) as [$name, $value] ) {
			if ( self::RETURN === $name || self::FORM === $name || '_wpnonce' === $name || '_locale' === $name || '_method' === $name ) {
				continue;
			}
			$name             = str_ends_with( $name, '[]' ) ? substr( $name, 0, -2 ) : $name;
			$given[ $name ][] = $value;
		}
		$input = array();
		foreach ( $given as $name => $values ) {
			$field = $fields[ $name ] ?? null;
			$type  = $field['type'] ?? 'text';
			$shape   = $field['shape'] ?? null;
			$strings = 'json' === $type && is_array( $shape ) && ( $shape['type'] ?? null ) === 'array'
				&& in_array( 'string', (array) ( $shape['items']['type'] ?? array() ), true );
			$list    = $strings || in_array( $type, array( 'select', 'refList', 'mediaList' ), true );
			if ( ! $list && count( $values ) > 1 ) {
				throw HttpError::invalidInput( "$name is sent more than once", HttpError::seg( $name ) );
			}
			$values = array_values( array_filter( $values, static fn ( string $v ): bool => '' !== $v ) );
			if ( $list ) {
				$item           = 'select' === $type || $strings ? 'text' : 'integer';
				$input[ $name ] = array_map( static fn ( string $v ) => self::scalar( $item, $v ), $values );
				continue;
			}
			if ( array() !== $values ) {
				$input[ $name ] = self::scalar( $type, $values[0] );
			}
		}
		// A checkbox that isn't checked isn't sent: a boolean field the form doesn't send is false.
		foreach ( $fields as $name => $field ) {
			if ( ( $field['type'] ?? null ) === 'boolean' && ! array_key_exists( $name, $input ) && ! isset( $field['default'] ) ) {
				$input[ $name ] = false;
			}
		}

		return array() === $input ? '{}' : (string) json_encode( $input, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_PRESERVE_ZERO_FRACTION );
	}

	private static function scalar( string $type, string $value ): mixed {
		$trimmed = trim( $value );

		return match ( $type ) {
			'integer', 'media', 'file' => preg_match( '/\A-?\d{1,15}\z/', $trimmed ) === 1 ? (int) $trimmed : $value,
			'real' => is_numeric( $trimmed ) && preg_match( '/\A[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?\z/', $trimmed ) === 1 ? (float) $trimmed : $value,
			'boolean' => match ( strtolower( $trimmed ) ) {
				'on', 'true', '1' => true, 'false', '0', 'off' => false, default => $value },
			default => $value,
		};
	}

	public static function redirect( string $action, string $body, mixed $result, ?array $problem ): array {
		$back = '/';
		foreach ( \SpacePress\QueryString::parse( $body ) as [$name, $value] ) {
			if ( self::RETURN === $name ) {
				$back = $value;
				break;
			}
		}
		if ( ! preg_match( '#\A/(?![/\\\\])[^\x00-\x20\x7f]*\z#', $back ) ) {
			$back = '/';
		}
		// The return is the request URI, which carries a subdirectory install's home path
		// (`/blog/join`); home_url() below adds that path, so it is taken off once here.
		$base = rtrim( (string) ( wp_parse_url( home_url( '/' ), PHP_URL_PATH ) ?? '/' ), '/' );
		if ( '' !== $base && preg_match( '#\A' . preg_quote( $base, '#' ) . '(?=[/?\#]|\z)#', $back ) === 1 ) {
			$back = '/' . ltrim( substr( $back, strlen( $base ) ), '/' );
		}
		$values = array();
		$lists = array();
		$form  = 1;
		foreach ( \SpacePress\QueryString::parse( $body ) as [$name, $value] ) {
			if ( self::FORM === $name && preg_match( '/\A[1-9]\d{0,5}\z/', $value ) === 1 ) {
				$form = (int) $value;
			}
		}
		if ( null !== $problem ) {
			foreach ( \SpacePress\QueryString::parse( $body ) as [$name, $value] ) {
				$name = str_ends_with( $name, '[]' ) ? substr( $name, 0, -2 ) : $name;
				if ( '' === $name || '_' === $name[0] || preg_match( '/pass(word)?|secret|token/i', $name ) ) {
					continue;
				}
				if ( isset( $values[ $name ] ) ) {
					$lists[ $name ] ??= array( $values[ $name ] );
					$lists[ $name ][] = $value;
				} else {
					$values[ $name ] = $value;
				}
			}
		}
		$flash  = array(
			'action' => $action,
			'form'   => $form,
			'at'     => time(),
			'result' => null === $problem ? $result : null,
			'error'  => null === $problem ? null : array(
				'code'    => (string) ( $problem['code'] ?? 'rejected' ),
				'message' => (string) ( $problem['detail'] ?? $problem['title'] ?? '' ),
				'fields'  => isset( $problem['pointer'] ) && is_string( $problem['pointer'] ) && '' !== $problem['pointer']
					? array( self::field( $problem['pointer'] ) => (string) ( $problem['detail'] ?? '' ) )
					: new \stdClass(),
			),
			'values' => array() === $values ? new \stdClass() : $values,
			'lists'  => array() === $lists ? new \stdClass() : $lists,
		);
		$sealed = self::seal( $flash );
		if ( strlen( $sealed ) > self::MAX_BYTES ) {
			$flash['values'] = new \stdClass();
			$flash['lists']  = new \stdClass();
			$sealed          = self::seal( $flash );
		}
		if ( strlen( $sealed ) > self::MAX_BYTES && null !== $flash['error'] ) {
			$flash['error']['message'] = mb_substr( $flash['error']['message'], 0, 200 );
			$flash['error']['fields']  = new \stdClass();
			$sealed                    = self::seal( $flash );
		}
		if ( strlen( $sealed ) > self::MAX_BYTES ) {
			$flash['result'] = null;
			$sealed          = self::seal( $flash );
		}
		$id = bin2hex( random_bytes( 6 ) );
		$location  = \SpacePress\Wp\AppRouter::href( self::without_marker( $back ) );
		$location .= ( str_contains( $location, '?' ) ? '&' : '?' ) . self::MARKER . '=' . $id;
		$cookie    = self::COOKIE . $id . '=' . $sealed . '; Max-Age=' . self::TTL . '; Path=/; HttpOnly; SameSite=Lax' . ( is_ssl() ? '; Secure' : '' );

		return array(
			303,
			array(
				'Location'      => home_url( $location ),
				'Set-Cookie'    => $cookie,
				'Cache-Control' => 'private, no-store',
			),
			'',
		);
	}

	/** The first segment of an RFC 6901 pointer: the form field it names. */
	private static function field( string $pointer ): string {
		$segment = explode( '/', ltrim( $pointer, '/' ) )[0];

		return str_replace( array( '~1', '~0' ), array( '/', '~' ), $segment );
	}

	public static function marked(): bool {
		return isset( $_GET[ self::MARKER ] );
	}

	public static function state( string $action ): JsObject {
		$flash = self::read()[ $action ] ?? null;
		$error = $flash['error'] ?? null;

		return new JsObject(
			array(
				'pending' => false,
				'error'   => is_array( $error ) ? new JsObject(
					array(
						'code'    => (string) ( $error['code'] ?? '' ),
						'message' => (string) ( $error['message'] ?? '' ),
						'fields'  => new JsObject( array_map( 'strval', (array) ( $error['fields'] ?? array() ) ) ),
					)
				) : null,
				'result'  => null === $flash ? null : Js::decodeJson( (string) json_encode( $flash['result'] ?? null ) ),
				'values'  => new JsObject( array_map( 'strval', (array) ( $flash['values'] ?? array() ) ) ),
			)
		);
	}

	private static function read(): array {
		if ( null !== self::$flash ) {
			return self::$flash;
		}
		self::$flash = array();
		$id          = $_GET[ self::MARKER ] ?? null;
		if ( ! is_string( $id ) || preg_match( '/\A[0-9a-f]{12}\z/', $id ) !== 1 ) {
			return self::$flash;
		}
		$name   = self::COOKIE . $id;
		$sealed = $_COOKIE[ $name ] ?? null;
		if ( ! is_string( $sealed ) ) {
			return self::$flash;
		}
		if ( ! headers_sent() ) {
			self::$name = $name;
			add_action( 'shutdown', static fn () => self::expire( null ), 0 );
		}
		$flash = self::open( $sealed );
		if ( null !== $flash && is_string( $flash['action'] ?? null ) && (int) ( $flash['at'] ?? 0 ) >= time() - self::TTL ) {
			self::$flash[ $flash['action'] ] = $flash;
		}

		return self::$flash;
	}

	private static function without_marker( string $uri ): string {
		$parts = explode( '?', $uri, 2 );
		if ( ! isset( $parts[1] ) ) {
			return $uri;
		}
		$kept = array_filter( explode( '&', $parts[1] ), static fn ( string $pair ): bool => '' !== $pair && self::MARKER !== explode( '=', $pair, 2 )[0] );

		return $parts[0] . ( array() === $kept ? '' : '?' . implode( '&', $kept ) );
	}

	private static function seal( array $flash ): string {
		$nonce = random_bytes( SODIUM_CRYPTO_SECRETBOX_NONCEBYTES );

		return rtrim( strtr( base64_encode( $nonce . sodium_crypto_secretbox( (string) json_encode( $flash, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE ), $nonce, self::key() ) ), '+/', '-_' ), '=' );
	}

	private static function open( string $sealed ): ?array {
		$raw = base64_decode( strtr( $sealed, '-_', '+/' ), true );
		if ( false === $raw || strlen( $raw ) <= SODIUM_CRYPTO_SECRETBOX_NONCEBYTES + SODIUM_CRYPTO_SECRETBOX_MACBYTES ) {
			return null;
		}
		$plain = sodium_crypto_secretbox_open( substr( $raw, SODIUM_CRYPTO_SECRETBOX_NONCEBYTES ), substr( $raw, 0, SODIUM_CRYPTO_SECRETBOX_NONCEBYTES ), self::key() );
		$flash = false === $plain ? null : json_decode( $plain, true );

		return is_array( $flash ) ? $flash : null;
	}

	private static function key(): string {
		static $key = null;

		return $key ??= hash( 'sha256', "spacepress-form-flash\0" . wp_salt( 'auth' ), true );
	}
}
