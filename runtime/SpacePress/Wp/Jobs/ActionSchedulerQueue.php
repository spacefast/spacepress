<?php

declare(strict_types=1);

namespace SpacePress\Wp\Jobs;

use SpacePress\Jobs\Runner;
use SpacePress\Jobs\Storage;
use SpacePress\Wp\Runtime;

/**
 * WordPress delivery through Action Scheduler (§6.1). The `sp__jobs` row stays the source of truth
 * (attempts, backoff, dead); AS gets one single action per attempt, written in the transaction that
 * writes the job row. Action Scheduler writes through the global $wpdb, the connection SpacePress's
 * transactions run on (Wp\Connection), so the action commits or rolls back with the row; nothing is
 * handed over after commit, and a crash after commit loses nothing. SpacePress's own (job, key) dedupe runs
 * first, so AS uniqueness stays off.
 *
 * One thing Action Scheduler keeps outside the database: the id of each group it creates, cached for
 * ten minutes (ActionScheduler_DBStore::create_group). A group created inside a transaction that then
 * rolls back would stay cached under an id with no row, so prepare() creates SpacePress's groups at
 * `action_scheduler_init`, before any transaction, and every action later finds its group committed.
 */
final class ActionSchedulerQueue {

	public const HOOK     = 'sp_job';
	public const MAINTAIN = 'sp_jobs_maintain';
	public const PREPARED = 'sp_jobs_prepared';
	public const SCHEDULE = 'sp_job_schedule';
	public const SCHEDULED = 'sp_jobs_scheduled';

	private static string $group = '';
	private static ?int $scheduled = null;

