<?php

declare(strict_types=1);

namespace SpacePress\RuntimeSchema;

final class Changes {

	public const MAX_STATE_BYTES = 65536;
	public const MAX_CHANGES     = 50;
	/** WordPress keeps meta keys in 255 characters and cuts longer ones off without an error. */
	public const MAX_NAME = 64;

	private const RESERVED = array( 'id', 'author', 'createdAt', 'updatedAt', 'deletedAt', 'deletedBy', 'deletedGroup', '_live', 'status', 'publishedAt', 'url', 'terms', 'uid', 'locale', 'translations', 'system', 'staged' );
	public const BUILTIN_KINDS = array( 'users', 'comments', 'posts', 'pages', 'media', 'categories', 'tags', 'menus', 'settings', 'me', 'actions', 'globals', 'files', 'services', 'auth' );

	public static function resolve( array $compiled, array $state, mixed $changeSet, ?array $references = null, array $declared = array() ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( ! is_array( $changeSet ) || ( $changeSet['format'] ?? null ) !== Loader::FORMAT ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			throw new Refused( 'schema_format', 'A change set is { "format": ' . Loader::FORMAT . ', "changes": [...] }; this runtime reads format ' . Loader::FORMAT, null, '/format' );
		}
		if ( array_diff( array_keys( $changeSet ), array( 'format', 'changes' ) ) !== array() ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			throw new Refused( 'schema_format', 'A change set has `format` and `changes` only', null, \SpacePress\HttpError::seg( (string) array_values( array_diff( array_keys( $changeSet ), array( 'format', 'changes' ) ) )[0] ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		}
		$changes = $changeSet['changes'] ?? null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( ! is_array( $changes ) || ! array_is_list( $changes ) || array() === $changes ) {
			throw new Refused( 'schema_format', '`changes` must be a list with at least one change', null, '/changes' );
		}
		if ( count( $changes ) > self::MAX_CHANGES ) {
			throw new Refused( 'schema_format', 'One version holds at most ' . self::MAX_CHANGES . ' changes', null, '/changes' );
		}
		$resolved = array();
		foreach ( $changes as $i => $change ) {
			$pointer = "/changes/$i";
			if ( ! is_array( $change ) || ! is_string( $change['op'] ?? null ) ) {
				throw new Refused( 'schema_format', 'A change is an object with an `op`', null, $pointer );
			}
			try {
				$one = self::one( Loader::apply( $compiled, $state, $references ), $compiled, $state, $change, $pointer, $references, $declared );
			} catch ( Refused $refused ) {
				throw null !== $refused->pointer ? $refused : new Refused( $refused->errorCode, $refused->getMessage(), $refused->diagnostic, "$pointer/definition" ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			}
			$resolved[] = $one;
			$state      = self::fold( $state, array( $one ) );
		}
		if ( strlen( serialize( $state ) ) > self::MAX_STATE_BYTES ) {
			throw new Refused( 'schema_too_large', 'The site\'s runtime schema would pass ' . self::MAX_STATE_BYTES . ' bytes. Move what it holds into the project: run `spacepress pull`, build and deploy, then apply this change', null, '/changes' );
		}

		return array(
			'changes' => $resolved,
			'state'   => $state,
		);
	}

	private static function one( array $schema, array $compiled, array $state, array $change, string $pointer, ?array $references, array $declared ): array {
		$shape = static function ( array $keys ) use ( $change, $pointer ): void {
			if ( array_diff( array_keys( $change ), array( 'op', ...$keys ) ) !== array() || array_diff( $keys, array_keys( $change ) ) !== array() ) {
				throw new Refused( 'schema_format', "{$change['op']} is { \"op\", \"" . implode( '", "', $keys ) . '" }', null, $pointer );
			}
		};
		$target = static function ( bool $either ) use ( $change, $shape, $pointer ): array {
			$global = array_key_exists( 'global', $change );
			if ( $global && ( ! $either || array_key_exists( 'kind', $change ) ) ) {
				throw new Refused( 'schema_format', "{$change['op']} names " . ( $either ? 'a `kind` or a `global`, not both' : 'a `kind`' ), null, $pointer );
			}
			$name = $change[ $global ? 'global' : 'kind' ] ?? null;

			return is_string( $name ) ? array( $global, $name ) : throw new Refused( 'schema_format', "{$change['op']} names a " . ( $either ? '`kind` or a `global`' : '`kind`' ), null, $pointer );
		};
		$name   = static fn ( string $key ): string => is_string( $change[ $key ] ?? null ) ? $change[ $key ]
			: throw new Refused( 'schema_format', "`$key` must be a string", null, "$pointer/$key" );

		switch ( $change['op'] ) {
			case 'addField':
				$shape( array( 'kind', 'field', 'definition' ) );
				[$kind, $field] = array( $name( 'kind' ), $name( 'field' ) );
				$stored         = Validator::field( $kind, $schema['collections'][ $kind ] ?? null, $field, $change['definition'] );
				self::addable( $schema, $compiled, $state, false, $kind, $field, $stored, $pointer, $declared );

				return array(
					'op'         => 'addField',
					'kind'       => $kind,
					'field'      => $field,
					'definition' => $stored,
				);

			case 'addGlobalField':
				$shape( array( 'global', 'field', 'definition' ) );
				[$kind, $field] = array( $name( 'global' ), $name( 'field' ) );
				if ( ! isset( $schema['globals'][ $kind ] ) ) {
					throw Refused::rule( 'F3001', $kind, 'this app declares no global with that name' );
				}
				$stored = Validator::definition( "$kind.$field", $field, $change['definition'], Validator::GLOBAL );
				self::addable( $schema, $compiled, $state, true, $kind, $field, $stored, $pointer, $declared );

				return array(
					'op'         => 'addGlobalField',
					'global'     => $kind,
					'field'      => $field,
					'definition' => $stored,
				);

			case 'addCollection':
			case 'addGlobal':
				$global = 'addGlobal' === $change['op'];
				$key    = $global ? 'global' : 'kind';
				$shape( array( $key, 'definition' ) );
				$kind   = $name( $key );
				$stored = $global ? Kinds::global( $kind, $change['definition'] ) : Kinds::collection( $kind, $change['definition'] );
				foreach ( array( 'collections', 'globals', 'actions', 'jobs' ) as $section ) {
					if ( isset( $schema[ $section ][ $kind ] ) ) {
						$same = $global ? 'globals' === $section : 'collections' === $section && ( $schema[ $section ][ $kind ]['editor'] ?? false );
						throw new Refused( 'schema_invalid', "$kind: `$kind` already names one of the app's " . ( 'collections' === $section && ! $same ? 'kinds' : $section ), $same ? 'F3001' : 'F1221', "$pointer/$key" );
					}
				}
				if ( in_array( $kind, self::BUILTIN_KINDS, true ) ) {
					throw new Refused( 'schema_reserved', "$kind: `$kind` is a kind every site has or a name the API serves (docs/spec/spec.md §2.1); choose another name", null, "$pointer/$key" );
				}
				foreach ( ( $state['removed'][ $global ? 'globals' : 'collections' ][ $kind ]['fields'] ?? array() ) as $field => $type ) {
					if ( isset( $stored['fields'][ $field ] ) && $stored['fields'][ $field ]['type'] !== $type ) {
						throw new Refused( 'schema_retype', "$kind.$field: `$kind` was removed with `$field` stored as $type, and its values are still there. Add `$field` as $type again, or give the field another name", null, "$pointer/definition/fields/$field/type" );
					}
				}
				foreach ( ( $declared[ $global ? 'globals' : 'collections' ][ $kind ] ?? array() ) as $field => $type ) {
					if ( isset( $stored['fields'][ $field ] ) && $stored['fields'][ $field ]['type'] !== $type ) {
						throw new Refused( 'schema_retype', "$kind.$field: a build that ran on this site stores `$field` of `$kind` as $type. Add it as $type, or give the field another name", null, "$pointer/definition/fields/$field/type" );
					}
				}
				foreach ( $stored['fields'] as $field => $definition ) {
					self::named( $kind, (string) $field, $global ? array() : array( 'id', 'title', 'content' ), "$pointer/definition/fields/$field" );
				}
				self::storable(
					$schema,
					$compiled,
					$state,
					$declared,
					$global,
					$kind,
					$global ? $stored['fields'] : array_diff_key(
						$stored['fields'],
						array(
							'title'   => 1,
							'content' => 1,
						)
					),
					"$pointer/definition/fields"
				);

				return array(
					'op'         => $change['op'],
					$key         => $kind,
					'definition' => $stored,
				);

			case 'setLabel':
				[$global, $kind] = $target( true );
				$shape( array( $global ? 'global' : 'kind', 'label' ) );
				$label = $change['label'];
				self::declared( $schema, $global, $kind, $pointer, null === $label );
				if ( null !== $label && ( ! is_string( $label ) || '' === $label || strlen( $label ) > 120 ) ) {
					throw new Refused( 'schema_format', '`label` is a string of at most 120 characters, or null to take the runtime label off', null, "$pointer/label" );
				}

				return array(
					'op'                        => 'setLabel',
					$global ? 'global' : 'kind' => $kind,
					'label'                     => $label,
				);

			case 'setFieldUi':
				[$global, $kind] = $target( true );
				$shape( array( $global ? 'global' : 'kind', 'field', 'ui' ) );
				$field      = $name( 'field' );
				$clearing   = null === $change['ui'] || array() === $change['ui'];
				$definition = self::declared( $schema, $global, $kind, $pointer, $clearing )[ $global ? 'fields' : 'columns' ][ $field ] ?? null;
				if ( null === $definition || ( $definition['system'] ?? false ) || ( $definition['primaryKey'] ?? false ) ) {
					throw new Refused( 'schema_invalid', "$kind.$field: `$kind` has no field `$field` to present", 'F3001', "$pointer/field" );
				}
				$ui = null === $change['ui'] || array() === $change['ui'] ? null : Validator::presentation( $change['ui'], "$kind.$field" );

				return array(
					'op'                        => 'setFieldUi',
					$global ? 'global' : 'kind' => $kind,
					'field'                     => $field,
					'ui'                        => $ui,
				);

			case 'removeField':
				[$global, $kind] = $target( true );
				$shape( array( $global ? 'global' : 'kind', 'field' ) );
				$field = $name( 'field' );
				self::declared( $schema, $global, $kind, $pointer );
				[$section, $inner] = $global ? array( 'globals', 'fields' ) : array( 'collections', 'columns' );
				$stored            = $state[ $section ][ $kind ][ $inner ][ $field ] ?? null;
				if ( null === $stored && isset( $state['added'][ $section ][ $kind ]['fields'][ $field ] ) ) {
					throw new Refused( 'schema_build_only', "$kind.$field: `$field` came with `$kind` when it was added. Remove `$kind`, or leave the field", null, "$pointer/field" );
				}
				if ( null === $stored ) {
					throw self::source_owned( "$kind.$field", isset( $compiled[ $section ][ $kind ][ $inner ][ $field ] ), "$pointer/field" );
				}
				if ( isset( $compiled[ $section ][ $kind ][ $inner ][ $field ] ) && ! Loader::hidableField( $compiled, $references, $section, $kind, $field ) ) {
					throw new Refused( 'schema_in_use', "$kind.$field: the build declares `$field` and it is required or named in the project's code, so compiled code may use it. Remove it from the project's code and from sp/_generated/runtime-schema.json, then build and deploy", null, "$pointer/field" );
				}

				return array(
					'op'                        => 'removeField',
					$global ? 'global' : 'kind' => $kind,
					'field'                     => $field,
					'was'                       => $stored['type'],
				);

			case 'removeCollection':
			case 'removeGlobal':
				$global          = 'removeGlobal' === $change['op'];
				[$key, $section] = $global ? array( 'global', 'globals' ) : array( 'kind', 'collections' );
				$shape( array( $key ) );
				$kind   = $name( $key );
				$stored = $state['added'][ $section ][ $kind ] ?? null;
				if ( null === $stored ) {
					throw self::source_owned( $kind, isset( $compiled[ $section ][ $kind ] ), "$pointer/$key" );
				}
				if ( isset( $compiled[ $section ][ $kind ] ) && ! Loader::hidableKind( $compiled, $references, $section, $kind ) ) {
					throw new Refused( 'schema_in_use', "$kind: the build declares `$kind` and the project's code names it, so compiled code may use it. Remove it from the project's code and from sp/_generated/runtime-schema.json, then build and deploy", null, "$pointer/$key" );
				}
				$types = array_map( static fn ( array $field ): string => $field['type'], $stored['fields'] + ( $state[ $section ][ $kind ][ $global ? 'fields' : 'columns' ] ?? array() ) );

				return array(
					'op'  => $change['op'],
					$key  => $kind,
					'was' => $types,
				);

			default:
				throw self::build_only( $change['op'], $pointer );
		}
	}

	private static function declared( array $schema, bool $global, string $kind, string $pointer, bool $clearing = false ): array { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.globalFound -- Preserve the existing PHP parameter name.
		$spec = $schema[ $global ? 'globals' : 'collections' ][ $kind ]
			?? throw new Refused( 'schema_invalid', "$kind: this app declares no " . ( $global ? 'global' : 'collection' ) . ' with that name', 'F3001', $pointer . ( $global ? '/global' : '/kind' ) );
		if ( ! $global && ! $clearing && ! isset( $spec['wp']['postType'] ) ) {
			throw new Refused( 'schema_build_only', "$kind: `$kind` is a table(), and tables change only in the project's schema file: edit it there, then build and deploy", null, "$pointer/kind" );
		}

		return $spec;
	}

	private static function addable( array $schema, array $compiled, array $state, bool $global, string $kind, string $field, array $stored, string $pointer, array $declared ): void { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.globalFound -- Preserve the existing PHP parameter name.
		[$section, $inner] = $global ? array( 'globals', 'fields' ) : array( 'collections', 'columns' );
		$spec              = $schema[ $section ][ $kind ];
		if ( isset( $spec[ $inner ][ $field ] ) ) {
			throw new Refused( 'schema_invalid', "$kind.$field: `$field` is already a field of `$kind`", 'F3001', "$pointer/field" );
		}
		if ( isset( $spec['relations'][ $field ] ) ) {
			throw new Refused( 'schema_invalid', "$kind.$field: `$field` is already a relation of `$kind`", 'F3001', "$pointer/field" );
		}
		foreach ( array(
			'localized' => 'translated',
			'sync'      => 'synced from content files',
		) as $key => $why ) {
			if ( $spec[ $key ] ?? false ) {
				throw new Refused( 'schema_build_only', "$kind.$field: `$kind` is $why, and fields of such a kind can't be added at runtime yet: add `$field` to `$kind` in the project's schema file, then build and deploy", null, "$pointer/kind" );
			}
		}
		self::named( $kind, $field, array(), "$pointer/field" );
		self::storable( $schema, $compiled, $state, $declared, $global, $kind, array( $field => $stored ), "$pointer/field" );
		$was = $state['removed'][ $section ][ $kind ]['fields'][ $field ] ?? null;
		if ( null !== $was && $was !== $stored['type'] ) {
			throw new Refused( 'schema_retype', "$kind.$field: `$field` was removed as a $was field and its values are still stored. Add it as $was again, or use another name", null, "$pointer/definition/type" );
		}
		$other = $declared[ $section ][ $kind ][ $field ] ?? null;
		if ( null !== $other && $other !== $stored['type'] ) {
			throw new Refused( 'schema_retype', "$kind.$field: a build that ran on this site stores `$field` as $other. Add it as $other, or give the field another name", null, "$pointer/definition/type" );
		}
		if ( ! $global && ( $stored['notNull'] ?? false ) && ! isset( $stored['default'] ) ) {
			throw new Refused( 'schema_required', "$kind.$field: a field added at runtime is optional or has a default, because existing items have no value for it. Leave out `notNull`, or add `default`", null, "$pointer/definition/notNull" );
		}
	}

	private static function storable( array $schema, array $compiled, array $state, array $declared, bool $global, string $kind, array $fields, string $pointer ): void { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.globalFound -- Preserve the existing PHP parameter name.
		$existing = array();
		$known    = static function ( string $owner, string $field, array $keys ) use ( &$existing, $fields, $kind ): void {
			if ( $owner !== $kind || ! array_key_exists( $field, $fields ) ) {
				$existing[ "$owner.$field" ] ??= $keys;
			}
		};
		if ( $global ) {
			foreach ( array( $schema, $compiled ) as $source ) {
				foreach ( $source['globals'] ?? array() as $name => $spec ) {
					foreach ( $spec['fields'] as $field => $definition ) {
						$known( (string) $name, (string) $field, self::prefixed( "{$name}_", StorageKeys::of( (string) $field, $definition ) ) );
					}
				}
			}
			$by_type = array_merge_recursive( array_map( static fn ( array $removed ): array => $removed['fields'] ?? array(), $state['removed']['globals'] ?? array() ), $declared['globals'] ?? array() );
			foreach ( $by_type as $name => $types ) {
				foreach ( $types as $field => $type ) {
					$known( (string) $name, (string) $field, self::prefixed( "{$name}_", StorageKeys::ofType( (string) $field, is_array( $type ) ? $type[0] : $type ) ) );
				}
			}
		} else {
			foreach ( array( $schema, $compiled ) as $source ) {
				$spec = $source['collections'][ $kind ] ?? array( 'columns' => array() );
				foreach ( $spec['columns'] as $field => $definition ) {
					if ( self::meta( $spec, (string) $field, $definition ) ) {
						$known( $kind, (string) $field, StorageKeys::of( (string) $field, $definition ) );
					}
				}
			}
			$by_type = ( $state['removed']['collections'][ $kind ]['fields'] ?? array() ) + ( $declared['collections'][ $kind ] ?? array() );
			$own     = $schema['collections'][ $kind ] ?? $compiled['collections'][ $kind ] ?? array( 'columns' => array() );
			foreach ( $by_type as $field => $type ) {
				if ( ! isset( $own['columns'][ $field ] ) || self::meta( $own, (string) $field, $own['columns'][ $field ] ) ) {
					$known( $kind, (string) $field, StorageKeys::ofType( (string) $field, $type ) );
				}
			}
		}
		foreach ( $fields as $field => $definition ) {
			$keys = StorageKeys::of( (string) $field, $definition );
			$keys = $global ? self::prefixed( "{$kind}_", $keys ) : $keys;
			foreach ( $existing as $other => $other_keys ) {
				$key = StorageKeys::shared( $keys, $other_keys );
				if ( null !== $key ) {
					$where = $global ? "the option sp_global_$key" : "the post meta key sp_$key";
					throw new Refused( 'schema_invalid', "$kind.$field: `$field` would store values under $where, which $other already uses or kept; give the field another name", 'F3001', $pointer );
				}
			}
			$existing[ "$kind.$field" ] = $keys;
		}
	}

	public static function prefixed( string $prefix, array $keys ): array {
		return array_map( static fn ( array $key ): array => is_string( $key[0] ) ? array( $prefix . $key[0], ...array_slice( $key, 1 ) ) : array( $prefix, ...$key ), $keys );
	}

	public static function meta( array $spec, string $field, array $definition ): bool {
		return ! in_array( $field, array( $spec['primaryKey'] ?? 'id', $spec['title'] ?? null, $spec['content'] ?? null, $spec['slug'] ?? null, $spec['excerpt'] ?? null ), true ) && ! ( $definition['system'] ?? false );
	}

	public static function nameable( string $field, array $allowed ): bool {
		return strlen( $field ) <= self::MAX_NAME && ( ! in_array( $field, self::RESERVED, true ) || in_array( $field, $allowed, true ) );
	}

	private static function named( string $kind, string $field, array $allowed, string $pointer ): void {
		if ( strlen( $field ) > self::MAX_NAME ) {
			throw new Refused( 'schema_name', "$kind.$field: a field added at runtime has a name of at most " . self::MAX_NAME . ' characters; it is stored under that name as a meta key or an option', null, $pointer );
		}
		if ( in_array( $field, self::RESERVED, true ) && ! in_array( $field, $allowed, true ) ) {
			throw new Refused( 'schema_reserved', "$kind.$field: `$field` is a field every kind has or will have (docs/spec/spec.md §2.4); choose another name", null, $pointer );
		}
	}

	private static function source_owned( string $what, bool $compiled, string $pointer ): Refused {
		return $compiled
			? new Refused( 'schema_build_only', "$what is declared in the project's source, and compiled code may use it: remove it there, then build and deploy. Its data is checked against live rows at deploy", null, $pointer )
			: new Refused( 'schema_invalid', "$what: no runtime change added that", 'F3001', $pointer );
	}

	public static function fold( array $state, array $changes ): array {
		foreach ( $changes as $change ) {
			$global            = isset( $change['global'] );
			[$section, $inner] = $global ? array( 'globals', 'fields' ) : array( 'collections', 'columns' );
			$kind              = $change[ $global ? 'global' : 'kind' ];
			switch ( $change['op'] ) {
				case 'addField':
				case 'addGlobalField':
					$state[ $section ][ $kind ][ $inner ][ $change['field'] ] = $change['definition'];
					unset( $state['removed'][ $section ][ $kind ]['fields'][ $change['field'] ] );
					break;
				case 'addCollection':
				case 'addGlobal':
					$state['added'][ $section ][ $kind ]    = $change['definition'];
					$state['compiled'][ $section ][ $kind ] = $global ? Kinds::expandGlobal( $kind, $change['definition'] ) : Kinds::expandCollection( $kind, $change['definition'] );
					unset( $state['removed'][ $section ][ $kind ] );
					break;
				case 'setLabel':
					$state['overrides'][ $section ][ $kind ]['label'] = $change['label'];
					break;
				case 'setFieldUi':
					$state['overrides'][ $section ][ $kind ]['ui'][ $change['field'] ] = $change['ui'];
					break;
				case 'removeField':
					unset( $state[ $section ][ $kind ][ $inner ][ $change['field'] ], $state['overrides'][ $section ][ $kind ]['ui'][ $change['field'] ] );
					$state['removed'][ $section ][ $kind ]['fields'][ $change['field'] ] = $change['was'];
					break;
				case 'removeCollection':
				case 'removeGlobal':
					unset( $state['added'][ $section ][ $kind ], $state['compiled'][ $section ][ $kind ], $state[ $section ][ $kind ], $state['overrides'][ $section ][ $kind ] );
					$state['removed'][ $section ][ $kind ] = array(
						'kind'   => true,
						'fields' => $change['was'] + ( $state['removed'][ $section ][ $kind ]['fields'] ?? array() ),
					);
					break;
			}
		}

		return self::tidy( $state );
	}

	public static function lock( array $state, ?array $compiled = null ): array {
		foreach ( array_keys( $state['overrides']['collections'] ?? array() ) as $kind ) {
			if ( null !== $compiled && isset( $compiled['collections'][ $kind ] ) && ! isset( $compiled['collections'][ $kind ]['wp']['postType'] ) ) {
				unset( $state['overrides']['collections'][ $kind ] );
			}
		}

		return array(
			'format'  => Loader::FORMAT,
			'version' => (int) ( $state['version'] ?? 0 ),
			'hash'    => (string) ( $state['hash'] ?? '' ),
		)
			+ array_intersect_key(
				self::tidy( $state ),
				array(
					'collections' => 1,
					'globals'     => 1,
					'added'       => 1,
					'overrides'   => 1,
				)
			);
	}

	private static function tidy( array $value, bool $top = true ): array {
		foreach ( $value as $key => $item ) {
			if ( $top && 'compiled' === $key ) {
				$item = array_filter( $item, static fn ( array $kinds ): bool => array() !== $kinds );
			} elseif ( is_array( $item ) ) {
				$item = self::tidy( $item, false );
			}
			if ( null === $item || array() === $item ) {
				unset( $value[ $key ] );
			} else {
				$value[ $key ] = $item;
			}
		}

		return $value;
	}

	public static function reverse( array $before, array $changes ): array {
		$states = array( $before );
		foreach ( $changes as $change ) {
			$states[] = self::fold( end( $states ), array( $change ) );
		}
		$out = array();
		foreach ( array_reverse( $changes, true ) as $i => $change ) {
			$was                     = $states[ $i ];
			$global                  = isset( $change['global'] );
			[$key, $section, $inner] = $global ? array( 'global', 'globals', 'fields' ) : array( 'kind', 'collections', 'columns' );
			$kind                    = $change[ $key ];
			$out[]                   = match ( $change['op'] ) {
				'addField', 'addGlobalField' => array(
					'op'    => 'removeField',
					$key    => $kind,
					'field' => $change['field'],
				),
				'addCollection' => array(
					'op'   => 'removeCollection',
					'kind' => $kind,
				),
				'addGlobal' => array(
					'op'     => 'removeGlobal',
					'global' => $kind,
				),
				'setLabel' => array(
					'op'    => 'setLabel',
					$key    => $kind,
					'label' => $was['overrides'][ $section ][ $kind ]['label'] ?? null,
				),
				'setFieldUi' => array(
					'op'    => 'setFieldUi',
					$key    => $kind,
					'field' => $change['field'],
					'ui'    => $was['overrides'][ $section ][ $kind ]['ui'][ $change['field'] ] ?? null,
				),
				'removeField' => array(
					'op'         => $global ? 'addGlobalField' : 'addField',
					$key         => $kind,
					'field'      => $change['field'],
					'definition' => $was[ $section ][ $kind ][ $inner ][ $change['field'] ],
				),
				'removeCollection', 'removeGlobal' => array(
					'op'         => $global ? 'addGlobal' : 'addCollection',
					$key         => $kind,
					'definition' => $was['added'][ $section ][ $kind ],
				),
			};
			$overrides = $was['overrides'][ $section ][ $kind ] ?? array();
			if ( 'removeCollection' === $change['op'] || 'removeGlobal' === $change['op'] ) {
				foreach ( $was[ $section ][ $kind ][ $inner ] ?? array() as $field => $definition ) {
					$out[] = array(
						'op'         => $global ? 'addGlobalField' : 'addField',
						$key         => $kind,
						'field'      => $field,
						'definition' => $definition,
					);
				}
				if ( isset( $overrides['label'] ) ) {
					$out[] = array(
						'op'    => 'setLabel',
						$key    => $kind,
						'label' => $overrides['label'],
					);
				}
				foreach ( $overrides['ui'] ?? array() as $field => $ui ) {
					$out[] = array(
						'op'    => 'setFieldUi',
						$key    => $kind,
						'field' => $field,
						'ui'    => $ui,
					);
				}
			} elseif ( 'removeField' === $change['op'] && isset( $overrides['ui'][ $change['field'] ] ) ) {
				$out[] = array(
					'op'    => 'setFieldUi',
					$key    => $kind,
					'field' => $change['field'],
					'ui'    => $overrides['ui'][ $change['field'] ],
				);
			}
		}

		return $out;
	}

	private static function build_only( string $op, string $pointer ): Refused {
		$edit = match ( $op ) {
			'renameField', 'changeField', 'retypeField' => 'edit the field in the project\'s schema file',
			'renameCollection', 'renameGlobal' => 'rename it in the project\'s schema file',
			'addTable', 'changeTable', 'removeTable', 'addTableField' => 'declare the table() in the project\'s schema file; its SQL changes are checked against live rows at deploy',
			'addAction', 'addJob', 'addHook', 'addPage', 'addRoute', 'setAccessFunction' => 'write it in the project under sp/',
			'addTaxonomy' => 'taxonomies are not in this SpacePress version yet',
			default => 'make the change in the project',
		};

		return new Refused( 'schema_build_only', "`$op` can't be done at runtime: $edit, then build and deploy", null, "$pointer/op" );
	}
}
