// The local site and the editor share an origin. Only the editor loads WordPress
// assets or writes content. Production uses the host's authenticated launch.
( () => {
	if ( window.self !== window.top || document.querySelector( 'sp-dev-bar' ) ) return;
	const host = document.createElement( 'sp-dev-bar' );
	const root = host.attachShadow( { mode: 'open' } );
	const style = document.createElement( 'style' );
	style.textContent = `
		:host { all: initial; position: fixed; inset: auto auto 18px 18px; z-index: 2147483647 }
		nav { display: flex; padding: 4px; background: #1e1e1e; color: #fff; border: 1px solid #ffffff36;
			border-radius: 12px; box-shadow: 0 2px 12px #0003; font: 500 14px/1.5 system-ui, sans-serif }
		nav:empty { display: none }
		a, nav button, nav span { color: inherit; text-decoration: none; padding: 6px 12px; border-radius: 8px }
		a:hover, a:focus-visible, nav button:hover, nav button:focus-visible { background: #ffffff30 }
		nav button { font: inherit; border: 0; cursor: pointer; background: transparent }
		nav button:disabled { opacity: 0.45; cursor: default }
		nav span { color: #ffffffb8 }
		nav [data-edit], nav [data-save] { background: #fff; color: #1e1e1e }
		nav [data-save]:hover:not(:disabled) { background: #ececec }
		dialog { width: 100%; height: 100%; max-height: none; max-width: none; padding: 0; border: none; margin: 0 }
		dialog[data-sp-warming] { display: block; position: fixed; inset: 0; width: 100vw; height: 100vh;
			opacity: 0; pointer-events: none; z-index: -1 }
		dialog button { position: absolute; inset: auto auto 18px 18px; padding: 8px 14px; border: 0;
			background: #1e1e1e; color: #fff; font: 500 14px/1.5 system-ui, sans-serif; border-radius: 8px; cursor: pointer }
		iframe { display: block; width: 100%; height: 100%; border: none }
	`;
	const nav = document.createElement( 'nav' );
	nav.setAttribute( 'aria-label', 'SpacePress development' );
	root.append( style, nav );
	document.body.append( host );

	let instantModulePromise = null;
	function loadInstantModule( scriptUrl ) {
		if ( ! scriptUrl ) return Promise.resolve( null );
		try {
			const resolved = new URL( scriptUrl, location.href );
			if ( resolved.origin !== location.origin ) return Promise.resolve( null );
			instantModulePromise ??= import( resolved.href ).catch( () => {
				instantModulePromise = null;
				return null;
			} );
			return instantModulePromise;
		} catch {
			return Promise.resolve( null );
		}
	}

	function openEditor( url, returnTo, instantData, instantMod ) {
		const dialog = document.createElement( 'dialog' );
		const frame = document.createElement( 'iframe' );
		dialog.setAttribute( 'aria-label', 'Edit page' );
		frame.title = 'Edit page';
		// Keep an exit if login expires, the editor fails, or a link opens a different screen.
		const back = document.createElement( 'button' );
		back.textContent = 'Back to page';
		back.onclick = close;
		let observer;
		let dirty = false;
		let handedOver = false;
		let editorReady = false;
		let tailKeys = '';
		let captureTail = null;
		let frameTimer = 0;

		const instant = instantMod?.startInstantSurface ? instantMod.startInstantSurface( root, nav, instantData ) : null;

		function revealFrame() {
			if ( handedOver ) return;
			handedOver = true;
			if ( captureTail ) {
				window.removeEventListener( 'keydown', captureTail, true );
				captureTail = null;
			}
			instant?.cleanup();
			if ( dialog.hasAttribute( 'data-sp-warming' ) ) {
				dialog.removeAttribute( 'data-sp-warming' );
			}
			if ( ! dialog.open ) dialog.showModal();
			frame.focus();
			if ( tailKeys && frame.contentWindow ) {
				frame.contentWindow.postMessage( { type: 'spacepress:handover-tail', text: tailKeys }, location.origin );
				tailKeys = '';
			}
		}

		function performHandover() {
			if ( handedOver || ! editorReady || ! instant ) return;
			if ( instant.isComposing ) return;
			const payload = instant.snapshotHandover();
			if ( payload.steps.length ) dirty = true;
			// Capture printable characters during the brief (<16ms) handover frame.
			captureTail = ( event ) => {
				if ( ! event.ctrlKey && ! event.metaKey && ! event.altKey && event.key.length === 1 ) {
					event.preventDefault();
					tailKeys += event.key;
				}
			};
			window.addEventListener( 'keydown', captureTail, true );
			frame.contentWindow?.postMessage( { type: 'spacepress:handover', ...payload }, location.origin );
		}

		instant?.setCallbacks( {
			onReadyToHandover: performHandover,
			onDirtyChange: ( next ) => { dirty = next; },
			onSaveRequest: () => { if ( editorReady ) performHandover(); },
			onCloseRequest: close,
		} );

		frame.onload = () => {
			if ( ! frame.getAttribute( 'src' ) ) return;
			observer?.disconnect();
			back.hidden = false;
			const doc = frame.contentDocument;
			if ( ! doc ) {
				revealFrame();
				return;
			}
			// If login expired or the frame navigated outside the admin app, reveal immediately.
			if ( ! doc.getElementById( 'spacepress-admin-app' ) ) {
				revealFrame();
				return;
			}
			const update = () => { back.hidden = Boolean( doc.querySelector( '[data-sp-page-exit]' ) ); };
			observer = new MutationObserver( update );
			observer.observe( doc, { childList: true, subtree: true, attributeFilter: [ 'data-sp-page-exit' ] } );
			update();
		};
		url.searchParams.set( 'embed', '1' );

		function close() {
			if ( dirty && ! window.confirm( 'Leave without saving your changes?' ) ) return;
			if ( frameTimer ) {
				clearTimeout( frameTimer );
				frameTimer = 0;
			}
			observer?.disconnect();
			if ( captureTail ) {
				window.removeEventListener( 'keydown', captureTail, true );
				captureTail = null;
			}
			instant?.cleanup();
			window.removeEventListener( 'message', receive );
			if ( dialog.open ) dialog.close();
			dialog.remove();
			// A presentation can use pushState for a slide that has no server
			// route. Reload the document we edited and restore its active slide.
			const backUrl = new URL( returnTo || url.searchParams.get( 'return' ) || '/', location.origin );
			const slide = document.querySelector( '.slide.is-active[data-slug]' );
			if ( slide && backUrl.origin === location.origin && backUrl.pathname !== location.pathname ) {
				backUrl.hash = slide.dataset.slug;
				location.replace( backUrl.href );
			} else {
				location.reload();
			}
		}
		function receive( event ) {
			if ( event.source !== frame.contentWindow || event.origin !== location.origin ) return;
			if ( event.data?.type === 'spacepress:dirty' ) dirty = event.data.dirty === true;
			if ( event.data?.type === 'spacepress:close-editor' ) close();
			if ( event.data?.type === 'spacepress:editor-ready' ) {
				editorReady = true;
				if ( instant && ! handedOver ) performHandover();
				else revealFrame();
			}
			if ( event.data?.type === 'spacepress:handover-done' ) {
				revealFrame();
			}
		}
		window.addEventListener( 'message', receive );
		dialog.oncancel = ( event ) => {
			event.preventDefault();
			close();
		};
		dialog.append( frame, back );
		if ( instant ) {
			dialog.setAttribute( 'data-sp-warming', '' );
			root.append( dialog );
			// Yield one paint + brief input window before starting the same-origin iframe
			// so warm-cache Gutenberg script parsing does not starve the user's first keystroke.
			requestAnimationFrame( () => {
				frameTimer = setTimeout( () => {
					frameTimer = 0;
					if ( frame.isConnected ) frame.src = url.href;
				}, 60 );
			} );
		} else {
			frame.src = url.href;
			root.append( dialog );
			dialog.showModal();
		}
	}

	function link( label, href ) {
		const a = document.createElement( 'a' );
		a.textContent = label;
		a.href = href;
		nav.append( a );
		return a;
	}

	let request;
	async function refresh() {
		request?.abort();
		request = new AbortController();
		const path = location.pathname;
		const url = new URL( window.spDevBarUrl, location.href );
		url.searchParams.set( 'path', path );
		nav.replaceChildren();
		const response = await fetch( url, { signal: request.signal, cache: 'no-store' } );
		if ( ! response.ok ) return;
		const links = await response.json();
		if ( path !== location.pathname ) return;
		if ( links.login ) link( 'Sign in to edit', links.login );
		if ( links.admin ) link( 'SpacePress', links.admin );
		if ( links.note ) {
			const note = document.createElement( 'span' );
			note.textContent = links.note;
			nav.append( note );
		}
		if ( links.launch ) {
			const button = document.createElement( 'button' );
			button.textContent = 'Edit';
			button.dataset.edit = '';
			nav.append( button );
			button.onclick = async () => {
				button.disabled = true;
				try {
					const [ result, instantMod ] = await Promise.all( [
						fetch( links.launch, {
							method: 'POST',
							signal: request.signal,
							headers: { 'Content-Type': 'application/json', 'X-WP-Nonce': links.nonce },
							body: JSON.stringify( { path: links.path, instant: '1' } ),
						} ),
						loadInstantModule( links.instantScript ),
					] );
					if ( result.status === 409 ) {
						button.textContent = ( await result.json() ).message;
						return;
					}
					if ( ! result.ok ) throw new Error();
					const payload = await result.json();
					const edit = new URL( payload.edit, location.href );
					if ( edit.origin !== location.origin ) throw new Error();
					if ( path !== location.pathname || ! button.isConnected ) return;
					const target = payload.embedEdit ? new URL( payload.embedEdit, location.href ) : edit;
					if ( target.origin !== location.origin ) throw new Error();
					const ret = path + location.search;
					if ( payload.embedEdit ) {
						const p = new URL( target.searchParams.get( 'p' ) || '/', location.origin );
						p.searchParams.set( 'return', ret );
						p.searchParams.set( 'inplace', '1' );
						target.searchParams.set( 'p', p.pathname + p.search );
					} else {
						target.searchParams.set( 'return', ret );
						target.searchParams.set( 'inplace', '1' );
					}
					openEditor( target, ret, payload.instant || null, instantMod );
				} catch {
					button.textContent = 'Retry editing';
				} finally {
					button.disabled = false;
				}
			};
			return;
		}
		if ( ! links.edit ) return;
		const edit = new URL( links.edit, location.href );
		edit.searchParams.set( 'return', path + location.search );
		const a = link( 'Edit', edit.href );
		a.dataset.edit = '';
		if ( ! links.inplace || edit.origin !== location.origin ) return;
		a.onclick = async ( event ) => {
			if ( event.metaKey || event.ctrlKey || event.altKey || event.shiftKey ) return;
			event.preventDefault();
			const content = document.querySelector( '.wp-block-post-content' ) ?? document.getElementById( 'main-deck' );
			const blocks = Array.from( content?.children ?? [] );
			const active = blocks.findIndex( ( block ) => block.matches( '.slide.is-active' ) );
			const index = active >= 0 ? active : blocks.findIndex( ( block ) => {
				const rect = block.getBoundingClientRect();
				return rect.bottom > 0 && rect.top < innerHeight;
			} );
			const ret = path + location.search;
			const target = links.embedEdit ? new URL( links.embedEdit, location.href ) : new URL( edit.href );
			if ( links.embedEdit && target.origin === location.origin ) {
				const p = new URL( target.searchParams.get( 'p' ) || '/', location.origin );
				p.searchParams.set( 'return', ret );
				p.searchParams.set( 'inplace', '1' );
				if ( index >= 0 ) p.searchParams.set( 'block', String( index ) );
				target.searchParams.set( 'p', p.pathname + p.search );
			} else {
				target.searchParams.set( 'inplace', '1' );
				if ( index >= 0 ) target.searchParams.set( 'block', String( index ) );
			}
			const instantMod = await loadInstantModule( links.instantScript );
			openEditor( target, ret, null, instantMod );
		};
	}
	// A dev site may be rebuilding. A failed lookup simply leaves the toolbar empty.
	const update = () => refresh().catch( () => {} );
	document.addEventListener( 'sp:navigated', update );
	window.addEventListener( 'popstate', update );
	update();
} )();
