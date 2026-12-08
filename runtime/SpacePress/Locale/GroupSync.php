<?php

declare(strict_types=1);

namespace SpacePress\Locale;

use SpacePress\HttpError;
use SpacePress\Js;
use SpacePress\Schema;
use SpacePress\Viewer;

use function SpacePress\db;

final class GroupSync {

	private static array $active = array();
	private static array $joining = array();

	public static function normalize( string $op, string $collection, array &$data, ?array $existing, ?Viewer $viewer, array $provided ): void {
		if ( ! Module::localized( $collection ) ) {
			return;
		}
		foreach ( array( 'translations', 'translationGroup' ) as $system ) {
			if ( array_key_exists( $system, $data ) ) {
				throw HttpError::invalidInput( "$system is managed by SpacePress", HttpError::seg( $system ) );
			}
		}
		if ( 'update' === $op && array_key_exists( 'translationOf', $data ) ) {
			throw HttpError::invalidInput( 'translationOf only applies on create', '/translationOf' );
		}
		if ( 'update' === $op && array_key_exists( 'locale', $data ) && $data['locale'] !== $existing['locale'] ) {
			throw HttpError::invalidInput( 'locale cannot be changed; create a translation instead', '/locale' );
		}
		unset( $data['translationOf'] );
	}

	public static function write( string $op, string $collection, array &$data, ?array $existing, ?Viewer $viewer, array $provided ): void {
		if ( ! Module::localized( $collection ) ) {
			return;
		}
		if ( 'update' === $op ) {
			Lock::unchanged( $collection, $existing[ db()->schema()->collection( $collection )['primaryKey'] ] );

			return;
		}
		if ( 'create' !== $op ) {
			return;
		}
		$spec           = db()->schema()->collection( $collection );
		$pk             = $spec['primaryKey'];
		$data['locale'] = Schema::normalize( $spec['columns']['locale'], $data['locale'] ?? null, 'locale', '/locale' );
		$of             = $provided['translationOf'] ?? null;
		if ( null === $of ) {
			if ( ! Module::polylang( $collection ) ) {
				$data['translationGroup'] = self::uuid();
			}

			return;
		}
		if ( ! Js::isInteger( $of ) && ! is_string( $of ) ) {
			throw HttpError::invalidInput( 'translationOf must be the id of an existing row', '/translationOf' );
		}
		$find = static fn ( ?Viewer $v ) => db()->findFirst(
			$collection,
			array(
				'where'  => array( $pk => $of ),
				'locale' => '*',
			),
			$v
		);
		$visible = null === $viewer ? null : $find( $viewer );
		if ( ( null !== $viewer && null === $visible ) || ( $source = $find( null ) ) === null ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
			throw HttpError::invalidInput( "No $collection row with $pk " . Js::str( $of ), '/translationOf' );
		}
		$visible ??= $source;
		$supplied = array();
		foreach ( Module::synced( $spec ) as $col ) {
			if ( ! array_key_exists( $col, $provided ) ) {
				$data[ $col ] = $source[ $col ];
			} elseif ( ! array_key_exists( $col, $visible ) || ! Module::same( $visible[ $col ], $source[ $col ] ) ) {
				throw self::synced( $col );
			} else {
				$supplied[] = $col;
			}
		}
		if ( array() === self::$joining ) {
			db()->store()->afterCommit(
				static function (): void {
					self::$joining = array();
				}
			);
			$store    = db()->store();
			$rollback = $store instanceof \SpacePress\Wp\CompositeStore ? array( $store->db, 'onRollback' ) : ( method_exists( $store, 'onRollback' ) ? array( $store, 'onRollback' ) : null );
			if ( null !== $rollback ) {
				$rollback(
					static function (): void {
						self::$joining = array();
					}
				);
			}
		}
		self::$joining[] = array( $collection, $data['locale'], $source[ $pk ], $supplied );
		if ( Module::polylang( $collection ) ) {
			$data['translations'] = Module::members( $source, $pk );
		} else {
			if ( null === $source['translationGroup'] ) {
				$source['translationGroup'] = self::uuid();
				db()->store()->update( $collection, $source[ $pk ], array( 'translationGroup' => $source['translationGroup'] ) );
			}
			$data['translationGroup'] = $source['translationGroup'];
		}
	}

