<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Viewer;

use function SpacePress\db;

final class AgentSkills {

	public const SCHEMA = 'https://schemas.agentskills.io/discovery/0.2.0/schema.json';
	private const PREFIXES = array(
		'/.well-known/agent-skills/' => false,
		'/.well-known/skills/'       => true,
	);
	private const LIMIT = 500;
	/** Zip timestamps are fixed, so the archive's bytes, and so its digest, depend on its files alone. */
	private const EPOCH = 315532800;

	public static function register( string $kind ): void {
		add_filter( 'do_parse_request', static fn ( bool $parse ): bool => self::parse( $parse, $kind ), 1 );
	}

	public static function parse( bool $parse, string $kind ): bool {
		$method = strtoupper( (string) ( $_SERVER['REQUEST_METHOD'] ?? 'GET' ) );
		if ( ! $parse || is_admin() || ! in_array( $method, array( 'GET', 'HEAD' ), true ) ) {
			return $parse;
		}
		$base = rtrim( (string) ( wp_parse_url( home_url( '/' ), PHP_URL_PATH ) ?? '/' ), '/' );
		$path = (string) ( wp_parse_url( (string) ( $_SERVER['REQUEST_URI'] ?? '/' ), PHP_URL_PATH ) ?? '/' );
		foreach ( self::PREFIXES as $prefix => $legacy ) {
			if ( str_starts_with( $path, $base . $prefix ) ) {
				$answer = self::answer( $kind, rawurldecode( substr( $path, strlen( $base . $prefix ) ) ), $legacy );
				self::emit( $answer, 'HEAD' === $method );
			}
		}

		return $parse;
	}

	public static function answer( string $kind, string $rest, bool $legacy = false ): array {
		MarkdownTwins::anonymous();
		if ( 'index.json' === $rest ) {
			$entries = array();
			foreach ( self::skills( $kind ) as $skill ) {
				$entries[] = $legacy ? self::legacy_entry( $skill ) : self::entry( $skill );
			}
			$index = $legacy ? array( 'skills' => $entries ) : array(
				'$schema' => self::SCHEMA,
				'skills'  => $entries,
			);
			$body  = (string) wp_json_encode( $index, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT );

			return array( 200, array( 'Content-Type' => 'application/json; charset=UTF-8' ) + self::headers(), $body . "\n" );
		}
		$file = $legacy ? '/(.+)' : '(?:/SKILL\.md|\.zip)';
		if ( preg_match( "#^([a-z0-9]+(?:-[a-z0-9]+)*)$file\$#D", $rest, $m ) === 1 && strlen( $m[1] ) <= 64 ) {
			$path = $legacy ? $m[2] : ( str_ends_with( $rest, '.zip' ) ? null : 'SKILL.md' );
			foreach ( self::skills( $kind, $m[1], 'SKILL.md' !== $path ) as $skill ) {
				if ( 'SKILL.md' === $path ) {
					return array( 200, array( 'Content-Type' => MarkdownTwins::CONTENT_TYPE ) + self::headers(), $skill['md'] );
				}
				if ( null !== $path && isset( $skill['files'][ $path ] ) && self::legacy_path( $path ) ) {
					return array( 200, array( 'Content-Type' => self::content_type( $path, $skill['files'][ $path ] ) ) + self::headers(), $skill['files'][ $path ] );
				}
				$zip = null === $path ? self::zip( $skill ) : null;
				if ( null !== $zip ) {
					return array(
						200,
						array(
							'Content-Type'        => 'application/zip',
							'Content-Disposition' => 'attachment; filename="' . $m[1] . '.zip"',
						) + self::headers(),
						$zip,
					);
				}
			}
		}

		return array( 404, array( 'Content-Type' => 'text/plain; charset=UTF-8' ) + self::headers(), "Not found\n" );
	}

	private static function entry( array $skill ): array {
		$slug = $skill['name'];
		$zip  = self::zip( $skill );

		return array(
			'name'        => $slug,
			'type'        => null === $zip ? 'skill-md' : 'archive',
			'description' => $skill['description'],
			'url'         => null === $zip ? "$slug/SKILL.md" : "$slug.zip",
			'digest'      => 'sha256:' . hash( 'sha256', $zip ?? $skill['md'] ),
		);
	}

