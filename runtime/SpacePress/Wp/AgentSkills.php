<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Viewer;

use function SpacePress\db;

/**
 * Public agent skills (agentskills.io discovery 0.2.0) from the one kind `defineConfig({ agentSkills })`
 * names:
 *
 * - `/.well-known/agent-skills/index.json` lists every published item a signed-out visitor may read,
 *   each with the SHA-256 of the exact bytes its URL answers;
 * - `/.well-known/agent-skills/<slug>/SKILL.md` is the item as a skill file: `name` and
 *   `description` front matter, then its content as Markdown;
 * - `/.well-known/agent-skills/<slug>.zip` is the folder, for an item with companion files (its
 *   `files` field, as `spacepress sync` keeps it from `skills/<slug>/`).
 *
 * `/.well-known/skills/` answers the same, for clients of the 0.1 path. Nothing else is ever listed:
 * drafts, private and password-protected items, other kinds and every non-public field stay out,
 * because each item is read as an anonymous viewer through the kind's own rules.
 */
final class AgentSkills {

	public const SCHEMA    = 'https://schemas.agentskills.io/discovery/0.2.0/schema.json';
	private const PREFIXES = array( '/.well-known/agent-skills/', '/.well-known/skills/' );
	/** Items listed at most; the index is one document. */
	private const LIMIT = 500;
	/** Zip timestamps are fixed, so the archive's bytes, and so its digest, depend on its files alone. */
	private const EPOCH = 315532800;

	public static function register( string $kind ): void {
		add_filter( 'do_parse_request', static fn ( bool $parse ): bool => self::parse( $parse, $kind ), 1 );
	}

	/** do_parse_request: answer the discovery paths before WordPress parses them. */
	public static function parse( bool $parse, string $kind ): bool {
		$method = strtoupper( (string) ( $_SERVER['REQUEST_METHOD'] ?? 'GET' ) );
		if ( ! $parse || is_admin() || ! in_array( $method, array( 'GET', 'HEAD' ), true ) ) {
			return $parse;
		}
		$base = rtrim( (string) ( wp_parse_url( home_url( '/' ), PHP_URL_PATH ) ?? '/' ), '/' );
		$path = (string) ( wp_parse_url( (string) ( $_SERVER['REQUEST_URI'] ?? '/' ), PHP_URL_PATH ) ?? '/' );
		foreach ( self::PREFIXES as $prefix ) {
			if ( str_starts_with( $path, $base . $prefix ) ) {
				$answer = self::answer( $kind, substr( $path, strlen( $base . $prefix ) ) );
				self::emit( $answer, 'HEAD' === $method );
			}
		}

		return $parse;
	}

	/**
	 * What a discovery path answers: status, headers and body.
	 *
	 * @return array{0: int, 1: array<string, string>, 2: string}
	 */
	public static function answer( string $kind, string $rest ): array {
		$skills = self::skills( $kind );
		if ( 'index.json' === $rest ) {
			$entries = array();
			foreach ( $skills as $slug => $skill ) {
				$entries[] = array(
					'name'        => $slug,
					'type'        => null === $skill['zip'] ? 'skill-md' : 'archive',
					'description' => $skill['description'],
					'url'         => null === $skill['zip'] ? "$slug/SKILL.md" : "$slug.zip",
					'digest'      => 'sha256:' . hash( 'sha256', $skill['zip'] ?? $skill['md'] ),
				);
			}
			$body = (string) wp_json_encode(
				array(
					'$schema' => self::SCHEMA,
					'skills'  => $entries,
				),
				JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT
			);

			return array( 200, array( 'Content-Type' => 'application/json; charset=UTF-8' ) + self::headers(), $body . "\n" );
		}
		if ( preg_match( '#^([a-z0-9]+(?:-[a-z0-9]+)*)(?:/SKILL\.md|\.zip)$#D', $rest, $m ) === 1 && isset( $skills[ $m[1] ] ) ) {
			$skill = $skills[ $m[1] ];
			if ( str_ends_with( $rest, '.md' ) ) {
				return array( 200, array( 'Content-Type' => MarkdownTwins::CONTENT_TYPE ) + self::headers(), $skill['md'] );
			}
			if ( null !== $skill['zip'] ) {
				return array(
					200,
					array(
						'Content-Type'        => 'application/zip',
						'Content-Disposition' => 'attachment; filename="' . $m[1] . '.zip"',
					) + self::headers(),
					$skill['zip'],
				);
			}
		}

		return array( 404, array( 'Content-Type' => 'text/plain; charset=UTF-8' ) + self::headers(), "Not found\n" );
	}

