/**
 * Overrides `document.visibilityState` for a test, starting at 'visible'.
 * Call `set` to change it and `restore` in `afterEach` to put the original
 * descriptor back (or remove the override so JSDOM's prototype value shows).
 */
export function mockVisibilityState() {
	const original = Object.getOwnPropertyDescriptor(
		document,
		'visibilityState'
	);
	const set = ( state: DocumentVisibilityState ) =>
		Object.defineProperty( document, 'visibilityState', {
			configurable: true,
			get: () => state,
		} );
	set( 'visible' );

	return {
		set,
		restore() {
			if ( original ) {
				Object.defineProperty( document, 'visibilityState', original );
			} else {
				Reflect.deleteProperty( document, 'visibilityState' );
			}
		},
	};
}
