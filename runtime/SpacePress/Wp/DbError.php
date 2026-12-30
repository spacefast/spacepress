<?php

declare(strict_types=1);

namespace SpacePress\Wp;

/** A MySQL error from a statement SpacePress ran on the WordPress connection (errno = server error code). */
final class DbError extends \RuntimeException {

	/**
	 * MariaDB's ER_CHECKREAD: a row this transaction read or locks changed after its snapshot. The
	 * server has already rolled the whole transaction back (`innodb_snapshot_isolation`, on by default
	 * since MariaDB 11.6).
	 */
	public const SNAPSHOT_CONFLICT = 1020;

	/** Snapshot conflict, lock timeout, deadlock or lost connection. Recheck durable state before retrying. */
	public function is_transient(): bool {
		return in_array( $this->getCode(), array( self::SNAPSHOT_CONFLICT, 1205, 1213, 2006, 2013 ), true );
	}

	/** A snapshot conflict or a deadlock: the server has rolled the whole transaction back, not only the statement. */
	public static function ends_transaction( int $errno ): bool {
		return in_array( $errno, array( self::SNAPSHOT_CONFLICT, 1213 ), true );
	}

	/** The 409 a caller gets when the server rolled the whole transaction back; any other error as it is. */
	public static function answer( \Throwable $e ): \Throwable {
		return $e instanceof self && self::ends_transaction( $e->getCode() )
			? new \SpacePress\HttpError( 409, 'conflict', 'Another request changed this data first; nothing was saved. Read it again and retry', previous: $e )
			: $e;
	}

	/** The failure of a step that ran after a commit. Never the 409, which says that nothing was saved: a retry would write again. */
	public static function after_commit( \Throwable $e ): \Throwable {
		$error = $e instanceof \SpacePress\HttpError ? $e->getPrevious() : $e;

		return $error instanceof self && self::ends_transaction( $error->getCode() )
			? new \RuntimeException( 'Saved, but a step after the commit failed: ' . $error->getMessage(), 0, $e )
			: $e;
	}

	/** The key a duplicate-entry error (1062, "Duplicate entry 'x' for key '[table.]name'") names, or null. */
	public function duplicateKey(): ?string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Match the stores' camelCase API.
		return 1062 === $this->getCode() && preg_match( "/for key '(?:[^'.]*\\.)?([^']+)'/", $this->getMessage(), $m ) === 1 ? $m[1] : null;
	}

}
