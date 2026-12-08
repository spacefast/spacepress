<?php

declare(strict_types=1);

namespace SpacePress\RuntimeSchema;

final class Deploy {

	public static function check( array $compiled, array $state ): array {
		$kept    = $changed = $refusals = array(); // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
		$compare = static function ( string $name, array $site, array $built ) use ( &$changed, &$refusals ): void {
			$why = self::stored( $site, $built );
			if ( null !== $why ) {
				$refusals[] = array(
					'code'    => 'runtime_type_differs',
					'name'    => $name,
					'message' => "$name is stored on this site as " . self::describe( $site ) . ' (a runtime schema change) and declared in this build as ' . self::describe( $built ) . ": $why.",
					'fix'     => "Declare $name as the site stores it (run `spacepress pull` to take the site's definition), or give the build's field another name.",
				);
			} elseif ( self::rules( $site ) !== self::rules( $built ) ) {
				$changed[] = $name;
			}
		};
		$runtime = array(
			'collections' => array(),
			'globals'     => array(),
		);
		foreach ( array(
			'collections' => 'columns',
			'globals'     => 'fields',
		) as $section => $inner ) {
			foreach ( $state[ $section ] ?? array() as $kind => $entry ) {
				foreach ( $entry[ $inner ] ?? array() as $field => $definition ) {
					$built                           = $compiled[ $section ][ $kind ][ $inner ][ $field ] ?? null;
					null === $built ? $kept[]        = "$kind.$field" : $compare( "$kind.$field", $definition, $built );
					$built ?? $runtime[ $section ][] = array( (string) $kind, (string) $field, $definition ); // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
				}
			}
			foreach ( $state['added'][ $section ] ?? array() as $kind => $stored ) {
				$kind  = (string) $kind;
				$other = self::other_thing( $compiled, $section, $kind );
				if ( null !== $other ) {
					$refusals[] = array(
						'code'    => 'runtime_kind_differs',
						'name'    => $kind,
						'message' => "$kind is a " . ( 'globals' === $section ? 'global' : 'collection' ) . " on this site (a runtime schema change), and this build declares $other of that name: the site's items can't be read through it.",
						'fix'     => "Declare $kind as the site stores it (run `spacepress pull`), or give the build's one another name.",
					);
					continue;
				}
				$built = $compiled[ $section ][ $kind ] ?? null;
				if ( null === $built ) {
					$kept[] = $kind;
					continue;
				}
				if ( 'collections' === $section && isset( $stored['fields']['content'] ) && ( $built['content'] ?? null ) === null ) {
					$refusals[] = array(
						'code'    => 'runtime_body_dropped',
						'name'    => $kind,
						'message' => "$kind has a body on this site (its `content`, a runtime schema change), and this build declares $kind without one: the body would no longer be read.",
						'fix'     => "Declare $kind's body in the build (run `spacepress pull` to take the site's definition).",
					);
				}
				foreach ( $stored['fields'] as $field => $definition ) {
					if ( 'collections' === $section && ( 'title' === $field || 'content' === $field ) ) {
						continue;
					}
					if ( isset( $built[ $inner ][ $field ] ) ) {
						$compare( "$kind.$field", $definition, $built[ $inner ][ $field ] );
					} else {
						$kept[]                = "$kind.$field";
						$runtime[ $section ][] = array( $kind, (string) $field, $definition );
					}
				}
			}
			foreach ( $state['removed'][ $section ] ?? array() as $kind => $removed ) {
				foreach ( $removed['fields'] ?? array() as $field => $type ) {
					$built = $compiled[ $section ][ $kind ][ $inner ][ $field ] ?? null;
					if ( null !== $built && $built['type'] !== $type ) {
						$compare( "$kind.$field", array( 'type' => $type ), $built );
					}
				}
			}
		}
		foreach ( self::shared_keys( $compiled, $runtime ) as [$name, $key, $other] ) {
			$refusals[] = array(
				'code'    => 'runtime_key_shared',
				'name'    => $name,
				'message' => "$name is stored under $key, which $other (a runtime schema change) already uses on this site: the two would write one value.",
				'fix'     => "Give $name another name, or declare $other in the build as the site stores it (run `spacepress pull`).",
			);
		}

		return array(
			'kept'     => $kept,
			'changed'  => $changed,
			'refusals' => $refusals,
		);
	}

	private static function other_thing( array $compiled, string $section, string $kind ): ?string {
		if ( 'collections' === $section && isset( $compiled['collections'][ $kind ] ) && ! isset( $compiled['collections'][ $kind ]['wp']['postType'] ) ) {
			return 'a table()';
		}
		$others = array(
			'collections' => 'a collection',
			'globals'     => 'a global',
			'actions'     => 'an action',
			'jobs'        => 'a job',
		);
		unset( $others[ $section ] );
		foreach ( $others as $other => $what ) {
			if ( isset( $compiled[ $other ][ $kind ] ) ) {
				return $what;
			}
		}

		return null;
	}

