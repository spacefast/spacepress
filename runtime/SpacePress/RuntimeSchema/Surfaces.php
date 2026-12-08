<?php

declare(strict_types=1);

namespace SpacePress\RuntimeSchema;

use SpacePress\HttpError;
use SpacePress\Wp\Abilities\Invoke;
use SpacePress\Wp\Abilities\JsonSchema;
use SpacePress\Wp\Runtime;
use SpacePress\Wp\SchemaVersions;

final class Surfaces {

	public const APPLY = 'sp_apply_schema';
	private const READ = 'manage_options';

	public static function register(): void {
		if ( ! function_exists( 'add_action' ) ) {
			return;
		}
		add_filter( 'sp_ability_operations', array( self::class, 'operations' ), 10, 2 );
		add_action( 'init', static fn () => Runtime::installs() ? self::grant() : null );
		add_action( 'wp_create_application_password', array( self::class, 'inheritDeny' ), 10, 2 );
		add_action( 'sp_admin_screens', array( self::class, 'screen' ) );
		$command = static fn () => Runtime::command( 'schema', self::wpCli( ... ) );
		did_action( 'sp_runtime_loaded' ) ? $command() : add_action( 'sp_runtime_loaded', $command );
	}

	private static function versions(): SchemaVersions {
		$plugin = Runtime::plugin() ?? throw new HttpError( 503, 'unavailable', 'No SpacePress app is active' );

		return SchemaVersions::of( $plugin )
			?? throw HttpError::notFound( 'This app does not use runtime schema changes (runtimeSchema: true in spacepress.config.ts)' );
	}

	private const GRANTED = 'sp_schema_apply_granted';

	public static function granted(): bool {
		$plugin = Runtime::plugin();

		return null === $plugin || SchemaVersions::of( $plugin ) === null || get_option( self::GRANTED ) !== false;
	}

	public static function grant(): void {
		$plugin = Runtime::plugin();
		if ( null === $plugin || SchemaVersions::of( $plugin ) === null || get_option( self::GRANTED ) !== false ) {
			return;
		}
		$role = get_role( 'administrator' );
		if ( null !== $role && ! array_key_exists( self::APPLY, $role->capabilities ) ) {
			$role->add_cap( self::APPLY );
		}
		update_option( self::GRANTED, gmdate( 'c' ), false );
	}

	private static function credential(): ?array {
		$uuid = function_exists( 'rest_get_authenticated_app_password' ) ? rest_get_authenticated_app_password() : null;
		if ( ! is_string( $uuid ) || '' === $uuid ) {
			return null;
		}
		$password = \WP_Application_Passwords::get_user_application_password( get_current_user_id(), $uuid );

		return array(
			'uuid' => $uuid,
			'name' => (string) ( $password['name'] ?? '' ),
		);
	}

	private static function actor( string $via ): array {
		$user       = wp_get_current_user();
		$actor      = array(
			'user'  => (int) $user->ID,
			'login' => 0 === $user->ID ? null : (string) $user->user_login,
			'via'   => $via,
		);
		$credential = self::credential();

		return null === $credential ? $actor : $actor + array( 'credential' => $credential );
	}

	private static function denied_option(): string {
		return 'sp_' . ( Runtime::plugin()?->schema->name() ?? 'app' ) . '_schema_apply_denied';
	}

	private static function signed_with(): array {
		$credential = self::credential();
		if ( null !== $credential ) {
			return array(
				'kind' => 'application-password',
				'uuid' => $credential['uuid'],
			);
		}
		$bearer = class_exists( \SpacePress\Identity\Bearer::class ) ? \SpacePress\Identity\Bearer::token() : null;

		return null !== $bearer ? array( 'kind' => 'bearer' ) : array( 'kind' => 'session' );
	}

	private static function denied(): array {
		$denied = get_option( self::denied_option(), array() );
		$out    = array();
		foreach ( is_array( $denied ) ? $denied : array() as $entry ) {
			if ( is_string( $entry ) && '' !== $entry ) {
				$out[] = array( 'password' => $entry );
			} elseif ( is_array( $entry ) && is_int( $entry['user'] ?? null ) ) {
				$out[] = $entry;
			}
		}

		return $out;
	}

	private static function covers( array $entry, int $user, array $signed ): bool {
		if ( isset( $entry['user'] ) && $entry['user'] !== $user ) {
			return false;
		}
		if ( isset( $entry['password'] ) ) {
			return ( $signed['uuid'] ?? null ) === $entry['password'];
		}

		return ( $entry['credential'] ?? null ) === $signed['kind'];
	}

