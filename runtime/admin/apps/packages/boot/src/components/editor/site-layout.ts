// The real title and block list stay in Gutenberg's React tree. The layout is
// rebuilt in a shadow root on the canvas body and shows them through slots, so
// every wrapper keeps its own box and its selectors never reach its siblings.
// No app script, link, form or embed should run in the authenticated document.
const tags = new Set( (
	'header footer main nav aside article section div span p a ul ol li h1 h2 h3 h4 h5 h6 ' +
	'strong em small b i time figure figcaption picture img hr br address blockquote'
).split( ' ' ) );

// The site's wordmark can be a vector. Copy geometry only, never references,
// embedded HTML, animations, event attributes or external paint servers.
function logo( doc: Document, source: Element ) {
	const ns = 'http://www.w3.org/2000/svg';
	const svg = doc.createElementNS( ns, 'svg' );
	svg.setAttribute( 'aria-hidden', 'true' );
	for ( const key of [ 'viewBox', 'width', 'height', 'class' ] ) {
		const value = source.getAttribute( key );
		if ( value ) svg.setAttribute( key, value );
	}
	svg.setAttribute( 'fill', source.getAttribute( 'fill' ) === 'none' ? 'none' : 'currentColor' );
	for ( const child of source.children ) {
		if ( child.localName !== 'path' ) continue;
		const path = doc.createElementNS( ns, 'path' );
		path.setAttribute( 'd', child.getAttribute( 'd' ) ?? '' );
		if ( child.getAttribute( 'fill-rule' ) === 'evenodd' ) path.setAttribute( 'fill-rule', 'evenodd' );
		svg.append( path );
	}
	return svg;
}

export function localImage( src: unknown ) {
	if ( typeof src !== 'string' || ! src || ! URL.canParse( src, window.location.origin ) ) return null;
	const url = new URL( src, window.location.origin );
	return url.origin === window.location.origin && /^https?:$/.test( url.protocol ) ? url.href : null;
}

function copy( doc: Document, node: Node ): Node | null {
	if ( node.nodeType === Node.TEXT_NODE ) return doc.createTextNode( node.textContent ?? '' );
	if ( node.nodeType !== Node.ELEMENT_NODE ) return null;
	const source = node as Element;
	const tag = source.localName;
	if ( tag === 'svg' ) return logo( doc, source );
	if ( ! tags.has( tag ) ) return null;
	const element = doc.createElement( tag );
	element.className = source.getAttribute( 'class' ) ?? '';
	if ( tag === 'img' ) {
		const src = localImage( source.getAttribute( 'src' ) );
		if ( ! src && ! source.hasAttribute( 'data-sp-image-field' ) ) return null;
		if ( src ) element.setAttribute( 'src', src );
		else element.hidden = true;
		for ( const key of [ 'alt', 'width', 'height' ] ) {
			const value = source.getAttribute( key );
			if ( value ) element.setAttribute( key, value );
		}
	}
	if ( tag === 'h1' && source.hasAttribute( 'data-sp-title' ) ) element.dataset.spTitle = '';
	const field = source.getAttribute( 'data-sp-image-field' );
	if ( field && ( tag === 'img' || ( tag === 'div' && source.hasAttribute( 'hidden' ) ) ) ) {
		element.dataset.spImageField = field;
		if ( tag === 'div' ) element.hidden = true;
	}
	for ( const child of Array.from( source.childNodes ) ) {
		const clone = copy( doc, child );
		if ( clone ) element.append( clone );
	}
	return element;
}

export type ImageFields = Record< string, 'media' | 'group' >;

export type ImageSlot = {
	kind: 'media' | 'group';
	target: HTMLElement;
	field: string;
	original: { src: string | null; alt: string; className: string };
};

type LayoutImages = { fields: ImageFields; mount: ( slots: ImageSlot[] ) => void };

const HOOKS = /^(?:class|dir|lang|data-(?!sp-|wp-|block$|type$|title$)[a-z0-9-]+)$/;

/** Attributes a site's selectors can name on a wrapper. Never IDs, inline styles or handlers. */
function hooks( source: Element ) {
	return Array.from( source.attributes ).filter( ( { name } ) => HOOKS.test( name ) );
}

