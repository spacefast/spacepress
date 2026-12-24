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
		nav button { font: inherit; border: 0; cursor: pointer }
		nav span { color: #ffffffb8 }
		nav [data-edit] { background: #fff; color: #1e1e1e }
		dialog { width: 100%; height: 100%; max-height: none; max-width: none; padding: 0; border: none; margin: 0 }
		dialog button { position: absolute; inset: auto auto 18px 18px; padding: 8px 14px; border: 0;
			background: #1e1e1e; color: #fff; font: 500 14px/1.5 system-ui, sans-serif; border-radius: 8px; cursor: pointer }
		iframe { display: block; width: 100%; height: 100%; border: none }
		dialog p { position: absolute; inset: 0 0 96px; margin: auto; width: fit-content; height: fit-content;
			box-sizing: border-box; max-width: calc(100% - 32px); padding: 12px 20px; border-radius: 12px; background: #1e1e1e; color: #fff;
			display: grid; justify-items: center; gap: 12px; font: 500 16px/1.5 system-ui, sans-serif; text-align: center }
		dialog p button { position: static; background: #fff; color: #1e1e1e }
		dialog p.beside { inset: auto auto 18px 140px; margin: 0; padding: 0; background: none }
		dialog p.beside button { background: #1e1e1e; color: #fff }
	`;
	const nav = document.createElement( 'nav' );
	nav.setAttribute( 'aria-label', 'SpacePress development' );
	root.append( style, nav );
	document.body.append( host );

	function openEditor( url ) {
		const dialog = document.createElement( 'dialog' );
		const frame = document.createElement( 'iframe' );
		dialog.setAttribute( 'aria-label', 'Edit page' );
		frame.title = 'Edit page';
		// Keep an exit if login expires, the editor fails, or a link opens a different screen.
		const back = document.createElement( 'button' );
		back.textContent = 'Back to page';
		back.onclick = close;
		let observer;
		frame.onload = () => {
			observer?.disconnect();
			loaded = true;
			back.hidden = false;
			const doc = frame.contentDocument;
			if ( ! doc ) return;
			const update = () => { back.hidden = Boolean( doc.querySelector( '[data-sp-page-exit]' ) ); };
			observer = new MutationObserver( update );
			observer.observe( doc, { childList: true, subtree: true, attributeFilter: [ 'data-sp-page-exit' ] } );
			update();
		};
		url.searchParams.set( 'embed', '1' );
		// The frame is blank until the editor has loaded, and stays blank when one of its files is lost.
		const status = document.createElement( 'p' );
		status.setAttribute( 'role', 'status' );
		let opening;
		let loaded = false;
		// The editor's page is blank until it has started, apart from headings for screen readers. An error
		// can also print below the empty editor, out of view.
		function blank( doc ) {
			if ( ! doc.body || doc.readyState === 'loading' ) return true;
			const texts = doc.createTreeWalker( doc.body, NodeFilter.SHOW_TEXT );
			const range = doc.createRange();
			while ( texts.nextNode() ) {
				const { offsetWidth, offsetHeight } = texts.currentNode.parentElement;
				if ( ! texts.currentNode.data.trim() || offsetWidth <= 1 || offsetHeight <= 1 ) continue;
				range.selectNodeContents( texts.currentNode );
				const { top, bottom } = range.getBoundingClientRect();
				if ( bottom > 0 && top < frame.clientHeight ) return false;
			}
			return true;
		}
		function offer( ...text ) {
			const again = document.createElement( 'button' );
			again.textContent = 'Try again';
			again.onclick = () => {
				open();
				// The button that had the focus is gone.
				frame.focus();
			};
			status.replaceChildren( ...text, again );
		}
		function open() {
			const started = Date.now();
			loaded = false;
			status.className = '';
			status.replaceChildren( 'Opening the editor…' );
			dialog.append( status );
			frame.src = url.href;
			clearInterval( opening );
			opening = setInterval( () => {
				const doc = frame.contentDocument;
				if ( ! status.isConnected ) {
					clearInterval( opening );
				} else if ( ! doc && loaded ) {
					// A request that failed or another site's page. They look the same from here, so cover neither.
					// A sign-in on another site can still return to the editor.
					if ( ! status.className ) {
						status.className = 'beside';
						offer();
					}
				} else if ( doc && ! blank( doc ) ) {
					clearInterval( opening );
					status.remove();
				} else if ( Date.now() - started > 20000 && ! status.querySelector( 'button' ) ) {
					offer( 'The editor is taking longer than usual to open.' );
				}
			}, 200 );
		}
		let dirty = false;
		function close() {
			if ( dirty && ! window.confirm( 'Leave without saving your changes?' ) ) return;
			observer?.disconnect();
			clearInterval( opening );
			window.removeEventListener( 'message', receive );
			dialog.close();
			dialog.remove();
			// A presentation can use pushState for a slide that has no server
			// route. Reload the document we edited and restore its active slide.
			const back = new URL( url.searchParams.get( 'return' ) || '/', location.origin );
			const slide = document.querySelector( '.slide.is-active[data-slug]' );
			if ( slide && back.origin === location.origin && back.pathname !== location.pathname ) {
				back.hash = slide.dataset.slug;
				location.replace( back.href );
			} else {
				location.reload();
			}
		}
		function receive( event ) {
			if ( event.source !== frame.contentWindow || event.origin !== location.origin ) return;
			if ( event.data?.type === 'spacepress:dirty' ) dirty = event.data.dirty === true;
			if ( event.data?.type === 'spacepress:close-editor' ) close();
		}
		window.addEventListener( 'message', receive );
		dialog.oncancel = ( event ) => {
			event.preventDefault();
			close();
		};
		dialog.append( frame, back );
		root.append( dialog );
		dialog.showModal();
		open();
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
					const result = await fetch( links.launch, {
						method: 'POST',
						signal: request.signal,
						headers: { 'Content-Type': 'application/json', 'X-WP-Nonce': links.nonce },
						body: JSON.stringify( { path: links.path } ),
					} );
					if ( result.status === 409 ) {
						button.textContent = ( await result.json() ).message;
						return;
					}
					if ( ! result.ok ) throw new Error();
					const edit = new URL( ( await result.json() ).edit, location.href );
					if ( edit.origin !== location.origin ) throw new Error();
					if ( path !== location.pathname || ! button.isConnected ) return;
					edit.searchParams.set( 'return', path + location.search );
					edit.searchParams.set( 'inplace', '1' );
					openEditor( edit );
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
		a.onclick = ( event ) => {
			if ( event.metaKey || event.ctrlKey || event.altKey || event.shiftKey ) return;
			event.preventDefault();
			const content = document.querySelector( '.wp-block-post-content' ) ?? document.getElementById( 'main-deck' );
			const blocks = Array.from( content?.children ?? [] );
			const active = blocks.findIndex( ( block ) => block.matches( '.slide.is-active' ) );
			const index = active >= 0 ? active : blocks.findIndex( ( block ) => {
				const rect = block.getBoundingClientRect();
				return rect.bottom > 0 && rect.top < innerHeight;
			} );
			edit.searchParams.set( 'inplace', '1' );
			if ( index >= 0 ) edit.searchParams.set( 'block', String( index ) );
			openEditor( edit );
		};
	}
	// A dev site may be rebuilding. A failed lookup simply leaves the toolbar empty.
	const update = () => refresh().catch( () => {} );
	document.addEventListener( 'sp:navigated', update );
	window.addEventListener( 'popstate', update );
	update();
} )();