	private static function may_apply(): bool {
		if ( ! current_user_can( self::APPLY ) ) {
			return false;
		}
		$signed = self::signed_with();
		$user   = get_current_user_id();
		foreach ( self::denied() as $entry ) {
			if ( self::covers( $entry, $user, $signed ) ) {
				return false;
			}
		}

		return true;
	}

	/**
	 * A password created while a denied credential signed the request is denied too, whoever it is
	 * for: otherwise a denied password could mint a fresh one (for its own user, or, being an
	 * administrator's, for another user) through core's route and apply with that.
	 */
	public static function inheritDeny( int $userId, array $item ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP variable name.
		$plugin = Runtime::plugin();
		if ( null === $plugin || SchemaVersions::of( $plugin ) === null ) {
			return;
		}
		$signed = self::signed_with();
		if ( 'session' === $signed['kind'] ) {
			return;
		}
		$denied = self::denied();
		foreach ( $denied as $entry ) {
			if ( self::covers( $entry, get_current_user_id(), $signed ) ) {
				$denied[] = array(
					'user'     => $userId, // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
					'password' => (string) $item['uuid'],
				);
				update_option( self::denied_option(), $denied, false );

				return;
			}
		}
	}

	private static function version( array $row ): array {
		return array_diff_key( $row, array( 'app' => true ) )
			+ array(
				'by'      => self::by( $row ),
				'summary' => array_map( self::describe( ... ), $row['changes'] ?? array() ),
			);
	}

	public static function operations( array $ops, string $app ): array {
		$plugin = Runtime::plugin();
		if ( null === $plugin || SchemaVersions::of( $plugin ) === null ) {
			return $ops;
		}
		$change = array(
			'type'       => 'object',
			'properties' => array(
				'parent'  => array(
					'type'        => 'integer',
					'description' => 'The version this change was made against: the `version` schema-read returned.',
				),
				'changes' => array(
					'type'        => array( 'array', 'string' ),
					'items'       => array( 'type' => 'object' ),
					'description' => 'The changes, as a list or as one JSON string: addField, addGlobalField, addCollection, addGlobal, setLabel, setFieldUi, removeField, removeCollection, removeGlobal.',
				),
			),
			'required'   => array( 'changes' ),
		);
		$changes = static function ( array $in ): mixed {
			$changes = $in['changes'] ?? null;
			if ( ! is_string( $changes ) ) {
				return $changes;
			}
			try {
				return json_decode( $changes, true, 64, JSON_THROW_ON_ERROR );
			} catch ( \JsonException ) {
				throw HttpError::invalidInput( '`changes` is a list of changes, or one JSON string of it', '/changes' );
			}
		};
		$allowed = static fn ( string $what ): array => array( array( 'allow' => true ), 'read', $what );
		$guard   = static function ( bool $ok, string $what ): void {
			if ( ! $ok ) {
				throw null === Invoke::viewer()->user
					? new HttpError( 401, 'unauthenticated', "Sign in to $what" )
					: new HttpError( 403, 'forbidden', "You may not $what" );
			}
		};
		$ops[]   = array(
			'name'        => "$app/schema-read",
			'op'          => 'schema-read',
			'agents'      => true,
			'label'       => 'Read the schema versions',
			'description' => 'The site\'s runtime schema: the active version, every stored version with what it changed, and what a deploy of the running build would keep.',
			'input'       => JsonSchema::input( array(), array() ),
			'output'      => array( 'type' => 'object' ),
			'annotations' => array(
				'readonly'   => true,
				'idempotent' => true,
			),
			'rule'        => $allowed( 'read the schema versions' ),
			'spacepress'  => array( 'schema' => 'read' ),
			'run'         => static function () use ( $guard ): array {
				$guard( current_user_can( self::READ ), 'read the schema versions' );
				$versions = self::versions();

				$personal = \SpacePress\Wp\AgentScope::may( 'personal' );
				$shown    = static function ( array $row ) use ( $personal ): array {
					if ( $personal ) {
						return self::version( $row );
					}
					$row['actor'] = array_intersect_key(
						$row['actor'],
						array(
							'user' => 1,
							'via'  => 1,
						)
					);

					return self::version( $row );
				};

				return array(
					'version'  => $versions->active()['version'],
					'hash'     => $versions->active()['hash'],
					'versions' => array_map( $shown, $versions->list() ),
					'deploy'   => $versions->deployCheck(),
				);
			},
		);
		$ops[]   = array(
			'name'        => "$app/schema-propose",
			'op'          => 'schema-propose',
			'agents'      => true,
			'label'       => 'Propose a schema change',
			'description' => 'Checks a runtime schema change set and returns it in stored form with what it would do to stored data. Writes nothing.',
			'input'       => $change,
			'output'      => array( 'type' => 'object' ),
			'annotations' => array(
				'readonly'   => true,
				'idempotent' => true,
			),
			'rule'        => $allowed( 'propose a schema change' ),
			'spacepress'  => array( 'schema' => 'propose' ),
			'run'         => static function ( array $in ) use ( $guard, $changes ): array {
				$guard( current_user_can( self::READ ), 'propose a schema change' );

				return self::versions()->propose(
					array(
						'format'  => Loader::FORMAT,
						'changes' => $changes( $in ),
					)
				);
			},
		);
		$ops[]   = array(
			'name'        => "$app/schema-apply",
			'op'          => 'schema-apply',
			'agents'      => true,
			'label'       => 'Apply a schema change',
			'description' => 'Stores a runtime schema change set as the next version and makes it active. `parent` must be the newest version; if another change was applied first the answer is 409 and the change must be proposed again.',
			'input'       => $change + array( 'required' => array( 'parent', 'changes' ) ),
			'output'      => array( 'type' => 'object' ),
			'annotations' => array(
				'destructive' => false,
				'idempotent'  => false,
			),
			'rule'        => $allowed( 'apply a schema change' ),
			'spacepress'  => array( 'schema' => 'apply' ),
			'run'         => static function ( array $in ) use ( $guard, $changes ): array {
				$guard( self::may_apply(), 'apply a schema change' );
				$parent = $in['parent'] ?? null;
				if ( ! is_int( $parent ) ) {
					throw HttpError::invalidInput( '`parent` is the version this change was made against', '/parent' );
				}

				$row = self::versions()->apply(
					$parent,
					array(
						'format'  => Loader::FORMAT,
						'changes' => $changes( $in ),
					),
					self::actor( 'ability' )
				);

				return \SpacePress\Wp\AgentScope::may( 'personal' ) ? self::version( $row )
					: array(
						'actor' => array_intersect_key(
							$row['actor'],
							array(
								'user' => 1,
								'via'  => 1,
							)
						),
					) + self::version( $row );
			},
		);

		return $ops;
	}

