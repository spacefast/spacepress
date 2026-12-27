<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Js;
use SpacePress\JsUrl;
use SpacePress\QueryString;

/**
 * An address of this site: the one asked for, or that of a page or file. It is made here and nowhere else, so whatever
 * decides about an address (rules, the proxy) and whatever serves it (the router, files, Live, copies, caches) read the
 * same path from it. Those take this object and never text.
 *
 * Some addresses can be read in two ways, such as one with `//`, `..` or `%zz`. They aren't `$clear`: an app with rules
 * answers 400 or 404 there, and any other finds no page, or the page it always found.
 */
final class Address {

	/** What is no part of a path, or what two readers take for different paths. */
	private const UNCLEAR = '~[\x00-\x1f\\\\]|//|%(?![0-9A-Fa-f]{2})|%00|(?:^|/)(?:\.|%2e){1,2}(?:/|$)~i';

	/** The path below the home URL in the one spelling that rules, the proxy and the router compare. */
	public readonly string $path;
	/** Whether everyone reads the same path and query from it. */
	public readonly bool $clear;
	/** @var ?array<string, string|list<string>> {@see pairs()} */
	private ?array $pairs = null;

	/**
	 * @param string  $sent  the path below the home URL as it was sent, which is what a cache keeps a copy under
	 * @param string  $query what is after the `?`, as it was sent
	 * @param bool    $asked whether it is on the host this request names, and not on the home URL's
	 * @param bool    $odd   whether something was left out of `$sent`
	 * @param ?string $uri   {@see uri()}, when it isn't the home URL's folder with these two
	 */
	private function __construct( public readonly string $sent, public readonly string $query, private readonly bool $asked, bool $odd = false, private readonly ?string $uri = null ) {
		$slash = ! $odd && str_starts_with( $sent, '/' );
		if ( strlen( $sent ) === strspn( $sent, 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-_/' ) ) {
			$this->path  = $sent;
			$this->clear = $slash && ! str_contains( $sent, '//' );
			return;
		}
		$this->clear = $slash && 1 !== preg_match( self::UNCLEAR, $sent ) && mb_check_encoding( rawurldecode( $sent ), 'UTF-8' );
		// Browsers send some characters escaped, and need no escapes for letters, digits and -._~.
		$whole      = (string) preg_replace_callback( '/[^\x21-\x7E]|["<>^`{}]/', static fn ( array $m ): string => rawurlencode( $m[0] ), $sent );
		$this->path = ! $this->clear ? $sent : (string) preg_replace_callback( '/%(?:4[1-9A-F]|5[0-9A]|6[1-9A-F]|7[0-9AE]|3[0-9]|2[DE]|5F)/i', static fn ( array $m ): string => rawurldecode( $m[0] ), $whole );
	}

	/** An address below the home URL, as the app or WordPress writes it: `/notes/a?page=2`. */
	public static function of( string $text ): self {
		return self::below( $text, false, false );
	}

	private static function below( string $text, bool $asked, bool $odd ): self {
		[$path, $query] = array_pad( explode( '?', explode( '#', $text, 2 )[0], 2 ), 2, '' );
		return new self( $path, $query, $asked, $odd || str_contains( $text, '#' ), AppRouter::homePath() . $path . ( str_contains( $text, '?' ) ? "?$query" : '' ) );
	}

	/** A file's address, by its path below `public/`. */
	public static function file( string $name ): self {
		return self::of( '/' . implode( '/', array_map( rawurlencode( ... ), explode( '/', $name ) ) ) );
	}

	/** An address with the home URL's folder in it, or a whole URL of this site. Null for one outside that folder. */
	public static function from( string $url ): ?self {
		return self::read( (string) preg_replace( '~\Ahttps?://[^/?#]*~i', '', $url ), false );
	}

	/** @var ?array{list<string>, ?self} how `REQUEST_URI` can read while the address is this one */
	private static ?array $here = null;

	/** The address this request is for, or null outside the home URL's folder. */
	public static function here(): ?self {
		$uri = (string) ( $_SERVER['REQUEST_URI'] ?? '/' ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- Read as it was sent. The class says what of it is clear.
		if ( null === self::$here || ! in_array( $uri, self::$here[0], true ) ) {
			// WordPress puts a backslash before a quote in the address once plugins have loaded, so the quote is escaped before.
			$quoted     = self::unquoted( $uri );
			self::$here = array( array( $uri, $quoted, addslashes( $uri ), addslashes( $quoted ) ), self::read( $uri, true ) );
		}
		return self::$here[1];
	}

	/** The same, or the home page's outside that folder. */
	public static function here_or_home(): self {
		return self::here() ?? self::of( '/' );
	}

	/** Makes the rest of the request see this address, as if the visitor had asked for it. */
	public static function enter( self $address ): void {
		$_SERVER['REQUEST_URI']  = self::unquoted( $address->uri() );
		$_SERVER['QUERY_STRING'] = $address->query;
		self::$here              = array( array( $_SERVER['REQUEST_URI'], addslashes( $_SERVER['REQUEST_URI'] ) ), $address );
	}

	/** `REQUEST_URI` without a quote in its path. */
	public static function unquoted( string $uri ): string {
		$at = strcspn( $uri, '?' );
		return str_replace( "'", '%27', substr( $uri, 0, $at ) ) . substr( $uri, $at );
	}

	private static function read( string $uri, bool $asked ): ?self {
		[$path, $query] = array_pad( explode( '?', explode( '#', $uri, 2 )[0], 2 ), 2, '' );
		// As WordPress and WooCommerce read it: `//host/shop/` is the path `/host/shop/`, and not `/shop/` on another host.
		$whole = '/' . ltrim( $path, '/' );
		$base  = AppRouter::homePath();
		if ( '' !== $base && $whole !== $base && ! str_starts_with( $whole, $base . '/' ) ) {
			return null;
		}
		$own = substr( $whole, strlen( $base ) );
		return new self( '' === $own ? '/' : str_replace( "'", '%27', $own ), $query, $asked, $path !== $whole || str_contains( $uri, '#' ), self::unquoted( $uri ) );
	}

	/** The path with the home URL's folder, and the query, as they were sent. */
	public function uri(): string {
		return $this->uri ?? AppRouter::homePath() . $this->sent . ( '' === $this->query ? '' : '?' . $this->query );
	}

	/** This address on the host the visitor asked. */
	public function asked(): self {
		return new self( $this->sent, $this->query, true, ! $this->clear, $this->uri );
	}

	/** This address on the home URL's host, as everyone has it. */
	public function shared(): self {
		return new self( $this->sent, $this->query, false, ! $this->clear, $this->uri );
	}

	/** This address with less of its query, or without a `?`. */
	public function asking( ?string $query ): self {
		return new self( $this->sent, (string) $query, $this->asked, ! $this->clear, explode( '?', $this->uri(), 2 )[0] . ( null === $query ? '' : "?$query" ) );
	}

	/** Another path and query on the same host. An unclear address leads only to unclear ones. */
	public function to( string $text ): self {
		return self::below( $text, $this->asked, ! $this->clear );
	}

	/** Another path with the same query and host. */
	public function at( string $path ): self {
		return $this->to( $path . ( '' === $this->query ? '' : '?' . $this->query ) );
	}

	/** @param array<string, string|list<string>> $pairs {@see pairs()} */
	public function with( string $path, array $pairs ): self {
		$text = self::text( $pairs );
		return $this->to( str_replace( '?', '%3F', $path ) . ( '' === $text ? '' : '?' . $text ) );
	}

	public function same( self $other ): bool {
		return $this->path === $other->path && $this->pairs() === $other->pairs();
	}

	/** @return array<string, string|list<string>> the query by name, with a list for a name given more than once */
	public function pairs(): array {
		if ( null === $this->pairs ) {
			$this->pairs = array();
			foreach ( QueryString::parse( $this->query ) as [$name, $value] ) {
				$this->pairs[ $name ] = array_key_exists( $name, $this->pairs ) ? array( ...(array) $this->pairs[ $name ], $value ) : $value;
			}
		}
		return $this->pairs;
	}

	/** @param array<string, string|list<string>> $pairs {@see pairs()} */
	public static function text( array $pairs ): string {
		$out = array();
		foreach ( $pairs as $name => $values ) {
			foreach ( (array) $values as $value ) {
				$out[] = self::encode( (string) $name ) . '=' . self::encode( $value );
			}
		}
		return implode( '&', $out );
	}

	/** `encodeURIComponent`, and `'`, which a URL's query doesn't keep. */
	private static function encode( string $text ): string {
		return str_replace( "'", '%27', strtr( rawurlencode( $text ), Js::URI_MARKS ) );
	}

	/**
	 * The name of the host in small letters, without its port and last dot. Null when the visitor sent something that
	 * is no host with an optional port, such as `site.test:80?`.
	 */
	public function host(): ?string {
		if ( ! $this->asked ) {
			return JsUrl::parse( home_url( '/' ) )?->get( 'hostname' );
		}
		$sent = $_SERVER['HTTP_HOST'] ?? ''; // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- Checked here.
		$name = '(?=.{1,253}(?::|\z))[a-z0-9_](?:[a-z0-9_-]*[a-z0-9_])?(?:\.[a-z0-9_](?:[a-z0-9_-]*[a-z0-9_])?)*';
		if ( ! is_string( $sent ) || 1 !== preg_match( "~\\A($name|\\[[0-9a-f:.]{2,45}\\])\\.?(?::(\\d{1,5}))?\\z~iD", $sent, $match ) || (int) ( $match[2] ?? 80 ) > 65535 ) {
			return null;
		}
		return strtolower( $match[1] );
	}
}
