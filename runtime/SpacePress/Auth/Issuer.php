<?php

declare(strict_types=1);

namespace SpacePress\Auth;

interface Issuer {

	public function config( bool $guests ): array;

	public function guest(): array;

	public function signOut( array $user ): void; // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.

	public function verifiesEmail(): bool; // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
}
