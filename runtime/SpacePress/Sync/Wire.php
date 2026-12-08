<?php

declare(strict_types=1);

namespace SpacePress\Sync;

use SpacePress\HttpError;

use function SpacePress\db;

final class Wire {

	public static function fieldNames( array $spec ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$names = array();
		foreach ( $spec['columns'] as $name => $col ) {
			$name = (string) $name;
			if ( $name === $spec['primaryKey'] || $name === ( $spec['content'] ?? null ) || 'uid' === $name // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
				|| ( $col['readOnly'] ?? false ) || isset( $col['onUpdate'] ) || ( $col['hidden'] ?? false ) || ( ( $col['derived'] ?? false ) && ! self::is_translations( $spec, $name ) ) ) {
				continue;
			}
			$names[] = $name;
		}

		return $names;
	}

	private static function is_translations( array $spec, string $name ): bool {
		return 'translations' === $name && ( $spec['localized'] ?? false ) && ( $spec['columns'][ $name ]['system'] ?? false );
	}

	public static function encode( string $collection, array $rows ): array {
		$spec  = db()->schema()->collection( $collection );
		$names = self::fieldNames( $spec );
		$uids  = self::target_uids( $collection, $spec, $rows );
		$out   = array();
		foreach ( $rows as $row ) {
			$fields = array();
			foreach ( $names as $name ) {
				if ( ! array_key_exists( $name, $row ) ) {
					continue;
				}
				$ref             = $spec['columns'][ $name ]['references'] ?? null;
				$value           = $row[ $name ];
				$fields[ $name ] = match ( true ) {
					self::is_translations( $spec, $name ) && is_array( $value ) => array_map( static fn ( $id ) => $uids[ $name ][ self::key( $id ) ] ?? null, $value ),
					null !== $ref && ( $spec['columns'][ $name ]['type'] ?? '' ) === 'refList' => array_map( static fn ( $id ) => $uids[ $name ][ self::key( $id ) ] ?? null, is_array( $value ) ? $value : array() ),
					null === $ref || null === $value => $value,
					default => $uids[ $name ][ self::key( $value ) ] ?? null,
				};
			}
			$content = $spec['content'] ?? null;
			if ( null !== $content && ! array_key_exists( $content, $row ) ) {
				$record = self::record( $row['uid'], $fields, null, false );
				$out[]  = array(
					'uid'    => $row['uid'],
					'record' => $record,
					'digest' => Canon::digest( $record ),
				);
				continue;
			}
			try {
				$body = self::body_out( $spec, $row );
			} catch ( HttpError $e ) {
				if ( 'not_representable' !== $e->errorCode ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
					throw $e;
				}
				$out[] = array(
					'uid'     => $row['uid'],
					'refused' => 'not_representable',
					'message' => "{$collection} {$row[$spec['primaryKey']]}: " . $e->getMessage(),
				);
				continue;
			}
			$record = self::record( $row['uid'], $fields, $body );
			$out[]  = array(
				'uid'    => $row['uid'],
				'record' => $record,
				'digest' => Canon::digest( $record ),
			);
		}

		return $out;
	}

	/**
	 * A record in its one spelling. PHP decodes `{}` as an empty array; `fields` is always an object.
	 * An empty body is null: WordPress can't store a null post_content, and a file has no other empty.
	 */
	public static function record( string $uid, mixed $fields, mixed $body, bool $hasBody = true ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$record = array(
			'uid'    => $uid,
			'fields' => array() === $fields ? new \stdClass() : $fields,
		);

		return $hasBody ? $record + array( 'body' => '' === $body ? null : $body ) : $record; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
	}

