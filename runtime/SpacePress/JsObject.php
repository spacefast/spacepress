<?php
declare(strict_types=1);
namespace SpacePress;
final class JsObject {

	private bool $frozen = false;

	public bool $nullPrototype = false; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Preserve the existing PHP property name.
	public array $hidden = array();
	public array $symbols = array();

	public function __construct( public array $p = array(), public readonly ?JsClass $class = null, bool $nullPrototype = false ) { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.classFound, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP parameter name. Preserve the existing PHP variable name.
		$this->nullPrototype = $nullPrototype; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP property name. Preserve the existing PHP variable name.
	}

	public function freeze(): void {
		$this->frozen = true;
	}

	public function is_frozen(): bool {
		return $this->frozen;
	}

	public function require_writable(): void {
		if ( $this->frozen ) {
			throw new JsError( 'Cannot modify a frozen object', 'TypeError' );
		}
	}

	public function write_data( string $key, mixed $value ): mixed {
		$this->require_writable();
		$this->p[ $key ] = $value;
		return $value;
	}

	public function hasSymbol( JsSymbol $key ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return isset( $this->symbols[ spl_object_id( $key ) ] ); }

	public function getSymbol( JsSymbol $key ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$slot = $this->symbols[ spl_object_id( $key ) ] ?? null;
		return null === $slot ? JsUndefined::Value : $slot[1];
	}

	public function define_symbol( JsSymbol $key, mixed $value ): void {
		$this->require_writable();
		$this->symbols[ spl_object_id( $key ) ] = array( $key, $value, true, true, true );
	}

	public function setSymbol( JsSymbol $key, mixed $value ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$id = spl_object_id( $key );
		if ( isset( $this->symbols[ $id ] ) ) {
			$this->require_writable();
			if ( ! $this->symbols[ $id ][3] ) {
				throw new JsError( 'Cannot assign to read only property ' . $key->descriptiveString(), 'TypeError' ); }
			$this->symbols[ $id ][1] = $value;
		} else {
			$this->define_symbol( $key, $value );
		}
		return $value;
	}
}
