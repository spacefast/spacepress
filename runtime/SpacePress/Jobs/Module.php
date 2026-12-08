<?php

declare(strict_types=1);

namespace SpacePress\Jobs;

use SpacePress\Extensions;
use SpacePress\HttpError;
use SpacePress\Js;

final class Module {

	public const STATES = array( 'pending', 'running', 'done', 'failed', 'dead' );
	private const USAGE = 'Usage: jobs list [--state s] | jobs run <id> | jobs retry <id> | jobs cancel <id> | jobs maintain | jobs tick [--limit n] [--budget-ms ms]';

	public static function register(): void {
		Storage::register();
		Extensions::aroundOperation( Receipts::around( ... ) );
		Extensions::cli( 'jobs', self::cli( ... ) );
		\SpacePress\Abilities\Module::jobs( static fn ( string $job, array $input ): string => Jobs::enqueue( $job, $input )['id'] );
		Webhooks::register();
		if ( function_exists( 'add_action' ) ) {
			\SpacePress\Wp\Jobs\ActionSchedulerQueue::register();
		}
	}

	public static function cli( array $args, array $flags ): mixed {
		$usage = static fn () => new HttpError( 400, 'invalid_command', self::USAGE );
		$id    = static fn () => $args[1] ?? throw $usage();

		return match ( $args[0] ?? '' ) {
			'list' => self::list( isset( $flags['state'] ) ? (string) $flags['state'] : null ),
			'run' => self::afterCommit( static fn () => Runner::run( $id() ) ?? throw HttpError::notFound( "No runnable job {$id()}" ) ),
			'retry' => self::retry( $id() ),
			'cancel' => self::cancel( $id() ),
			'maintain' => self::afterCommit( Runner::maintain( ... ) ),
			'tick' => self::afterCommit(
				static fn (): array => Tick::run(
					isset( $flags['limit'] ) ? (int) $flags['limit'] : Tick::DEFAULT_LIMIT,
					isset( $flags['budget-ms'] ) ? (int) $flags['budget-ms'] : Tick::DEFAULT_BUDGET_MS,
				)
			),
			default => throw $usage(),
		};
	}

	private static function afterCommit( callable $fn ): \JsonSerializable { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Preserve the existing PHP method name. Preserve the existing PHP parameter name.
		$result = new class() implements \JsonSerializable {
			public mixed $value = null;

			public function jsonSerialize(): mixed {
				return $this->value;
			}
		};
		Extensions::afterCommit(
			static function () use ( $fn, $result ): void {
				$result->value = $fn();
			}
		);

		return $result;
	}

	public static function list( ?string $state ): array {
		if ( null !== $state && ! in_array( $state, self::STATES, true ) ) {
			throw HttpError::invalidInput( 'state must be one of ' . implode( ', ', self::STATES ), '/state' );
		}
		$rows = Storage::run(
			'SELECT "id", "job", "input", "key", "state", "attempts", "runAt", "lastError", "createdAt", "doneAt" FROM {jobs}'
			. ( null === $state ? '' : ' WHERE "state" = ?' ) . ' ORDER BY "createdAt", "id"',
			null === $state ? array() : array( $state )
		);

		return array_map(
			static fn ( array $r ): array => array(
				'input'    => Js::decodeJson( (string) $r['input'], 4096 ),
				'attempts' => (int) $r['attempts'],
			) + $r,
			$rows
		);
	}

	private static function retry( string $id ): array {
		$row = Storage::run( 'SELECT "key", "state" FROM {jobs} WHERE "id" = ?' . Storage::forUpdate(), array( $id ) )[0]
			?? throw HttpError::notFound( "No job $id" );
		if ( ! in_array( $row['state'], array( 'failed', 'dead' ), true ) ) {
			throw new HttpError( 409, 'not_retryable', "Job $id is {$row['state']}; only failed or dead jobs can be retried" );
		}
		$now = Js::iso( Js::now() );
		Storage::run( Storage::updateIgnore() . ' {jobs} SET "state" = \'pending\', "attempts" = 0, "runAt" = ?, "doneAt" = NULL, "lockedAt" = NULL, "dedupe" = "key" WHERE "id" = ?', array( $now, $id ) );
		if ( Storage::changes() === 0 ) {
			throw new HttpError( 409, 'key_in_use', "Another pending job holds key '{$row['key']}'; retry $id after it finishes" );
		}
		\SpacePress\Wp\Jobs\ActionSchedulerQueue::schedule( $id, $now );

		return array(
			'id'    => $id,
			'state' => 'pending',
		);
	}

	private static function cancel( string $id ): array {
		$row = Storage::run( 'SELECT "state" FROM {jobs} WHERE "id" = ?' . Storage::forUpdate(), array( $id ) )[0]
			?? throw HttpError::notFound( "No job $id" );
		if ( ! in_array( $row['state'], array( 'pending', 'failed' ), true ) ) {
			throw new HttpError( 409, 'not_cancellable', "Job $id is {$row['state']}; only pending or failed jobs can be cancelled" );
		}
		Storage::run( 'UPDATE {jobs} SET "state" = \'dead\', "dedupe" = NULL, "lastError" = \'cancelled\', "doneAt" = ? WHERE "id" = ?', array( Js::iso( Js::now() ), $id ) );

		return array(
			'id'    => $id,
			'state' => 'dead',
		);
	}
}