	public static function wpCli( array $args, array $flags ): int { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		try {
			[$code, $out] = array( 0, array( 'data' => self::cli( $args, $flags ) ) );
		} catch ( \Throwable $e ) {
			[$code, $out] = array( 1, array( 'error' => \SpacePress\App::problem( $e ) ) );
		}
		\WP_CLI::line( (string) \SpacePress\Js::jsonStringify( $out ) );

		return $code;
	}

	public static function cli( array $args, array $flags ): mixed {
		$versions = self::versions();
		$number   = static function ( ?string $raw, string $what ): int {
			if ( null === $raw || preg_match( '/\A[1-9][0-9]*\z/', $raw ) !== 1 ) {
				throw new HttpError( 400, 'invalid_command', "$what needs a version number" );
			}

			return (int) $raw;
		};
		$newest = static function () use ( $versions ): int {
			$rows = $versions->list();

			return array() === $rows ? 0 : end( $rows )['version'];
		};
		$parent = static fn (): int => isset( $flags['parent'] ) ? $number( (string) $flags['parent'], '--parent' ) : $newest();

		return match ( $args[0] ?? null ) {
			'list' => array_map(
				static fn ( array $row ): array => array_diff_key( self::version( $row ), array( 'changes' => true ) )
				+ array( 'changes' => count( $row['changes'] ) ),
				$versions->list()
			),
			'diff' => ( static function () use ( $versions, $number, $args ): array {
				$version = $number( $args[1] ?? null, 'schema diff' );
				foreach ( $versions->list() as $row ) {
					if ( $row['version'] === $version ) {
						return self::version( $row );
					}
				}
				throw HttpError::notFound( "No schema version $version" );
			} )(),
			'apply' => ( static function () use ( $versions, $args, $parent ): array {
				$file = $args[1] ?? throw new HttpError( 400, 'invalid_command', 'schema apply needs a JSON file of changes, or - for standard input' );
				$text = '-' === $file ? stream_get_contents( STDIN ) : @file_get_contents( $file );
				if ( ! is_string( $text ) ) {
					throw new HttpError( 400, 'invalid_command', "Cannot read $file" );
				}
				try {
					$change_set = json_decode( $text, true, 64, JSON_THROW_ON_ERROR );
				} catch ( \JsonException $e ) {
					throw HttpError::invalidInput( "$file is not JSON: " . $e->getMessage() );
				}
				$change_set = is_array( $change_set ) && array_is_list( $change_set ) ? array(
					'format'  => Loader::FORMAT,
					'changes' => $change_set,
				) : $change_set;

				return self::version( $versions->apply( $parent(), $change_set, self::actor( 'wp-cli' ) ) );
			} )(),
			'rollback' => self::version( $versions->apply( $parent(), $versions->reversal( $number( $args[1] ?? null, 'schema rollback' ) ), self::actor( 'wp-cli' ) ) ),
			default => throw new HttpError( 400, 'invalid_command', 'usage: wp spacepress schema list | diff <version> | apply <file|-> [--parent=<n>] | rollback <version> [--parent=<n>]' ),
		};
	}

