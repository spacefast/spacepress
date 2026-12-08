<?php

declare(strict_types=1);

namespace SpacePress;

final class Extensions {

	private static array $hooks = array();
	private static array $routes = array();
	private static array $commands           = array();
	private static bool $unproven_read_scope = false;
	private static bool $reads_all = false;
	private static array $read_columns = array();

	public static function beforeRead( callable $fn, bool $constraintSafe = false ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP parameter name. Preserve the existing PHP variable name.
		self::$hooks['query'][]    = $fn;
		self::$unproven_read_scope = self::$unproven_read_scope || ! $constraintSafe; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
	}

	public static function onRead( callable $fn, bool $constraintSafe = false, ?\Closure $reads = null ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP parameter name. Preserve the existing PHP variable name.
		self::$hooks['read'][]     = $fn;
		self::$unproven_read_scope = self::$unproven_read_scope || ! $constraintSafe; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( null === $reads ) {
			self::$reads_all = true;
		} else {
			self::$read_columns[] = $reads;
		}
	}

	public static function readColumns( string $collection, ?Viewer $viewer ): ?array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( self::$reads_all ) {
			return null;
		}
		$out = array();
		foreach ( self::$read_columns as $fn ) {
			array_push( $out, ...$fn( $collection, $viewer ) );
		}

		return $out;
	}

	public static function constraintReadsSafe(): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return ! self::$unproven_read_scope;
	}

	public static function onWrite( callable $fn ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Preserve the existing PHP method name. Preserve the existing PHP parameter name.
		self::$hooks['write'][] = $fn;
	}

	public static function normalizeWrite( callable $fn ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Preserve the existing PHP method name. Preserve the existing PHP parameter name.
		self::$hooks['input'][] = $fn;
	}

	public static function aroundOperation( callable $fn ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Preserve the existing PHP method name. Preserve the existing PHP parameter name.
		self::$hooks['execute'][] = $fn;
	}

	public static function onWritten( callable $fn ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Preserve the existing PHP method name. Preserve the existing PHP parameter name.
		self::$hooks['written'][] = $fn;
	}

	public static function afterCommit( callable $fn ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Preserve the existing PHP method name. Preserve the existing PHP parameter name.
		$db = db();
		$db->store()->afterCommit( static fn () => $db->current( $fn ) );
	}

	public static function route( string $prefix, callable $handler ): void {
		if ( '' === $prefix || str_contains( $prefix, '/' ) || isset( self::$routes[ $prefix ] ) ) {
			throw new \LogicException( "Invalid or duplicate extension route '$prefix'" );
		}
		self::$routes[ $prefix ] = $handler;
	}

	public static function beforeAction( callable $fn ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Preserve the existing PHP method name. Preserve the existing PHP parameter name.
		self::$hooks['action'][] = $fn;
	}

	public static function cli( string $command, callable $fn ): void { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Preserve the existing PHP parameter name.
		if ( '' === $command || isset( self::$commands[ $command ] ) ) {
			throw new \LogicException( "Invalid or duplicate extension command '$command'" );
		}
		self::$commands[ $command ] = $fn;
	}

	public static function schemaDescribe( callable $fn ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Preserve the existing PHP method name. Preserve the existing PHP parameter name.
		self::$hooks['describe'][] = $fn;
	}

	public static function onLookup( callable $fn ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Preserve the existing PHP method name. Preserve the existing PHP parameter name.
		self::$hooks['lookup'][] = $fn;
	}

	public static function query( string $collection, array &$opts, ?Viewer $viewer, string $pointer ): void {
		foreach ( self::$hooks['query'] ?? array() as $fn ) {
			$fn( $collection, $opts, $viewer, $pointer );
		}
	}

	public static function read( array $rows, string $collection, ?Viewer $viewer ): array {
		foreach ( self::$hooks['read'] ?? array() as $fn ) {
			$rows = $fn( $rows, $collection, $viewer );
		}

		return $rows;
	}

	public static function write( string $op, string $collection, array &$data, ?array $existing, ?Viewer $viewer, array $provided ): void {
		foreach ( self::$hooks['write'] ?? array() as $fn ) {
			$fn( $op, $collection, $data, $existing, $viewer, $provided );
		}
	}

	public static function written( string $op, string $collection, array $row, ?array $previous, ?Viewer $viewer = null ): void {
		foreach ( self::$hooks['written'] ?? array() as $fn ) {
			$fn( $op, $collection, $row, $previous, $viewer );
		}
	}

	public static function input( string $op, string $collection, array &$data, ?array $existing, ?Viewer $viewer, array $provided ): void {
		foreach ( self::$hooks['input'] ?? array() as $fn ) {
			$fn( $op, $collection, $data, $existing, $viewer, $provided );
		}
	}

	public static function execute( string $scope, array $spec, string $rawBody, array $headers, ?Viewer $viewer, callable $run ): Response { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		foreach ( array_reverse( self::$hooks['execute'] ?? array() ) as $fn ) {
			$next = $run;
			$run  = static fn (): Response => $fn( $scope, $spec, $rawBody, $headers, $viewer, $next ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		}

		return $run();
	}

	public static function routeHandler( string $prefix ): ?callable { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return self::$routes[ $prefix ] ?? null;
	}

	public static function action( array $spec, string $name, string $rawBody, array $headers, ?Viewer $viewer ): void { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		foreach ( self::$hooks['action'] ?? array() as $fn ) {
			$fn( $spec, $name, $rawBody, $headers, $viewer ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		}
	}

	public static function cliHandler( string $command ): ?callable { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return self::$commands[ $command ] ?? null;
	}

	public static function describe( array $describe ): array {
		foreach ( self::$hooks['describe'] ?? array() as $fn ) {
			$describe = $fn( $describe );
		}

		return $describe;
	}

	public static function lookup( string $collection, array $pks ): void {
		if ( array() === $pks ) {
			return;
		}
		foreach ( self::$hooks['lookup'] ?? array() as $fn ) {
			$fn( $collection, $pks );
		}
	}
}
