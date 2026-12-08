<?php

declare(strict_types=1);

namespace SpacePress;

use function SpacePress\db;

final class RateLimit {

	public static function register(): void {
		SystemTables::register(
			'__sp_rates',
			array(
				'CREATE TABLE IF NOT EXISTS `{prefix}sp__rates` (`id` CHAR(64) NOT NULL, `ends` BIGINT NOT NULL, `used` INT NOT NULL, PRIMARY KEY (`id`), KEY `ends` (`ends`)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin',
			)
		);
	}

	public static function check( string $action, array $limit, ?array $user ): void {
		$store = db()->store();
		if ( ! $store instanceof Wp\CompositeStore ) {
			return;
		}
		$connection = $store->db;
		$table      = '`' . $connection->prefix() . 'sp__rates`';
		$window     = max( 1, (int) $limit['window'] );
		$now        = time();
		$bucket     = intdiv( $now, $window );
		$ends       = ( $bucket + 1 ) * $window;
		$who        = null !== $user ? 'u' . $user['id'] : 'a' . ( $_SERVER['REMOTE_ADDR'] ?? 'local' );
		$id         = hash( 'sha256', $action . "\0" . $who . "\0" . $window . "\0" . $bucket );
		$count = static function () use ( $connection, $table, $id, $ends ): int {
			$connection->run( "INSERT INTO $table (`id`, `ends`, `used`) VALUES (?, ?, 1) ON DUPLICATE KEY UPDATE `used` = `used` + 1", array( $id, $ends ) );

			return (int) ( $connection->run( "SELECT `used` FROM $table WHERE `id` = ?", array( $id ) )[0]['used'] ?? 0 );
		};
		if ( $count() > (int) $limit['count'] ) {
			$retry = $ends - $now;
			throw new HttpError( 429, 'rate_limited', 'Too many requests. Try again in ' . $retry . ' second' . ( 1 === $retry ? '' : 's' ) . '.' );
		}
		$reapply = static function () use ( &$reapply, $connection, $count ): void {
			$count();
			if ( $connection->inTransaction() ) {
				$connection->onRollback( $reapply );
			}
		};
		$connection->onRollback( $reapply );
		if ( random_int( 0, 99 ) === 0 ) {
			$connection->run( "DELETE FROM $table WHERE `ends` < ?", array( $now - 86400 ) );
		}
	}
}
