import { useEffect, useState } from 'react';

/** The window a page's `vh` lengths refer to, while its frame is as tall as the page. */
export const WINDOW = 640;
const TALLEST = 20000;
const UNIT = /(-?\d*\.?\d+)[sld]?vh\b/g;

/** The frame that a canvas is in. */
export const frameOf = ( body: HTMLElement | null ) => body?.ownerDocument.defaultView?.frameElement as HTMLElement | null | undefined;
/** Where a frame is on the screen, and how large a pixel of its page is there. */
export function onScreen( frame: HTMLElement ) {
	const outer = frame.getBoundingClientRect();
	return { outer, scale: outer.width / ( frame.offsetWidth || 1 ) };
}

/** A page as tall as its frame would grow with it for ever. Give its viewport heights a fixed length. */
export function pinViewportHeights( doc: Document, undo: ( () => void )[] = [] ) {
	const visit = ( rules: CSSRuleList ) => {
		for ( const rule of rules ) {
			if ( 'style' in rule ) {
				const { style } = rule as CSSStyleRule;
				for ( const name of Array.from( style ) ) {
					const value = style.getPropertyValue( name );
					if ( ! value.includes( 'vh' ) ) continue;
					const priority = style.getPropertyPriority( name );
					undo.push( () => style.setProperty( name, value, priority ) );
					style.setProperty( name, value.replace( UNIT, ( _all, count: string ) => Number( count ) * WINDOW / 100 + 'px' ), priority );
				}
			}
			if ( 'cssRules' in rule ) visit( ( rule as CSSGroupingRule ).cssRules );
		}
	};
	for ( const sheet of doc.styleSheets ) {
		try {
			visit( sheet.cssRules );
		} catch {
			// The rules of another origin's sheet cannot be read.
		}
	}
}

/** The height of the whole page. The frame is small while it is read, so a page that fills it does not count. */
export function measureFrame( frame: HTMLIFrameElement ) {
	const root = frame.contentDocument?.documentElement;
	if ( ! root ) return WINDOW;
	const { height } = frame.style;
	// Gutenberg's own frame has a height that only this priority overrides, and takes its time to change it.
	frame.style.setProperty( 'transition', 'none', 'important' );
	frame.style.setProperty( 'height', '1px', 'important' );
	const found = root.scrollHeight;
	frame.style.removeProperty( 'height' );
	frame.style.height = height;
	return Math.min( TALLEST, Math.max( 120, Math.ceil( found ) ) );
}

/** Follows the height of a page inside its frame. */
export function followHeight( frame: HTMLIFrameElement, onHeight: ( height: number ) => void ) {
	const doc = frame.contentDocument;
	const view = doc?.defaultView;
	if ( ! doc?.body || ! view ) return () => {};
	let waiting = 0;
	const pinned: ( () => void )[] = [];
	const read = () => {
		waiting = 0;
		pinViewportHeights( doc, pinned );
		onHeight( measureFrame( frame ) );
	};
	const ask = () => { waiting ||= requestAnimationFrame( read ); };
	const observer = new view.ResizeObserver( ask );
	observer.observe( doc.body );
	// A body as tall as its window keeps its size while the page in it changes. The editor draws that later.
	const seen = new WeakSet< Element >();
	const watchContent = () => {
		for ( const element of doc.querySelectorAll( '.is-root-container, [data-sp-layout] > *, body > *' ) ) {
			if ( seen.has( element ) ) continue;
			seen.add( element );
			observer.observe( element );
		}
	};
	const drawn = new MutationObserver( watchContent );
	drawn.observe( doc.body, { childList: true, subtree: true } );
	watchContent();
	const sheets = new MutationObserver( ask );
	sheets.observe( doc.head, { childList: true } );
	const loaded = ( event: Event ) => { if ( ( event.target as Element ).localName === 'link' || ( event.target as Element ).localName === 'img' ) ask(); };
	doc.addEventListener( 'load', loaded, true );
	read();
	return () => {
		cancelAnimationFrame( waiting );
		observer.disconnect();
		sheets.disconnect();
		drawn.disconnect();
		doc.removeEventListener( 'load', loaded, true );
		for ( const undo of pinned.reverse() ) undo();
	};
}

