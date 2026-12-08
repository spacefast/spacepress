<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\HttpError;
use SpacePress\Json;
use SpacePress\RuntimeSchema\Changes;
use SpacePress\RuntimeSchema\Loader;
use SpacePress\RuntimeSchema\Refused;

final class SchemaVersions {

	private const TABLE = 'sp__schema_versions';

	private function __construct( private readonly Plugin $plugin ) {
	}

	public static function of( Plugin $plugin ): ?self {
		return $plugin->schema->runtimeSchema() === null ? null : new self( $plugin );
	}

	public function active(): array {
		$active = $this->plugin->schema->runtimeSchema()['active'] ?? array();

		return array(
			'version' => (int) ( $active['version'] ?? 0 ),
			'hash'    => (string) ( $active['hash'] ?? '' ),
		);
	}

	public function propose( mixed $changeSet ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$state    = Loader::state( $this->plugin->schema->name() );
		$resolved = Changes::resolve( $this->compiled(), $state, $changeSet, Loader::references(), Loader::declared( $this->plugin->schema->name() ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.

		return array(
			'parent'  => (int) $state['version'],
			'changes' => $resolved['changes'],
			'effects' => $this->effects( $resolved['changes'], $resolved['state'] ),
		);
	}

	public function apply( int $parent, mixed $changeSet, array $actor ): array { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.parentFound, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP parameter name. Preserve the existing PHP variable name.
		$db = $this->plugin->connection();
		if ( $db->inTransaction() ) {
			throw new \LogicException( 'A schema version is applied outside a SpacePress transaction' );
		}
		$app = $this->plugin->schema->name();

		return Migrator::locked(
			$db,
			$this->plugin->schemaLock(),
			function () use ( $db, $app, $parent, $changeSet, $actor ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				if ( ! $this->plugin->buildIsCurrent() ) {
					throw new Refused( 'schema_build_changed', 'A new build was deployed while this change waited for the schema lock. Read the schema again and propose the change on the new build', null, '/changes', 409 );
				}
				$db->applySystemStatements( array( 'CREATE TABLE IF NOT EXISTS `{prefix}' . self::TABLE . '` (`app` VARCHAR(191) NOT NULL, `version` BIGINT NOT NULL, `parent` BIGINT NOT NULL, `format` INT NOT NULL, `build` CHAR(64) NOT NULL, `actor` LONGTEXT NOT NULL, `changes` LONGTEXT NOT NULL, `hash` CHAR(64) NOT NULL, `createdAt` CHAR(24) NOT NULL, PRIMARY KEY (`app`, `version`)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin' ) );
				$rows   = $this->verified();
				$newest = array() === $rows ? array(
					'version' => 0,
					'hash'    => '',
				) : end( $rows );
				if ( $parent !== $newest['version'] ) {
					throw new Refused( 'schema_conflict', "The schema is at version {$newest['version']}, not $parent: another change was applied first. Read the schema and propose the change again", null, '/parent', 409 );
				}
				wp_cache_delete( 'alloptions', 'options' );
				wp_cache_delete( Loader::option( $app ), 'options' );
				$state = Loader::state( $app );
				if ( (int) ( $state['version'] ?? 0 ) !== $newest['version'] || ( $state['format'] ?? null ) !== Loader::FORMAT || ( $state['seal'] ?? null ) !== Loader::seal( $state ) ) {
					$state = $this->replay( $rows );
				}
				$resolved    = Changes::resolve( $this->compiled(), $state, $changeSet, Loader::references(), Loader::declared( $this->plugin->schema->name() ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				$row         = array(
					'app'       => $app,
					'version'   => $parent + 1,
					'parent'    => $parent,
					'format'    => Loader::FORMAT,
					'build'     => $this->plugin->buildHash(),
					'actor'     => $actor,
					'changes'   => $resolved['changes'],
					'createdAt' => gmdate( 'Y-m-d\TH:i:s.000\Z' ),
				);
				$row['hash'] = self::hashOf( $newest['hash'], $row );
				$state       = array(
					'format'  => Loader::FORMAT,
					'version' => $row['version'],
					'hash'    => $row['hash'],
				) + $resolved['state'];
				$db->transaction(
					function () use ( $db, $app, $row, $state ): void {
						try {
							$db->run(
								'INSERT INTO `' . $db->prefix() . self::TABLE . '` (`app`, `version`, `parent`, `format`, `build`, `actor`, `changes`, `hash`, `createdAt`) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
								array(
									$row['app'],
									$row['version'],
									$row['parent'],
									$row['format'],
									$row['build'],
									self::json( $row['actor'] ),
									self::json( $row['changes'] ),
									$row['hash'],
									$row['createdAt'],
								)
							);
						} catch ( DbError $e ) {
							$taken = $db->run( 'SELECT 1 FROM `' . $db->prefix() . self::TABLE . '` WHERE `app` IN (?, ?) AND `version` = ?', array( $row['app'], BrandUpgrade::historyApp( $row['app'] ), $row['version'] ) ) !== array();
							throw $taken ? new Refused( 'schema_conflict', "Version {$row['version']} already exists: another change was applied first. Read the schema and propose the change again", null, '/parent', 409 ) : $e;
						}
						$db->touchOption( Loader::option( $app ) );
						update_option( Loader::option( $app ), Loader::sealed( $state ), true );
					}
				);

				return $row;
			}
		);
	}

	public static function hashOf( string $parentHash, array $row ): string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP variable name.
		unset( $row['hash'] );

		return hash( 'sha256', $parentHash . "\n" . self::json( $row ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
	}

	private function compiled(): array {
		return Loader::compiled() ?? throw new \LogicException( 'The app was loaded without its compiled schema' );
	}

	public function list(): array {
		return $this->checked();
	}

	private function verified(): array {
		$rows       = $this->exists() ? $this->rows() : array();
		$parentHash = ''; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		foreach ( $rows as $i => $row ) {
			if ( $row['version'] !== $i + 1 || $row['parent'] !== $i || self::hashOf( $parentHash, $row ) !== $row['hash'] ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				throw self::broken( $row['version'] );
			}
			$parentHash = $row['hash']; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		}
		$state   = $this->sealed_state();
		$claimed = (int) ( $state['version'] ?? 0 );
		if ( $claimed > count( $rows ) ) {
			throw self::broken( count( $rows ) + 1, 'is missing' );
		}
		if ( $claimed > 0 && ( $state['hash'] ?? null ) !== $rows[ $claimed - 1 ]['hash'] ) {
			throw self::broken( $claimed );
		}

		return $rows;
	}

	private static function broken( int $version, string $how = 'does not match its hash' ): Refused {
		return new Refused( 'schema_chain_broken', "schema version $version $how: a stored version was changed outside SpacePress. Restore it from a backup; nothing is applied on top of a broken history", null, '/changes', 409 );
	}

	private function sealed_state(): ?array {
		$app = $this->plugin->schema->name();
		wp_cache_delete( 'alloptions', 'options' );
		wp_cache_delete( Loader::option( $app ), 'options' );
		$state = Loader::state( $app );

		return Loader::sealedBy( $state ) ? $state : null;
	}

	private function checked(): array {
		$app = $this->plugin->schema->name();
		try {
			$rows = $this->verified();
		} catch ( Refused $broken ) {
			$state = $this->sealed_state();
			if ( null !== $state && ( $state['problem'] ?? null ) !== self::chain_problem( $broken ) ) {
				Migrator::locked(
					$this->plugin->connection(),
					$this->plugin->schemaLock(),
					static function () use ( $app, $state, $broken ): void {
						update_option( Loader::option( $app ), Loader::sealed( array( 'problem' => self::chain_problem( $broken ) ) + $state ), true );
					}
				);
			}
			throw $broken;
		}
		if ( array() === $rows ) {
			return $rows;
		}
		$state = Loader::sealed( $this->replay( $rows ) );
		if ( $this->sealed_state() !== $state ) {
			Migrator::locked(
				$this->plugin->connection(),
				$this->plugin->schemaLock(),
				function () use ( $app, $state ): void {
					$now = $this->sealed_state();
					if ( null === $now || (int) ( $now['version'] ?? 0 ) <= $state['version'] ) {
						update_option( Loader::option( $app ), $state, true );
					}
				}
			);
		}

		return $rows;
	}

	public function problem(): ?string {
		try {
			$this->verified();

			return null;
		} catch ( Refused $broken ) {
			return self::chain_problem( $broken );
		}
	}

	private static function chain_problem( Refused $broken ): string {
		return explode( ':', $broken->getMessage(), 2 )[0];
	}

	private function rows(): array {
		$db  = $this->plugin->connection();
		$out = array();
		$names = array_values( array_unique( array( $this->plugin->schema->name(), BrandUpgrade::historyApp( $this->plugin->schema->name() ) ) ) );
		foreach ( $db->run( 'SELECT `app`, `version`, `parent`, `format`, `build`, `actor`, `changes`, `hash`, `createdAt` FROM `' . $db->prefix() . self::TABLE . '` WHERE `app` IN (' . implode( ', ', array_fill( 0, count( $names ), '?' ) ) . ') ORDER BY `version`', $names ) as $row ) {
			$out[] = array(
				'app'       => (string) $row['app'],
				'version'   => (int) $row['version'],
				'parent'    => (int) $row['parent'],
				'format'    => (int) $row['format'],
				'build'     => (string) $row['build'],
				'actor'     => json_decode( (string) $row['actor'], true, 16, JSON_THROW_ON_ERROR ),
				'changes'   => json_decode( (string) $row['changes'], true, 64, JSON_THROW_ON_ERROR ),
				'createdAt' => (string) $row['createdAt'],
				'hash'      => (string) $row['hash'],
			);
		}

		return $out;
	}

	private function replay( array $rows ): array {
		$state = Loader::EMPTY;
		foreach ( $rows as $row ) {
			if ( $row['format'] !== Loader::FORMAT ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
				throw new HttpError( 409, 'schema_format', "Schema version {$row['version']} is stored in format {$row['format']}; this runtime reads format " . Loader::FORMAT . '. Update the SpacePress runtime before changing the schema' );
			}
			$state = array(
				'format'  => Loader::FORMAT,
				'version' => $row['version'],
				'hash'    => $row['hash'],
			) + Changes::fold( $state, $row['changes'] );
		}

		return $state;
	}

	private function exists(): bool {
		$db = $this->plugin->connection();
		try {
			$db->run( 'SELECT 1 FROM `' . $db->prefix() . self::TABLE . '` LIMIT 1' );

			return true;
		} catch ( DbError ) {
			return false;
		}
	}

	public function lock(): array {
		$rows  = $this->list();
		$state = array() === $rows ? Loader::EMPTY : $this->replay( $rows );

		return Changes::lock( $state, $this->compiled() );
	}

	public function deployCheck(): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return $this->compare( $this->list() );
	}

	public function verify(): array {
		return $this->compare( $this->exists() ? $this->verified() : array() );
	}

	private function compare( array $rows ): array {
		$state    = array() === $rows ? Loader::EMPTY : $this->replay( $rows );
		$compiled = $this->compiled();
		$build    = array(
			'version' => (int) ( $compiled['runtimeSchema']['version'] ?? 0 ),
			'hash'    => (string) ( $compiled['runtimeSchema']['hash'] ?? '' ),
		);
		['kept' => $kept, 'changed' => $changed, 'refusals' => $refusals] = \SpacePress\RuntimeSchema\Deploy::check( $compiled, $state );
		$restored   = array();
		$references = Loader::references();
		foreach ( array(
			'collections' => 'columns',
			'globals'     => 'fields',
		) as $section => $inner ) {
			foreach ( $state['removed'][ $section ] ?? array() as $kind => $removed ) {
				if ( ( $removed['kind'] ?? false ) && isset( $compiled[ $section ][ $kind ] ) && ! Loader::hidableKind( $compiled, $references, $section, $kind ) ) {
					$restored[] = $kind;
				}
				foreach ( ( $removed['kind'] ?? false ) ? array() : $removed['fields'] ?? array() as $field => $_ ) {
					if ( isset( $compiled[ $section ][ $kind ][ $inner ][ $field ] ) && ! Loader::hidableField( $compiled, $references, $section, $kind, (string) $field ) ) {
						$restored[] = "$kind.$field";
					}
				}
			}
		}
		$newest = array() === $rows ? array(
			'version' => 0,
			'hash'    => '',
		) : end( $rows );

		return array(
			'site'     => array(
				'version' => $newest['version'],
				'hash'    => $newest['hash'],
			),
			'build'    => $build,
			'kept'     => $kept,
			'changed'  => $changed,
			'restored' => $restored,
			'refusals' => $refusals,
		);
	}

	public function reversal( int $version ): array {
		$rows   = $this->list();
		$before = Loader::EMPTY;
		foreach ( $rows as $row ) {
			if ( $row['version'] === $version ) {
				return array(
					'format'  => Loader::FORMAT,
					'changes' => Changes::reverse( $before, $row['changes'] ),
				);
			}
			$before = Changes::fold( $before, $row['changes'] );
		}

		throw new HttpError( 404, 'not_found', "No schema version $version" );
	}

	private function effects( array $changes, array $after ): array {
		$schema = Loader::apply( $this->compiled(), $after, Loader::references() );
		$items   = static fn ( string $postType ): int => (int) $GLOBALS['wpdb']->get_var( // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			$GLOBALS['wpdb']->prepare(
				"SELECT COUNT(*) FROM {$GLOBALS['wpdb']->posts} WHERE post_type = %s AND post_status NOT IN ('auto-draft', 'inherit')",
				$postType // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			)
		);
		$effects = array();
		foreach ( $changes as $change ) {
			$global    = isset( $change['global'] );
			$kind      = $change[ $global ? 'global' : 'kind' ];
			$effect    = array_intersect_key(
				$change,
				array(
					'op'     => 1,
					'kind'   => 1,
					'global' => 1,
					'field'  => 1,
				)
			);
			$postType  = "sp_$kind"; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			$effects[] = $effect + match ( $change['op'] ) {
				'addField' => array(
					'storage'       => 'post meta ' . $schema['collections'][ $kind ]['wp']['metaPrefix'] . $change['field'] . ' on ' . $schema['collections'][ $kind ]['wp']['postType'],
					'existingItems' => $items( $schema['collections'][ $kind ]['wp']['postType'] ),
					'note'          => isset( $change['definition']['default'] ) ? 'existing items get the default when they are next saved' : 'existing items have no value until they are edited',
				),
				'addGlobalField' => array(
					'storage' => 'option ' . $schema['globals'][ $kind ]['wp']['optionPrefix'] . $change['field'],
					'note'    => 'reads the default, or null, until it is set',
				),
				'addCollection' => array(
					'storage'       => "post type $postType", // phpcs:ignore WordPress.NamingConventions.ValidVariableName.InterpolatedVariableNotSnakeCase -- Preserve the existing PHP variable name.
					'existingItems' => $items( $postType ), // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
					'note'          => 'no SQL table is created; items are posts',
				),
				'addGlobal' => array(
					'storage' => "options sp_global_{$kind}_*",
					'note'    => 'no SQL table is created; values are options',
				),
				'setLabel', 'setFieldUi' => array( 'note' => 'presentation only; no stored data changes' ),
				'removeField' => array( 'note' => 'hidden from the schema; stored values are kept and come back if the field is added again as ' . $change['was'] ),
				'removeCollection' => array(
					'existingItems' => $items( $postType ), // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
					'note'          => "hidden from the schema; its items stay in post type $postType and come back if the collection is added again", // phpcs:ignore WordPress.NamingConventions.ValidVariableName.InterpolatedVariableNotSnakeCase -- Preserve the existing PHP variable name.
				),
				'removeGlobal' => array( 'note' => 'hidden from the schema; its stored values are kept' ),
			};
		}

		return $effects;
	}

	private static function json( array $value ): string {
		return (string) Json::encode( $value, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR );
	}
}
