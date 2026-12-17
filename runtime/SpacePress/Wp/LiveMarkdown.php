<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\HttpError;
use SpacePress\Seam;
use SpacePress\Sync\Markdown;
use SpacePress\Vendor\Symfony\Component\Yaml\Exception\ParseException;
use SpacePress\Vendor\Symfony\Component\Yaml\Yaml;
use SpacePress\Viewer;

/**
 * Live Markdown+JSX wire format for SpacePress REST endpoints, staged revisions, and
 * WordPress 7.2 Abilities.
 *
 * Reads convert only the visible `richText` content field of an already-masked row via
 * {@see Markdown::fromBlocks()}, preserving non-representable blocks verbatim instead of
 * failing reads and never leaking hidden or masked fields into either the row or YAML
 * frontmatter. Writes convert Markdown+JSX (and optional YAML frontmatter documents) into
 * Gutenberg blocks before authorization, revision checks, KSES, and schema validation.
 */
final class LiveMarkdown {

	/** True when a collection uses the block editor and declares a `richText` content field. */
	public static function enabled( array $spec ): bool {
		$content = $spec['content'] ?? null;

		return ( $spec['editor'] ?? true )
			&& is_string( $content )
			&& ( $spec['columns'][ $content ]['type'] ?? null ) === 'richText';
	}

	/**
	 * Whether a facade request asks for live Markdown+JSX (`?format=markdown` or JSON
	 * `"format": "markdown"` when `format` is not a declared column). Refuses kinds that do
	 * not have a `richText` content field.
	 *
	 * @param array<string, mixed> $kind
	 * @param array<string, mixed> $query
	 * @param array<string, mixed> $body
	 */
	public static function request_format( array $kind, array $query, array $body = array() ): bool {
		$from_query = ( $query['format'] ?? null ) === 'markdown';
		$spec       = is_array( $kind['spec'] ?? null ) ? $kind['spec'] : array();
		$from_body  = ! $from_query
			&& ( $body['format'] ?? null ) === 'markdown'
			&& ! isset( $spec['columns']['format'] );
		if ( ! $from_query && ! $from_body ) {
			return false;
		}
		if ( ! Kinds::first( $kind ) || ! self::enabled( $spec ) ) {
			$message = "{$kind['name']} does not support format=markdown";
			throw $from_query
				? HttpError::invalidQuery( $message, '/format' )
				: HttpError::invalidInput( $message, '/format' );
		}

		return true;
	}

	/**
	 * Same check as {@see request_format()} for a collection spec directly (staged routes).
	 *
	 * @param array<string, mixed> $spec
	 * @param array<string, mixed> $query
	 * @param array<string, mixed> $body
	 */
	public static function request_format_spec( string $collection, array $spec, array $query, array $body = array() ): bool {
		$from_query = ( $query['format'] ?? null ) === 'markdown';
		$from_body  = ! $from_query
			&& ( $body['format'] ?? null ) === 'markdown'
			&& ! isset( $spec['columns']['format'] );
		if ( ! $from_query && ! $from_body ) {
			return false;
		}
		if ( ! self::enabled( $spec ) ) {
			$message = "$collection does not support format=markdown";
			throw $from_query
				? HttpError::invalidQuery( $message, '/format' )
				: HttpError::invalidInput( $message, '/format' );
		}

		return true;
	}

	/**
	 * Stored Gutenberg blocks to lossless Markdown+JSX. If a block cannot losslessly convert
	 * to pure Markdown, falls back to the stored native block comments so reads never fail.
	 */
	public static function from_blocks( string $blocks ): string {
		try {
			return Markdown::fromBlocks( $blocks );
		} catch ( HttpError $e ) {
			if ( 'not_representable' !== $e->errorCode ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
				throw $e;
			}

			return $blocks;
		}
	}

