<?php

declare(strict_types=1);

namespace SpacePress\Wp;

/**
 * unique() on a column WordPress stores without a unique index (a post's slug, `_sp_uid`, a user's
 * email). Each write claims its value as a row of `{prefix}sp__locks`, so writes of one value queue
 * until the first one's transaction ends, and writes of different values never wait for each other.
 *
 * Looking the value up in WordPress's own table with `FOR UPDATE` can't do that: when no row has it,
 * InnoDB locks the gap where it would go. Two creates can hold the same gap, and then each one's
 * insert waits for the other: a deadlock.
 *
 * The lookup is a plain read, which misses a row committed after this transaction's snapshot. The
 * claim covers that: it names the last row SpacePress gave the value to, and a row given it after the
 * snapshot is read as committed now. One given it before is left to the plain read: it may be deleted
 * since, and a locking read of a missing row locks a gap too. A write WordPress makes without
 * SpacePress leaves no claim, so one that commits between the snapshot and the lookup is not seen, as
 * WordPress doesn't see SpacePress's.
 */
final class UniqueClaim {

	private const PREFIX = 'unique:';
	/** Longer than any transaction: a claim matters only to one whose snapshot is older than it. */
	private const KEEP_SECONDS = 86400;
	/** Marks the owners this request wrote, and numbers them. */
	private static ?string $request = null;
	private static int $gives       = 0;

	/**
	 * Claim $value and say whether another row has it. $from and $where select the rows that do,
	 * except the one being written; $id is their key column.
	 *
	 * @param string                      $scope  what the value is unique in, such as a post type and column
	 * @param list<int|float|string|null> $params of $where
	 * @return string|null the claim, for {@see give()} once the row is written; null when the value is taken
	 */
	public static function take( Connection $db, string $scope, string $value, string $id, string $from, string $where, array $params, bool $network = false ): ?string {
		$locks = self::table( $db, $network );
		// SQLite has one writer. A site that was never migrated has no table yet.
		if ( $db->sqlite() || ! $db->hasTable( $locks, true ) ) {
			return array() === $db->run( "SELECT $id FROM $from WHERE $where LIMIT 1 FOR UPDATE", $params ) ? '' : null;
		}
		// Wide enough for what the column's collation calls equal: case, accents, trailing spaces. Values
		// it tells apart may share a claim too, which only makes their writes queue. The locale is fixed, as
		// requests in different languages must agree.
		$name = self::PREFIX . hash( 'sha256', $scope . "\0" . mb_convert_case( remove_accents( rtrim( $value ), 'en_US' ), MB_CASE_FOLD ) );
		$now  = time();
		$seen = (string) ( $db->run( "SELECT `owner` FROM `$locks` WHERE `name` = ?", array( $name ) )[0]['owner'] ?? '' );
		// One statement creates the row or takes its lock, as in RateLimit::check().
		$db->run_shared(
			"INSERT INTO `$locks` (`name`, `owner`, `acquired_at`, `expires_at`) VALUES (?, '', ?, ?) ON DUPLICATE KEY UPDATE `expires_at` = VALUES(`expires_at`)",
			array( $name, $now, $now + self::KEEP_SECONDS )
		);
		$owner = (string) ( $db->run_shared( "SELECT `owner` FROM `$locks` WHERE `name` = ? FOR UPDATE", array( $name ) )[0]['owner'] ?? '' );
		$ids   = array_map( 'intval', array_column( $db->run( "SELECT $id AS id FROM $from WHERE $where LIMIT 10", $params ), 'id' ) );
		// An owner this request wrote is always seen, and may have replaced one that wasn't.
		$given = (int) $owner > 0 && ( $owner !== $seen || str_contains( $owner, ':' . self::request() . '.' ) );
		if ( $given ) {
			$ids[] = (int) $owner;
		}
		if ( array() !== $ids ) {
			$in = implode( ',', array_unique( $ids ) );
			if ( array() !== $db->run_shared( "SELECT $id FROM $from WHERE $id IN ($in) AND $where LIMIT 1 FOR UPDATE", $params ) ) {
				return null;
			}
		}
		// The claim was given since the snapshot, and not to a row that has this value now. It names only
		// the last one, so another may: only here is the value looked up with its gap locked.
		if ( $given && array() !== $db->run_shared( "SELECT $id FROM $from WHERE $where LIMIT 1 FOR UPDATE", $params ) ) {
			return null;
		}
		if ( random_int( 0, 9 ) === 0 ) {
			$db->afterCommit( static fn () => Connection::settle( static fn () => self::prune( $db, $locks, $now ) ) );
		}

		return $name;
	}

	/**
	 * Record that the row $id has the values of these claims, each time as a new owner: `<id>:<request>.<number>`.
	 *
	 * @param list<string> $claims
	 */
	public static function give( Connection $db, array $claims, int $id, bool $network = false ): void {
		$claims = array_values( array_filter( $claims ) );
		if ( array() !== $claims ) {
			$db->run_shared(
				'UPDATE `' . self::table( $db, $network ) . '` SET `owner` = ? WHERE `name` IN (' . \SpacePress\Sql::placeholders( $claims ) . ')',
				array( $id . ':' . self::request() . '.' . ++self::$gives, ...$claims )
			);
		}
	}

	private static function request(): string {
		return self::$request ??= bin2hex( random_bytes( 4 ) );
	}

	/**
	 * By key: a range over `expires_at` would lock the gap a worker's lease is inserted into. One row a
	 * statement: holding several could deadlock with a write that claims two of them again.
	 */
	private static function prune( Connection $db, string $locks, int $now ): void {
		foreach ( $db->run( "SELECT `name` FROM `$locks` WHERE `expires_at` < ? AND `name` LIKE ? LIMIT 30", array( $now, self::PREFIX . '%' ) ) as $old ) {
			$db->run_shared( "DELETE FROM `$locks` WHERE `name` = ? AND `expires_at` < ?", array( $old['name'], $now ) );
		}
	}

	/** Users are shared by every site of a network, so their claims are too. */
	private static function table( Connection $db, bool $network ): string {
		return ( $network ? (string) $db->wpdb()->base_prefix : $db->prefix() ) . 'sp__locks';
	}
}