	/**
	 * The kind's published items a signed-out visitor may read, by slug: each one's SKILL.md and,
	 * with companion files, its zip.
	 *
	 * @return array<string, array{description: string, md: string, zip: ?string}>
	 */
	public static function skills( string $kind ): array {
		$spec  = db()->schema()->collection( $kind );
		$slug  = (string) ( $spec['slug'] ?? 'slug' );
		$files = ( $spec['columns']['files']['type'] ?? null ) === 'json' ? 'files' : null;
		$rows  = db()->findMany(
			$kind,
			array(
				'where'   => array( 'status' => 'published' ),
				'orderBy' => array( $slug => 'asc' ),
				'limit'   => self::LIMIT,
			),
			new Viewer( null )
		);
		$out   = array();
		foreach ( $rows as $row ) {
			$name = (string) ( $row[ $slug ] ?? '' );
			$post = get_post( (int) $row[ $spec['primaryKey'] ] );
			// Agent Skills names: 1-64 lowercase letters, digits and single hyphens.
			if ( strlen( $name ) > 64 || preg_match( '/^[a-z0-9]+(?:-[a-z0-9]+)*$/D', $name ) !== 1 || isset( $out[ $name ] ) ) {
				continue;
			}
			// Read through the kind's own rule as a signed-out visitor (the findMany above), published,
			// with no password and no unpublished ancestor.
			if ( ! $post instanceof \WP_Post || 'publish' !== $post->post_status || '' !== $post->post_password || ! KindUrls::published( $post ) ) {
				continue;
			}
			$description  = self::description( $spec, $row, $post );
			$md           = self::skill_md( $name, $description, $post );
			$companions   = null === $files ? array() : self::companions( $row[ $files ] ?? null );
			$out[ $name ] = array(
				'description' => $description,
				'md'          => $md,
				'zip'         => array() === $companions ? null : self::zip( $name, $md, $companions ),
			);
		}

		return $out;
	}

	/** A `description` field, else the excerpt, else the title: one plain line of at most 1024 characters. */
	private static function description( array $spec, array $row, \WP_Post $post ): string {
		$given = ( $spec['columns']['description']['type'] ?? null ) === 'text' ? (string) ( $row['description'] ?? '' ) : '';
		$text  = '' !== trim( $given ) ? $given : ( '' !== trim( $post->post_excerpt ) ? $post->post_excerpt : $post->post_title );
		$text  = trim( (string) preg_replace( '/\s+/u', ' ', html_entity_decode( wp_strip_all_tags( $text ), ENT_QUOTES | ENT_HTML5, 'UTF-8' ) ) );

		return mb_substr( '' === $text ? $post->post_name : $text, 0, 1024 );
	}

	/** SKILL.md: `name` and `description` front matter, then the content as WordPress shows it. */
	private static function skill_md( string $name, string $description, \WP_Post $post ): string {
		$body = MarkdownTwins::post( $post );

		return "---\nname: $name\ndescription: " . wp_json_encode( $description, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE ) . "\n---\n" . ( '' === $body ? '' : "\n" . $body );
	}

	/**
	 * Companion files a bundle keeps: each one's bytes, checked against its SHA-256 and size. Hidden
	 * files and key files never leave the site, and an entry whose bytes don't match is left out.
	 *
	 * @return array<string, string> path → bytes, sorted by path
	 */
	private static function companions( mixed $manifest ): array {
		// Stored JSON reads back as runtime objects: its JSON text is the plain form to walk.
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

	/** The folder as a zip with fixed timestamps and stored entries: the same files give the same bytes. */
	private static function zip( string $name, string $md, array $companions ): ?string {
		if ( ! class_exists( \ZipArchive::class ) ) {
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
		foreach ( array( 'SKILL.md' => $md ) + $companions as $path => $bytes ) {
			$entry = "$name/$path";
			$zip->addFromString( $entry, $bytes );
			$zip->setCompressionName( $entry, \ZipArchive::CM_STORE );
			$zip->setMtimeName( $entry, self::EPOCH );
		}
		$zip->close();
		$bytes = (string) file_get_contents( $tmp );
		unlink( $tmp ); // phpcs:ignore WordPress.WP.AlternativeFunctions.unlink_unlink -- A temporary file this request made.

		return '' === $bytes ? null : $bytes;
	}

	/** @return array<string, string> */
	private static function headers(): array {
		return array(
			'X-Content-Type-Options'      => 'nosniff',
			'Access-Control-Allow-Origin' => '*',
			'Cache-Control'               => 'public, max-age=300',
		);
	}

	/** @param array{0: int, 1: array<string, string>, 2: string} $answer */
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