	public static function requireReadableSiblings( string $collection, array $row, array $previous, ?Viewer $viewer ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( null === $viewer || ! Module::localized( $collection ) ) {
			return;
		}
		$spec = db()->schema()->collection( $collection );
		$pk   = $spec['primaryKey'];
		if ( ! isset( self::$active[ self::key( $collection, $row, $pk ) ] ) && self::synced_changes( $spec, $row, $previous ) !== array() ) {
			db()->requireReadableTranslations( $collection, self::siblings( $collection, $row, $pk ), $viewer );
		}
	}

	public static function written( string $op, string $collection, array $row, ?array $previous, ?Viewer $viewer = null ): void {
		if ( 'delete' === $op || ! Module::localized( $collection ) ) {
			return;
		}
		$spec = db()->schema()->collection( $collection );
		$pk   = $spec['primaryKey'];
		if ( null !== $previous && $row['locale'] !== $previous['locale'] ) {
			throw HttpError::invalidInput( 'locale cannot be changed; create a translation instead', '/locale' );
		}
		if ( isset( self::$active[ self::key( $collection, $row, $pk ) ] ) ) {
			return;
		}
		if ( null === $previous ) {
			$members = Module::members( $row, $pk );
			$join    = null;
			foreach ( array_reverse( self::$joining, true ) as $i => $j ) {
				if ( $j[0] === $collection && $j[1] === $row['locale'] && in_array( $j[2], $members, true ) ) {
					$join = $j;
					array_splice( self::$joining, $i, 1 );
					break;
				}
			}
			null === $join
				? self::adopt( $collection, $row )
				: self::joined( $collection, $row, $join[2], $join[3] );
		} elseif ( ( $changed = self::synced_changes( $spec, $row, $previous ) ) !== array() ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
			$siblings = self::siblings( $collection, $row, $pk );
			self::quietly(
				self::key( $collection, $row, $pk ),
				static function () use ( $collection, $pk, $row, $siblings, $changed, $viewer ): void {
					foreach ( array() === $siblings ? array() : db()->findMany(
						$collection,
						array(
							'where'  => array( $pk => array( 'in' => $siblings ) ),
							'locale' => '*',
						)
					) as $sibling ) {
						$patch = array_filter( $changed, static fn ( $v, $col ) => ! Module::same( $sibling[ $col ], $v ), ARRAY_FILTER_USE_BOTH );
						if ( array() === $patch ) {
							continue;
						}
						if ( null !== $viewer ) {
							db()->requireReadableTranslations( $collection, array( $sibling[ $pk ] ), $viewer );
						}
						if ( ! db()->updateWithin( $collection, $row[ $pk ], $sibling[ $pk ], $patch ) ) {
							db()->update( $collection, $patch, array( $pk => $sibling[ $pk ] ) );
						}
					}
				}
			);
		}
		self::agrees( $collection, $row[ $pk ] );
	}

	private static function synced_changes( array $spec, array $row, array $previous ): array {
		$changed = array();
		foreach ( Module::synced( $spec ) as $col ) {
			if ( ! Module::same( $row[ $col ], $previous[ $col ] ) ) {
				$changed[ $col ] = $row[ $col ];
			}
		}

		return $changed;
	}

	private static function siblings( string $collection, array $row, string $pk ): array {
		$members = Lock::members( $collection, $row, Module::members( $row, $pk ) );

		return array_values( array_filter( $members, static fn ( $id ) => $id !== $row[ $pk ] ) );
	}

	private static function joined( string $collection, array $row, int|string $source, array $supplied ): void {
		$pk = db()->schema()->collection( $collection )['primaryKey'];
		Lock::members( $collection, $row, Module::members( $row, $pk ) );
		Lock::unchanged( $collection, $source );
		$current = db()->findFirst(
			$collection,
			array(
				'where'  => array( $pk => $source ),
				'locale' => '*',
			)
		);
		foreach ( Module::synced( db()->schema()->collection( $collection ) ) as $col ) {
			if ( null !== $current && ! Module::same( $row[ $col ], $current[ $col ] ) ) {
				throw in_array( $col, $supplied, true )
					? self::synced( $col )
					: new HttpError( 409, 'conflict', 'The translation group changed while this request ran; retry it' );
			}
		}
	}

