<?php

declare(strict_types=1);

namespace SpacePress\Identity;

final class DB {

	public readonly string $prefix;
	private int $depth = 0;
	/** @var array<int, true> users whose WordPress rows changed in the open transaction */
	private array $touched = array();
	/** @var array<int, array<string, true>> options written directly in SQL per transaction depth, invalidated on outer commit */
	private array $touched_options = array();
	/** @var array<int, array<int, true>> account status cache keys touched per transaction depth */
	private array $touched_statuses = array();
	public function __construct( public readonly \wpdb $wp ) {
		$this->prefix = $wp->prefix . 'sp_identity_';
	}
	public function sql( string $sql, mixed ...$args ): string {
		return $args ? $this->wp->prepare( $sql, ...$args ) : $sql;
	}
	public function run( string $sql, mixed ...$args ): int {
		$result = $this->wp->query( $this->sql( $sql, ...$args ) );
		if ( false === $result ) {
			throw new Failure(
				'storage_conflict',
				'The operation conflicts with existing data. Please retry.',
				409,
			);
		}
		return (int) $result;
	}
	public function row( string $sql, mixed ...$args ): ?array {
		return $this->rows( $sql, ...$args )[0] ?? null;
	}
	public function rows( string $sql, mixed ...$args ): array {
		$result = $this->wp->query( $this->sql( $sql, ...$args ) );
		if ( false === $result || '' !== $this->wp->last_error ) {
			throw new Failure( 'storage_unavailable', 'Identity storage is unavailable. Please retry.', 503 );
		}
		return array_map( 'get_object_vars', $this->wp->last_result );
	}
	public function insert( string $table, array $data ): int {
		if ( $this->wp->insert( $this->prefix . $table, $data ) === false ) {
			throw new Failure(
				'ownership_conflict',
				'This identity is already in use.',
				409,
			);
		}
		if ( 'applications' === $table ) {
			OAuth::invalidateAllowedOrigins( $this->prefix );
		}
		return (int) $this->wp->insert_id;
	}
	/**
	 * Run $fn in a transaction. Identity shares WordPress's `$wpdb` connection, so when anyone
	 * already has a transaction open on it (the SpacePress runtime, another plugin) identity joins it
	 * with a savepoint instead of issuing START TRANSACTION, which would silently commit the
	 * owner's work. The connection itself is asked, so no host has to cooperate.
	 */
	public function transaction( callable $fn ): mixed { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Preserve the existing PHP parameter name.
		$level = $this->depth++;
		if ( 0 === $level && $this->outer_transaction() ) {
			$level = 1;
		}
		$savepoint = 'sp_identity_' . $this->depth;
		$this->run(
			0 === $level ? 'START TRANSACTION' : 'SAVEPOINT ' . $savepoint,
		);
		$joined = 1 === $level && 1 === $this->depth;
		try {
			$value = $fn();
			$this->run(
				0 === $level ? 'COMMIT' : 'RELEASE SAVEPOINT ' . $savepoint,
			);
			if ( 0 === $level ) {
				$options               = $this->drain_touched_options();
				$this->touched_options = array();
				self::flush_options( $options );
				$statuses               = $this->drain_touched_statuses();
				$this->touched_statuses = array();
				self::flush_statuses( $statuses );
			} elseif ( $joined ) {
				// The host owns the commit and may still roll back. Leave nothing in WordPress's
				// object cache that only the uncommitted rows justify: later reads hit the database.
				$this->clean();
				$options               = $this->drain_touched_options();
				$this->touched_options = array();
				foreach ( $options as $option ) {
					do_action( 'sp_identity_touched_option', $option );
				}
				$statuses               = $this->drain_touched_statuses();
				$this->touched_statuses = array();
				self::flush_statuses( $statuses );
			} else {
				$parent = $this->depth - 1;
				if ( isset( $this->touched_options[ $this->depth ] ) ) {
					$this->touched_options[ $parent ] = ( $this->touched_options[ $parent ] ?? array() ) + $this->touched_options[ $this->depth ];
					unset( $this->touched_options[ $this->depth ] );
				}
				if ( isset( $this->touched_statuses[ $this->depth ] ) ) {
					$this->touched_statuses[ $parent ] = ( $this->touched_statuses[ $parent ] ?? array() ) + $this->touched_statuses[ $this->depth ];
					unset( $this->touched_statuses[ $this->depth ] );
				}
			}
			return $value;
		} catch ( \Throwable $e ) {
			$this->run(
				0 === $level
					? 'ROLLBACK'
					: 'ROLLBACK TO SAVEPOINT ' . $savepoint,
			);
			unset( $this->touched_options[ $this->depth ] );
			$rolled_statuses = array_keys( $this->touched_statuses[ $this->depth ] ?? array() );
			unset( $this->touched_statuses[ $this->depth ] );
			if ( 0 === $level ) {
				$this->touched_options  = array();
				$rolled_statuses        = array_unique( array_merge( $rolled_statuses, $this->drain_touched_statuses() ) );
				$this->touched_statuses = array();
			}
			self::flush_statuses( $rolled_statuses );
			// SQL rolled back; WordPress's object cache didn't. Forget what it learned meanwhile.
			// The list stays until the outermost exit: an enclosing transaction may still roll back.
			$this->clean();
			throw $e;
		} finally {
			if ( 0 === --$this->depth ) {
				$this->touched          = array();
				$this->touched_options  = array();
				$this->touched_statuses = array();
			}
		}
	}
	private function clean(): void {
		foreach ( array_keys( $this->touched ) as $uid ) {
			clean_user_cache( $uid );
			wp_cache_delete( $uid, 'user_meta' );
		}
	}
	/** @return list<string> */
	private function drain_touched_options(): array {
		$names = array();
		foreach ( $this->touched_options as $group ) {
			foreach ( array_keys( $group ) as $name ) {
				$names[ $name ] = true;
			}
		}
		return array_keys( $names );
	}
	/** @param list<string> $options */
	private static function flush_options( array $options ): void {
		if ( array() === $options ) {
			return;
		}
		foreach ( $options as $option ) {
			wp_cache_delete( $option, 'options' );
		}
		wp_cache_delete( 'notoptions', 'options' );
	}
	/** @return list<int> */
	private function drain_touched_statuses(): array {
		$uids = array();
		foreach ( $this->touched_statuses as $group ) {
			foreach ( array_keys( $group ) as $uid ) {
				$uids[ (int) $uid ] = true;
			}
		}
		return array_keys( $uids );
	}
	/** @param list<int> $uids */
	private static function flush_statuses( array $uids ): void {
		foreach ( $uids as $uid ) {
			wp_cache_delete( $uid, Accounts::STATUS_CACHE_GROUP );
		}
	}
	public function isSqlite(): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Match Identity camelCase helper naming.
		return ( defined( 'DB_ENGINE' ) && 'sqlite' === DB_ENGINE ) || $this->wp->dbh instanceof \PDO;
	}
	public function inTransaction(): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return $this->depth > 0;
	}
	/**
	 * Zero-query check for an active transaction (Identity, host filter, or SQLite PDO).
	 */
	public function hasKnownTransaction(): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Match inTransaction naming.
		if ( $this->depth > 0 ) {
			return true;
		}
		if ( function_exists( 'apply_filters' ) && true === apply_filters( 'sp_identity_in_outer_transaction', null ) ) {
			return true;
		}
		if ( $this->wp->dbh instanceof \PDO ) {
			$pdo = method_exists( $this->wp->dbh, 'get_sqlite_pdo' ) ? $this->wp->dbh->get_sqlite_pdo() : $this->wp->dbh;
			return $pdo instanceof \PDO && $pdo->inTransaction();
		}
		return false;
	}
	/**
	 * Whether either Identity or an enclosing host/native SQL transaction is currently open.
	 */
	public function inAnyTransaction(): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Match inTransaction naming.
		return $this->depth > 0 || $this->outer_transaction();
	}
	/**
	 * Invalidate cached account status immediately and again when the active transaction settles.
	 */
	public function touchStatus( int $uid ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Match touchOption naming.
		wp_cache_delete( $uid, Accounts::STATUS_CACHE_GROUP );
		if ( $this->depth > 0 ) {
			$this->touched_statuses[ $this->depth ][ $uid ] = true;
		}
		if ( function_exists( 'do_action' ) ) {
			do_action( 'sp_identity_touched_status', $uid );
		}
	}
	/**
	 * Record an option updated directly in SQL so WordPress's option cache is invalidated only after
	 * the outermost transaction commits (never before commit and never on rollback).
	 */
	public function touchOption( string $name ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( 0 === $this->depth ) {
			self::flush_options( array( $name ) );
			return;
		}
		$this->touched_options[ $this->depth ][ $name ] = true;
	}
	/**
	 * Record a user whose wp_users/usermeta rows change here, so a rollback clears their cache.
	 * Inside a host's transaction the host's rollback must clear it too: `sp_identity_touched_user`
	 * tells it which users (the SpacePress runtime registers the cleanup with its own rollback handler).
	 */
	public function touch( int $uid ): void {
		$this->touched[ $uid ] = true;
		do_action( 'sp_identity_touched_user', $uid );
	}
	/**
	 * Whether this connection has an open transaction that identity didn't start. Checks the host
	 * transaction filter first (zero SQL queries when SpacePress is active), then `@@in_transaction`
	 * on confirmed MariaDB servers, and falls back to a suppressed savepoint probe on standalone
	 * MySQL and SQLite.
	 */
	private function outer_transaction(): bool {
		if ( function_exists( 'apply_filters' ) ) {
			$host = apply_filters( 'sp_identity_in_outer_transaction', null );
			if ( is_bool( $host ) ) {
				return $host;
			}
		}
		if ( $this->wp->dbh instanceof \PDO ) {
			$pdo = method_exists( $this->wp->dbh, 'get_sqlite_pdo' ) ? $this->wp->dbh->get_sqlite_pdo() : $this->wp->dbh;
			return $pdo instanceof \PDO && $pdo->inTransaction();
		}
		if ( ! $this->isSqlite() && method_exists( $this->wp, 'db_server_info' ) && stripos( (string) $this->wp->db_server_info(), 'mariadb' ) !== false ) {
			$suppress = $this->wp->suppress_errors( true );
			try {
				$val = $this->wp->get_var( 'SELECT @@in_transaction' );
				if ( null !== $val ) {
					return 1 === (int) $val;
				}
			} finally {
				$this->wp->suppress_errors( $suppress );
				$this->wp->last_error = '';
			}
		}
		$suppress = $this->wp->suppress_errors( true );
		try {
			$this->wp->query( 'SAVEPOINT sp_identity_probe' );
			return $this->wp->query( 'RELEASE SAVEPOINT sp_identity_probe' ) !== false;
		} finally {
			$this->wp->suppress_errors( $suppress );
			$this->wp->last_error = '';
		}
	}
	public function lockSession( array $session ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$uid = (int) $session['wp_user_id'];
		$this->lock( $uid );
		$live = $this->row(
			"SELECT * FROM {$this->prefix}sessions WHERE id=%s AND wp_user_id=%d FOR UPDATE",
			$session['id'],
			$uid,
		);
		if (
			! $live ||
			null !== $live['revoked_at'] ||
			(int) $live['expires_at'] <= time() ||
			(int) $live['verified_at'] < time() - 300
		) {
			throw new Failure(
				'reverification_required',
				'The session expired or was revoked. Confirm your identity again.',
				403,
			);
		}
		return $live;
	}
	public function credentialMutation( array $session, callable $fn ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Preserve the existing PHP method name. Preserve the existing PHP parameter name.
		return $this->transaction(
			function () use ( $session, $fn ) {
				$this->lockSession( $session );
				return $fn();
			}
		);
	}
	public function lock( int $id ): array {
		$row = $this->row(
			"SELECT * FROM {$this->prefix}accounts WHERE wp_user_id=%d FOR UPDATE",
			$id,
		);
		if ( ! $row || 'active' !== $row['status'] ) {
			throw new Failure(
				'account_unavailable',
				'This account is unavailable.',
				403,
			);
		}
		return $row;
	}
}
