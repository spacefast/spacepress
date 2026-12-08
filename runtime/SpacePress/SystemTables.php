<?php

declare(strict_types=1);

namespace SpacePress;

final class SystemTables {

	private static array $tables = array();

	public static function register( string $table, array $statements ): void {
		if ( isset( self::$tables[ $table ] ) ) {
			throw new \LogicException( "Duplicate system table '$table'" );
		}
		self::$tables[ $table ] = $statements;
	}

	public static function fingerprint(): string {
		$parts = array_map( static fn ( array $statements ): array => array( 'mysql' => $statements ), self::plan() );

		return substr( hash( 'sha256', (string) \SpacePress\Json::encode( $parts ) ), 0, 16 );
	}

	public static function plan(): array {
		$plan = self::$tables;
		ksort( $plan );

		return $plan;
	}

	/** Apply outside request transactions: MySQL DDL commits implicitly. */
	public static function apply( Store $store ): void {
		foreach ( self::$tables as $statements ) {
			$store->applySystemStatements( $statements );
		}
	}
}