const LINE = 'var(--studio-line, 1.5px)';
const STYLES = `
	:root { --studio-blue: #2f62d6; --wp-admin-theme-color: #2f62d6; --wp-admin-theme-color--rgb: 47, 98, 214; }
	/* The frame is as tall as the page. A body with a height of its own must not cut the rest off. */
	html { overflow: hidden !important; touch-action: pan-x pan-y; }
	body.editor-styles-wrapper { overflow: visible !important; }
	/* Gutenberg's room to scroll past the last block. The page ends where a visitor sees it end. */
	body.editor-styles-wrapper::after { content: none !important; }
	.is-root-container .block-editor-block-list__block::after { box-shadow: none !important; outline: 0 !important; }
	.is-root-container .block-editor-block-list__block.is-selected {
		outline: ${ LINE } solid var(--studio-blue) !important; outline-offset: calc(${ LINE } * 2) !important;
	}
	.is-root-container .block-editor-block-list__block:hover:not(.is-selected, :has(.block-editor-block-list__block:hover), :has([data-sp-edit]:hover, [data-sp-edit-media]:hover, [data-sp-edit-url]:hover)) {
		outline: calc(${ LINE } * .8) solid rgb(47 98 214 / .5); outline-offset: calc(${ LINE } * 2);
	}
	.is-root-container [data-sp-record] { cursor: pointer; }
	.is-root-container [data-sp-record]:is(:hover, :focus-visible) { outline: 2px solid var(--wp-admin-theme-color, #3858e9); outline-offset: 3px; }
	.is-root-container [data-sp-edit]:not([data-sp-shared]):is(:hover, :focus-visible),
	.is-root-container [data-sp-edit-media]:not([data-sp-shared]):is(:hover, :focus-visible),
	.is-root-container [data-sp-edit-url]:not([data-sp-shared]):is(:hover, :focus-visible) {
		outline: calc(${ LINE } * .8) solid rgb(47 98 214 / .55) !important; outline-offset: calc(${ LINE } * 2) !important;
	}
	/* The page looks as visitors see it. What can be changed shows under the pointer. */
	.is-root-container :is([data-sp-edit], [data-sp-edit-media], [data-sp-edit-url]):not(:hover, :focus-visible, [data-sp-revealed], [data-studio-chosen]) { outline-color: transparent !important; }
	/* Imported copy can overlap the transparent edge of an earlier positioned
	   illustration. Keep the text above it for taps, without moving the artwork. */
	.is-root-container .sp-react-island-canvas span[data-sp-edit] { position: relative; }
	/* A React page is one block, so its frame says nothing. */
	body[data-sp-editor-mode="content"] .is-root-container > .block-editor-block-list__block:only-child:is(.is-selected, :hover) { outline: 0 !important; }
	.components-resizable-box__handle { display: none !important; }
	/* Its own button to add a block, except where a page or a section has none yet. */
	.block-list-appender:not(:only-child) { display: none !important; }
	.is-root-container [data-studio-chosen] { outline: ${ LINE } solid var(--studio-blue) !important; outline-offset: calc(${ LINE } * 2) !important; }
	.is-root-container [data-studio-chosen][data-sp-shared] { outline-color: var(--wp-block-synced-color) !important; }
	/* The picture or text that was chosen says more than the frame of the whole section. */
	.is-root-container .is-selected:has([data-studio-chosen]) { outline: 0 !important; }
	/* Notes have a panel of their own. The page keeps its width while they are open. */
	:root:root { padding-inline-end: 0 !important; min-height: 0 !important; }
	/* A name over a caret covers the line above it. The studio puts a face in the margin. */
	.collaborators-overlay-user-label, .collaborators-overlay-block-label-anchor { display: none !important; }
	.is-root-container [data-studio-noted] { outline: calc(${ LINE } * 1.3) dashed var(--studio-blue) !important; outline-offset: calc(${ LINE } * 2) !important; }
	::selection { background: rgb(47 98 214 / .22); }
`;

/** The page's height, and whether the canvas shows it: its layout, its styles and every block's preview. */
export function useCanvasFrame( body: HTMLElement | null, page: string, hasLayout: boolean, on: boolean ) {
	const [ state, setState ] = useState< { page: string; height: number } | null >( null );
	// Only another canvas or page is not ready again. Losing it for a moment would take the caret from someone who types.
	const [ ready, setReady ] = useState< { body: HTMLElement; page: string } | null >( null );
	useEffect( () => {
		const frame = body?.ownerDocument.defaultView?.frameElement as HTMLIFrameElement | null | undefined;
		if ( ! on || ! body || ! frame ) return;
		const doc = body.ownerDocument;
		const style = doc.createElement( 'style' );
		style.dataset.studio = '';
		style.textContent = STYLES;
		doc.head.append( style );
		const stop = followHeight( frame, ( height ) => setState( ( now ) => now?.page === page && now.height === height ? now : { page, height } ) );
		const settled = () => ( ! hasLayout || body.querySelector( '[data-sp-layout]' ) ) && body.querySelector( '[data-block]' ) && ! body.querySelector( '.components-spinner' );
		const finish = () => { observer.disconnect(); clearTimeout( late ); setReady( ( now ) => now?.body === body && now.page === page ? now : { body, page } ); };
		const observer = new MutationObserver( () => { if ( settled() ) finish(); } );
		// A block that never loads must not keep the page closed.
		const late = setTimeout( finish, 6000 );
		if ( settled() ) finish();
		else observer.observe( body, { childList: true, subtree: true } );
		return () => {
			observer.disconnect();
			clearTimeout( late );
			stop();
			style.remove();
		};
	}, [ body, page, hasLayout, on ] );
	return { ready: !! body && ready?.body === body && ready.page === page && state?.page === page, height: body && state?.page === page ? state.height : undefined };
}
