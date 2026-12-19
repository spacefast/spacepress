<?php

declare(strict_types=1);

namespace SpacePress\Jobs;

use SpacePress\HttpError;
use SpacePress\Js;
use SpacePress\Schema;
use SpacePress\Wp\Jobs\ActionSchedulerQueue;

use function SpacePress\db;

/**
 * `jobs.<name>.enqueue(input, opts)` (§6.1): validated, then the job row and its Action Scheduler action
 * are written in the caller's transaction, on one connection, so they commit or roll back together.
 */
final class Jobs {

	public const MAX_KEY = 191;

	/**
	 * @param array{delay?: int|float, key?: string}|null $opts
	 * @return array{id: string}
	 */
	public static function enqueue( string $name, mixed $input, array|\SpacePress\JsObject|null $opts = null ): array {
		$opts  = null === $opts ? array() : \SpacePress\Seam::toPhp( $opts );
		$db    = db();
		$spec  = self::spec( $name );
		$ctx   = $db->hookCtx();
		$input = Schema::validateInput( $spec['input'] ?? array(), $input, '', $ctx['user'] );
		$delay = $opts['delay'] ?? 0;
		if ( ! is_int( $delay ) && ! is_float( $delay ) || ! is_finite( (float) $delay ) || $delay < 0 ) {
			throw HttpError::invalidInput( 'delay must be a non-negative number of seconds', '/delay' );
		}
		$key = $opts['key'] ?? null;
		if ( null !== $key && ( ! is_string( $key ) || '' === $key || mb_strlen( $key, 'UTF-8' ) > self::MAX_KEY ) ) {
			throw HttpError::invalidInput( 'key must be a string of 1 to ' . self::MAX_KEY . ' characters', '/key' );
		}

		return $db->transaction(
			static function () use ( $name, $input, $delay, $key, $spec ): array {
				$id      = \SpacePress\Crypto::randomUUID();
				$now     = Js::now();
				$json    = Js::jsonStringify( \SpacePress\Seam::toJs( $input, $spec['input'] ?? array() ) );
				$run_at  = Js::iso( $now + (int) round( $delay * 1000 ) );
				$created = Js::iso( $now );
				// The job row claims UNIQUE(job, dedupe) inside this transaction. A concurrent same-key insert
				// waits for it, then is ignored and returns this job; a rollback removes the row and its claim.
				$bytes = null === $key ? null : Storage::bytes( $key );
				Storage::run( 'INSERT IGNORE INTO {jobs} ("id", "job", "input", "key", "runAt", "createdAt", "dedupe", "state", "attempts") VALUES (?, ?, ?, ?, ?, ?, ?, \'pending\', 0)', array( $id, $name, $json, $bytes, $run_at, $created, $bytes ) );
				if ( Storage::changes() === 0 ) {
					return array( 'id' => self::holder( $name, (string) $key ) ?? throw new \RuntimeException( "job key '$key' is held by a job that vanished" ) );
				}
				// Action Scheduler writes through the same $wpdb connection: its action commits with this row.
				ActionSchedulerQueue::schedule( $id, $run_at );

				return array( 'id' => $id );
			}
		);
	}

	/**
	 * The queued (pending/running) job holding (job, key). Called only after an ignored insert, when
	 * the row exists: a shared record lock that reads the latest commit (not a stale snapshot).
	 */
	private static function holder( string $name, string $key ): ?string {
		$row = Storage::run( 'SELECT "id" FROM {jobs} WHERE "job" = ? AND "dedupe" = ? LOCK IN SHARE MODE', array( $name, Storage::bytes( $key ) ) )[0] ?? null;

		return null === $row ? null : (string) $row['id'];
	}

	/** App-defined jobs take precedence over the runtime's built-in jobs. */
	public static function spec( string $name ): array {
		return db()->schema()->jobs()[ $name ]
			?? match ( $name ) {
				Webhooks::JOB => Webhooks::spec(),
				\SpacePress\Mail::JOB => \SpacePress\Mail::spec(),
				\SpacePress\Sync\GitDispatch::JOB => \SpacePress\Sync\GitDispatch::spec(),
				\SpacePress\Search\Index::JOB => \SpacePress\Search\Index::jobSpec(),
				\SpacePress\Connectors::JOB => \SpacePress\Connectors::spec(),
				default => throw new \LogicException( "Unknown job '$name'" ),
			};
	}
}