// A site styles its article through the wrappers (`.prose img`). Slotted nodes
// have no wrapper ancestor in their own tree, so Gutenberg's element answers to
// the same selectors. RESET keeps the wrappers' boxes from applying twice.
// Gutenberg rewrites class attributes as selection and focus change.
function answerTo( element: HTMLElement, wrappers: Element[], reset = true ) {
	const classes = new Set< string >();
	const data = new Map< string, string >();
	for ( const wrapper of wrappers ) {
		for ( const { name, value } of hooks( wrapper ) ) {
			if ( name === 'class' ) wrapper.classList.forEach( ( token ) => classes.add( token ) );
			else if ( name.startsWith( 'data-' ) && ! element.hasAttribute( name ) ) data.set( name, value );
		}
	}
	const added = Array.from( classes ).filter( ( token ) => ! element.classList.contains( token ) );
	function restore() {
		for ( const token of added ) {
			if ( ! element.classList.contains( token ) ) element.classList.add( token );
		}
	}
	restore();
	data.forEach( ( value, name ) => element.setAttribute( name, value ) );
	if ( reset ) element.dataset.spSlotted = '';
	const observer = new MutationObserver( restore );
	observer.observe( element, { attributeFilter: [ 'class' ] } );
	return () => {
		observer.disconnect();
		element.classList.remove( ...added );
		data.forEach( ( _value, name ) => element.removeAttribute( name ) );
		delete element.dataset.spSlotted;
	};
}

function ancestors( node: Element, root: Element ) {
	const found: Element[] = [];
	for ( let part = node.parentElement; part && part !== root; part = part.parentElement ) found.unshift( part );
	return found;
}

/** Runs `mount` on each element Gutenberg renders for `selector`, also after it remounts. */
function follow( body: HTMLElement, selector: string, mount: ( element: HTMLElement ) => () => void ) {
	let current: HTMLElement | null = null;
	let unmount: ( () => void ) | undefined;
	function place() {
		if ( current?.isConnected ) return;
		const next = body.querySelector< HTMLElement >( selector );
		if ( ! next ) return;
		unmount?.();
		current = next;
		unmount = mount( next );
	}
	const observer = new MutationObserver( place );
	observer.observe( body, { childList: true, subtree: true } );
	place();
	return () => {
		observer.disconnect();
		unmount?.();
	};
}

/** The layout as inert elements, with the page's position replaced by a slot. */
function buildLayout( doc: Document, html: string, component: boolean ) {
	const template = doc.createElement( 'template' );
	template.innerHTML = html;
	const slots = template.content.querySelectorAll( '[data-sp-page-slot]' );
	if ( slots.length !== 1 ) return;
	// The site's `body.spacepress-app` rules apply to this element as they do in public.
	const root = doc.createElement( 'body' );
	root.className = 'spacepress-app';
	const page = doc.createElement( 'slot' );
	const wrappers = new Set< Node >();
	for ( let part = slots[ 0 ].parentElement; part; part = part.parentElement ) wrappers.add( part );
	function fill( source: ParentNode, target: HTMLElement ) {
		for ( const node of Array.from( source.childNodes ) ) {
			if ( node === slots[ 0 ] ) {
				target.append( page );
			} else if ( wrappers.has( node ) ) {
				const wrapper = node as Element;
				const clone = doc.createElement( tags.has( wrapper.localName ) ? wrapper.localName : 'div' );
				for ( const { name, value } of hooks( wrapper ) ) clone.setAttribute( name, value );
				target.append( clone );
				fill( wrapper, clone );
			} else if ( ! component ) {
				// The inserter preview needs the wrappers, without the page chrome.
				const clone = copy( doc, node );
				if ( clone ) target.append( clone );
			}
		}
	}
	fill( template.content, root );
	return { root, page };
}

