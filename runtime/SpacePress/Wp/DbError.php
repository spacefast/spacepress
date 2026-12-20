<?php

declare(strict_types=1);

namespace SpacePress\Wp;

/** A MySQL error from a statement SpacePress ran on the WordPress connection (errno = server error code). */
final class DbError extends \RuntimeException {

	/** Lock timeout, deadlock or lost connection. Recheck durable state before retrying. */
	public function is_transient(): bool {
		return in_array( $this->getCode(), array( 1205, 1213, 2006, 2013 ), true );
	}

	/** The key a duplicate-entry error (1062, "Duplicate entry 'x' for key '[table.]name'") names, or null. */
	public function duplicateKey(): ?string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Match the stores' camelCase API.
		return 1062 === $this->getCode() && preg_match( "/for key '(?:[^'.]*\\.)?([^']+)'/", $this->getMessage(), $m ) === 1 ? $m[1] : null;
	}

}
