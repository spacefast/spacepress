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

	// Inline mark decoder matching runtime/SpacePress/Content/client/inline.js for instant TSX editing.
	const MARK_START = '\u2063';
	const MARK_TEXT = '\u2062';
	const MARK_END = '\u2064';
	const MARK_DIGITS = [ '\u200B', '\u200C', '\u200D', '\u2060' ];
	const MARK_RE = new RegExp( MARK_START + '([' + MARK_DIGITS.join( '' ) + ']*)(' + MARK_TEXT + ')?', 'g' );
	const STRAY_RE = new RegExp( MARK_START + '[' + MARK_DIGITS.join( '' ) + ']*' + MARK_TEXT + '?|' + MARK_END, 'g' );

	function decodeMarkPath( digits ) {
		const bytes = [];
		for ( let i = 0; i + 4 <= digits.length; i += 4 ) {
			let b = 0;
			for ( let j = 0; j < 4; j++ ) b = ( b << 2 ) | MARK_DIGITS.indexOf( digits[ i + j ] );
			bytes.push( b );
		}
		return new TextDecoder().decode( new Uint8Array( bytes ) );
	}

	function parseMarks( value ) {
		const marks = [];
		let clean = '';
		let at = 0;
		MARK_RE.lastIndex = 0;
		for ( let m; ( m = MARK_RE.exec( value ) ); ) {
			clean += value.slice( at, m.index );
			const path = decodeMarkPath( m[ 1 ] );
			if ( m[ 2 ] ) {
				const end = value.indexOf( MARK_END, MARK_RE.lastIndex );
				const raw = value.slice( MARK_RE.lastIndex, end === -1 ? undefined : end );
				const text = raw.replace( STRAY_RE, '' );
				marks.push( { path, text, start: clean.length, end: clean.length + text.length, whole: end !== -1 && text === raw } );
				clean += text;
				at = end === -1 ? value.length : end + 1;
			} else {
				marks.push( { path, url: true } );
				at = value[ MARK_RE.lastIndex ] === MARK_END ? MARK_RE.lastIndex + 1 : MARK_RE.lastIndex;
			}
			MARK_RE.lastIndex = at;
		}
		return { marks, clean: clean + value.slice( at ).replace( STRAY_RE, '' ) };
	}

	function getPathValue( obj, path ) {
		let cur = obj;
		for ( const seg of path.split( '.' ) ) {
			if ( cur == null || typeof cur !== 'object' ) return undefined;
			cur = cur[ seg ];
		}
		return cur;
	}

	function getSelectionOffsets( el ) {
		const sel = document.getSelection();
		if ( ! sel || ! sel.rangeCount ) {
			const len = el.textContent.length;
			return { selectionStart: len, selectionEnd: len };
		}
		const range = sel.getRangeAt( 0 );
		if ( ! el.contains( range.startContainer ) ) {
			const len = el.textContent.length;
			return { selectionStart: len, selectionEnd: len };
		}
		const beforeStart = document.createRange();
		beforeStart.selectNodeContents( el );
		beforeStart.setEnd( range.startContainer, range.startOffset );
		const beforeEnd = document.createRange();
		beforeEnd.selectNodeContents( el );
		beforeEnd.setEnd( range.endContainer, range.endOffset );
		return { selectionStart: beforeStart.toString().length, selectionEnd: beforeEnd.toString().length };
	}

	function startInstantSurface( instantData ) {
		const entries = new Map(); // key -> { kind, el, blockIndex?, path?, record?, before, current }
		let swappedRoot = null;

		if ( instantData && typeof instantData.html === 'string' && instantData.html.trim() ) {
			const template = document.createElement( 'template' );
			template.innerHTML = instantData.html;
			// Defense in depth: strip any script elements or inline handlers from marked preview HTML.
			for ( const s of template.content.querySelectorAll( 'script' ) ) s.remove();
			for ( const el of template.content.querySelectorAll( '*' ) ) {
				for ( const attr of Array.from( el.attributes ) ) {
					if ( /^on/i.test( attr.name ) ) el.removeAttribute( attr.name );
				}
			}
			const fields = instantData.fields || {};
			const values = instantData.values || {};
			const annotate = ( container ) => {
				const walk = ( node ) => {
					for ( const child of Array.from( node.childNodes ) ) {
						if ( child.nodeType === 3 ) {
							const { marks, clean } = parseMarks( child.nodeValue );
							if ( ! marks.length ) {
								if ( clean !== child.nodeValue ) child.nodeValue = clean;
								continue;
							}
							const parent = child.parentNode;
							const texts = marks.filter( ( m ) => {
								if ( m.url || ! m.whole ) return false;
								const stored = getPathValue( values, m.path );
								return stored !== undefined && String( stored ) === m.text;
							} );
							if ( ! texts.length ) {
								child.nodeValue = clean;
								continue;
							}
							if ( texts.length === 1 && parent.childNodes.length === 1 && parent !== container && clean.trim() === texts[ 0 ].text.trim() ) {
								child.nodeValue = clean;
								parent.setAttribute( 'data-sp-edit', texts[ 0 ].path );
							} else {
								const frag = document.createDocumentFragment();
								let at = 0;
								for ( const m of texts ) {
									frag.appendChild( document.createTextNode( clean.slice( at, m.start ) ) );
									const piece = document.createElement( 'sp-text' );
									piece.setAttribute( 'data-sp-edit', m.path );
									piece.textContent = m.text;
									frag.appendChild( piece );
									at = m.end;
								}
								frag.appendChild( document.createTextNode( clean.slice( at ) ) );
								parent.replaceChild( frag, child );
							}
						} else if ( child.nodeType === 1 ) {
							for ( const attr of Array.from( child.attributes ) ) {
								if ( attr.value.includes( MARK_START ) || attr.value.includes( MARK_END ) ) {
									child.setAttribute( attr.name, parseMarks( attr.value ).clean );
								}
							}
							walk( child );
						}
					}
				};
				walk( container );
			};
			annotate( template.content );
			const first = template.content.firstElementChild;
			if ( first ) {
				const liveRoot = ( first.id ? document.getElementById( first.id ) : null )
					|| document.querySelector( first.localName );
				if ( liveRoot && liveRoot.parentNode && template.content.querySelector( '[data-sp-edit]' ) ) {
					swappedRoot = { original: liveRoot, replacement: first, parent: liveRoot.parentNode };
					liveRoot.parentNode.replaceChild( first, liveRoot );
					for ( const target of first.querySelectorAll( '[data-sp-edit]' ) ) {
						const path = target.getAttribute( 'data-sp-edit' );
						const top = path.split( '.' )[ 0 ];
						const meta = fields[ top ] || {};
						if ( meta.shared ) target.setAttribute( 'data-sp-shared', '' );
						target.setAttribute( 'data-sp-instant-edit', '' );
						target.setAttribute( 'tabindex', '0' );
						target.setAttribute( 'role', 'textbox' );
						if ( meta.label ) target.setAttribute( 'aria-label', meta.label );
						target.setAttribute( 'contenteditable', 'plaintext-only' );
						if ( target.contentEditable !== 'plaintext-only' ) target.setAttribute( 'contenteditable', 'true' );
						const key = 'tsx:' + path;
						entries.set( key, {
							key,
							kind: 'tsx-field',
							el: target,
							path,
							record: typeof meta.record === 'number' ? meta.record : null,
							before: target.textContent,
							current: target.textContent,
						} );
					}
				}
			}
		} else {
			const content = document.querySelector( '.wp-block-post-content' );
			if ( content ) {
				const blocks = Array.from( content.children );
				const plainTags = new Set( [ 'P', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'PRE' ] );
				blocks.forEach( ( block, index ) => {
					if ( ! plainTags.has( block.tagName ) || block.children.length > 0 ) return;
					block.setAttribute( 'data-sp-instant-edit', '' );
					block.setAttribute( 'data-sp-instant-block', String( index ) );
					block.setAttribute( 'tabindex', '0' );
					block.setAttribute( 'role', 'textbox' );
					block.setAttribute( 'contenteditable', 'plaintext-only' );
					if ( block.contentEditable !== 'plaintext-only' ) block.setAttribute( 'contenteditable', 'true' );
					const key = 'block:' + index;
					entries.set( key, {
						key,
						kind: 'core-text',
						el: block,
						blockIndex: index,
						before: block.textContent,
						current: block.textContent,
					} );
				} );
			}
		}

		if ( ! entries.size ) return null;

		const pageStyle = document.createElement( 'style' );
		pageStyle.id = 'sp-instant-edit-style';
		pageStyle.textContent = `
			[data-sp-instant-edit] { cursor: text; outline: 1px dashed color-mix(in srgb, currentColor 35%, rgb(128 128 128 / 0.8)); outline-offset: 3px; border-radius: 3px }
			[data-sp-instant-edit]:is(:focus, :hover) { outline: 2px solid AccentColor; outline-offset: 3px }
			[data-sp-instant-edit][data-sp-shared] { outline-color: color-mix(in srgb, #7a00df 75%, currentColor) }
			[data-sp-instant-edit][data-sp-shared]:is(:focus, :hover) { outline-color: #7a00df }
		`;
		document.head.append( pageStyle );

		const history = [];
		let historyIndex = 0;
		let isComposing = false;
		let activeEntry = null;
		let pendingSave = false;
		let onReadyToHandover = null;
		let onDirtyChange = null;
		let onSaveRequest = null;
		let onCloseRequest = null;

		const bar = document.createElement( 'nav' );
		bar.setAttribute( 'aria-label', 'Quick edit' );
		bar.dataset.spInstantBar = '';
		const backBtn = document.createElement( 'button' );
		backBtn.textContent = 'Back to page';
		backBtn.onclick = () => onCloseRequest?.();
		const undoBtn = document.createElement( 'button' );
		undoBtn.textContent = 'Undo';
		undoBtn.disabled = true;
		const redoBtn = document.createElement( 'button' );
		redoBtn.textContent = 'Redo';
		redoBtn.disabled = true;
		const saveBtn = document.createElement( 'button' );
		saveBtn.textContent = 'Save';
		saveBtn.dataset.save = '';
		saveBtn.disabled = true;
		const statusSpan = document.createElement( 'span' );
		statusSpan.textContent = 'Loading full editor…';
		bar.append( backBtn, undoBtn, redoBtn, saveBtn, statusSpan );
		nav.hidden = true;
		root.append( bar );

		function isDirty() {
			for ( const entry of entries.values() ) {
				if ( entry.current !== entry.before ) return true;
			}
			return false;
		}

		function syncBar() {
			const dirty = isDirty();
			undoBtn.disabled = historyIndex <= 0;
			redoBtn.disabled = historyIndex >= history.length;
			saveBtn.disabled = pendingSave || ! dirty;
			saveBtn.textContent = pendingSave ? 'Saving…' : 'Save';
			onDirtyChange?.( dirty );
		}

		function applyUndo() {
			if ( historyIndex <= 0 ) return;
			const step = history[ --historyIndex ];
			const entry = entries.get( step.key );
			if ( entry ) {
				entry.current = step.from;
				entry.el.textContent = step.from;
			}
			syncBar();
		}

		function applyRedo() {
			if ( historyIndex >= history.length ) return;
			const step = history[ historyIndex++ ];
			const entry = entries.get( step.key );
			if ( entry ) {
				entry.current = step.to;
				entry.el.textContent = step.to;
			}
			syncBar();
		}

		undoBtn.onclick = applyUndo;
		redoBtn.onclick = applyRedo;
		saveBtn.onclick = () => {
			if ( ! isDirty() ) return;
			pendingSave = true;
			syncBar();
			onSaveRequest?.();
		};

		const listeners = [];
		const listen = ( target, type, fn, opts ) => {
			target.addEventListener( type, fn, opts );
			listeners.push( () => target.removeEventListener( type, fn, opts ) );
		};

		for ( const entry of entries.values() ) {
			const el = entry.el;
			listen( el, 'focus', () => { activeEntry = entry; } );
			listen( el, 'compositionstart', () => { isComposing = true; } );
			listen( el, 'compositionend', () => {
				isComposing = false;
				onReadyToHandover?.();
			} );
			listen( el, 'input', () => {
				const next = el.textContent;
				if ( next === entry.current ) return;
				const prev = entry.current;
				entry.current = next;
				const now = Date.now();
				const last = historyIndex > 0 ? history[ historyIndex - 1 ] : null;
				if ( last && last.key === entry.key && now - last.ts < 600 && historyIndex === history.length ) {
					last.to = next;
					last.ts = now;
				} else {
					history.length = historyIndex;
					history.push( {
						key: entry.key,
						kind: entry.kind,
						blockIndex: entry.blockIndex,
						path: entry.path,
						record: entry.record,
						from: prev,
						to: next,
						ts: now,
					} );
					historyIndex = history.length;
				}
				syncBar();
			} );
			listen( el, 'keydown', ( event ) => {
				if ( ! event.isComposing && ( event.metaKey || event.ctrlKey ) ) {
					const k = event.key.toLowerCase();
					if ( k === 'z' ) {
						event.preventDefault();
						if ( event.shiftKey ) applyRedo();
						else applyUndo();
					} else if ( k === 'y' ) {
						event.preventDefault();
						applyRedo();
					} else if ( k === 's' ) {
						event.preventDefault();
						if ( isDirty() && ! pendingSave ) {
							pendingSave = true;
							syncBar();
							onSaveRequest?.();
						}
					}
				} else if ( ! event.isComposing && entry.kind === 'tsx-field' && event.key === 'Enter' ) {
					event.preventDefault();
					el.blur();
				}
			} );
		}

		// Prevent navigation clicks inside instant TSX links while editing.
		if ( swappedRoot ) {
			listen( swappedRoot.replacement, 'click', ( event ) => {
				if ( event.target.closest?.( 'a[href], button[type="submit"]' ) ) event.preventDefault();
			}, true );
		}

		let cleaned = false;
		function cleanup() {
			if ( cleaned ) return;
			cleaned = true;
			for ( const off of listeners ) off();
			pageStyle.remove();
			bar.remove();
			nav.hidden = false;
			if ( swappedRoot ) {
				if ( swappedRoot.replacement.parentNode === swappedRoot.parent ) {
					swappedRoot.parent.replaceChild( swappedRoot.original, swappedRoot.replacement );
				}
			} else {
				for ( const entry of entries.values() ) {
					entry.el.removeAttribute( 'contenteditable' );
					entry.el.removeAttribute( 'data-sp-instant-edit' );
					entry.el.removeAttribute( 'data-sp-instant-block' );
					entry.el.removeAttribute( 'tabindex' );
					entry.el.removeAttribute( 'role' );
					entry.el.textContent = entry.before;
				}
			}
		}

		function snapshotHandover() {
			const steps = history.slice( 0, historyIndex ).map( ( s ) =>
				s.kind === 'core-text'
					? { kind: 'core-text', blockIndex: s.blockIndex, from: s.from, to: s.to }
					: { kind: 'tsx-field', path: s.path, record: s.record, from: s.from, to: s.to }
			);
			let active = null;
			if ( activeEntry && document.activeElement === activeEntry.el ) {
				const { selectionStart, selectionEnd } = getSelectionOffsets( activeEntry.el );
				active = activeEntry.kind === 'core-text'
					? { kind: 'core-text', blockIndex: activeEntry.blockIndex, selectionStart, selectionEnd }
					: { kind: 'tsx-field', path: activeEntry.path, selectionStart, selectionEnd };
			}
			return {
				steps,
				active,
				scrollY: window.scrollY,
				pendingSave,
			};
		}

		return {
			get isComposing() { return isComposing; },
			get dirty() { return isDirty(); },
			setCallbacks( cbs ) {
				onReadyToHandover = cbs.onReadyToHandover;
				onDirtyChange = cbs.onDirtyChange;
				onSaveRequest = cbs.onSaveRequest;
				onCloseRequest = cbs.onCloseRequest;
			},
			snapshotHandover,
			cleanup,
		};
	}

	function openEditor( url, returnTo, instantData ) {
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

		const instant = startInstantSurface( instantData );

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
		frame.src = url.href;

		function close() {
			if ( dirty && ! window.confirm( 'Leave without saving your changes?' ) ) return;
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
		root.append( dialog );
		if ( instant ) {
			dialog.setAttribute( 'data-sp-warming', '' );
		} else {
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
					const result = await fetch( links.launch, {
						method: 'POST',
						signal: request.signal,
						headers: { 'Content-Type': 'application/json', 'X-WP-Nonce': links.nonce },
						body: JSON.stringify( { path: links.path, instant: '1' } ),
					} );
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
					openEditor( target, ret, payload.instant || null );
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
			openEditor( target, ret, null );
		};
	}
	// A dev site may be rebuilding. A failed lookup simply leaves the toolbar empty.
	const update = () => refresh().catch( () => {} );
	document.addEventListener( 'sp:navigated', update );
	window.addEventListener( 'popstate', update );
	update();
} )();
