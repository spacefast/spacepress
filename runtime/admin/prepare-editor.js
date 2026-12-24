// Loads a page's editor in a hidden frame before anyone asks for it, so Edit only has to show it.
// The dev bar imports this for people who can edit the page, never for visitors. The frame only
// reads until it is shown (sp_admin_print_prepared_guard()), and is shown only while the server
// still gives the state it was loaded from.

/** How long an answer about the page's state may be used. Every editor's copy is at least this old. */
const FRESH = 2000;

/**
 * @param {{lookup: string, nonce: string}} links   The dev bar's answer for this page.
 * @param {ShadowRoot}                      root    Where the frame's dialog goes. A frame that moves loads again.
 * @param {HTMLElement}                     control The Edit button.
 * @param {AbortSignal}                     signal  Aborts when the visitor goes to another page.
 * @return {() => Promise<{dialog: HTMLDialogElement, frame: HTMLIFrameElement} | null>} Hands over the frame, once.
 */
export function prepareEditor( { links, root, control, signal } ) {
	const back = location.pathname + location.search;
	let loading, prepared, checked;

	function lookup() {
		return fetch( links.lookup, {
			cache: 'no-store',
			headers: { 'X-WP-Nonce': links.nonce },
			signal: AbortSignal.any( [ signal, AbortSignal.timeout( 5000 ) ] ),
		} ).then( ( response ) => response.ok ? response.json() : null ).catch( () => null );
	}

	function check() {
		if ( ! checked || Date.now() - checked.at > FRESH ) checked = { at: Date.now(), answer: lookup() };
		return checked.answer;
	}

	async function load() {
		const found = await check();
		const url = found && new URL( found.edit, location.href );
		if ( ! url || signal.aborted || url.origin !== location.origin ) return;
		for ( const [ name, value ] of Object.entries( { return: back, inplace: '1', embed: '1', prepare: '1' } ) ) url.searchParams.set( name, value );
		const dialog = document.createElement( 'dialog' );
		const frame = document.createElement( 'iframe' );
		// The editor measures itself, so it has its full size but cannot be seen, focused or clicked.
		dialog.inert = true;
		dialog.style.cssText = 'display: block; visibility: hidden; position: fixed; inset: 0; pointer-events: none';
		frame.src = url.href;
		dialog.append( frame );
		root.append( dialog );
		prepared = { dialog, frame, state: found.state, at: Date.now() };
	}
	const start = () => ( loading ??= load() );

	/** Whether the frame has the editor, or can still get it. */
	function works( { frame, at } ) {
		const doc = frame.contentDocument;
		if ( ! doc ) return false;
		if ( doc.URL === 'about:blank' || doc.readyState === 'loading' ) return Date.now() - at < 20000;
		const app = doc.getElementById( 'spacepress-admin-app' );
		if ( ! app ) return false;
		return Boolean( app.querySelector( 'button' ) ) || ( ! frame.contentWindow.spPreparedLost && Date.now() - at < 20000 );
	}

	function discard() {
		prepared?.dialog.remove();
		prepared = undefined;
	}
	signal.addEventListener( 'abort', discard );

	// Someone who reaches for Edit is about to need the answer.
	const reach = () => {
		void start();
		void check();
	};
	control.addEventListener( 'pointerenter', reach );
	control.addEventListener( 'focus', reach );

	// Never in a background tab, before the page itself is ready, or on a connection that has to be spared.
	const { saveData, effectiveType = '4g' } = navigator.connection ?? {};
	if ( ! saveData && effectiveType === '4g' ) {
		const idle = () => {
			if ( document.visibilityState !== 'visible' ) return document.addEventListener( 'visibilitychange', idle, { once: true, signal } );
			if ( window.requestIdleCallback ) requestIdleCallback( start, { timeout: 2000 } );
			else setTimeout( start, 200 );
		};
		if ( document.readyState === 'complete' ) idle();
		else window.addEventListener( 'load', idle, { once: true, signal } );
	}

	return async () => {
		control.removeEventListener( 'pointerenter', reach );
		control.removeEventListener( 'focus', reach );
		// Too late to start one now.
		loading ??= Promise.resolve();
		const found = prepared && back === location.pathname + location.search ? await check() : null;
		if ( ! found || ! prepared || found.state !== prepared.state || ! works( prepared ) ) {
			// Also when it is still on its way.
			void loading.then( discard );
			discard();
			return null;
		}
		const { dialog, frame } = prepared;
		signal.removeEventListener( 'abort', discard );
		prepared = undefined;
		dialog.inert = false;
		dialog.removeAttribute( 'style' );
		return { dialog, frame };
	};
}