	private static function synced( string $col ): HttpError {
		return HttpError::invalidInput( "$col is synced across translations; change it on any row to change all", HttpError::seg( $col ) );
	}

	private static function agrees( string $collection, int|string $id ): void {
		$spec = db()->schema()->collection( $collection );
		$pk   = $spec['primaryKey'];
		$row  = db()->findFirst(
			$collection,
			array(
				'where'  => array( $pk => $id ),
				'locale' => '*',
			)
		);
		$ids  = null === $row ? array() : array_values( Module::members( $row, $pk ) );
		if ( count( $ids ) < 2 ) {
			return;
		}
		$members = db()->findMany(
			$collection,
			array(
				'where'  => array( $pk => array( 'in' => $ids ) ),
				'locale' => '*',
			)
		);
		foreach ( Module::synced( $spec ) as $col ) {
			foreach ( $members as $member ) {
				if ( ! Module::same( $member[ $col ], $members[0][ $col ] ) ) {
					throw new HttpError( 409, 'conflict', "A hook changed $col on one translation; synced columns must stay equal across the group", HttpError::seg( $col ) );
				}
			}
		}
	}

	public static function adoptAll( string $collection, array $rows ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$spec   = db()->schema()->collection( $collection );
		$pk     = $spec['primaryKey'];
		$source = $rows[0];
		$synced = Module::synced( $spec );
		foreach ( array_slice( $rows, 1 ) as $row ) {
			$patch = array();
			foreach ( $synced as $col ) {
				if ( ! Module::same( $row[ $col ], $source[ $col ] ) ) {
					$patch[ $col ] = $source[ $col ];
				}
			}
			if ( array() !== $patch ) {
				self::quietly( self::key( $collection, $row, $pk ), static fn () => db()->update( $collection, $patch, array( $pk => $row[ $pk ] ) ) );
			}
		}
		self::agrees( $collection, $source[ $pk ] );
	}

	public static function adopt( string $collection, array $row ): void {
		$spec   = db()->schema()->collection( $collection );
		$pk     = $spec['primaryKey'];
		$ids    = array_values( Module::members( $row, $pk ) );
		$oldest = array() === $ids ? null : min( $ids );
		if ( null === $oldest || $oldest === $row[ $pk ]
			|| ( $source = db()->findFirst( // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
				$collection,
				array(
					'where'  => array( $pk => $oldest ),
					'locale' => '*',
				)
			) ) === null ) {
			return;
		}
		$patch = array();
		foreach ( Module::synced( $spec ) as $col ) {
			if ( ! Module::same( $row[ $col ], $source[ $col ] ) ) {
				$patch[ $col ] = $source[ $col ];
			}
		}
		if ( array() !== $patch ) {
			self::quietly( self::key( $collection, $row, $pk ), static fn () => db()->update( $collection, $patch, array( $pk => $row[ $pk ] ) ) );
			self::agrees( $collection, $row[ $pk ] );
		}
	}

	private static function key( string $collection, array $row, string $pk ): string {
		$ids = array_values( Module::members( $row, $pk ) );

		return $collection . ':' . Js::str( array() === $ids ? $row[ $pk ] : min( $ids ) );
	}

	private static function quietly( string $group, callable $fn ): void { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Preserve the existing PHP parameter name.
		$was                    = self::$active[ $group ] ?? null;
		self::$active[ $group ] = true;
		try {
			$fn();
		} finally {
			if ( null === $was ) {
				unset( self::$active[ $group ] );
			}
		}
	}

	private static function uuid(): string {
		$b    = random_bytes( 16 );
		$b[6] = chr( ( ord( $b[6] ) & 0x0f ) | 0x40 );
		$b[8] = chr( ( ord( $b[8] ) & 0x3f ) | 0x80 );

		return vsprintf( '%s%s-%s-%s-%s-%s%s%s', str_split( bin2hex( $b ), 4 ) );
	}
}