	public static function screen(): void {
		$plugin = Runtime::plugin();
		if ( null === $plugin || SchemaVersions::of( $plugin ) === null || ! function_exists( 'sp_admin_register_screen' ) ) {
			return;
		}
		$app = $plugin->schema->name();
		sp_admin_register_screen(
			'schema-versions',
			array(
				'title'       => 'Schema versions',
				'description' => 'Runtime schema changes stored on this site, newest first.',
				'capability'  => self::READ,
				'classic'     => array( 'parent' => 'tools.php' ),
				'menu'        => array( 'icon' => 'dashicons-backup' ),
				'view'        => array(
					'ability' => "$app/schema-read",
					'items'   => 'versions',
					'id'      => 'version',
					'fields'  => array(
						array(
							'id'    => 'version',
							'label' => 'Version',
							'type'  => 'integer',
						),
						array(
							'id'    => 'createdAt',
							'label' => 'When',
							'type'  => 'datetime',
						),
						array(
							'id'    => 'by',
							'label' => 'Who',
						),
						array(
							'id'    => 'summary',
							'label' => 'Changes',
							'type'  => 'array',
						),
					),
					'layout'  => array(
						'type'       => 'table',
						'fields'     => array( 'createdAt', 'by', 'summary' ),
						'titleField' => 'version',
						'sort'       => array(
							'field'     => 'version',
							'direction' => 'desc',
						),
					),
				),
				'data'        => self::summary( ... ),
			)
		);
	}

	public static function summary(): array {
		$versions = self::versions();
		try {
			$deploy = $versions->deployCheck();
		} catch ( Refused $broken ) {
			return array( ucfirst( $broken->getMessage() ) . '.' );
		}
		$lines = array( sprintf( 'Active version: %d. The build this site runs contains version %d.', $versions->active()['version'], $deploy['build']['version'] ) );
		if ( array() !== $deploy['kept'] ) {
			$lines[] = 'On this site but not in the build: ' . implode( ', ', $deploy['kept'] ) . '. Run `spacepress pull` in the project to bring them into git.';
		}

		return $lines;
	}

	private static function by( array $row ): string {
		if ( ! isset( $row['actor']['login'] ) && isset( $row['actor']['user'] ) ) {
			return 'user ' . $row['actor']['user'] . ( ( $row['actor']['via'] ?? null ) === 'wp-cli' ? ' (WP-CLI)' : '' );
		}
		$who = (string) ( $row['actor']['login'] ?? 'system' );
		if ( isset( $row['actor']['credential']['name'] ) ) {
			return $who . ' (application password ' . $row['actor']['credential']['name'] . ')';
		}

		return ( $row['actor']['via'] ?? null ) === 'wp-cli' ? $who . ' (WP-CLI)' : $who;
	}

	public static function describe( array $change ): string {
		$kind  = $change['kind'] ?? $change['global'] ?? '';
		$field = isset( $change['field'] ) ? "$kind.{$change['field']}" : $kind;

		return match ( $change['op'] ) {
			'addField', 'addGlobalField' => "Added $field ({$change['definition']['type']}" . ( ( $change['definition']['notNull'] ?? false ) ? ', required' : '' ) . ')',
			'addCollection' => "Added the collection $kind with " . implode( ', ', array_keys( $change['definition']['fields'] ) ),
			'addGlobal' => "Added the global $kind with " . implode( ', ', array_keys( $change['definition']['fields'] ) ),
			'setLabel' => null === $change['label'] ? "Took the runtime label off $kind" : "Labelled $kind \"{$change['label']}\"",
			'setFieldUi' => null === $change['ui'] ? "Took the runtime presentation off $field" : "Set how $field is presented",
			'removeField' => "Hid $field (its values are kept)",
			'removeCollection' => "Hid the collection $kind (its items are kept)",
			'removeGlobal' => "Hid the global $kind (its values are kept)",
			default => (string) $change['op'],
		};
	}
}
