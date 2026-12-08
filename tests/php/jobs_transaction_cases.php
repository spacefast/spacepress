<?php

declare(strict_types=1);

function firstJobsTransactionCases( string $job, array $input ): array {
	global $wpdb;
	$plugin     = \SpacePress\Wp\Runtime::plugin() ?? throw new \LogicException( 'no SpacePress app is active' );
	$connection = $plugin->connection();
	$db         = $plugin->app()->db;
	$p          = $wpdb->prefix;
	$group      = 'spacepress-' . $plugin->schema->name();
	$queued     = array();
	$enqueue    = static function () use ( $job, $input, &$queued ): string {
		return $queued[] = \SpacePress\Jobs\Jobs::enqueue( $job, $input )['id'];
	};
	$state      = static fn ( ?string $id ) => null === $id ? null : ( $connection->run( "SELECT `state` FROM `{$p}sp__jobs` WHERE `id` = ?", array( $id ) )[0]['state'] ?? null );
	$actions    = static fn ( ?string $id ): array => null === $id ? array() : array_map(
		static fn ( array $r ): string => $r['status'] . ' ' . ( $r['slug'] ?? '(no group)' ),
		$connection->run( "SELECT a.`status`, g.`slug` FROM `{$p}actionscheduler_actions` a LEFT JOIN `{$p}actionscheduler_groups` g ON g.`group_id` = a.`group_id` WHERE a.`hook` = ? AND a.`args` = ? ORDER BY a.`action_id`", array( 'sp_job', json_encode( array( 'id' => $id ) ) ) ),
	);
	$rolledBack = static function ( callable $fn ) use ( $db ): ?string {
		$id = null;
		try {
			$db->transaction(
				static function () use ( $fn, &$id ): void {
					$id = $fn();
					throw new \RuntimeException( 'first test rollback' );
				}
			);
		} catch ( \RuntimeException $e ) {
			if ( $e->getMessage() !== 'first test rollback' ) {
				throw $e;
			}
		}

		return $id;
	};
	$out        = array();

	$id    = $rolledBack( $enqueue );
	$out[] = array( 'a job queued in a write that rolls back leaves no job row and no Action Scheduler action', array( $state( $id ), $actions( $id ) ), array( null, array() ) );
	$id    = $db->transaction( $enqueue );
	$out[] = array( 'a job queued in a write that commits leaves the job and exactly one pending action', array( $state( $id ), $actions( $id ) ), array( 'pending', array( "pending $group" ) ) );

	$cache                      = new class() extends \WP_Object_Cache {
		public static array $shared = array();

		public function add( $key, $data, $group = 'default', $expire = 0 ) {
			return 'action_scheduler_groups' === $group ? ! isset( self::$shared[ $key ] ) && ( self::$shared[ $key ] = $data ) !== null : parent::add( $key, $data, $group, $expire );
		}

		public function set( $key, $data, $group = 'default', $expire = 0 ) {
			if ( 'action_scheduler_groups' !== $group ) {
				return parent::set( $key, $data, $group, $expire );
			}
			self::$shared[ $key ] = $data;

			return true;
		}

		public function get( $key, $group = 'default', $force = false, &$found = null ) {
			if ( 'action_scheduler_groups' !== $group ) {
				return parent::get( $key, $group, $force, $found );
			}
			$found = array_key_exists( $key, self::$shared );

			return $found ? self::$shared[ $key ] : false;
		}

		public function delete( $key, $group = 'default', $deprecated = false ) {
			if ( 'action_scheduler_groups' !== $group ) {
				return parent::delete( $key, $group, $deprecated );
			}
			$found = array_key_exists( $key, self::$shared );
			unset( self::$shared[ $key ] );

			return $found;
		}

		public function flush_group( $group ) {
			if ( 'action_scheduler_groups' === $group ) {
				self::$shared = array();
			}

			return parent::flush_group( $group );
		}
	};
	$previous                   = $GLOBALS['wp_object_cache'];
	$external                   = wp_using_ext_object_cache( true );
	$GLOBALS['wp_object_cache'] = $cache;
	$moved                      = $group . '-moved-' . bin2hex( random_bytes( 4 ) );
	try {
		$connection->run( "UPDATE `{$p}actionscheduler_groups` SET `slug` = ? WHERE `slug` = ?", array( $moved, $group ) );
		delete_option( 'sp_jobs_prepared' );
		do_action( 'action_scheduler_init' );
		$id     = $rolledBack( $enqueue );
		$cached = $cache::$shared[ $group ] ?? null;
		$real   = null === $cached || $connection->run( "SELECT 1 FROM `{$p}actionscheduler_groups` WHERE `group_id` = ? AND `slug` = ?", array( (int) $cached, $group ) ) !== array();
		$out[]  = array( 'after a rolled-back write, the cached id of SpacePress\'s group is a committed row of that group (or absent)', array( $state( $id ), $actions( $id ), $real ), array( null, array(), true ) );
		$id     = $db->transaction( $enqueue );
		$out[]  = array( 'the next committed job\'s action is in SpacePress\'s group', $actions( $id ), array( "pending $group" ) );
	} finally {
		$GLOBALS['wp_object_cache'] = $previous;
		wp_using_ext_object_cache( $external );
		$original = $connection->run( "SELECT `group_id` FROM `{$p}actionscheduler_groups` WHERE `slug` = ?", array( $moved ) )[0]['group_id'] ?? null;
		if ( null !== $original ) {
			foreach ( $connection->run( "SELECT `group_id` FROM `{$p}actionscheduler_groups` WHERE `slug` = ?", array( $group ) ) as $made ) {
				$connection->run( "UPDATE `{$p}actionscheduler_actions` SET `group_id` = ? WHERE `group_id` = ?", array( (int) $original, (int) $made['group_id'] ) );
				$connection->run( "DELETE FROM `{$p}actionscheduler_groups` WHERE `group_id` = ?", array( (int) $made['group_id'] ) );
			}
			$connection->run( "UPDATE `{$p}actionscheduler_groups` SET `slug` = ? WHERE `slug` = ?", array( $group, $moved ) );
		}
		wp_cache_delete( $group, 'action_scheduler_groups' );
	}

	$id = null;
	try {
		$db->transaction(
			static function () use ( $enqueue, &$id ): void {
				\SpacePress\Extensions::afterCommit( static fn () => throw new \RuntimeException( 'first test crash after commit' ) );
				$id = $enqueue();
			}
		);
	} catch ( \RuntimeException $e ) {
		if ( $e->getMessage() !== 'first test crash after commit' ) {
			throw $e;
		}
	}
	$out[] = array( 'a crash between commit and any commit callback loses no job: its action committed with it', array( $state( $id ), $actions( $id ) ), array( 'pending', array( "pending $group" ) ) );

	foreach ( $queued as $id ) {
		as_unschedule_all_actions( 'sp_job', array( 'id' => $id ) );
		$connection->run( "UPDATE `{$p}sp__jobs` SET `state` = 'dead', `dedupe` = NULL, `lastError` = 'cancelled' WHERE `id` = ?", array( $id ) );
	}

	return $out;
}
