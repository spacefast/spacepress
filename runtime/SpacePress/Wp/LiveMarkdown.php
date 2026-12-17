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
 * {@see Markdown::fromBlocks()}, falling back to verbatim block comments with `lossless: false`
 * if a block cannot round-trip cleanly and never leaking hidden or masked fields into the row
 * or YAML frontmatter. Writes unpack YAML frontmatter and convert Markdown+JSX into Gutenberg
 * blocks only after authentication, authorization, edit-lock, and `_rev` checks, and before
 * KSES, field write masks, and schema validation.
 */
final class LiveMarkdown {

	/** Maximum byte length of a YAML frontmatter block (64 KiB). */
	public const MAX_FRONTMATTER_BYTES = 65536;

	/** @var ?array{collection: string, patch: array<string, mixed>} */
	private static ?array $pending_write = null;

	/** True when a post kind uses the block editor and declares a `richText` content field. */
	public static function enabled( array $spec ): bool {
		$content = $spec['content'] ?? null;

		return ( $spec['editor'] ?? true )
			&& ( $spec['wp'] ?? null ) !== null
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
		$spec = Kinds::first( $kind ) && is_array( $kind['spec'] ?? null ) ? $kind['spec'] : array();

		return self::request_format_spec( (string) $kind['name'], $spec, $query, $body );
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
	 * Scope a raw Markdown write payload for {@see PostsController::sp_write()} so YAML parsing
	 * and Markdown-to-blocks conversion run strictly after core REST permission checks.
	 *
	 * @param array<string, mixed> $patch
	 */
	public static function with_write( string $collection, array $patch, callable $fn ): mixed { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Match SpacePress helper convention.
		$previous            = self::$pending_write;
		self::$pending_write = array(
			'collection' => $collection,
			'patch'      => $patch,
		);
		try {
			return $fn();
		} finally {
			self::$pending_write = $previous;
		}
	}

	/**
	 * Consume the scoped raw Markdown write payload for `$collection`, if any.
	 *
	 * @return ?array<string, mixed>
	 */
	public static function take_write( string $collection ): ?array {
		if ( null === self::$pending_write || self::$pending_write['collection'] !== $collection ) {
			return null;
		}
		$patch               = self::$pending_write['patch'];
		self::$pending_write = null;

		return $patch;
	}

	/**
	 * Inspect the scoped raw Markdown write payload for `$collection` without consuming it.
	 *
	 * @return ?array<string, mixed>
	 */
	public static function peek_write( string $collection ): ?array {
		return null !== self::$pending_write && self::$pending_write['collection'] === $collection
			? self::$pending_write['patch']
			: null;
	}

	/**
	 * Stored Gutenberg blocks to lossless Markdown+JSX. If a block cannot losslessly convert
	 * to Markdown, sets `$lossless` to false and returns the stored block markup verbatim so
	 * reads never fail.
	 */
	public static function from_blocks( string $blocks, ?bool &$lossless = null ): string {
		try {
			$markdown = Markdown::fromBlocks( $blocks );
			$lossless = true;

			return $markdown;
		} catch ( HttpError $e ) {
			if ( ! in_array( $e->errorCode, array( 'not_representable', 'invalid_input' ), true ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
				throw $e;
			}
			$lossless = false;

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
	 * frontmatter. Expanded `?with=` relation/media objects are collapsed back to their scalar
	 * IDs so returned documents remain clean and round-trippable.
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
			if ( ( $col['hidden'] ?? false ) || ( $col['readOnly'] ?? false ) || ( $col['derived'] ?? false ) || isset( $col['onUpdate'] ) || ( $col['system'] ?? false ) || 'attestation' === ( $col['type'] ?? null ) ) {
				continue;
			}
			if ( null === $row[ $name ] ) {
				continue;
			}
			$out[ $name ] = self::collapse_frontmatter_value( $row[ $name ], $col );
		}

		return $out;
	}

	/** Collapse expanded `?with=` media/relation objects back to their scalar IDs for frontmatter. */
	private static function collapse_frontmatter_value( mixed $value, array $col ): mixed {
		if ( null === $value ) {
			return null;
		}
		$type = (string) ( $col['type'] ?? '' );
		if ( in_array( $type, array( 'media', 'file' ), true ) ) {
			return self::extract_scalar_ref( $value, 'id' );
		}
		if ( 'mediaList' === $type && is_array( $value ) ) {
			return array_map( static fn ( mixed $item ): mixed => self::extract_scalar_ref( $item, 'id' ), $value );
		}
		if ( 'refList' === $type && is_array( $value ) ) {
			$ref_col = (string) ( $col['references']['column'] ?? 'id' );

			return array_map( static fn ( mixed $item ): mixed => self::extract_scalar_ref( $item, $ref_col ), $value );
		}
		if ( isset( $col['references'] ) ) {
			$ref_col = (string) ( $col['references']['column'] ?? 'id' );

			return self::extract_scalar_ref( $value, $ref_col );
		}
		if ( 'group' === $type ) {
			$map = Seam::container( $value );
			if ( ! is_array( $map ) ) {
				return $value;
			}
			$fields = $col['fields'] ?? array();
			$out    = array();
			foreach ( $map as $k => $v ) {
				$out[ $k ] = isset( $fields[ $k ] ) ? self::collapse_frontmatter_value( $v, $fields[ $k ] ) : $v;
			}

			return array() === $out && $value instanceof \stdClass ? new \stdClass() : $out;
		}
		if ( 'repeater' === $type && is_array( $value ) ) {
			$fields = $col['fields'] ?? array();

			return array_map(
				static fn ( mixed $item ): mixed => self::collapse_frontmatter_value(
					$item,
					array(
						'type'   => 'group',
						'fields' => $fields,
					)
				),
				$value
			);
		}
		if ( 'blocks' === $type && is_array( $value ) ) {
			$layouts = $col['layouts'] ?? array();

			return array_map(
				static function ( mixed $item ) use ( $layouts ): mixed {
					$map    = Seam::container( $item );
					$layout = is_array( $map ) && is_string( $map['layout'] ?? null ) ? $map['layout'] : null;
					if ( null === $layout || ! isset( $layouts[ $layout ] ) ) {
						return $item;
					}

					return self::collapse_frontmatter_value(
						$map,
						array(
							'type'   => 'group',
							'fields' => $layouts[ $layout ],
						)
					);
				},
				$value
			);
		}

		return $value;
	}

	private static function extract_scalar_ref( mixed $value, string $key ): mixed {
		$map = Seam::container( $value );
		if ( is_array( $map ) && array_key_exists( $key, $map ) && ( is_int( $map[ $key ] ) || is_string( $map[ $key ] ) ) ) {
			return $map[ $key ];
		}

		return $value;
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
	 * Parse an optional YAML frontmatter block and Markdown+JSX body with a 64 KiB frontmatter
	 * size cap, anchor/alias DoS rejection, reserved-key protection, and schema-aware
	 * date/timestamp and empty-object normalization.
	 *
	 * @param ?array<string, mixed> $spec Optional collection spec for column-aware normalization and reserved-key checks.
	 * @return array{array<string, mixed>, string}
	 */
	public static function parse_document( string $document, string $pointer = '/document', ?array $spec = null ): array {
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
			if ( strlen( $yaml ) > self::MAX_FRONTMATTER_BYTES ) {
				throw HttpError::invalidInput( 'YAML frontmatter exceeds the maximum allowed size of 64 KiB', $pointer );
			}
			if ( self::has_yaml_alias_or_anchor( $yaml ) ) {
				throw HttpError::invalidInput( 'YAML anchors and aliases are not allowed in frontmatter', $pointer );
			}
			try {
				$parsed = Yaml::parse( $yaml, Yaml::PARSE_DATETIME | Yaml::PARSE_OBJECT_FOR_MAP | Yaml::PARSE_EXCEPTION_ON_INVALID_TYPE );
			} catch ( ParseException $e ) {
				throw HttpError::invalidInput( 'Invalid YAML frontmatter: ' . $e->getMessage(), $pointer );
			}
			if ( null === $parsed ) {
				return array( array(), $body );
			}
			if ( ! $parsed instanceof \stdClass ) {
				throw HttpError::invalidInput( 'YAML frontmatter must be a mapping of field names to values', $pointer );
			}
			$columns = is_array( $spec['columns'] ?? null ) ? $spec['columns'] : array();
			$fields  = array();
			foreach ( get_object_vars( $parsed ) as $key => $value ) {
				$key = (string) $key;
				if ( self::is_reserved_control_key( $key, $spec ) ) {
					throw HttpError::invalidInput( "$key cannot be set in frontmatter", $pointer );
				}
				$fields[ $key ] = self::normalize_yaml_value( $value, $columns[ $key ] ?? null );
			}

			return array( $fields, $body );
		}
		if ( 1 === preg_match( '/\A---[ \t]*(?:\n|\z)/', $normalized ) ) {
			throw HttpError::invalidInput( 'Unterminated YAML frontmatter', $pointer );
		}

		return array( array(), $normalized );
	}

	/**
	 * True when `$key` is a reserved control key that must never be accepted inside YAML
	 * frontmatter or `stage-markdown` `fields`.
	 *
	 * @param ?array<string, mixed> $spec
	 */
	private static function is_reserved_control_key( string $key, ?array $spec ): bool {
		if ( Rev::FIELD === $key || Rev::TAKEOVER === $key ) {
			return true;
		}
		if ( in_array( $key, array( 'format', 'document' ), true ) ) {
			return null === $spec || ! isset( $spec['columns'][ $key ] );
		}

		return false;
	}

	/**
	 * Reject YAML anchors (`&anchor`) and aliases (`*alias`) outside quoted strings, comments,
	 * and indented block scalars to prevent Billion Laughs / quadratic alias expansion.
	 */
	private static function has_yaml_alias_or_anchor( string $yaml ): bool {
		$lines        = explode( "\n", $yaml );
		$block_indent = null;
		$in_quote     = null;
		$flow_depth   = 0;
		foreach ( $lines as $line ) {
			$trimmed = trim( $line );
			if ( null !== $block_indent ) {
				if ( '' === $trimmed ) {
					continue;
				}
				$indent = strspn( $line, ' ' );
				if ( $indent > $block_indent ) {
					continue;
				}
				$block_indent = null;
			}
			if ( '' === $trimmed ) {
				continue;
			}
			$len  = strlen( $line );
			$code = '';
			for ( $i = 0; $i < $len; $i++ ) {
				$ch = $line[ $i ];
				if ( null !== $in_quote ) {
					if ( '"' === $in_quote && '\\' === $ch ) {
						++$i;
						continue;
					}
					if ( "'" === $in_quote && "'" === $ch && "'" === ( $line[ $i + 1 ] ?? '' ) ) {
						++$i;
						continue;
					}
					if ( $ch === $in_quote ) {
						$in_quote = null;
					}
					continue;
				}
				if ( ( '"' === $ch || "'" === $ch )
					&& ( 0 === $i || false !== strpos( " \t:-,[{", $line[ $i - 1 ] ) ) ) {
					$in_quote = $ch;
					$code    .= ' ';
					continue;
				}
				if ( '#' === $ch && ( 0 === $i || ' ' === $line[ $i - 1 ] || "\t" === $line[ $i - 1 ] ) ) {
					break;
				}
				if ( '[' === $ch || '{' === $ch ) {
					++$flow_depth;
				} elseif ( ( ']' === $ch || '}' === $ch ) && $flow_depth > 0 ) {
					--$flow_depth;
				}
				if ( ( '&' === $ch || '*' === $ch )
					&& ( 0 === $i || false !== strpos( " \t:-,[{", $line[ $i - 1 ] ) )
					&& $i + 1 < $len
					&& 1 === preg_match( '/[^\s,\[\]{}]/', $line[ $i + 1 ] ) ) {
					return true;
				}
				$code .= $ch;
			}
			if ( 0 === $flow_depth && null === $in_quote && 1 === preg_match( '/(?:^|[:\-])[ \t]+[|>][+-]?\d*[ \t]*$/', $code ) ) {
				$block_indent = strspn( $line, ' ' );
			}
		}

		return false;
	}

	/** Normalize parsed YAML values (dates/timestamps and `\stdClass` maps) using column metadata. */
	private static function normalize_yaml_value( mixed $value, ?array $col ): mixed {
		$type = is_string( $col['type'] ?? null ) ? $col['type'] : null;
		if ( $value instanceof \DateTimeInterface ) {
			if ( 'date' === $type && '00:00:00.000000' === $value->format( 'H:i:s.u' ) ) {
				return $value->format( 'Y-m-d' );
			}

			return \DateTimeImmutable::createFromInterface( $value )->setTimezone( new \DateTimeZone( 'UTC' ) )->format( 'Y-m-d\TH:i:s.v\Z' );
		}
		if ( 'json' === $type ) {
			return self::normalize_yaml_json( $value );
		}
		if ( $value instanceof \stdClass ) {
			$fields = 'group' === $type ? ( $col['fields'] ?? array() ) : array();
			$out    = array();
			foreach ( get_object_vars( $value ) as $k => $v ) {
				$out[ (string) $k ] = self::normalize_yaml_value( $v, $fields[ $k ] ?? null );
			}

			return $out;
		}
		if ( is_array( $value ) ) {
			if ( 'repeater' === $type ) {
				$fields = $col['fields'] ?? array();

				return array_map(
					static fn ( mixed $item ): mixed => $item instanceof \stdClass
						? self::normalize_yaml_value(
							$item,
							array(
								'type'   => 'group',
								'fields' => $fields,
							)
						)
						: self::normalize_yaml_value( $item, null ),
					$value
				);
			}
			if ( 'blocks' === $type ) {
				$layouts = $col['layouts'] ?? array();

				return array_map(
					static function ( mixed $item ) use ( $layouts ): mixed {
						if ( ! $item instanceof \stdClass ) {
							return self::normalize_yaml_value( $item, null );
						}
						$vars   = get_object_vars( $item );
						$layout = is_string( $vars['layout'] ?? null ) ? $vars['layout'] : null;
						$fields = null !== $layout ? ( $layouts[ $layout ] ?? array() ) : array();
						$out    = array();
						foreach ( $vars as $k => $v ) {
							$out[ (string) $k ] = self::normalize_yaml_value( $v, $fields[ $k ] ?? null );
						}

						return $out;
					},
					$value
				);
			}

			return array_map( static fn ( mixed $item ): mixed => self::normalize_yaml_value( $item, null ), $value );
		}

		return $value;
	}

	/** Normalize parsed YAML values inside a `json` column, preserving `{}` (`\stdClass`) vs `[]`. */
	private static function normalize_yaml_json( mixed $value ): mixed {
		if ( $value instanceof \DateTimeInterface ) {
			return \DateTimeImmutable::createFromInterface( $value )->setTimezone( new \DateTimeZone( 'UTC' ) )->format( 'Y-m-d\TH:i:s.v\Z' );
		}
		if ( $value instanceof \stdClass ) {
			$out = new \stdClass();
			foreach ( get_object_vars( $value ) as $k => $v ) {
				$out->$k = self::normalize_yaml_json( $v );
			}

			return $out;
		}
		if ( is_array( $value ) ) {
			return array_map( self::normalize_yaml_json( ... ), $value );
		}

		return $value;
	}

	/**
	 * Merge a raw YAML frontmatter + Markdown+JSX `document` into `$patch` without converting
	 * the content column to Gutenberg blocks yet. Explicit fields in `$patch` take precedence.
	 *
	 * @param array<string, mixed> $spec
	 * @param array<string, mixed> $patch
	 * @return array<string, mixed>
	 */
	public static function merge_document( array $spec, array $patch, string $document, string $pointer = '/document' ): array {
		$content_col          = (string) $spec['content'];
		[$frontmatter, $body] = self::parse_document( $document, $pointer, $spec );
		$merged               = $frontmatter;
		if ( ! array_key_exists( $content_col, $patch ) ) {
			$merged[ $content_col ] = $body;
		}

		return array_replace( $merged, $patch );
	}

	/**
	 * Strip wire `"format": "markdown"` (when not a schema column) and extract an optional
	 * wire `"document"` (when not a schema column) without parsing YAML yet.
	 *
	 * @param array<string, mixed> $spec
	 * @param array<string, mixed> $patch
	 * @return array{array<string, mixed>, ?string}
	 */
	public static function split_wire( array $spec, array $patch ): array {
		if ( ( $patch['format'] ?? null ) === 'markdown' && ! isset( $spec['columns']['format'] ) ) {
			unset( $patch['format'] );
		}
		$document = null;
		if ( array_key_exists( 'document', $patch ) && ! isset( $spec['columns']['document'] ) ) {
			$doc = $patch['document'];
			unset( $patch['document'] );
			if ( ! is_string( $doc ) ) {
				throw HttpError::invalidInput( 'document must be a string', '/document' );
			}
			$document = $doc;
		}

		return array( $patch, $document );
	}

	/**
	 * Prepare a Markdown+JSX JSON write payload after authorization: strip wire `"format"`,
	 * unpack optional `"document"` (YAML frontmatter + body), and convert the collection's
	 * `richText` content field from Markdown+JSX to Gutenberg blocks.
	 *
	 * @param array<string, mixed> $spec
	 * @param array<string, mixed> $patch
	 * @return array<string, mixed>
	 */
	public static function prepare_input( array $spec, array $patch, ?string $content_pointer = null ): array {
		[$patch, $document] = self::split_wire( $spec, $patch );
		$content_col        = (string) $spec['content'];
		$from_document      = null !== $document && ! array_key_exists( $content_col, $patch );
		if ( null !== $document ) {
			$patch = self::merge_document( $spec, $patch, $document );
		}
		if ( array_key_exists( $content_col, $patch ) && is_string( $patch[ $content_col ] ) ) {
			$pointer               = $content_pointer ?? ( $from_document ? '/document' : HttpError::seg( $content_col ) );
			$patch[ $content_col ] = self::to_blocks( $patch[ $content_col ], $pointer );
		}

		return $patch;
	}

	/**
	 * Convert an already-masked row's visible `richText` content field to Markdown+JSX and
	 * produce its full YAML frontmatter + Markdown+JSX document without mutating stored data.
	 *
	 * @param array<string, mixed> $spec
	 * @param array<string, mixed> $row
	 * @return array{array<string, mixed>, string, bool}
	 */
	public static function format_row( array $spec, array $row ): array {
		$content_col      = (string) $spec['content'];
		$markdown_content = '';
		$lossless         = true;
		if ( array_key_exists( $content_col, $row ) && is_string( $row[ $content_col ] ) ) {
			$markdown_content    = self::from_blocks( $row[ $content_col ], $lossless );
			$row[ $content_col ] = $markdown_content;
		}
		$document = self::to_document( $spec, $row, $markdown_content );

		return array( $row, $document, $lossless );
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
		[$row, $document, $lossless] = self::format_row( $spec, $view['row'] );
		$view['row']                 = $row;
		$view['format']              = 'markdown';
		$view['lossless']            = $lossless;
		$view['document']            = $document;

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
		$allowed_keys = array( 'id', 'slug', 'staged', 'locale' );
		foreach ( array_keys( $input ) as $key ) {
			if ( ! in_array( (string) $key, $allowed_keys, true ) ) {
				throw HttpError::invalidInput( "Unknown field '$key'", HttpError::seg( (string) $key ) );
			}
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
			if ( ! is_string( $input['locale'] ) || '' === $input['locale'] ) {
				throw HttpError::invalidInput( 'locale must be a non-empty string', '/locale' );
			}
			$locales = $plugin->schema->locales()['all'] ?? array();
			if ( '*' !== $input['locale'] && ! in_array( $input['locale'], $locales, true ) ) {
				throw HttpError::invalidInput( "Unknown locale '{$input['locale']}'", '/locale' );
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
				try {
					$view = Staged::get( $collection, $found[ $pk ], $viewer );
				} catch ( HttpError $e ) {
					if ( 404 === $e->status ) {
						// Never leak internal numeric IDs or distinguish missing from unauthorized on slug reads.
						if ( str_starts_with( $e->getMessage(), 'Nothing is staged' ) ) {
							throw HttpError::notFound( "Nothing is staged for $collection {$input['slug']}" );
						}
						throw HttpError::notFound( "No $collection row with $slug_col {$input['slug']}" );
					}
					throw $e;
				}
			} else {
				$id = $input['id'];
				if ( isset( $locale_opt['locale'] ) && '*' !== $locale_opt['locale'] ) {
					$found = $db->findFirst( $collection, array( 'where' => array( $pk => $id ) ) + $locale_opt, $viewer );
					if ( null === $found ) {
						throw HttpError::notFound( "No $collection row with $pk $id" );
					}
					$id = $found[ $pk ];
				}
				$view = Staged::get( $collection, $id, $viewer );
			}
			$row = PostMeta::values( $collection, $view['row'], array_map( 'strval', array_keys( $view['row'] ) ) );
			$rev = $view[ Rev::FIELD ] ?? null;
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
		$lossless         = true;
		$markdown_content = $has_content && is_string( $row[ $content_col ] ) ? self::from_blocks( $row[ $content_col ], $lossless ) : null;
		$document         = self::to_document( $spec, $row, $markdown_content ?? '' );

		return array(
			'id'       => $row[ $pk ] ?? null,
			'slug'     => null !== $slug_col && array_key_exists( $slug_col, $row ) ? $row[ $slug_col ] : null,
			'title'    => null !== $title_col && array_key_exists( $title_col, $row ) ? $row[ $title_col ] : null,
			Rev::FIELD => $rev,
			'format'   => 'markdown',
			'lossless' => $lossless,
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
		$takeover = $input[ Rev::TAKEOVER ] ?? false;
		if ( false !== $takeover && true !== $takeover ) {
			throw HttpError::invalidInput( 'takeover must be true or false', '/' . Rev::TAKEOVER );
		}
		$allowed_keys = array( 'id', Rev::FIELD, Rev::TAKEOVER, 'content', 'title', 'fields', 'document' );
		foreach ( array_keys( $input ) as $key ) {
			if ( ! in_array( (string) $key, $allowed_keys, true ) ) {
				throw HttpError::invalidInput( "Unknown field '$key'", HttpError::seg( (string) $key ) );
			}
		}

		$content_col     = (string) $spec['content'];
		$patch           = array();
		$document        = null;
		$content_pointer = null;
		if ( array_key_exists( 'document', $input ) ) {
			if ( ! is_string( $input['document'] ) ) {
				throw HttpError::invalidInput( 'document must be a string', '/document' );
			}
			$document        = $input['document'];
			$content_pointer = '/document';
		}
		if ( array_key_exists( 'fields', $input ) ) {
			$fields = Abilities\Invoke::object( $input['fields'] );
			if ( null === $fields ) {
				throw HttpError::invalidInput( 'fields must be an object', '/fields' );
			}
			foreach ( array_keys( $fields ) as $field_key ) {
				$field_key = (string) $field_key;
				if ( self::is_reserved_control_key( $field_key, $spec ) ) {
					throw HttpError::invalidInput( "$field_key cannot be set in fields", '/fields' . HttpError::seg( $field_key ) );
				}
			}
			if ( array_key_exists( $content_col, $fields ) ) {
				$content_pointer = '/fields' . HttpError::seg( $content_col );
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
			$content_pointer       = '/content';
		}
		if ( array() === $patch && null === $document ) {
			throw HttpError::invalidInput( 'Supply content, document, title, or fields to stage', '/content' );
		}

		// Explicitly bind control keys so neither `fields` nor `document` frontmatter can spoof them.
		$patch[ Rev::FIELD ]    = $rev;
		$patch[ Rev::TAKEOVER ] = $takeover;

		$view        = Staged::stage(
			$collection,
			$pk,
			$patch,
			$viewer,
			markdown: true,
			content_pointer: $content_pointer ?? HttpError::seg( $content_col ),
			document: $document,
			unpack_wire: false
		);
		$view['row'] = PostMeta::values( $collection, $view['row'], array_map( 'strval', array_keys( $view['row'] ) ) );

		return self::format_staged( $spec, $view );
	}
}
