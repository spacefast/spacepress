<?php

declare(strict_types=1);

namespace SpacePress\Wp\Legacy;

/** @internal Unwinds a dry run's transaction (Module, Spacefast), carrying out its report. */
final class DryRun extends \RuntimeException {

	public function __construct( public readonly array $report ) {
		parent::__construct( 'rollback dry run' );
	}
}
