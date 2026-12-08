<?php

declare(strict_types=1);

namespace SpacePress\Jobs;

use SpacePress\Js;
use function SpacePress\db;

final class Tick {

	public const DEFAULT_LIMIT     = 25;
	public const MAX_LIMIT         = 100;
	public const DEFAULT_BUDGET_MS = 45_000;

	public static function run( int $limit = self::DEFAULT_LIMIT, int $budgetMs = self::DEFAULT_BUDGET_MS ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$limit     = max( 1, min( self::MAX_LIMIT, $limit ) );
		$deadline  = microtime( true ) + max( 1, $budgetMs ) / 1000; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$left      = static fn ( int $used ): int => microtime( true ) >= $deadline ? 0 : max( 0, $limit - $used );
		$processed = 0;
		$failures  = 0;
		$remaining = false;

		$now                  = Js::now();
		[$requeued, $expired] = db()->transaction(
			static function () use ( $limit, $now ): array {
				$requeued = Runner::requeueStuck( $now, $limit );
				Storage::run( 'DELETE FROM {receipts} WHERE "createdAt" < ? LIMIT ' . $limit, array( Js::iso( $now - Runner::RECEIPT_TTL_MS ) ) );

				return array( $requeued, Storage::changes() );
			}
		);
		$remaining            = $remaining || $requeued === $limit || $expired === $limit;

		$direct = max( 1, intdiv( $left( $processed ), 2 ) );
		if ( $left( $processed ) > 0 ) {
			$due       = Storage::run( 'SELECT "id" FROM {jobs} WHERE "state" IN (\'pending\', \'failed\') AND "runAt" <= ? ORDER BY "runAt", "id" LIMIT ' . ( $direct + 1 ), array( Js::iso( Js::now() ) ) );
			$remaining = $remaining || count( $due ) > $direct;
			foreach ( array_slice( $due, 0, $direct ) as $row ) {
				if ( $left( $processed ) === 0 ) {
					$remaining = true;
					break;
				}
				$result = Runner::run( (string) $row['id'] );
				++$processed;
				if ( null !== $result && 'done' !== $result['state'] ) {
					++$failures;
				}
			}
		}

		// Claim the batch before running actions, as ActionScheduler_QueueRunner::do_batch does.
		// A claim prevents another Action Scheduler runner from starting the same actions.
		if ( class_exists( \ActionScheduler::class ) && $left( $processed ) > 0 ) {
			$store = \ActionScheduler::store();
			// The runner's own housekeeping first, with its timeouts (ActionScheduler_QueueRunner::run):
			// claims a dead process left go back to the queue and actions it left running are failed.
			$cleanup = 10 * absint( apply_filters( 'action_scheduler_queue_runner_time_limit', 30 ) );
			$cleaner = new \ActionScheduler_QueueCleaner( $store );
			$cleaner->reset_timeouts( $cleanup );
			$cleaner->mark_failures( $cleanup );
			// ActionScheduler_FatalErrorMonitor releases the claim and fails the current action
			// if an action terminates the process.
			$claim   = $store->stake_claim( $left( $processed ) + 1 );
			$monitor = new \ActionScheduler_FatalErrorMonitor( $store );
			$monitor->attach( $claim );
			try {
				$ran = 0;
				foreach ( $claim->get_actions() as $id ) {
					if ( $left( $processed ) === 0 ) {
						$remaining = true;
						break;
					}
					if ( $store->get_claim_id( (int) $id ) !== $claim->get_id() ) {
						break;
					}
					\ActionScheduler::runner()->process_action( (int) $id, 'spacepress-jobs-tick' );
					++$processed;
					++$ran;
					if ( $store->get_status( (int) $id ) === \ActionScheduler_Store::STATUS_FAILED ) {
						++$failures;
					}
				}
				$remaining = $remaining || count( $claim->get_actions() ) > $ran;
			} finally {
				$monitor->detach();
				$store->release_claim( $claim );
			}
		}

		// Use wp-cron.php's `doing_cron` lock to leave events to the current lock holder.
		// If another WordPress cron runner takes the lock mid-pass, stop.
		// Read from the database, not this process's options cache: it was filled when WordPress loaded,
		// and since then another run may have run events or taken and released the lock.
		wp_cache_delete( 'alloptions', 'options' );
		wp_cache_delete( 'notoptions', 'options' );
		wp_cache_delete( 'cron', 'options' );
		$cron = function_exists( 'wp_get_ready_cron_jobs' ) ? wp_get_ready_cron_jobs() : array();
		$lock = array() === $cron ? null : self::cron_lock();
		if ( null !== $lock ) {
			try {
				foreach ( $cron as $timestamp => $hooks ) {
					foreach ( $hooks as $hook => $events ) {
						foreach ( $events as $event ) {
							if ( 'action_scheduler_run_queue' === $hook ) {
								continue;
							}
							if ( $left( $processed ) === 0 ) {
								$remaining = true;
								break 3;
							}
							if ( ! empty( $event['schedule'] ) ) {
								wp_reschedule_event( (int) $timestamp, (string) $event['schedule'], (string) $hook, $event['args'], true );
							}
							wp_unschedule_event( (int) $timestamp, (string) $hook, $event['args'], true );
							try {
								do_action_ref_array( (string) $hook, $event['args'] );
							} catch ( \Throwable $e ) {
								error_log( '[spacepress] jobs tick: ' . $hook . ': ' . $e->getMessage() );
								++$failures;
							}
							++$processed;
							if ( self::cron_lock_value() !== $lock ) {
								break 3;
							}
						}
					}
				}
			} finally {
				if ( self::cron_lock_value() === $lock ) {
					delete_transient( 'doing_cron' );
				}
			}
		}

		return array(
			'processed'       => $processed,
			'failures'        => $failures,
			'requeued'        => $requeued,
			'receiptsExpired' => $expired,
			'remaining'       => $remaining,
		);
	}

	/**
	 * Takes core's cron lock as wp-cron.php does when an external job calls it: refused while another
	 * run's lock is younger than WP_CRON_LOCK_TIMEOUT.
	 *
	 * @return ?string this run's lock, or null when another run holds it
	 */
	private static function cron_lock(): ?string {
		$held = self::cron_lock_value();
		if ( '' !== $held && (float) $held + WP_CRON_LOCK_TIMEOUT > microtime( true ) ) {
			return null;
		}
		$lock = sprintf( '%.22F', microtime( true ) );
		set_transient( 'doing_cron', $lock );

		return self::cron_lock_value() === $lock ? $lock : null;
	}

	/** The cron lock as stored right now, past any cached copy (wp-cron.php's _get_cron_lock()). */
	private static function cron_lock_value(): string {
		global $wpdb;
		if ( wp_using_ext_object_cache() ) {
			return (string) wp_cache_get( 'doing_cron', 'transient', true );
		}
		$row = $wpdb->get_row( $wpdb->prepare( "SELECT option_value FROM $wpdb->options WHERE option_name = %s LIMIT 1", '_transient_doing_cron' ) );

		return is_object( $row ) ? (string) $row->option_value : '';
	}
}
