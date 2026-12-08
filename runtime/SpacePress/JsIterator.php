<?php
declare(strict_types=1);
namespace SpacePress;

final class JsIterator {

	private bool $started = false;

	public function __construct( private readonly \Generator $source, public readonly string $tag ) {}

	public function rest(): \Generator {
		while ( true ) {
			$step = $this->step();
			if ( null === $step ) {
				return; }
			yield $step[0];
		}
	}

	private function step(): ?array {
		if ( $this->started ) {
			$this->source->next();
		} else {
			$this->started = true; }
		return $this->source->valid() ? array( $this->source->current() ) : null;
	}

	public function next(): JsObject {
		$step = $this->step();
		return new JsObject(
			null === $step ? array(
				'value' => JsUndefined::Value,
				'done'  => true,
			) : array(
				'value' => $step[0],
				'done'  => false,
			)
		);
	}
}
