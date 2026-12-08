<?php

declare(strict_types=1);

namespace SpacePress\RuntimeSchema;

final class Loader {

	private static ?array $compiled = null;

	public static function compiled(): ?array {
		return self::$compiled;
	}

	public const FORMAT = 1;

	public static function option( string $app ): string {
		return 'sp_' . $app . '_runtime_schema';
	}

	private static ?string $dir = null;
	private static array|false|null $references = null;

	public static function declaredOption( string $app ): string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return 'sp_' . $app . '_declared_fields';
	}

	public static function rememberDeclared( array $compiled ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$app    = (string) ( $compiled['name'] ?? 'app' );
		$known  = get_option( self::declaredOption( $app ) );
		$known  = is_array( $known ) ? $known : array();
		$before = $known;
		foreach ( $compiled['collections'] ?? array() as $kind => $spec ) {
			if ( isset( $spec['wp']['postType'] ) ) {
				foreach ( $spec['columns'] as $field => $column ) {
					$known['collections'][ $kind ][ $field ] ??= $column['type'];
				}
			}
		}
		foreach ( $compiled['globals'] ?? array() as $kind => $spec ) {
			foreach ( $spec['fields'] as $field => $column ) {
				$known['globals'][ $kind ][ $field ] ??= $column['type'];
			}
		}
		if ( $known !== $before ) {
			update_option( self::declaredOption( $app ), $known, false );
		}
	}

	public static function declared( string $app ): array {
		$known = get_option( self::declaredOption( $app ) );

		return is_array( $known ) ? $known : array();
	}

	public static function split( array $spec, array $data, array $compiled ): array {
		$own = null;
		foreach ( $compiled['collections'] ?? array() as $candidate ) {
			if ( isset( $spec['wp']['postType'] ) && ( $candidate['wp']['postType'] ?? null ) === $spec['wp']['postType'] ) {
				$own = $candidate;
			}
		}
		if ( null === $own ) {
			return array( $data, array() );
		}
		$runtime = array_diff_key( $data, $own['columns'] );

		return array( array_diff_key( $data, $runtime ), $runtime );
	}

	public const EMPTY = array(
		'format'  => self::FORMAT,
		'version' => 0,
		'hash'    => '',
	);

	/**
	 * The seal a state is written with: an HMAC of everything else in it (the newest version's chain
	 * hash included) keyed with the site's own salt, so only code running on the site can make one.
	 * Only apply writes a state, and it seals what it writes; a state whose seal doesn't match was
	 * written some other way and is not served. The content is JSON with fixed float precision, so
	 * the seal reads the same whatever `serialize_precision` a PHP process runs with.
	 */
	public static function seal( array $state, ?string $key = null ): string {
		unset( $state['seal'] );

		return hash_hmac( 'sha256', (string) \SpacePress\Json::encode( self::sorted( $state ), JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR ), $key ?? self::key() );
	}

	public static function sealed( array $state ): array {
		unset( $state['seal'] );

		return $state + array( 'seal' => self::seal( $state ) );
	}

	public static function sealedBy( array $state ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		// phpcs:ignore Universal.Operators.StrictComparisons.LooseEqual -- Serialized object keys may arrive in any order.
		if ( array_diff_key( $state, array( 'seal' => 1 ) ) == self::EMPTY && ! isset( $state['seal'] ) ) {
			return true;
		}

		return is_string( $state['seal'] ?? null ) && hash_equals( self::seal( $state ), $state['seal'] );
	}

	private static function key( ?string $context = null ): string {
		return ( $context ?? 'spacepress-runtime-schema:' ) . ( function_exists( 'wp_salt' ) ? wp_salt( 'auth' ) : 'no-wordpress' );
	}

	public static function reseal( array $state, string $context ): ?array {
		if ( ! is_string( $state['seal'] ?? null ) || ! hash_equals( self::seal( $state, self::key( $context ) ), $state['seal'] ) ) {
			return null;
		}

		return self::sealed( $state );
	}

	private static function sorted( mixed $value ): mixed {
		if ( ! is_array( $value ) ) {
			return $value;
		}
		if ( ! array_is_list( $value ) ) {
			ksort( $value );
		}

		return array_map( self::sorted( ... ), $value );
	}

	public static function state( string $app ): array {
		$state = get_option( self::option( $app ) );

		return is_array( $state ) ? $state : self::EMPTY;
	}

	public static function references(): ?array {
		if ( null === self::$references ) {
			$file             = null === self::$dir ? null : self::$dir . '/references.php';
			$loaded           = null !== $file && is_file( $file ) ? require $file : false;
			self::$references = is_array( $loaded ) && ( $loaded['format'] ?? null ) === self::FORMAT ? $loaded : false;
		}

		return false === self::$references ? null : self::$references;
	}

	public static function hidableField( array $compiled, ?array $references, string $section, string $kind, string $field ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$definition = $compiled[ $section ][ $kind ][ 'globals' === $section ? 'fields' : 'columns' ][ $field ] ?? null;

		return null !== $definition && null !== $references && ! ( $definition['notNull'] ?? false )
			&& ! ( $definition['system'] ?? false ) && ! in_array( $field, $references[ $section ][ $kind ] ?? array( $field ), true );
	}

	public static function hidableKind( array $compiled, ?array $references, string $section, string $kind ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return isset( $compiled[ $section ][ $kind ] ) && null !== $references && ! in_array( $kind, $references['kinds'] ?? array( $kind ), true );
	}

	public static function merge( array $raw, ?string $dir = null ): array {
		self::$compiled   = $raw;
		self::$dir        = $dir;
		self::$references = null;
		if ( ! function_exists( 'get_option' ) ) {
			// A host that reads the build before WordPress has loaded its options gets the compiled
			// schema; the app mounts later (plugins_loaded) and loads it again with the options there.
			$raw['runtimeSchema']['active'] = array(
				'version' => 0,
				'hash'    => '',
				'problem' => 'WordPress has not loaded its options yet',
			);

			return $raw;
		}

		$state = self::state( (string) ( $raw['name'] ?? 'app' ) );
		if ( ! self::sealedBy( $state ) ) {
			$raw['runtimeSchema']['active'] = array(
				'version' => 0,
				'hash'    => '',
				'problem' => 'the runtime schema option does not match its own hash; apply a change, or run `wp spacepress schema list`, to rebuild it from the stored versions',
			);

			return $raw;
		}
		$problem = is_string( $state['problem'] ?? null ) ? $state['problem'] : null;

		$raw = self::apply( $raw, $state, isset( $state['removed'] ) ? self::references() : null );
		if ( null !== $problem ) {
			$raw['runtimeSchema']['active']['problem'] = $problem;
		}

		return $raw;
	}

	public static function apply( array $raw, array $state, ?array $references = null ): array {
		$compiled = $raw;
		$active   = array(
			'version' => (int) ( $state['version'] ?? 0 ),
			'hash'    => (string) ( $state['hash'] ?? '' ),
		);
		if ( ( $state['format'] ?? null ) !== self::FORMAT ) {
			$active['problem']              = 'the site\'s runtime schema is in format ' . json_encode( $state['format'] ?? null ) . '; this runtime reads format ' . self::FORMAT;
			$raw['runtimeSchema']['active'] = $active;

			return $raw;
		}
		foreach ( array(
			'collections' => 'columns',
			'globals'     => 'fields',
		) as $section => $inner ) {
			foreach ( $state['added'][ $section ] ?? array() as $name => $stored ) {
				$name = (string) $name;
				if ( ( 'globals' === $section || isset( $raw[ $section ][ $name ]['wp']['postType'] ) ) && isset( $raw[ $section ][ $name ] ) ) {
					$fields = is_array( $stored['fields'] ?? null ) ? $stored['fields'] : array();
					$fields = 'collections' === $section ? array_diff_key(
						$fields,
						array(
							'title'   => 1,
							'content' => 1,
						)
					) : $fields;
					$raw    = self::add_fields( $raw, 'globals' === $section, $name, $fields, true );
					continue;
				}
				if ( isset( $raw['collections'][ $name ] ) || isset( $raw['globals'][ $name ] ) || isset( $raw['actions'][ $name ] ) || isset( $raw['jobs'][ $name ] )
					|| in_array( $name, Changes::BUILTIN_KINDS, true ) ) {
					continue;
				}
				$kind = self::kind( $section, $name, $stored );
				if ( null !== $kind ) {
					$sysCols                  = array( // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
						'status'       => 1,
						'publishedAt'  => 1,
						'author'       => 1,
						'createdAt'    => 1,
						'updatedAt'    => 1,
						'deletedAt'    => 1,
						'deletedBy'    => 1,
						'deletedGroup' => 1,
					);
					$own                      = 'globals' === $section ? array() : array_intersect_key(
						$kind['columns'],
						array(
							'id'      => 1,
							'title'   => 1,
							'content' => 1,
						) + $sysCols // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
					);
					$fields                   = array_diff_key( $kind[ $inner ], $own );
					$kind[ $inner ]           = $own;
					$raw[ $section ][ $name ] = $kind;
					$raw                      = self::add_fields( $raw, 'globals' === $section, $name, $fields, true );
					if ( 'collections' === $section ) {
						$columns                             = $raw[ $section ][ $name ]['columns'];
						$raw[ $section ][ $name ]['columns'] = array_diff_key( $columns, $sysCols ) + array_intersect_key( $columns, $sysCols ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
					}
				}
			}
		}
		foreach ( $state['collections'] ?? array() as $kind => $entry ) {
			if ( isset( $raw['collections'][ $kind ]['wp']['postType'] ) ) {
				$fields = is_array( $entry['columns'] ?? null ) ? $entry['columns'] : array();
				$raw    = self::add_fields( $raw, false, (string) $kind, array_diff_key( $fields, $raw['collections'][ $kind ]['relations'] ?? array() ), false );
			}
		}
		foreach ( $state['globals'] ?? array() as $kind => $entry ) {
			if ( isset( $raw['globals'][ $kind ] ) ) {
				$raw = self::add_fields( $raw, true, (string) $kind, is_array( $entry['fields'] ?? null ) ? $entry['fields'] : array(), false );
			}
		}
		foreach ( array(
			'collections' => 'columns',
			'globals'     => 'fields',
		) as $section => $inner ) {
			foreach ( $state['removed'][ $section ] ?? array() as $kind => $removed ) {
				if ( ! isset( $compiled[ $section ][ $kind ] ) ) {
					continue;
				}
				if ( $removed['kind'] ?? false ) {
					if ( self::hidableKind( $compiled, $references, $section, $kind ) ) {
						unset( $raw[ $section ][ $kind ] );
					}
					continue;
				}
				foreach ( $removed['fields'] ?? array() as $field => $_ ) {
					if ( self::hidableField( $compiled, $references, $section, $kind, (string) $field ) ) {
						unset( $raw[ $section ][ $kind ][ $inner ][ $field ] );
					}
				}
			}
			foreach ( $state['overrides'][ $section ] ?? array() as $kind => $override ) {
				if ( ! isset( $raw[ $section ][ $kind ] ) || ( 'collections' === $section && ! isset( $raw[ $section ][ $kind ]['wp']['postType'] ) ) ) {
					continue;
				}
				if ( is_string( $override['label'] ?? null ) && '' !== $override['label'] && strlen( $override['label'] ) <= 120 ) {
					$raw[ $section ][ $kind ]['label'] = $override['label'];
				}
				foreach ( is_array( $override['ui'] ?? null ) ? $override['ui'] : array() as $field => $ui ) {
					$column = $raw[ $section ][ $kind ][ $inner ][ $field ] ?? null;
					if ( null !== $column && ! ( $column['system'] ?? false ) && ! ( $column['primaryKey'] ?? false ) ) {
						try {
							$raw[ $section ][ $kind ][ $inner ][ $field ]['ui'] = Validator::presentation( $ui, "$kind.$field" );
						} catch ( Refused ) {
						}
					}
				}
			}
		}
		$raw['runtimeSchema']['active'] = $active;

		return $raw;
	}

	private static function kind( string $section, string $name, mixed $stored ): ?array {
		try {
			return 'globals' === $section
				? Kinds::expandGlobal( $name, Kinds::global( $name, $stored ) )
				: Kinds::expandCollection( $name, Kinds::collection( $name, $stored ) );
		} catch ( Refused | \TypeError ) {
			return null;
		}
	}

	private static function add_fields( array $raw, bool $global, string $kind, array $fields, bool $ownKind ): array { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.globalFound, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP parameter name. Preserve the existing PHP variable name.
		[$section, $inner] = $global ? array( 'globals', 'fields' ) : array( 'collections', 'columns' );
		$keysOf            = static function ( array $raw ) use ( $global, $kind ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			$keys = array();
			foreach ( $global ? $raw['globals'] : array( $kind => $raw['collections'][ $kind ] ) as $name => $spec ) {
				foreach ( $spec[ $global ? 'fields' : 'columns' ] as $field => $definition ) {
					if ( $global || Changes::meta( $spec, (string) $field, $definition ) ) {
						$own    = StorageKeys::of( (string) $field, $definition );
						$keys[] = $global ? Changes::prefixed( "{$name}_", $own ) : $own;
					}
				}
			}

			return $keys;
		};
		$taken             = $keysOf( $raw ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		foreach ( self::fields( $kind, $fields, $global ? Validator::GLOBAL : Validator::COLLECTION ) as $field => $definition ) {
			if ( isset( $raw[ $section ][ $kind ][ $inner ][ $field ] ) || ! Changes::nameable( $field, array() )
				|| ( ! $global && ! $ownKind && ( $definition['notNull'] ?? false ) && ! isset( $definition['default'] ) ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				continue;
			}
			$keys = StorageKeys::of( $field, $definition );
			$keys = $global ? Changes::prefixed( "{$kind}_", $keys ) : $keys;
			foreach ( $taken as $other ) {
				if ( StorageKeys::shared( $keys, $other ) !== null ) {
					continue 2;
				}
			}
			$raw[ $section ][ $kind ][ $inner ][ $field ] = $definition;
			$taken[]                                      = $keys;
		}

		return $raw;
	}

	private static function fields( string $kind, mixed $fields, string $place ): array {
		$out = array();
		foreach ( is_array( $fields ) ? $fields : array() as $field => $definition ) {
			try {
				$out[ (string) $field ] = Validator::definition( "$kind.$field", (string) $field, $definition, $place );
			} catch ( Refused | \TypeError ) {
			}
		}

		return $out;
	}
}
