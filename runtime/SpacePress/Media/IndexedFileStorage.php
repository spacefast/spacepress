<?php

declare(strict_types=1);

namespace SpacePress\Media;

/**
 * Optional extension of {@see FileStorage} for hierarchical key lookups, prefix listings,
 * and serialized bucket/space byte quota accounting. Kept separate from {@see FileStorage}
 * so existing custom or test storage implementations retain source compatibility.
 */
interface IndexedFileStorage extends FileStorage {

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
}