	private static function shared_keys( array $compiled, array $runtime ): array {
		$out = array();
		foreach ( $runtime['collections'] as [$kind, $field, $definition] ) {
			$spec = $compiled['collections'][ $kind ] ?? null;
			if ( ! isset( $spec['wp']['postType'] ) ) {
				continue;
			}
			$keys = StorageKeys::of( $field, $definition );
			foreach ( $spec['columns'] as $name => $column ) {
				$name = (string) $name;
				if ( in_array( $name, array( $spec['primaryKey'] ?? 'id', $spec['title'] ?? null, $spec['content'] ?? null, $spec['slug'] ?? null, $spec['excerpt'] ?? null ), true ) || ( $column['system'] ?? false ) ) {
					continue;
				}
				$key = StorageKeys::shared( StorageKeys::of( $name, $column ), $keys );
				if ( null !== $key ) {
					$out[] = array( "$kind.$name", "the post meta key sp_$key", "$kind.$field" );
				}
			}
		}
		foreach ( $runtime['globals'] as [$kind, $field, $definition] ) {
			$keys = self::prefixed( "{$kind}_", StorageKeys::of( $field, $definition ) );
			foreach ( $compiled['globals'] ?? array() as $global => $spec ) {
				foreach ( $spec['fields'] as $name => $column ) {
					$key = StorageKeys::shared( self::prefixed( "{$global}_", StorageKeys::of( (string) $name, $column ) ), $keys );
					if ( null !== $key ) {
						$out[] = array( "$global.$name", "the option sp_global_$key", "$kind.$field" );
					}
				}
			}
		}

		return $out;
	}

	private static function prefixed( string $prefix, array $keys ): array {
		return array_map( static fn ( array $key ): array => is_string( $key[0] ) ? array( $prefix . $key[0], ...array_slice( $key, 1 ) ) : array( $prefix, ...$key ), $keys );
	}

	private static function stored( array $site, array $built ): ?string {
		if ( $site['type'] !== $built['type'] ) {
			return 'another type';
		}
		if ( self::sorted( $site['enum'] ?? null ) !== self::sorted( $built['enum'] ?? null ) ) {
			return 'other options';
		}
		if ( ( $site['accept'] ?? 'any' ) !== ( $built['accept'] ?? 'any' ) ) {
			return 'another kind of media';
		}
		foreach ( array(
			'fields'  => 'sub-fields',
			'layouts' => 'layouts',
		) as $key => $what ) {
			$a = $site[ $key ] ?? array();
			$b = $built[ $key ] ?? array();
			if ( 'layouts' === $key ) {
				if ( self::sorted( array_keys( $a ) ) !== self::sorted( array_keys( $b ) ) ) {
					return "other $what";
				}
				foreach ( $a as $layout => $fields ) {
					$why = self::stored(
						array(
							'type'   => 'group',
							'fields' => $fields,
						),
						array(
							'type'   => 'group',
							'fields' => $b[ $layout ],
						)
					);
					if ( null !== $why ) {
						return "layout $layout has $why";
					}
				}
				continue;
			}
			if ( self::sorted( array_keys( $a ) ) !== self::sorted( array_keys( $b ) ) ) {
				return "other $what";
			}
			foreach ( $a as $sub => $definition ) {
				$why = self::stored( $definition, $b[ $sub ] );
				if ( null !== $why ) {
					return "sub-field $sub has $why";
				}
			}
		}

		return null;
	}

	private static function sorted( ?array $list ): ?array { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.listFound -- Preserve the existing PHP parameter name.
		if ( null !== $list ) {
			sort( $list );
		}

		return $list;
	}

	private static function rules( array $definition ): array {
		$out = array_intersect_key(
			$definition,
			array(
				'notNull'   => 1,
				'default'   => 1,
				'rules'     => 1,
				'ui'        => 1,
				'multiline' => 1,
			)
		);
		foreach ( array( 'fields', 'layouts' ) as $key ) {
			foreach ( $definition[ $key ] ?? array() as $name => $sub ) {
				$out[ $key ][ $name ] = 'layouts' === $key ? array_map( self::rules( ... ), $sub ) : self::rules( $sub );
			}
		}
		ksort( $out );

		return $out;
	}

	private static function describe( array $definition ): string {
		$type = $definition['type'];
		if ( isset( $definition['enum'] ) ) {
			return "$type (" . implode( ', ', $definition['enum'] ) . ')';
		}
		if ( isset( $definition['fields'] ) ) {
			return "$type of " . implode( ', ', array_keys( $definition['fields'] ) );
		}

		return $type;
	}
}