	/** Markdown+JSX to stored Gutenberg blocks, preserving or attaching a field pointer on error. */
	public static function to_blocks( string $markdown, ?string $pointer = null ): string {
		try {
			return Markdown::toBlocks( $markdown );
		} catch ( HttpError $e ) {
			if ( null !== $pointer && null === $e->pointer ) {
				throw new HttpError( $e->status, $e->errorCode, $e->getMessage(), $pointer ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			}

			throw $e;
		}
	}

	/**
	 * Visible editable non-system fields of an already-masked row, in schema order, for YAML
	 * frontmatter. Hidden, masked, readOnly, derived, onUpdate, system, primary key, and
	 * content columns are excluded so a returned document can be edited and staged back cleanly.
	 *
	 * @param array<string, mixed> $spec
	 * @param array<string, mixed> $row
	 * @return array<string, mixed>
	 */
	public static function frontmatter_fields( array $spec, array $row ): array {
		$content = $spec['content'] ?? null;
		$pk      = (string) ( $spec['primaryKey'] ?? 'id' );
		$out     = array();
		foreach ( $spec['columns'] as $name => $col ) {
			$name = (string) $name;
			if ( ! array_key_exists( $name, $row ) ) {
				continue;
			}
			if ( $name === $pk || $name === $content || 'uid' === $name ) {
				continue;
			}
			if ( ( $col['hidden'] ?? false ) || ( $col['readOnly'] ?? false ) || ( $col['derived'] ?? false ) || isset( $col['onUpdate'] ) || ( $col['system'] ?? false ) ) {
				continue;
			}
			if ( null === $row[ $name ] ) {
				continue;
			}
			$out[ $name ] = $row[ $name ];
		}

		return $out;
	}

	/**
	 * Visible non-content metadata fields of an already-masked row (excluding primary key,
	 * content column, and `_rev`). Returns `\stdClass` when empty so wire JSON stays `{}`.
	 *
	 * @param array<string, mixed> $spec
	 * @param array<string, mixed> $row
	 * @return array<string, mixed>|\stdClass
	 */
	public static function visible_fields( array $spec, array $row ): array|\stdClass {
		$content = $spec['content'] ?? null;
		$pk      = (string) ( $spec['primaryKey'] ?? 'id' );
		$out     = array();
		foreach ( $row as $name => $value ) {
			$name = (string) $name;
			if ( $name === $pk || $name === $content || Rev::FIELD === $name ) {
				continue;
			}
			$out[ $name ] = $value;
		}

		return array() === $out ? new \stdClass() : $out;
	}

	/**
	 * Render a full YAML frontmatter + Markdown+JSX document strictly from an already-masked row.
	 *
	 * @param array<string, mixed> $spec
	 * @param array<string, mixed> $row
	 */
	public static function to_document( array $spec, array $row, ?string $markdown_content = null ): string {
		$frontmatter = self::frontmatter_fields( $spec, $row );
		$content_col = $spec['content'] ?? null;
		if ( null !== $markdown_content ) {
			$body = $markdown_content;
		} elseif ( is_string( $content_col ) && array_key_exists( $content_col, $row ) && is_string( $row[ $content_col ] ) ) {
			$body = self::from_blocks( $row[ $content_col ] );
		} else {
			$body = '';
		}
		if ( array() === $frontmatter ) {
			return $body;
		}
		$wire = Seam::toWire( $frontmatter );
		$yaml = Yaml::dump( is_object( $wire ) ? get_object_vars( $wire ) : $wire, 4, 2, Yaml::DUMP_OBJECT_AS_MAP | Yaml::DUMP_EMPTY_ARRAY_AS_SEQUENCE );
		if ( '' !== $yaml && ! str_ends_with( $yaml, "\n" ) ) {
			$yaml .= "\n";
		}

		return "---\n" . $yaml . "---\n" . ( '' === $body ? '' : "\n" . $body );
	}

	/**
	 * Parse an optional YAML frontmatter block and Markdown+JSX body.
	 *
	 * @return array{array<string, mixed>, string}
	 */
	public static function parse_document( string $document, string $pointer = '/document' ): array {
		$normalized = str_replace( array( "\r\n", "\r" ), "\n", $document );
		if ( 1 === preg_match( '/\A---[ \t]*\n(?:(.*?)\n)?(?:---|\.\.\.)[ \t]*(?:\n|\z)/s', $normalized, $m ) ) {
			$yaml = $m[1] ?? '';
			$body = substr( $normalized, strlen( $m[0] ) );
			if ( str_starts_with( $body, "\n" ) ) {
				$body = substr( $body, 1 );
			}
			if ( '' === trim( $yaml ) ) {
				return array( array(), $body );
			}
			try {
				$parsed = Yaml::parse( $yaml, Yaml::PARSE_EXCEPTION_ON_INVALID_TYPE );
			} catch ( ParseException $e ) {
				throw HttpError::invalidInput( 'Invalid YAML frontmatter: ' . $e->getMessage(), $pointer );
			}
			if ( null === $parsed ) {
				return array( array(), $body );
			}
			if ( ! is_array( $parsed ) || ( array() !== $parsed && array_is_list( $parsed ) ) ) {
				throw HttpError::invalidInput( 'YAML frontmatter must be a mapping of field names to values', $pointer );
			}

			return array( $parsed, $body );
		}
		if ( 1 === preg_match( '/\A---[ \t]*(?:\n|\z)/', $normalized ) ) {
			throw HttpError::invalidInput( 'Unterminated YAML frontmatter', $pointer );
		}

		return array( array(), $normalized );
	}

	/**
	 * Prepare a Markdown+JSX JSON write payload: strip wire `"format": "markdown"`, unpack
	 * optional `"document"` (YAML frontmatter + body), and optionally convert the collection's
	 * `richText` content field from Markdown+JSX to Gutenberg blocks.
	 *
	 * @param array<string, mixed> $spec
	 * @param array<string, mixed> $patch
	 * @return array<string, mixed>
	 */
	public static function prepare_input( array $spec, array $patch, bool $convert_content = true, ?string $content_pointer = null ): array {
		if ( ( $patch['format'] ?? null ) === 'markdown' && ! isset( $spec['columns']['format'] ) ) {
			unset( $patch['format'] );
		}
		$content_col = (string) $spec['content'];
		if ( array_key_exists( 'document', $patch ) && ! isset( $spec['columns']['document'] ) ) {
			$doc = $patch['document'];
			unset( $patch['document'] );
			if ( ! is_string( $doc ) ) {
				throw HttpError::invalidInput( 'document must be a string', '/document' );
			}
			[$frontmatter, $body] = self::parse_document( $doc );
			$merged               = $frontmatter;
			if ( ! array_key_exists( $content_col, $patch ) ) {
				$merged[ $content_col ] = $body;
			}
			$patch = array_replace( $merged, $patch );
		}
		if ( $convert_content && array_key_exists( $content_col, $patch ) && is_string( $patch[ $content_col ] ) ) {
			$patch[ $content_col ] = self::to_blocks( $patch[ $content_col ], $content_pointer ?? HttpError::seg( $content_col ) );
		}

		return $patch;
	}

	/**
	 * Convert an already-masked row's visible `richText` content field to Markdown+JSX and
	 * produce its full YAML frontmatter + Markdown+JSX document without mutating stored data.
	 *
	 * @param array<string, mixed> $spec
	 * @param array<string, mixed> $row
	 * @return array{array<string, mixed>, string}
	 */
	public static function format_row( array $spec, array $row ): array {
		$content_col      = (string) $spec['content'];
		$markdown_content = '';
		if ( array_key_exists( $content_col, $row ) && is_string( $row[ $content_col ] ) ) {
			$markdown_content    = self::from_blocks( $row[ $content_col ] );
			$row[ $content_col ] = $markdown_content;
		}
		$document = self::to_document( $spec, $row, $markdown_content );

		return array( $row, $document );
	}

	/**
	 * Format a staged view envelope (`{ id, row, fields, by, at, promoteAt, _rev }`) for
	 * live Markdown+JSX output.
	 *
	 * @param array<string, mixed> $spec
	 * @param array<string, mixed> $view
	 * @return array<string, mixed>
	 */
	public static function format_staged( array $spec, array $view ): array {
		[$row, $document] = self::format_row( $spec, $view['row'] );
		$view['row']      = $row;
		$view['format']   = 'markdown';
		$view['document'] = $document;

		return $view;
	}

	/**
	 * WordPress 7.2 Ability `<app>/<kind>-read-markdown`: read a live or staged item as
	 * lossless Markdown+JSX through the caller's exact read permissions and field masks.
	 *
	 * @param array<string, mixed> $input
	 * @return array<string, mixed>
	 */
	public static function read_ability( string $collection, array $input, Viewer $viewer ): array {
		$plugin = Plugin::instance() ?? throw new \LogicException( 'No SpacePress app' );
		$spec   = $plugin->schema->hasCollection( $collection ) ? $plugin->schema->collection( $collection ) : null;
		if ( null === $spec || ! self::enabled( $spec ) ) {
			throw HttpError::notFound( "$collection does not support Markdown reads" );
		}
		$has_id   = array_key_exists( 'id', $input ) && null !== $input['id'];
		$has_slug = array_key_exists( 'slug', $input ) && null !== $input['slug'];
		if ( $has_id && $has_slug ) {
			throw HttpError::invalidInput( 'Pass either id or slug, not both', '' );
		}
		if ( ! $has_id && ! $has_slug ) {
			throw HttpError::invalidInput( 'Pass id or slug', '/id' );
		}
		$slug_col = is_string( $spec['slug'] ?? null ) ? $spec['slug'] : null;
		if ( $has_id && ! is_int( $input['id'] ) && ! ( is_string( $input['id'] ) && '' !== $input['id'] ) ) {
			throw HttpError::invalidInput( 'id must be a valid identifier', '/id' );
		}
		if ( $has_slug ) {
			if ( null === $slug_col ) {
				throw HttpError::invalidInput( "$collection has no slug field", '/slug' );
			}
			if ( ! is_string( $input['slug'] ) || '' === $input['slug'] ) {
				throw HttpError::invalidInput( 'slug must be a non-empty string', '/slug' );
			}
		}
		$staged = $input['staged'] ?? false;
		if ( ! is_bool( $staged ) ) {
			throw HttpError::invalidInput( 'staged must be a boolean', '/staged' );
		}
		$locale_opt = array();
		if ( array_key_exists( 'locale', $input ) ) {
			if ( ! ( $spec['localized'] ?? false ) ) {
				throw HttpError::invalidInput( "$collection is not localized", '/locale' );
			}
			$locale_opt['locale'] = $input['locale'];
		}

		$db = $plugin->db();
		$pk = (string) $spec['primaryKey'];
		if ( $staged ) {
			if ( ! Staged::enabled( $spec ) ) {
				throw HttpError::notFound( "$collection has no staged versions" );
			}
			if ( $has_slug ) {
				$found = $db->findFirst( $collection, array( 'where' => array( $slug_col => $input['slug'] ) ) + $locale_opt, $viewer );
				if ( null === $found ) {
					throw HttpError::notFound( "No $collection row with $slug_col {$input['slug']}" );
				}
				$id = $found[ $pk ];
			} else {
				$id = $input['id'];
			}
			$view = Staged::get( $collection, $id, $viewer );
			$row  = PostMeta::values( $collection, $view['row'], array_map( 'strval', array_keys( $view['row'] ) ) );
			$rev  = $view[ Rev::FIELD ] ?? null;
		} else {
			$read = static function () use ( $db, $spec, $collection, $pk, $slug_col, $has_id, $input, $locale_opt, $viewer ): array {
				$where = $has_id ? array( $pk => $input['id'] ) : array( (string) $slug_col => $input['slug'] );
				$found = $db->findFirst( $collection, array( 'where' => $where ) + $locale_opt, $viewer );
				if ( null === $found ) {
					$label = $has_id ? "$pk {$input['id']}" : "$slug_col {$input['slug']}";
					throw HttpError::notFound( "No $collection row with $label" );
				}
				$rev   = Rev::enabled( $spec ) ? Rev::live( $collection, $found[ $pk ] ) : null;
				$found = PostMeta::values( $collection, $found, array_map( 'strval', array_keys( $found ) ) );

				return array( $found, $rev );
			};

			[$row, $rev] = Rev::enabled( $spec ) ? $db->snapshot( $read ) : $read();
		}

		$content_col      = (string) $spec['content'];
		$title_col        = is_string( $spec['title'] ?? null ) ? $spec['title'] : null;
		$has_content      = array_key_exists( $content_col, $row );
		$markdown_content = $has_content && is_string( $row[ $content_col ] ) ? self::from_blocks( $row[ $content_col ] ) : null;
		$document         = self::to_document( $spec, $row, $markdown_content ?? '' );

		return array(
			'id'       => $row[ $pk ] ?? null,
			'slug'     => null !== $slug_col && array_key_exists( $slug_col, $row ) ? $row[ $slug_col ] : null,
			'title'    => null !== $title_col && array_key_exists( $title_col, $row ) ? $row[ $title_col ] : null,
			Rev::FIELD => $rev,
			'format'   => 'markdown',
			'fields'   => self::visible_fields( $spec, $row ),
			'content'  => $markdown_content,
			'document' => $document,
		);
	}

	/**
	 * WordPress 7.2 Ability `<app>/<kind>-stage-markdown`: stage a Markdown+JSX edit for
	 * review with revision locking, delegating directly to {@see Staged::stage()}.
	 *
	 * @param array<string, mixed> $input
	 * @return array<string, mixed>
	 */
	public static function stage_ability( string $collection, int|string $pk, array $input, Viewer $viewer ): array {
		$plugin = Plugin::instance() ?? throw new \LogicException( 'No SpacePress app' );
		$spec   = $plugin->schema->hasCollection( $collection ) ? $plugin->schema->collection( $collection ) : null;
		if ( null === $spec || ! self::enabled( $spec ) || ! Staged::enabled( $spec ) ) {
			throw HttpError::notFound( "$collection does not support Markdown staging" );
		}
		$rev = $input[ Rev::FIELD ] ?? null;
		if ( ! is_string( $rev ) || '' === $rev ) {
			throw HttpError::invalidInput( 'Send the _rev of the version you read', '/_rev' );
		}
		$allowed_keys = array( 'id', Rev::FIELD, Rev::TAKEOVER, 'content', 'title', 'fields', 'document' );
		foreach ( array_keys( $input ) as $key ) {
			if ( ! in_array( (string) $key, $allowed_keys, true ) ) {
				throw HttpError::invalidInput( "Unknown field '$key'", HttpError::seg( (string) $key ) );
			}
		}

		$content_col = (string) $spec['content'];
		$patch       = array();
		if ( array_key_exists( 'document', $input ) ) {
			if ( ! is_string( $input['document'] ) ) {
				throw HttpError::invalidInput( 'document must be a string', '/document' );
			}
			[$frontmatter, $body]   = self::parse_document( $input['document'] );
			$patch                  = $frontmatter;
			$patch[ $content_col ]  = $body;
		}
		if ( array_key_exists( 'fields', $input ) ) {
			$fields = Abilities\Invoke::object( $input['fields'] );
			if ( null === $fields ) {
				throw HttpError::invalidInput( 'fields must be an object', '/fields' );
			}
			$patch = array_replace( $patch, $fields );
		}
		if ( array_key_exists( 'title', $input ) ) {
			$title_col = $spec['title'] ?? null;
			if ( ! is_string( $title_col ) ) {
				throw HttpError::invalidInput( "Unknown field 'title'", '/title' );
			}
			$patch[ $title_col ] = $input['title'];
		}
		if ( array_key_exists( 'content', $input ) ) {
			if ( null !== $input['content'] && ! is_string( $input['content'] ) ) {
				throw HttpError::invalidInput( 'content must be a string', '/content' );
			}
			$patch[ $content_col ] = $input['content'];
		}
		if ( array() === $patch ) {
			throw HttpError::invalidInput( 'Supply content, document, title, or fields to stage', '/content' );
		}

		$patch[ Rev::FIELD ] = $rev;
		if ( array_key_exists( Rev::TAKEOVER, $input ) ) {
			$patch[ Rev::TAKEOVER ] = $input[ Rev::TAKEOVER ];
		}

		$view        = Staged::stage( $collection, $pk, $patch, $viewer, markdown: true, content_pointer: '/content' );
		$view['row'] = PostMeta::values( $collection, $view['row'], array_map( 'strval', array_keys( $view['row'] ) ) );

		return self::format_staged( $spec, $view );
	}
}