	public static function register(): void {
		add_action(
			'action_scheduler_before_execute',
			static function ( int $action_id ): void {
				$action          = \ActionScheduler::store()->fetch_action( $action_id );
				self::$group     = (string) ( $action->get_group() ?? '' );
				$date            = $action->get_schedule()?->get_date();
				self::$scheduled = $date instanceof \DateTimeInterface ? $date->getTimestamp() : null;
			}
		);
		add_action(
			self::HOOK,
			static function ( string $id ): void {
				$plugin = Runtime::plugin();
				if ( null !== $plugin && $plugin->unavailable() !== null ) {
					self::schedule( $id, \SpacePress\Js::iso( \SpacePress\Js::now() + 60_000 ) );
				} elseif ( $plugin?->app() !== null ) {
					$runAt = \SpacePress\Jobs\Storage::run( 'SELECT "runAt" FROM {jobs} WHERE "id" = ?', array( $id ) )[0]['runAt'] ?? null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
					if ( is_string( $runAt ) && null !== self::$scheduled && \SpacePress\Js::date( $runAt ) > \SpacePress\Js::now() // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
					&& self::$scheduled < intdiv( (int) \SpacePress\Js::date( $runAt ), 1000 ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
						return;
					}
					Runner::run( $id );
				} else {
					global $wpdb;
					$state = ( new \SpacePress\Wp\Connection( $wpdb ) )->run( 'SELECT `state` FROM `' . $wpdb->prefix . 'sp__jobs` WHERE `id` = ?', array( $id ) )[0]['state'] ?? null;
					if ( ! in_array( $state, array( 'pending', 'failed' ), true ) ) {
						return;
					}
					if ( as_schedule_single_action( time() + HOUR_IN_SECONDS, self::HOOK, array( 'id' => $id ), '' !== self::$group ? self::$group : 'spacepress-app', false ) === 0 ) {
						throw new \RuntimeException( "SpacePress job $id is waiting for its app, and Action Scheduler refused to keep its delivery" );
					}
				}
			}
		);
		add_action(
			self::SCHEDULE,
			static function ( string $job, string $schedule ): void {
				$plugin = Runtime::plugin();
				if ( null === $plugin || $plugin->unavailable() !== null || $plugin->app() === null ) {
					return;
				}
				if ( self::$group !== self::group( $plugin ) ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
					return;
				}
				if ( ( self::wanted( $plugin )[ $job ] ?? null ) !== $schedule ) {
					return;
				}
				\SpacePress\Jobs\Jobs::enqueue( $job, array(), array( 'key' => 'schedule' ) );
			},
			10,
			2
		);
		// Action Scheduler stores a recurring action's next instance after the current one runs, also
		// when the build changed while it ran. An instance of this app's schedules that the build doesn't
		// have, or a second pending one of a schedule it has, is cancelled as soon as it is stored.
		add_action(
			'action_scheduler_stored_action',
			static function ( int $action_id ): void {
				$plugin = Runtime::plugin();
				if ( null === $plugin || ! \ActionScheduler::is_initialized() ) {
					return;
				}
				$action = \ActionScheduler::store()->fetch_action( $action_id );
				if ( $action->get_hook() !== self::SCHEDULE || $action->get_group() !== self::group( $plugin ) ) {
					return;
				}
				$args      = array_values( $action->get_args() );
				$job       = (string) ( $args[0] ?? '' );
				$schedule  = (string) ( $args[1] ?? '' );
				$pending   = as_get_scheduled_actions(
					array(
						'hook'     => self::SCHEDULE,
						'args'     => $args,
						'group'    => self::group( $plugin ),
						'status'   => \ActionScheduler_Store::STATUS_PENDING,
						'per_page' => 2,
						'orderby'  => 'none',
					),
					'ids'
				);
				$duplicate = array_filter( $pending, static fn ( $id ): bool => (int) $id !== $action_id ) !== array();
				if ( ( self::wanted( $plugin )[ $job ] ?? null ) !== $schedule || $duplicate ) {
					\ActionScheduler::store()->cancel_action( $action_id );
				}
			}
		);
		add_action(
			self::MAINTAIN,
			static function (): void {
				$plugin = Runtime::plugin();
				if ( null !== $plugin && $plugin->unavailable() === null && $plugin->app() !== null ) {
					Runner::maintain();
				}
			}
		);
		add_action( 'action_scheduler_init', static fn () => Runtime::installs() ? self::install() : null, 0 );
	}

	public const MAINTAIN_EVERY = HOUR_IN_SECONDS;

	public static function install(): void {
		if ( Runtime::plugin() === null ) {
			return;
		}
		self::prepare();
		if ( ! self::maintenance_scheduled() ) {
			$connection = Runtime::plugin()->connection();
			if ( ! $connection->inTransaction() ) {
				try {
					\SpacePress\Wp\Migrator::locked(
						$connection,
						self::MAINTAIN,
						static function (): void {
							if ( self::maintenance_scheduled() ) {
								return;
							}
							// A site scheduled by an older runtime keeps its old interval: Action Scheduler repeats a
							// recurring action as it was scheduled. Schedule the current one first and cancel the old
							// run only once that worked, so a refused schedule never leaves the site without maintenance.
							$old = self::pending_maintenance();
							if ( as_schedule_recurring_action( time() + self::MAINTAIN_EVERY, self::MAINTAIN_EVERY, self::MAINTAIN, array(), 'spacepress' ) === 0 ) {
								throw new \RuntimeException( 'Action Scheduler refused to schedule SpacePress job maintenance' );
							}
							if ( null !== $old ) {
								\ActionScheduler::store()->cancel_action( $old );
							}
						}
					);
				} catch ( \Throwable $e ) {
					if ( Runtime::managed() ) {
						throw $e;
					}
					error_log( '[spacepress] scheduling job maintenance failed (next request retries): ' . $e->getMessage() );
				}
			}
		}
		self::schedule_jobs();
	}

	public static function installed(): bool {
		$plugin = Runtime::plugin();

		return null === $plugin || ( get_option( self::PREPARED ) === self::prepared( $plugin ) && self::maintenance_scheduled()
			&& get_option( self::SCHEDULED ) === self::fingerprint( $plugin ) );
	}

	/**
	 * Whether maintenance recurs every {@see MAINTAIN_EVERY}. A run in progress counts as scheduled, as
	 * in as_has_scheduled_action(): it schedules its next instance when it finishes, and replacing it
	 * now would leave two.
	 */
	private static function maintenance_scheduled(): bool {
		$pending = self::pending_maintenance();
		if ( null === $pending ) {
			return as_has_scheduled_action( self::MAINTAIN, array(), 'spacepress' );
		}
		$schedule = \ActionScheduler::store()->fetch_action( $pending )->get_schedule();

		return $schedule instanceof \ActionScheduler_IntervalSchedule && self::MAINTAIN_EVERY === (int) $schedule->get_recurrence();
	}

	private static function pending_maintenance(): ?string {
		$id = \ActionScheduler::store()->query_action(
			array(
				'hook'   => self::MAINTAIN,
				'group'  => 'spacepress',
				'status' => \ActionScheduler_Store::STATUS_PENDING,
			)
		);

		return null === $id || '' === $id || 0 === $id ? null : (string) $id;
	}

	private static function group( \SpacePress\Wp\Plugin $plugin ): string {
		return 'spacepress-' . $plugin->schema->name();
	}

	private static function wanted( \SpacePress\Wp\Plugin $plugin ): array {
		$out = array();
		foreach ( $plugin->schema->jobs() as $name => $job ) {
			$schedule = $job['schedule'] ?? null;
			if ( isset( $schedule['every'] ) ) {
				$out[ (string) $name ] = 'every:' . (int) $schedule['every'];
			} elseif ( isset( $schedule['cron'] ) ) {
				$out[ (string) $name ] = 'cron:' . $schedule['cron'];
			}
		}
		ksort( $out );

		return $out;
	}

	private static function fingerprint( \SpacePress\Wp\Plugin $plugin ): string {
		return 'v1:' . self::group( $plugin ) . ':' . hash( 'sha256', (string) json_encode( self::wanted( $plugin ) ) );
	}

	private static function schedule_jobs(): void {
		$plugin = Runtime::plugin();
		if ( null === $plugin || $plugin->unavailable() !== null ) {
			return;
		}
		$done = self::fingerprint( $plugin );
		if ( get_option( self::SCHEDULED ) === $done ) {
			return;
		}
		$connection = $plugin->connection();
		if ( $connection->inTransaction() ) {
			return;
		}
		try {
			\SpacePress\Wp\Migrator::locked(
				$connection,
				self::SCHEDULED,
				static function () use ( $plugin, $done ): void {
					wp_cache_delete( self::SCHEDULED, 'options' );
					if ( get_option( self::SCHEDULED ) === $done ) {
						return;
					}
					$group   = self::group( $plugin );
					$wanted  = self::wanted( $plugin );
					$have    = array();
					$pending = as_get_scheduled_actions(
						array(
							'hook'     => self::SCHEDULE,
							'group'    => $group,
							'status'   => \ActionScheduler_Store::STATUS_PENDING,
							'per_page' => -1,
						),
						'ids'
					);
					foreach ( $pending as $id ) {
						$args             = array_values( \ActionScheduler::store()->fetch_action( (int) $id )->get_args() );
						[$job, $schedule] = array( (string) ( $args[0] ?? '' ), (string) ( $args[1] ?? '' ) );
						if ( ( $wanted[ $job ] ?? null ) === $schedule && ! isset( $have[ $job ] ) ) {
							$have[ $job ] = true;
						} else {
							\ActionScheduler::store()->cancel_action( (int) $id );
						}
					}
					foreach ( $wanted as $job => $schedule ) {
						if ( isset( $have[ $job ] ) ) {
							continue;
						}
						[$kind, $value] = explode( ':', $schedule, 2 );
						$id             = 'every' === $kind
						? as_schedule_recurring_action( time() + (int) $value, (int) $value, self::SCHEDULE, array( $job, $schedule ), $group )
						: as_schedule_cron_action( time(), $value, self::SCHEDULE, array( $job, $schedule ), $group );
						if ( 0 === $id ) {
							throw new \RuntimeException( "Action Scheduler refused the schedule of job $job ($schedule)" );
						}
					}
					update_option( self::SCHEDULED, $done, true );
				}
			);
		} catch ( \Throwable $e ) {
			error_log( '[spacepress] scheduling jobs failed (next request retries): ' . $e->getMessage() );
		}
	}

	private static function prepared( \SpacePress\Wp\Plugin $plugin ): string {
		return 'v1:spacepress,spacepress-' . $plugin->schema->name();
	}

	private static function prepare(): void {
		$plugin = Runtime::plugin();
		if ( null === $plugin || $plugin->unavailable() !== null ) {
			return;
		}
		$groups = array( 'spacepress', 'spacepress-' . $plugin->schema->name() );
		$done   = self::prepared( $plugin );
		if ( get_option( self::PREPARED ) === $done ) {
			return;
		}
		$connection = $plugin->connection();
		if ( $connection->inTransaction() ) {
			return;
		}
		try {
			\SpacePress\Wp\Migrator::locked(
				$connection,
				self::PREPARED,
				static function () use ( $connection, $groups, $done, $plugin ): void {
					wp_cache_delete( self::PREPARED, 'options' );
					if ( get_option( self::PREPARED ) === $done ) {
						return;
					}
					$myisam = self::non_transactional( $connection );
					if ( array() !== $myisam ) {
						throw new \RuntimeException( 'SpacePress needs InnoDB tables for Action Scheduler; these are not: ' . implode( ', ', $myisam ) );
					}
					self::create_groups( $connection, $groups );
					$plugin->app();
					Runner::recover();
					update_option( self::PREPARED, $done, true );
				}
			);
		} catch ( \Throwable $e ) {
			$plugin->refuse( 'preparing Action Scheduler for jobs failed: ' . $e->getMessage() );
			error_log( '[spacepress] preparing Action Scheduler for jobs failed (next request retries): ' . $e->getMessage() );
		}
	}

	private static function non_transactional( \SpacePress\Wp\Connection $connection ): array {
		global $wpdb;
		$rows = $connection->run(
			'SELECT TABLE_NAME AS t, ENGINE AS e FROM information_schema.TABLES WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME IN (?, ?)',
			array( $wpdb->prefix . 'actionscheduler_actions', $wpdb->prefix . 'actionscheduler_groups' )
		);

		return array_values( array_map( static fn ( array $r ): string => (string) $r['t'], array_filter( $rows, static fn ( array $r ): bool => strcasecmp( (string) $r['e'], 'InnoDB' ) !== 0 ) ) );
	}

	private static function create_groups( \SpacePress\Wp\Connection $connection, array $groups ): void {
		global $wpdb;
		$table = $wpdb->prefix . 'actionscheduler_groups';
		foreach ( $groups as $slug ) {
			$connection->run( "INSERT INTO `$table` (`slug`) SELECT ? FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM `$table` WHERE `slug` = ?)", array( $slug, $slug ) );
			// The committed row, so an id a rolled-back creation left in a persistent cache is replaced.
			$group_id = (int) ( $connection->run( "SELECT MIN(`group_id`) AS `id` FROM `$table` WHERE `slug` = ?", array( $slug ) )[0]['id'] ?? 0 );
			if ( $group_id > 0 ) {
				wp_cache_set( $slug, $group_id, \ActionScheduler_DBStore::GROUP_IDS_CACHE_GROUP, 10 * MINUTE_IN_SECONDS );
			}
		}
	}

	public static function schedule( string $id, string $runAtIso ): void { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( ! \ActionScheduler::is_initialized() ) {
			// Before `init` (a wp-hooks handler at priority 0): Action Scheduler can't write yet. The job
			// row commits; its action follows once Action Scheduler is ready, and if this request dies
			// first, Runner::recover gives it one.
			\SpacePress\Extensions::afterCommit(
				static function () use ( $id ): void {
					\ActionScheduler::is_initialized() ? Runner::ensureDelivery( $id )
					: add_action( 'action_scheduler_init', static fn () => Runner::ensureDelivery( $id ) );
				}
			);

			return;
		}
		$app = Runtime::plugin()?->schema->name() ?? 'app';
		$at  = (int) floor( \SpacePress\Js::date( $runAtIso ) / 1000 ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( as_schedule_single_action( max( $at, time() ), self::HOOK, array( 'id' => $id ), 'spacepress-' . $app, false ) === 0 ) {
			throw new \RuntimeException( "Action Scheduler refused to schedule job $id" );
		}
	}
}