	private static function legacy_entry( array $skill ): array {
		return array(
			'name'        => $skill['name'],
			'description' => $skill['description'],
			'files'       => array_merge( array( 'SKILL.md' ), array_values( array_filter( array_map( 'strval', array_keys( $skill['files'] ) ), self::legacy_path( ... ) ) ) ),
		);
	}

	/** 0.1 file paths are printable ASCII without `\`, `?`, `#`, `[` or `]`: others stay out of that index. */
	private static function legacy_path( string $path ): bool {
		return preg_match( '/^[\x20-\x7E]+$/D', $path ) === 1 && strpbrk( $path, '\\?#[]' ) === false;
	}

	private static function content_type( string $path, string $bytes ): string {
		if ( str_ends_with( strtolower( $path ), '.md' ) ) {
			return MarkdownTwins::CONTENT_TYPE;
		}

		return mb_check_encoding( $bytes, 'UTF-8' ) ? 'text/plain; charset=UTF-8' : 'application/octet-stream';
	}

	private static function skills( string $kind, ?string $requested = null, bool $files = true ): \Generator {
		$spec  = db()->schema()->collection( $kind );
		$slug  = (string) ( $spec['slug'] ?? 'slug' );
		$where = array( 'status' => 'published' );
		if ( null !== $requested ) {
			$where[ $slug ] = $requested;
		}
		$columns = ! $files && isset( $spec['columns']['files'] ) ? array( 'files' => false ) : null;
		$seen    = array();
		$viewer  = new Viewer( null );
		for ( $offset = 0; $offset < self::LIMIT; $offset += 10 ) {
			$rows = db()->findMany(
				$kind,
				array(
					'where'   => $where,
					'columns' => $columns,
					'orderBy' => array(
						$slug               => 'asc',
						$spec['primaryKey'] => 'asc',
					),
					'limit'   => 10,
					'offset'  => $offset,
				),
				$viewer
			);
			foreach ( $rows as $row ) {
				$name = (string) ( $row[ $slug ] ?? '' );
				if ( ( null !== $requested && $name !== $requested ) || strlen( $name ) > 64 || preg_match( '/^[a-z0-9]+(?:-[a-z0-9]+)*$/D', $name ) !== 1 || isset( $seen[ $name ] ) ) {
					continue;
				}
				if ( isset( $spec['content'] ) && ! array_key_exists( $spec['content'], $row ) ) {
					continue;
				}
				$post = get_post( (int) $row[ $spec['primaryKey'] ] );
				if ( ! $post instanceof \WP_Post || 'publish' !== $post->post_status || '' !== $post->post_password || ! KindUrls::published( $post ) ) {
					continue;
				}
				$seen[ $name ] = true;
				$description   = self::description( $spec, $row, $post );
				yield array(
					'name'        => $name,
					'description' => $description,
					'md'          => self::skill_md( $name, $description, $post ),
					'files'       => $files && ( $spec['columns']['files']['type'] ?? null ) === 'json' ? self::companions( $row['files'] ?? null ) : array(),
				);
				if ( null !== $requested ) {
					return;
				}
			}
			if ( count( $rows ) < 10 ) {
				return;
			}
		}
	}

	private static function description( array $spec, array $row, \WP_Post $post ): string {
		$given   = ( $spec['columns']['description']['type'] ?? null ) === 'text' ? (string) ( $row['description'] ?? '' ) : '';
		$excerpt = isset( $spec['excerpt'] ) ? (string) ( $row[ $spec['excerpt'] ] ?? '' ) : $post->post_excerpt;
		$text    = '' !== trim( $given ) ? $given : ( '' !== trim( $excerpt ) ? $excerpt : $post->post_title );
		$text    = trim( (string) preg_replace( '/\s+/u', ' ', html_entity_decode( wp_strip_all_tags( $text ), ENT_QUOTES | ENT_HTML5, 'UTF-8' ) ) );

		return mb_substr( '' === $text ? $post->post_name : $text, 0, 1024 );
	}