	public static function decode( string $collection, array|\SpacePress\JsObject $record, bool $create = false, ?array &$missing = null, ?array $current = null, ?\SpacePress\Viewer $viewer = null ): array {
		$spec   = db()->schema()->collection( $collection );
		$record = \SpacePress\Seam::sync( $collection, array( 'record' => $record ) )['record'];
		$fields = $record['fields'] ?? array();
		$fields = \SpacePress\Seam::container( $fields );
		if ( ! is_array( $fields ) || ( array() !== $fields && array_is_list( $fields ) ) ) {
			throw HttpError::invalidInput( 'fields must be an object', '/fields' );
		}
		$allowed = array_flip( self::fieldNames( $spec ) );
		$named = null === $current ? array() : self::target_uids( $collection, $spec, array( $current ) );
		$data  = array();
		foreach ( $fields as $name => $value ) {
			$name = (string) $name;
			if ( ! isset( $allowed[ $name ] ) ) {
				throw HttpError::invalidInput( "Unknown or generated field '$name'", '/fields' . HttpError::seg( $name ) );
			}
			if ( self::is_translations( $spec, $name ) ) {
				if ( $create && ( $peer = self::first_peer( $collection, $spec, $value, $record['uid'] ?? null, $viewer ) ) !== null ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
					$data['translationOf'] = $peer;
				}
				continue;
			}
			$ref = $spec['columns'][ $name ]['references'] ?? null;
			if ( null !== $ref && ( $spec['columns'][ $name ]['type'] ?? '' ) !== 'refList' && null === $value && ( $current[ $name ] ?? null ) !== null && ! isset( $named[ $name ][ self::key( $current[ $name ] ) ] ) ) {
				continue;
			}
			try {
				if ( null !== $ref && ( $spec['columns'][ $name ]['type'] ?? '' ) === 'refList' ) {
					$list = \SpacePress\Seam::container( $value );
					if ( ! is_array( $list ) || ! array_is_list( $list ) ) {
						throw HttpError::invalidInput( 'Term references must be a list of UIDs', '/fields/' . $name ); }
					$unnamed       = array_values( array_filter( $current[ $name ] ?? array(), static fn ( $id ) => ! isset( $named[ $name ][ self::key( $id ) ] ) ) );
					$data[ $name ] = array();
					foreach ( $list as $uid ) {
						if ( null === $uid && array() !== $unnamed ) {
							$data[ $name ][] = array_shift( $unnamed ); } else {
							$data[ $name ][] = self::resolve( $ref, $name, $uid, $viewer ); }
					}
				} else {
					$data[ $name ] = null === $ref || null === $value ? $value : self::resolve( $ref, $name, $value, $viewer ); }
			} catch ( HttpError $e ) {
				if ( null === $missing || ! in_array( $e->errorCode, array( 'sync_missing_reference', 'reference_violation' ), true ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
					throw $e;
				}
				$missing[]     = $e;
				$data[ $name ] = null;
			}
		}
		$content = $spec['content'] ?? null;
		if ( null !== $content && array_key_exists( 'body', $record ) ) {
			$body = $record['body'];
			if ( null !== $body && ! is_string( $body ) ) {
				throw HttpError::invalidInput( 'body must be a string or null', '/body' );
			}
			$same = null !== $current && array_key_exists( $content, $current )
				&& ( '' === $body ? null : $body ) === self::body_or_null( $spec, $current );
			if ( ! $same ) {
				$empty            = ( $spec['columns'][ $content ]['notNull'] ?? false ) ? '' : null;
				$data[ $content ] = null === $body ? $empty : self::body_in( $spec, $body );
			}
		}

		foreach ( $data as $name => $v ) {
			if ( isset( $spec['columns'][ $name ] ) ) {
				$data[ $name ] = \SpacePress\Seam::toPhp( $v, $spec['columns'][ $name ] );
			}
		}

		return $data;
	}

	private static function first_peer( string $collection, array $spec, mixed $translations, mixed $self, ?\SpacePress\Viewer $viewer ): int|string|null { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.selfFound -- Preserve the existing PHP parameter name.
		$translations = \SpacePress\Seam::container( $translations );
		if ( ! is_array( $translations ) ) {
			throw HttpError::invalidInput( 'translations must map locales to uids', '/fields/translations' );
		}
		foreach ( $translations as $uid ) {
			if ( $uid === $self || ! Uid::valid( $uid ) ) {
				continue;
			}
			try {
				return self::resolve(
					array(
						'collection' => $collection,
						'column'     => $spec['primaryKey'],
					),
					'translations',
					$uid,
					$viewer
				);
			} catch ( HttpError $e ) {
				if ( ! in_array( $e->errorCode, array( 'sync_missing_reference', 'reference_violation' ), true ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
					throw $e;
				}
			}
		}

		return null;
	}

	private static function markdown( array $spec ): bool {
		$content = $spec['content'] ?? null;

		return ( $spec['sync']['format'] ?? null ) === 'md' && null !== $content && ( $spec['columns'][ $content ]['type'] ?? null ) === 'richText';
	}

	private static function body_out( array $spec, array $row ): ?string {
		$content = $spec['content'] ?? null;
		if ( null === $content || ! array_key_exists( $content, $row ) || null === $row[ $content ] || '' === $row[ $content ] ) {
			return null;
		}
		$body = self::markdown( $spec ) ? Markdown::fromBlocks( (string) $row[ $content ] ) : (string) $row[ $content ];

		return '' === $body ? null : $body;
	}

	private static function body_or_null( array $spec, array $row ): ?string {
		try {
			return self::body_out( $spec, $row );
		} catch ( HttpError ) {
			return null;
		}
	}

	private static function body_in( array $spec, string $body ): string {
		if ( ! self::markdown( $spec ) ) {
			return $body; }
		$blocks = Markdown::toBlocks( $body );
		Markdown::fromBlocks( $blocks );
		return $blocks;
	}

	private static function target_uids( string $collection, array $spec, array $rows ): array {
		$out = array();
		foreach ( $spec['columns'] as $name => $col ) {
			$name = (string) $name;
			$ref  = $col['references'] ?? null;
			if ( self::is_translations( $spec, $name ) ) {
				$ref    = array(
					'collection' => $collection,
					'column'     => $spec['primaryKey'],
				);
				$values = array();
				foreach ( $rows as $row ) {
					array_push( $values, ...array_values( is_array( $row[ $name ] ?? null ) ? $row[ $name ] : array() ) );
				}
				$values = array_values( array_unique( $values, SORT_REGULAR ) );
			} elseif ( null !== $ref && ( $col['type'] ?? '' ) === 'refList' ) {
				$values = array();
				foreach ( $rows as $row ) {
					array_push( $values, ...( is_array( $row[ $name ] ?? null ) ? $row[ $name ] : array() ) );
				} $values = array_values( array_unique( $values ) );
			} elseif ( null === $ref ) {
				continue;
			} else {
				$values = array_values( array_unique( array_filter( array_column( $rows, $name ), static fn ( $v ) => null !== $v ), SORT_REGULAR ) );
			}
			if ( array() === $values ) {
				continue;
			}
			$targets = Module::find( $ref['collection'], array( 'where' => array( $ref['column'] => array( 'in' => $values ) ) ) );
			foreach ( Module::ensureUids( $ref['collection'], $targets ) as $target ) {
				$out[ $name ][ self::key( $target[ $ref['column'] ] ) ] = $target['uid'];
			}
		}

		return $out;
	}

	private static function resolve( array $ref, string $name, mixed $uid, ?\SpacePress\Viewer $viewer ): int|string {
		$pointer = '/fields' . HttpError::seg( $name );
		if ( ! Uid::valid( $uid ) ) {
			throw HttpError::invalidInput( "$name must be the uid of a {$ref['collection']} row", $pointer );
		}
		$spec   = db()->schema()->collection( $ref['collection'] );
		$denied = new HttpError( 409, 'reference_violation', "No referenced {$ref['collection']} row for $name", HttpError::seg( $name ) );
		if ( null !== $viewer && \SpacePress\FieldAccess::mayHide( $spec['columns'][ $ref['column'] ], $viewer ) ) {
			throw $denied;
		}
		$opts = array(
			'where' => array( 'uid' => $uid ),
			'limit' => 1,
		);
		if ( null !== $viewer ) {
			if ( $spec['localized'] ?? false ) {
				$opts['locale'] = '*';
			}
			try {
				$target = db()->findFirst( $ref['collection'], $opts, $viewer ) ?? throw $denied;
			} catch ( HttpError ) {
				throw $denied;
			}
		} else {
			$target = Module::find( $ref['collection'], $opts )[0] ?? null;
		}
		$target ??= throw new HttpError( 422, 'sync_missing_reference', "No {$ref['collection']} row has uid $uid; sync {$ref['collection']} first", $pointer );
		if ( null !== $viewer && ( ! isset( $target[ $ref['column'] ] )
			|| ( ! is_int( $target[ $ref['column'] ] ) && ! is_string( $target[ $ref['column'] ] ) ) ) ) {
			throw $denied;
		}

		return $target[ $ref['column'] ];
	}

	private static function key( mixed $v ): string {
		return is_string( $v ) ? 's' . $v : 'n' . $v;
	}
}