function mountSiteLayout( body: HTMLElement, shadow: ShadowRoot, html: string, component: boolean, images?: LayoutImages ) {
	const doc = body.ownerDocument;
	const layout = buildLayout( doc, html, component );
	if ( ! layout ) return;
	const { root, page } = layout;
	const live: Element[] = [ page ];

	const markers = root.querySelectorAll< HTMLElement >( 'h1[data-sp-title]' );
	const marker = markers.length === 1 ? markers[ 0 ] : null;
	const around = marker ? ancestors( marker, root ) : [];
	if ( marker ) {
		const slot = doc.createElement( 'slot' );
		slot.name = 'sp-title';
		marker.replaceWith( slot );
		live.push( slot );
	}

	// Only project controls into the sanitized layout. Markers in author-written
	// block HTML are never inspected.
	const slots: ImageSlot[] = [];
	if ( images ) {
		for ( const node of root.querySelectorAll< HTMLElement >( '[data-sp-image-field]' ) ) {
			const field = node.dataset.spImageField;
			if ( ! field || ! Object.hasOwn( images.fields, field ) ) continue;
			const target = doc.createElement( 'span' );
			target.style.display = 'contents';
			node.replaceWith( target );
			slots.push( { target, field, kind: images.fields[ field ], original: {
				src: node.getAttribute( 'src' ), alt: node.getAttribute( 'alt' ) ?? '', className: node.className,
			} } );
			live.push( target );
		}
	}

	// Inertness reaches slotted nodes, so mark what surrounds them, never a wrapper.
	const active = new Set< Element >( [ root ] );
	for ( const node of live ) {
		active.add( node );
		for ( const part of ancestors( node, root ) ) active.add( part );
	}
	for ( const parent of active ) {
		if ( live.includes( parent ) ) continue;
		if ( parent.contains( page ) ) ( parent as HTMLElement ).dataset.spWrapper = '';
		for ( const child of Array.from( parent.children ) ) {
			if ( ! active.has( child ) ) child.setAttribute( 'inert', '' );
			if ( ! child.contains( page ) ) child.setAttribute( 'data-sp-layout', '' );
		}
	}

	const plain = shadow.querySelector( 'slot' );
	plain?.replaceWith( root );
	const wrappers = ancestors( page, root );
	const undo = [ follow( body, '.is-root-container', ( list ) => answerTo( list, wrappers ) ) ];
	if ( marker ) {
		undo.push( follow( body, '.editor-visual-editor__post-title-wrapper', ( title ) => {
			title.slot = 'sp-title';
			const release = answerTo( title, around );
			return () => { release(); title.removeAttribute( 'slot' ); };
		} ) );
		undo.push( follow( body, '.editor-visual-editor__post-title-wrapper > h1', ( title ) => answerTo( title, [ marker ], false ) ) );
	} else {
		// Without a marker the title sits above the blocks, inside the same wrappers.
		undo.push( follow( body, '.editor-visual-editor__post-title-wrapper', ( title ) => answerTo( title, wrappers ) ) );
	}
	if ( images ) images.mount( slots );
	return () => {
		undo.forEach( ( release ) => release() );
		root.replaceWith( doc.createElement( 'slot' ) );
	};
}

/** A page without a background of its own is drawn on the browser's canvas, not on the admin. */
function paintBackdrop( body: HTMLElement ) {
	const doc = body.ownerDocument;
	const view = doc.defaultView;
	const clear = ( element: Element ) => {
		const style = view?.getComputedStyle( element );
		return ! style || ( /^(?:transparent|rgba\(0, 0, 0, 0\))?$/.test( style.backgroundColor ) && [ '', 'none' ].includes( style.backgroundImage ) );
	};
	const html = doc.documentElement;
	if ( ! clear( html ) || ! clear( body ) ) return;
	html.style.backgroundColor = 'Canvas';
	return () => { html.style.backgroundColor = ''; };
}

// Everything the wrappers already draw in the shadow tree. `all` leaves custom
// properties and direction alone, and inherited values come through the slot.
// It has no specificity, so the editor's own `!important` rules can hide a part.
const RESET = `
	body.editor-styles-wrapper.spacepress-app {
		display: block !important; max-width: none !important; min-width: 0 !important; width: auto !important;
		margin: 0 !important; padding: 0 !important; border: 0 !important;
	}
	:where([data-sp-slotted]) {
		all: unset !important; display: flow-root !important; position: relative !important;
		flex: 1 1 auto !important; min-width: 0 !important;
	}
`;

export function mountCanvasStyles( body: HTMLElement, layout: string | null | undefined, styles: string[], component = false, images?: LayoutImages ) {
	const canvas = attachCanvasStyles( body, styles );
	canvas?.render( layout, component, images );
	return canvas?.dispose;
}

