// Lazy-loaded live-DOM instant editing surface while the real Gutenberg editor warms offscreen.
// Never persists changes directly; replays every edit step, caret offset, scroll position, and
// Save request into Gutenberg's real WordPress stores via `instant-handover.ts`.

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

export function startInstantSurface( root, nav, instantData ) {
	const entries = new Map();
	let swappedRoot = null;

	if ( instantData && typeof instantData.html === 'string' && instantData.html.trim() ) {
		const template = document.createElement( 'template' );
		template.innerHTML = instantData.html;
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
