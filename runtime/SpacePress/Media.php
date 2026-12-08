<?php

declare(strict_types=1);

namespace SpacePress;

interface Media {

	public function upload( string $tmpPath, string $filename, ?array $user, ?string $alt = null ): array; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.

	public function get( int $id ): ?array;

	public function getMany( array $ids ): array; // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.

	public function list( array $opts ): array;

	public function delete( int $id ): void;

	public function update( int $id, array $patch ): ?array;
}
