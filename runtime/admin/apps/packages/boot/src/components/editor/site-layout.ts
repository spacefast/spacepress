// The layout is rebuilt in the canvas as inert elements, and Gutenberg's title and
// block list are moved to their places inside it, so the site's styles see the same
// tree as in public. React still owns both: see adopt().
// No app script, link, form or embed should run in the authenticated document.
const tags = new Set( (
	'header footer main nav aside article section div span p a ul ol li h1 h2 h3 h4 h5 h6 ' +
	'strong em small b i time figure figcaption picture img hr br address blockquote'
).split( ' ' ) );

// Paint in the text colour, or none: a source's own paint can point at another server.
function paint( source: Element, target: Element ) {
	for ( const key of [ 'fill', 'stroke' ] ) {
		const value = source.getAttribute( key );
		if ( value ) target.setAttribute( key, value === 'none' ? 'none' : 'currentColor' );
	}
	for ( const key of [ 'stroke-width', 'stroke-linecap', 'stroke-linejoin' ] ) {
		const value = source.getAttribute( key );
		if ( value ) target.setAttribute( key, value );
	}
}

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
	svg.setAttribute( 'fill', 'currentColor' );
	paint( source, svg );
	for ( const child of source.children ) {
		if ( child.localName !== 'path' ) continue;
		const path = doc.createElementNS( ns, 'path' );
		path.setAttribute( 'd', child.getAttribute( 'd' ) ?? '' );
		if ( child.getAttribute( 'fill-rule' ) === 'evenodd' ) path.setAttribute( 'fill-rule', 'evenodd' );
		paint( child, path );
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

// Gutenberg's own element stands between a wrapper and what the site puts directly
// inside it (`.prose > p`), so it answers to that wrapper's selectors as well. NESTED
// keeps the wrapper's box from applying twice. Gutenberg rewrites class attributes
// as selection and focus change.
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
	if ( reset ) element.dataset.spNested = '';
	const observer = new MutationObserver( restore );
	observer.observe( element, { attributeFilter: [ 'class' ] } );
	return () => {
		observer.disconnect();
		element.classList.remove( ...added );
		data.forEach( ( _value, name ) => element.removeAttribute( name ) );
		delete element.dataset.spNested;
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
		// Gutenberg can detach the whole canvas while its elements are still in the body.
		if ( current && body.contains( current ) ) return;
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

type Mover = ParentNode & { moveBefore?: ( node: Node, before: Node | null ) => void };

// moveBefore() keeps focus and embeds, but not the caret.
function move( node: HTMLElement, parent: Mover, before: Node | null ) {
	const doc = node.ownerDocument;
	const focused = node.contains( doc.activeElement ) ? doc.activeElement as HTMLElement : null;
	const selection = doc.getSelection();
	const { anchorNode, anchorOffset = 0, focusNode, focusOffset = 0 } = selection ?? {};
	if ( parent.moveBefore && node.isConnected && parent.isConnected ) parent.moveBefore( node, before );
	else parent.insertBefore( node, before );
	// The canvas can keep an active element while the user types elsewhere in the admin.
	if ( focused && doc.hasFocus() && doc.activeElement !== focused ) focused.focus( { preventScroll: true } );
	if ( anchorNode && focusNode && node.contains( anchorNode ) && node.contains( focusNode ) ) {
		selection?.setBaseAndExtent( anchorNode, anchorOffset, focusNode, focusOffset );
	}
}

/**
 * Lets React keep mutating `body` as if the moved elements were still its children: it
 * removes them from there, and inserts new siblings before them. `origins` holds the
 * comment left at each element's old position.
 */
function adopt( body: HTMLElement, origins: Map< Node, Comment > ) {
	const { removeChild, insertBefore } = body;
	body.removeChild = function < T extends Node >( child: T ) {
		const parent = child.parentNode;
		return ( parent && parent !== this && origins.has( child ) ? parent.removeChild( child ) : removeChild.call( this, child ) ) as T;
	};
	body.insertBefore = function < T extends Node >( node: T, before: Node | null ) {
		return insertBefore.call( this, node, before && origins.get( before ) || before ) as T;
	};
	return () => {
		// Uncover the prototype's own methods.
		Reflect.deleteProperty( body, 'removeChild' );
		Reflect.deleteProperty( body, 'insertBefore' );
	};
}

function buildLayout( doc: Document, html: string, component: boolean ) {
	const template = doc.createElement( 'template' );
	template.innerHTML = html;
	const slots = template.content.querySelectorAll( '[data-sp-page-slot]' );
	if ( slots.length !== 1 ) return;
	const root = doc.createElement( 'div' );
	root.dataset.spLayout = '';
	// The site's own `body` rules lay out its children, as they do in public.
	root.style.display = 'contents';
	// Holds the blocks, and takes what the site gives a wrapper's children, such as a grid column.
	const page = doc.createElement( 'div' );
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

function mountSiteLayout( body: HTMLElement, html: string, component: boolean, images?: LayoutImages ) {
	const doc = body.ownerDocument;
	const layout = buildLayout( doc, html, component );
	if ( ! layout ) return;
	const { root, page } = layout;
	const live: Element[] = [ page ];

	const markers = root.querySelectorAll< HTMLElement >( 'h1[data-sp-title]' );
	const marker = markers.length === 1 ? markers[ 0 ] : null;
	const heading = doc.createElement( 'div' );
	heading.hidden = true;
	if ( marker ) marker.replaceWith( heading );
	else page.before( heading );
	live.push( heading );
	const around = ancestors( heading, root );
	const wrappers = ancestors( page, root );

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
	const active = new Set< Element >( [ root ] );
	for ( const node of live ) {
		active.add( node );
		for ( const part of ancestors( node, root ) ) active.add( part );
	}
	for ( const parent of active ) {
		if ( live.includes( parent ) ) continue;
		for ( const child of Array.from( parent.children ) ) {
			if ( ! active.has( child ) ) child.setAttribute( 'inert', '' );
			// Focus hides the parts.
			if ( child !== page ) child.setAttribute( child.contains( page ) ? 'data-sp-wrapper' : 'data-sp-part', '' );
		}
	}
	body.prepend( root );
	const origins = new Map< Node, Comment >();
	const release = adopt( body, origins );

	// Each element takes its place, and leaves for its old position when the layout goes.
	function nest( selector: string, place: HTMLElement, parts: Element[] ) {
		return follow( body, selector, ( element ) => {
			const origin = doc.createComment( '' );
			element.before( origin );
			origins.set( element, origin );
			if ( place === page ) move( element, page, null );
			else move( element, place.parentNode as Mover, place );
			const forget = answerTo( element, parts.slice( -1 ) );
			return () => {
				forget();
				origins.delete( element );
				if ( body.contains( element ) ) move( element, body, origin );
				origin.remove();
			};
		} );
	}
	const undo = [
		nest( '.is-root-container', page, wrappers ),
		nest( '.editor-visual-editor__post-title-wrapper', heading, around ),
	];
	if ( marker ) {
		undo.push( follow( body, '.editor-visual-editor__post-title-wrapper > h1', ( title ) => answerTo( title, [ marker ], false ) ) );
	}
	if ( images ) images.mount( slots );
	return () => {
		undo.forEach( ( leave ) => leave() );
		release();
		root.remove();
	};
}

// `:where` adds no specificity, so the editor's own `!important` rules still hide or
// resize a part. Inherited values come from the wrapper.
const NESTED = `
	:where([data-sp-nested]) { all: unset !important; display: block !important; position: relative !important; pointer-events: auto !important }
	:where(.editor-visual-editor__post-title-wrapper[data-sp-nested]) { display: contents !important }
	:where([data-sp-nested])::before, :where([data-sp-nested])::after { content: none !important }
	/* A click beside the blocks is a click on the canvas. A reveal effect has no script here to end it. */
	[data-sp-wrapper] { pointer-events: none; opacity: 1 !important; visibility: visible !important }
	[data-sp-layout] button[data-sp-image] { pointer-events: auto }
	body[data-sp-focus] [data-sp-part] { display: none !important }
	body[data-sp-focus="deck"] [data-sp-wrapper] {
		display: block !important; width: 100% !important; max-width: none !important;
		margin: 0 !important; padding: 0 !important; border: 0 !important;
	}
`;

// The iframe shows the admin through a page that sets no background, so text can
// vanish into it. Give the page the browser's own, as in a tab.
function paintBackdrop( doc: Document ) {
	const { documentElement: html, body, defaultView: view } = doc;
	const clear = ( element: Element ) => {
		const style = view?.getComputedStyle( element );
		return ! style || ( /^(?:transparent|rgba\(0, 0, 0, 0\))?$/.test( style.backgroundColor ) && [ '', 'none' ].includes( style.backgroundImage ) );
	};
	if ( clear( html ) && clear( body ) ) html.style.backgroundColor = 'Canvas';
	return () => { html.style.backgroundColor = ''; };
}

// For a theme without theme.json, WordPress adds wp-admin's own `common` and `forms` sheets to the
// canvas, and a reset that needs them. No visitor gets them, and their unlayered rules (`.hidden`,
// `p`, `ul`) beat every rule a site keeps in a cascade layer, as Tailwind does.
const ADMIN_SHEETS = [ 'common', 'forms', 'wp-reset-editor-styles', 'wp-editor-classic-layout-styles' ]
	.flatMap( ( handle ) => [ `#${ handle }-css`, `#${ handle }-rtl-css` ] ).join();

/** Turns wp-admin's sheets off while the canvas has the site's own. */
function withoutAdminStyles( doc: Document ) {
	const off: CSSStyleSheet[] = [];
	for ( const { sheet } of doc.querySelectorAll< HTMLLinkElement >( ADMIN_SHEETS ) ) {
		if ( ! sheet || sheet.disabled ) continue;
		sheet.disabled = true;
		off.push( sheet );
	}
	return () => {
		for ( const sheet of off ) sheet.disabled = false;
	};
}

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
	let pending = styles.length;
	let project: ( () => void ) | undefined;
	function render( layout: string | null | undefined, component = false, images?: LayoutImages ) {
		project = () => {
			unmount?.();
			const release = layout ? mountSiteLayout( body, layout, component, images ) : undefined;
			const unpaint = paintBackdrop( doc );
			unmount = () => { unpaint(); release?.(); };
		};
		update();
	}
	// Moving a field during IME input would commit its characters twice.
	let composing = false;
	function update() {
		if ( pending || composing ) return;
		project?.();
		project = undefined;
	}
	function settled() {
		pending--;
		update();
	}
	function compose( event: Event ) {
		composing = event.type === 'compositionstart';
		// Let Gutenberg store the text first.
		if ( ! composing ) setTimeout( update );
	}
	doc.addEventListener( 'compositionstart', compose );
	doc.addEventListener( 'compositionend', compose );
	const canvas = doc.createElement( 'style' );
	canvas.textContent = NESTED + `
		[data-sp-layout] button[data-sp-image] {
			display: block; position: relative; width: 100%; color: inherit; background: none;
			padding: 0; border: 0; cursor: pointer; font: inherit;
		}
		[data-sp-layout] button[data-sp-image="replace"] { height: 100% }
		[data-sp-layout] button[data-sp-image="add"] { border: 1px dashed currentColor; padding: 1rem }
		[data-sp-layout] button[data-sp-image]:is(:focus-visible, :hover) {
			outline: 2px solid var(--wp-admin-theme-color, currentColor); outline-offset: -3px;
		}
		.is-root-container > :is(.sp-inline-block, .sp-react-island-block) { max-width: none }
		/* Gutenberg breaks long words in every block. The site decides that for its components. */
		.is-root-container :is(.sp-inline-block, .sp-react-island-block) { overflow-wrap: inherit }
		.is-root-container:not(.is-preview-mode) :is(.sp-inline-preview, .sp-react-island-canvas) [data-sp-edit] { cursor: text }
		.is-root-container:not(.is-preview-mode) :is(.sp-inline-preview, .sp-react-island-canvas) [data-sp-edit]:is(:focus-visible, :hover) {
			outline: 2px solid AccentColor;
			outline-offset: 3px;
			border-radius: 3px;
		}
		/* An outline takes no room, so marked text stays where visitors see it. */
		body[data-sp-mark-fields] .is-root-container :is(.sp-inline-preview, .sp-react-island-canvas) :is([data-sp-edit], [data-sp-edit-media]):not(:focus-visible, :hover) {
			outline: 1px dashed color-mix(in srgb, currentColor 45%, transparent);
			outline-offset: 3px;
		}
		/* The pieces of one sentence sit side by side, where wider marks would cross. */
		body[data-sp-mark-fields] .is-root-container :is(.sp-inline-preview, .sp-react-island-canvas) :is(span, a, b, strong, em, i, code)[data-sp-edit]:not(:focus-visible, :hover) {
			outline-offset: 0;
		}
		.is-root-container [data-sp-revealed] {
			outline: 2px solid AccentColor;
			outline-offset: 4px;
			border-radius: 3px;
		}
	`;
	// Gutenberg's iframe paints its body white outside any layer. Uncover what a site's layers say.
	if ( styles.length > 0 ) canvas.textContent += ':where(body) { margin: revert-layer; background-color: revert-layer }';
	doc.head.append( canvas );
	let restoreAdminStyles: ( () => void ) | undefined;
	const sheets = styles.map( ( href ) => {
		const link = doc.createElement( 'link' );
		link.rel = 'stylesheet';
		link.href = href;
		link.onload = () => {
			// Only once a site sheet is in: if none loads, the canvas keeps the theme's.
			restoreAdminStyles ??= withoutAdminStyles( doc );
			settled();
		};
		link.onerror = settled;
		doc.head.append( link );
		return link;
	} );
	const marked = styles.length > 0 && ! body.classList.contains( 'spacepress-app' );
	if ( marked ) body.classList.add( 'spacepress-app' );
	function dispose() {
		doc.removeEventListener( 'compositionstart', compose );
		doc.removeEventListener( 'compositionend', compose );
		project = undefined;
		unmount?.();
		canvas.remove();
		restoreAdminStyles?.();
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
