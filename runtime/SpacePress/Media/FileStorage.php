<?php

declare(strict_types=1);

namespace SpacePress\Media;

/**
 * Private-file metadata and byte persistence. Files owns the rules; WordPress stores rows
 * in `{prefix}sp__files` and bytes in the app's configured upload backend.
 */
interface FileStorage {

	public function secret(): string;

	/** Null when uploads are safe; otherwise why not (answered as 503 files_unavailable). */
	public function unavailable(): ?string;

	/**
	 * Persist the validated upload under its own private path and undo only that path on rollback.
	 * @param array{path: string, mime: string, size: int, sha256: string} $row
	 */
	public function store( string $source, array $row ): void;

	/** @param array{bucket: string, filename: string, mime: string, size: int, sha256: string, path: string, ownerId: ?int, createdAt: string, key?: ?string} $row */
	public function insert( array $row ): int;

	/**
	 * @param list<int> $ids
	 * @return array<int, array{id: int, bucket: string, filename: string, mime: string, size: int, path: string, ownerId: ?int, createdAt: string, key?: ?string}>
	 */
	public function getMany( array $ids, bool $including_retired = false ): array; // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.

	/** Latest non-retired row matching exact hierarchical key in `$bucket`, or null. */
	public function findByKey( string $bucket, string $key ): ?array; // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Match sibling getMany() naming.

	/**
	 * Latest non-retired keyed rows in `$bucket` whose key starts with `$prefix`, ordered by key.
	 *
	 * @return list<array{id: int, bucket: string, filename: string, mime: string, size: int, path: string, sha256: ?string, key: ?string, ownerId: ?int, createdAt: string, retired: bool}>
	 */
	public function listByPrefix( string $bucket, string $prefix = '', int $limit = 100, ?int $owner_id = null ): array; // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Match sibling getMany() naming.

	/**
	 * Total bytes of non-retired files in `$bucket`, or across the entire app when `$bucket` is null.
	 * When `$for_update` is true inside a MySQL transaction, performs a locking current read.
	 */
	public function usedBytes( ?string $bucket = null, bool $for_update = false ): int; // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Match sibling getMany() naming.

	/**
	 * Serialize quota-checked commits for this app across concurrent requests and buckets.
	 *
	 * @template T
	 * @param callable(): T $fn
	 * @return T
	 */
	public function withQuotaLock( callable $fn ): mixed; // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Match sibling getMany() and Connection::transaction() naming.

	/** Retain the immutable bytes and metadata for revision restores. */
	public function set_retired( int $id, bool $retired ): void;

	public function intact( array $row ): bool;

	/**
	 * For immutable downloads, verify the bytes before sending headers. A private HEAD checks availability and emits no body.
	 * @param array{size: int, sha256: string}|null $verify
	 */
	public function stream( string $rel, ?array $verify = null, bool $head = false ): string|\Closure;

	/** Absolute or root-relative URL of an API route ('/files/decks/1/download'). */
	public function apiUrl( string $route ): string; // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.

	/** `GET /_schema` `runtime.privateFiles`. */
	public function describe(): array;
}