// Saving a draft refreshes the layout in the same iframe. Keep its loaded
// stylesheets in place while replacing the byline, image controls and chrome.
export function attachCanvasStyles( body: HTMLElement, styles: string[] ) {
	const doc = body.ownerDocument;
	// App CSS can style the document canvas, never wp-admin itself.
	if ( doc === document ) return;
	// A bare header can be taller than the viewport when Gutenberg autofocuses
	// the new title. Project it only once its styles have loaded or failed.
	let unmount: ( () => void ) | undefined;
	const shadow = body.shadowRoot ?? body.attachShadow( { mode: 'open' } );
	shadow.replaceChildren( doc.createElement( 'slot' ) );
	let pending = styles.length * 2;
	let project: ( () => void ) | undefined;
	function render( layout: string | null | undefined, component = false, images?: LayoutImages ) {
		project = () => {
			unmount?.();
			const release = layout ? mountSiteLayout( body, shadow, layout, component, images ) : undefined;
			const unpaint = paintBackdrop( body );
			unmount = () => { unpaint?.(); release?.(); };
		};
		if ( ! pending ) project();
	}
	function settled() {
		if ( --pending === 0 ) project?.();
	}
	const chrome = doc.createElement( 'style' );
	chrome.textContent = `
		body { margin: 0; min-height: 100vh }
		:host([data-sp-focus]) [data-sp-layout] { display: none !important }
		:host([data-sp-focus="deck"]) [data-sp-wrapper] { display: contents !important }
		[data-sp-layout] button[data-sp-image] {
			display: block; position: relative; width: 100%; color: inherit; background: none;
			padding: 0; border: 0; cursor: pointer; font: inherit;
		}
		[data-sp-layout] button[data-sp-image="replace"] { height: 100% }
		[data-sp-layout] button[data-sp-image="add"] { border: 1px dashed currentColor; padding: 1rem }
		[data-sp-layout] button[data-sp-image]:is(:focus-visible, :hover) {
			outline: 2px solid var(--wp-admin-theme-color, currentColor); outline-offset: -3px;
		}
	`;
	const canvas = doc.createElement( 'style' );
	canvas.textContent = RESET + `
		.is-root-container > :is(.sp-inline-block, .sp-react-island-block) { max-width: none }
		.is-root-container:not(.is-preview-mode) :is(.sp-inline-preview, .sp-react-island-canvas) [data-sp-edit] { cursor: text }
		.is-root-container:not(.is-preview-mode) :is(.sp-inline-preview, .sp-react-island-canvas) [data-sp-edit]:is(:focus-visible, :hover) {
			outline: 2px solid AccentColor;
			outline-offset: 3px;
			border-radius: 3px;
		}
		.is-root-container [data-sp-revealed] {
			outline: 2px solid AccentColor;
			outline-offset: 4px;
			border-radius: 3px;
		}
	`;
	doc.head.append( canvas );
	// The document's copy styles the blocks and loads fonts. The shadow's styles the layout.
	const sheets = [ doc.head, shadow ].flatMap( ( root ) => styles.map( ( href ) => {
		const link = doc.createElement( 'link' );
		link.rel = 'stylesheet';
		link.href = href;
		link.onload = link.onerror = settled;
		root.append( link );
		return link;
	} ) );
	shadow.append( chrome );
	const marked = ! body.classList.contains( 'spacepress-app' );
	if ( marked ) body.classList.add( 'spacepress-app' );
	function dispose() {
		unmount?.();
		canvas.remove();
		chrome.remove();
		if ( marked ) body.classList.remove( 'spacepress-app' );
		for ( const link of sheets ) {
			link.onload = link.onerror = null;
			link.remove();
		}
	}
	function matches( next: HTMLElement, urls: string[] ) {
		return next === body && urls.length === styles.length && urls.every( ( url, i ) => url === styles[ i ] );
	}
	return { matches, render, dispose };
}

// Revisions and BlockPreview mount their own canvases without a contentRef.
// Gutenberg's React portal creates the body after the iframe loads.
export function onCanvasLoad( root: HTMLElement, selector: string, apply: ( body: HTMLElement ) => ( () => void ) | undefined ) {
	let dispose: ( () => void ) | undefined;
	function attach() {
		const doc = root.querySelector< HTMLIFrameElement >( selector )?.contentDocument;
		dispose?.();
		dispose = undefined;
		if ( ! doc ) return;
		const observer = new MutationObserver( mount );
		function mount() {
			const body = doc?.querySelector< HTMLElement >( 'body.editor-styles-wrapper' );
			if ( ! body ) return;
			observer.disconnect();
			dispose = apply( body );
		}
		dispose = () => observer.disconnect();
		observer.observe( doc, { childList: true, subtree: true } );
		mount();
	}
	function loaded( event: Event ) {
		if ( event.target instanceof HTMLIFrameElement && event.target.matches( selector ) ) attach();
	}
	root.addEventListener( 'load', loaded, true );
	attach();
	return () => {
		root.removeEventListener( 'load', loaded, true );
		dispose?.();
	};
}
