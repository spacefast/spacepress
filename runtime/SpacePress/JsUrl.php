<?php
declare(strict_types=1);
namespace SpacePress;

use SpacePress\Vendor\Rowbot\URL\Exception\TypeError as UrlParseError;
use SpacePress\Vendor\Rowbot\URL\URL as WhatwgUrl;

/**
 * WHATWG `URL`. PHP's Uri\WhatWg\Url reads an ordinary ASCII address; the bundled rowbot/url (MIT) takes
 * every other one, and any URL that is written to or whose `searchParams` is read, because the PHP class
 * is immutable and has no live query list. Both implement the URL Standard parser.
 * See docs/decisions/2026-11-07-stdlib-objects.md. Parse failures are JavaScript TypeErrors.
 */
final class JsUrl implements \Stringable {

	public const PROPERTIES = array( 'href', 'origin', 'protocol', 'username', 'password', 'host', 'hostname', 'port', 'pathname', 'search', 'hash' );
	public const WRITABLE   = array( 'href', 'protocol', 'username', 'password', 'host', 'hostname', 'port', 'pathname', 'search', 'hash' );

	private ?JsUrlSearchParams $params = null;

	private function __construct( private \Uri\WhatWg\Url|WhatwgUrl $url ) {}

	public static function construct( mixed $url, mixed $base = JsUndefined::Value ): self {
		$url_text  = self::text( $url );
		$base_text = JsUndefined::Value === $base ? null : self::text( $base );
		try {
			return new self( self::native( $url_text, $base_text ) ?? new WhatwgUrl( $url_text, $base_text ) );
		} catch ( UrlParseError $e ) {
			throw new JsError( $e->getMessage(), 'TypeError' );
		}
	}

	public static function parse( mixed $url, mixed $base = JsUndefined::Value ): self|null {
		$url_text  = self::text( $url );
		$base_text = JsUndefined::Value === $base ? null : self::text( $base );
		try {
			return new self( self::native( $url_text, $base_text ) ?? new WhatwgUrl( $url_text, $base_text ) );
		} catch ( UrlParseError ) {
			return null; }
	}

	public static function canParse( mixed $url, mixed $base = JsUndefined::Value ): bool {
		$url_text  = self::text( $url );
		$base_text = JsUndefined::Value === $base ? null : self::text( $base );
		return null !== self::native( $url_text, $base_text ) || WhatwgUrl::canParse( $url_text, $base_text );
	}

	/**
	 * The address parsed by PHP, or null for the bundled parser to decide. The two can apply different
	 * IDNA rules, so Unicode, percent-encoded input, punycode and whitespace stay on the bundled one, as
	 * do `blob:`, whose origin is that of the address inside it, and `file:`, where PHP keeps a first folder
	 * such as `C:x` through `..` as if it were a drive. So does an address PHP refuses: it refuses some
	 * valid hosts (`https://4294967296a/`), and the bundled parser's errors name the fault.
	 */
	private static function native( string $url, ?string $base ): ?\Uri\WhatWg\Url {
		$other = '/[^!-~]|%|xn--|^(?:blob|file):/i';
		if ( 1 === preg_match( $other, $url ) || null !== $base && 1 === preg_match( $other, $base ) ) {
			return null;
		}
		$base_url = null === $base ? null : \Uri\WhatWg\Url::parse( $base );
		return null !== $base && null === $base_url ? null : \Uri\WhatWg\Url::parse( $url, $base_url );
	}

	/** The mutable URL, which this object keeps from the first write or `searchParams` read on. */
	private function live(): WhatwgUrl {
		if ( $this->url instanceof \Uri\WhatWg\Url ) {
			$this->url = new WhatwgUrl( $this->url->toAsciiString() );
		}
		return $this->url;
	}

	public function get( string $name ): string|JsUrlSearchParams {
		if ( 'searchParams' === $name ) {
			return $this->params ??= JsUrlSearchParams::of( $this->live()->searchParams ); }
		if ( ! in_array( $name, self::PROPERTIES, true ) ) {
			throw new JsError( 'Unsupported URL property ' . $name, 'TypeError' ); }
		$url = $this->url;
		if ( $url instanceof WhatwgUrl ) {
			// A `blob:` address has the origin of the address after it. The bundled parser also reads one
			// from the first folder of `blob:/https:a.b`, and throws on `blob://a.b`, which has no folder.
			if ( 'origin' === $name && 'blob:' === $url->protocol && '/' === ( $url->pathname[0] ?? '/' ) ) {
				return 'null';
			}
			return $url->$name;
		}
		return match ( $name ) {
			'href' => $url->toAsciiString(),
			'origin' => in_array( $url->getScheme(), array( 'http', 'https', 'ws', 'wss', 'ftp' ), true ) ? $url->getScheme() . '://' . self::host( $url ) : 'null',
			'protocol' => $url->getScheme() . ':',
			'username' => $url->getUsername() ?? '',
			'password' => $url->getPassword() ?? '',
			'host' => self::host( $url ),
			'hostname' => $url->getAsciiHost() ?? '',
			'port' => (string) $url->getPort(),
			'pathname' => $url->getPath(),
			'search' => self::prefixed( '?', $url->getQuery() ),
			'hash' => self::prefixed( '#', $url->getFragment() ),
		};
	}

	private static function host( \Uri\WhatWg\Url $url ): string {
		return $url->getAsciiHost() . self::prefixed( ':', (string) $url->getPort() );
	}

	/** An empty query or fragment reads as '', without its mark. */
	private static function prefixed( string $mark, ?string $part ): string {
		return null === $part || '' === $part ? '' : $mark . $part;
	}

	public function set( string $name, mixed $value ): void {
		if ( ! in_array( $name, self::WRITABLE, true ) ) {
			throw new JsError( 'Cannot assign to URL property ' . $name, 'TypeError' ); }
		$text = self::text( $value );
		try {
			$this->live()->$name = $text;
		} catch ( UrlParseError $e ) {
			throw new JsError( $e->getMessage(), 'TypeError' );
		}
	}

	public function toString(): string {
		return $this->get( 'href' ); }
	public function toJSON(): string {
		return $this->toString(); }
	public function __toString(): string {
		return $this->toString(); }

	/** USVString conversion: a JavaScript value to text, lone surrogates already replaced by PHP's UTF-8. */
	private static function text( mixed $value ): string {
		return $value instanceof self ? $value->toString() : Js::str( $value );
	}
}