	private static function skill_md( string $name, string $description, \WP_Post $post ): string {
		$body      = MarkdownTwins::post( $post );
		$yaml_name = preg_match( '/^(?:null|true|false|yes|no|on|off|~|\d+)$/i', $name ) === 1
			? (string) wp_json_encode( $name, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE )
			: $name;

		return "---\nname: $yaml_name\ndescription: " . wp_json_encode( $description, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE ) . "\n---\n" . ( '' === $body ? '' : "\n" . $body );
	}

	private static function companions( mixed $manifest ): array {
		$manifest = json_decode( is_string( $manifest ) ? $manifest : (string) \SpacePress\Js::jsonStringify( $manifest ), true );
		$out      = array();
		foreach ( is_array( $manifest ) ? $manifest : array() as $path => $entry ) {
			$path = (string) $path;
			if ( ! is_array( $entry ) || ! self::shareable( $path ) ) {
				continue;
			}
			$bytes = isset( $entry['text'] ) && is_string( $entry['text'] ) ? $entry['text']
				: ( isset( $entry['base64'] ) && is_string( $entry['base64'] ) ? base64_decode( $entry['base64'], true ) : false );
			if ( ! is_string( $bytes ) || hash( 'sha256', $bytes ) !== ( $entry['sha256'] ?? null ) || strlen( $bytes ) !== ( $entry['size'] ?? null ) ) {
				continue;
			}
			$out[ $path ] = $bytes;
		}
		ksort( $out, SORT_STRING );

		return $out;
	}

	private static function shareable( string $path ): bool {
		if ( '' === $path || str_starts_with( $path, '/' ) || str_contains( $path, '\\' ) || 'SKILL.md' === $path ) {
			return false;
		}
		foreach ( explode( '/', $path ) as $part ) {
			if ( '' === $part || '..' === $part || str_starts_with( $part, '.' ) ) {
				return false;
			}
		}
		$name = strtolower( basename( $path ) );

		return preg_match( '/\.(pem|key|p12)$|^id_(rsa|ed25519|ecdsa|dsa)/', $name ) !== 1;
	}

	private static function zip( array $skill ): ?string {
		if ( array() === $skill['files'] || ! class_exists( \ZipArchive::class ) ) {
			return null;
		}
		$tmp = tempnam( get_temp_dir(), 'sp-skill-' );
		if ( false === $tmp ) {
			return null;
		}
		$zip = new \ZipArchive();
		if ( true !== $zip->open( $tmp, \ZipArchive::OVERWRITE ) ) {
			unlink( $tmp ); // phpcs:ignore WordPress.WP.AlternativeFunctions.unlink_unlink -- A temporary file this request made.
			return null;
		}
		foreach ( array( 'SKILL.md' => $skill['md'] ) + $skill['files'] as $path => $bytes ) {
			$path = (string) $path;
			$zip->addFromString( $path, $bytes );
			$zip->setCompressionName( $path, \ZipArchive::CM_STORE );
			$zip->setMtimeName( $path, self::EPOCH );
		}
		$zip->close();
		$bytes = (string) file_get_contents( $tmp );
		unlink( $tmp ); // phpcs:ignore WordPress.WP.AlternativeFunctions.unlink_unlink -- A temporary file this request made.

		return '' === $bytes ? null : $bytes;
	}

	private static function headers(): array {
		return array(
			'X-Content-Type-Options'      => 'nosniff',
			'Access-Control-Allow-Origin' => '*',
			'Cache-Control'               => 'public, max-age=300',
		);
	}

	private static function emit( array $answer, bool $head ): never {
		[$status, $headers, $body] = $answer;
		status_header( $status );
		foreach ( $headers as $name => $value ) {
			header( "$name: $value", true );
		}
		if ( ! $head ) {
			echo $body; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- A Markdown, JSON or zip document, not HTML.
		}
		exit;
	}
}
