<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Env;

use function SpacePress\db;

final class Guests {

	public const HOOK             = 'spacepress.prune-guests';
	public const DEFAULT_TTL_DAYS = 30;

	public static function register(): void {
		add_action(
			self::HOOK,
			static function (): void {
				$plugin = Runtime::plugin();
				if ( null !== $plugin && $plugin->unavailable() === null && $plugin->app() !== null ) {
					self::prune();
				}
			}
		);
		add_action( 'action_scheduler_init', static fn () => Runtime::installs() ? self::install() : null );
	}

	public static function install(): void {
		if ( Runtime::plugin() !== null && ! as_has_scheduled_action( self::HOOK, array(), 'spacepress' ) ) {
			as_schedule_recurring_action( time() + 3600, DAY_IN_SECONDS, self::HOOK, array(), 'spacepress' );
		}
	}

	public static function installed(): bool {
		return Runtime::plugin() === null || as_has_scheduled_action( self::HOOK, array(), 'spacepress' );
	}

	public static function prune(): array {
		$out  = array(
			'pruned' => array(),
			'kept'   => array(),
		);
		$days = self::ttlDays();
		if ( null === $days || ! IdentityBridge::available() ) {
			return $out;
		}
		$db     = Runtime::plugin()?->connection() ?? throw new \LogicException( 'No SpacePress app is active' );
		$cutoff = time() - $days * 86_400;
		foreach ( array_column( $db->run( self::stale_sql( $db, false ), array( $cutoff ) ), 'ID' ) as $id ) {
			$id = (int) $id;
			try {
				if ( db()->transaction( static fn (): bool => self::prune_one( $db, $id, $cutoff ) ) ) {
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

		return $out;
	}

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

	private static function prune_one( Connection $db, int $id, int $cutoff ): bool {
		$db->run( 'SELECT wp_user_id FROM `' . $db->wpdb()->prefix . 'sp_identity_accounts` WHERE wp_user_id = ? FOR UPDATE', array( $id ) );
		if ( $db->run( self::stale_sql( $db, true ), array( $cutoff, $id ) ) === array() ) {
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
			db()->delete( $collection, array( 'id' => $id ) );
		} else {
			WpUserStore::deleteUser( $db, $id );
		}

		return true;
	}

	private static function stale_sql( Connection $db, bool $one ): string {
		$wpdb = $db->wpdb();
		$caps = $wpdb->get_blog_prefix() . 'capabilities';
		$ttl  = \SpacePress\Identity\OAuth::REFRESH_TTL;
		// user_registered is UTC: TIMESTAMPDIFF from the epoch involves no session time zone.
		$active = "GREATEST(TIMESTAMPDIFF(SECOND, '1970-01-01 00:00:00', u.user_registered), COALESCE((SELECT MAX(t.expires_at) - $ttl FROM `"
			. $wpdb->prefix . "sp_identity_tokens` t WHERE t.wp_user_id = u.ID AND t.kind = 'refresh'), 0))";

		return 'SELECT u.ID FROM `' . $wpdb->users . '` u JOIN `' . $wpdb->usermeta . "` m ON m.user_id = u.ID AND m.meta_key = '" . esc_sql( $caps ) . "'"
			. " WHERE m.meta_value LIKE '%\"sp_guest\"%' AND $active < ?"
			. ( $one ? ' AND u.ID = ? FOR UPDATE' : ' ORDER BY u.ID' );
	}
}
