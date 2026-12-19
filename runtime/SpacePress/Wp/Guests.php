<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Env;

use function SpacePress\db;

/**
 * Guest pruning (§6.2, `spacepress.prune-guests`): an Action Scheduler recurring action (daily, group
 * `spacepress`) deletes guests (`sp_guest` users, never upgraded) whose last sign-in activity is older
 * than `SP_GUEST_TTL_DAYS` (a wp-config constant or environment variable; default 30, 0 turns
 * pruning off). Last activity is the newest refresh token spacepress-identity minted for the guest (each
 * refresh mints one), else its registration.
 *
 * What a guest owns: rows whose reference column points at its auth-collection row, and the posts
 * it authored. A guest with an auth row is deleted through the pipeline like any member delete, so
 * each reference's onDelete applies (cascade deletes, set null clears) with hooks and webhooks; its
 * posts stay, without an author (WpUserStore). A reference that still requires it (no onDelete) or
 * a hook that throws keeps the guest, logged. Each guest is pruned in its own transaction: a kept
 * guest leaves nothing half-deleted and doesn't stop the rest.
 */
final class Guests {

	public const HOOK             = 'spacepress.prune-guests';
	public const DEFAULT_TTL_DAYS = 30;
	public const BATCH_LIMIT      = 200;

	public static function register(): void {
		add_action(
			self::HOOK,
			static function ( mixed $after_id = 0 ): void {
				$plugin = Runtime::plugin();
				// Pruning deletes rows: skip it while storage is behind or no app runs; it recurs.
				if ( null !== $plugin && $plugin->unavailable() === null && $plugin->app() !== null ) {
					self::prune( max( 0, (int) $after_id ) );
				}
			},
			10,
			1
		);
		// Installing, not serving: a managed build schedules it from initialize.
		add_action( 'action_scheduler_init', static fn () => Runtime::installs() ? self::install() : null );
	}

	/** The daily guest pruning. */
	public static function install(): void {
		if ( Runtime::plugin() !== null && ! as_has_scheduled_action( self::HOOK, array(), 'spacepress' ) ) {
			as_schedule_recurring_action( time() + 3600, DAY_IN_SECONDS, self::HOOK, array(), 'spacepress' );
		}
	}

	/** What {@see install()} leaves: the pruning scheduled. */
	public static function installed(): bool {
		return Runtime::plugin() === null || as_has_scheduled_action( self::HOOK, array(), 'spacepress' );
	}

	/** @return array{pruned: list<int>, kept: list<array{id: int, reason: string}>} */
	public static function prune( int $after_id = 0 ): array {
		$out  = array(
			'pruned' => array(),
			'kept'   => array(),
		);
		$days = self::ttlDays();
		if ( null === $days || ! IdentityBridge::available() ) {
			return $out; // guests exist only with spacepress-identity
		}
		$db         = Runtime::plugin()?->connection() ?? throw new \LogicException( 'No SpacePress app is active' );
		$cutoff     = time() - $days * 86_400;
		$cutoff_utc = gmdate( 'Y-m-d H:i:s', $cutoff );
		$token_cut  = $cutoff + \SpacePress\Identity\OAuth::REFRESH_TTL;
		$rows       = $db->run( self::stale_sql( $db, false ), array( $cutoff_utc, $token_cut, $after_id ) );
		$last_id    = $after_id;
		foreach ( array_column( $rows, 'ID' ) as $id ) {
			$id      = (int) $id;
			$last_id = max( $last_id, $id );
			try {
				if ( db()->transaction( static fn (): bool => self::prune_one( $db, $id, $cutoff_utc, $token_cut ) ) ) {
					$out['pruned'][] = $id;
				}
			} catch ( \Throwable $e ) {
				$out['kept'][] = array(
					'id'     => $id,
					'reason' => $e->getMessage(),
				);
				error_log( '[spacepress] ' . self::HOOK . ": kept guest $id: " . $e->getMessage() );
			}
		}
		// Advance the cursor in a follow-up batch whenever a full batch was scanned, even if all rows were kept.
		if ( count( $rows ) >= self::BATCH_LIMIT && $last_id > $after_id
			&& function_exists( 'as_schedule_single_action' )
			&& ! as_has_scheduled_action( self::HOOK, array( $last_id ), 'spacepress' ) ) {
			as_schedule_single_action( time() + 60, self::HOOK, array( $last_id ), 'spacepress' );
		}

		return $out;
	}

	/** Days a guest may stay inactive, or null when pruning is off. */
	public static function ttlDays(): ?int { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$raw = trim( (string) Env::get( 'SP_GUEST_TTL_DAYS' ) );
		if ( '' === $raw ) {
			return self::DEFAULT_TTL_DAYS;
		}
		if ( ! preg_match( '/^\d+$/D', $raw ) ) {
			error_log( '[spacepress] ' . self::HOOK . ': SP_GUEST_TTL_DAYS must be a whole number of days (0 turns pruning off); skipped' );

			return null;
		}

		return 0 === (int) $raw ? null : (int) $raw;
	}

	/**
	 * Lock what a guest upgrade locks and changes (identity's account row, then the user's roles),
	 * recheck with a locking read, delete. False when an upgrade or sign-in committed first.
	 */
	private static function prune_one( Connection $db, int $id, string $cutoff_utc, int $token_cut ): bool {
		$lock = $db->sqlite() ? '' : ' FOR UPDATE';
		$db->run( 'SELECT wp_user_id FROM `' . $db->wpdb()->prefix . 'sp_identity_accounts` WHERE wp_user_id = ?' . $lock, array( $id ) );
		if ( $db->run( self::stale_sql( $db, true ), array( $cutoff_utc, $token_cut, $id ) ) === array() ) {
			return false;
		}
		$db->onRollback(
			static function () use ( $id ): void {
				clean_user_cache( $id );
				wp_cache_delete( $id, 'user_meta' );
			}
		);
		$collection = db()->schema()->auth()['collection'] ?? null;
		if ( null !== $collection && db()->findFirst( $collection, array( 'where' => array( 'id' => $id ) ) ) !== null ) {
			db()->delete( $collection, array( 'id' => $id ) ); // onDelete, hooks, webhooks; then the user
		} else {
			WpUserStore::deleteUser( $db, $id );
		}

		return true;
	}

	/** Guests last active before (?, ?) (UTC registration cutoff, refresh-token expiry cutoff); with $one, just user ?, locked; otherwise users after cursor ?. */
	private static function stale_sql( Connection $db, bool $one ): string {
		$wpdb = $db->wpdb();
		$caps = $wpdb->get_blog_prefix() . 'capabilities';
		$lock = $db->sqlite() ? '' : ' FOR UPDATE';

		// user_registered is stored in UTC: comparing against a UTC timestamp string avoids session
		// time zone dependence, stays sargable, and runs identically on MySQL, MariaDB, and SQLite.
		return 'SELECT u.ID FROM `' . $wpdb->users . '` u JOIN `' . $wpdb->usermeta . "` m ON m.user_id = u.ID AND m.meta_key = '" . esc_sql( $caps ) . "'"
			. " WHERE m.meta_value LIKE '%\"sp_guest\"%' AND u.user_registered > '0000-00-00 00:00:00' AND u.user_registered < ?"
			. ' AND NOT EXISTS (SELECT 1 FROM `' . $wpdb->prefix . "sp_identity_tokens` t WHERE t.wp_user_id = u.ID AND t.kind = 'refresh' AND t.expires_at >= ?)"
			. ( $one ? ' AND u.ID = ?' . $lock : ' AND u.ID > ? ORDER BY u.ID LIMIT ' . self::BATCH_LIMIT );
	}
}
