import { act, waitFor } from '@testing-library/react';
import { attachCanvasStyles, mountCanvasStyles } from '../site-layout';

it( 'activates only permitted layout images and leaves the title and article in Gutenberg', async () => {
	const frame = document.createElement( 'iframe' );
	document.body.append( frame );
	const { body } = frame.contentDocument;
	body.innerHTML = `
		<div class="editor-visual-editor__post-title-wrapper"><h1 class="native">Draft title</h1></div>
		<main><div hidden data-sp-image-field="cover"></div>Article</main>`;
	const title = body.querySelector( 'h1' );
	const layout = `
		<nav><a href="/news"><svg viewBox="0 0 20 20" onload="bad()">
			<path d="M1 1L2 2" fill="url(/paint)" /><use href="/icons.svg#logo" />
		</svg>News</a></nav>
		<header><h1 data-sp-title class="headline">Saved title</h1><time>Today</time></header>
		<div><div hidden data-sp-image-field="cover"></div><div hidden data-sp-image-field="private"></div></div>
		<div data-sp-page-slot></div><footer>Footer</footer>`;
	let targets;
	const undo = mountCanvasStyles( body, layout, [], false, {
		fields: { cover: 'media' }, mount: ( slots ) => { targets = slots; },
	} );
	const shell = body.querySelector( '[data-sp-layout]' );
	expect( shell.querySelector( 'time' ) ).toHaveTextContent( 'Today' );
	expect( body.querySelectorAll( 'h1' ) ).toHaveLength( 1 );
	expect( title.closest( 'header' ) ).toContainElement( shell.querySelector( 'time' ) );
	expect( title.closest( '[inert]' ) ).toBeNull();
	expect( shell.querySelector( 'time' ).closest( '[inert]' ) ).not.toBeNull();
	expect( title ).toHaveTextContent( 'Draft title' );
	expect( title ).toHaveClass( 'native', 'headline' );
	title.className = 'native is-selected';
	await waitFor( () => expect( title ).toHaveClass( 'native', 'is-selected', 'headline' ) );
	expect( shell.querySelectorAll( 'svg path' ) ).toHaveLength( 1 );
	expect( shell.querySelector( '[href], [onload], use, [fill*="url"]' ) ).toBeNull();
	expect( targets ).toHaveLength( 1 );
	expect( targets[ 0 ].target.closest( '[inert]' ) ).toBeNull();
	expect( shell.querySelector( '[data-sp-image-field="private"]' ) ).toHaveAttribute( 'inert' );
	expect( body.querySelector( 'main [data-sp-image-field]' ) ).toHaveAttribute( 'hidden' );
	undo();
	expect( title.parentElement ).not.toHaveAttribute( 'data-sp-nested' );
	expect( body.firstElementChild ).toBe( title.parentElement );
	expect( title ).toHaveClass( 'native' );
	expect( title ).not.toHaveClass( 'headline' );
	expect( body.querySelector( '[data-sp-layout]' ) ).toBeNull();
	expect( body.querySelector( 'main' ) ).toHaveTextContent( 'Article' );
	frame.remove();
} );

it( 'keeps unstyled chrome out of the autofocus path and cancels pending layouts', () => {
	const frame = document.createElement( 'iframe' );
	document.body.append( frame );
	const { body, head } = frame.contentDocument;
	const layout = '<nav>Navigation</nav><div data-sp-page-slot></div>';
	const dispose = mountCanvasStyles( body, layout, [ '/main.css', '/missing.css' ] );
	const [ main, missing ] = head.querySelectorAll( 'link' );
	main.dispatchEvent( new Event( 'load' ) );
	expect( body.querySelector( 'nav' ) ).toBeNull();
	missing.dispatchEvent( new Event( 'error' ) );
	expect( body.querySelector( 'nav' ) ).toHaveTextContent( 'Navigation' );
	// The page can turn dark after its style sheet loads.
	const colors = frame.contentDocument.createElement( 'style' );
	colors.textContent = 'html { background-color: rgb(20, 24, 28); }';
	head.append( colors );
	expect( frame.contentWindow.getComputedStyle( frame.contentDocument.documentElement ).backgroundColor ).toBe( 'rgb(20, 24, 28)' );
	dispose();
	const cancel = mountCanvasStyles( body, layout, [ '/late.css' ] );
	const late = head.querySelector( 'link' );
	cancel();
	late.dispatchEvent( new Event( 'load' ) );
	expect( body.querySelector( 'nav' ) ).toBeNull();
	frame.remove();
} );

it( 'refreshes the saved byline without reloading styles or losing the title', () => {
	const frame = document.createElement( 'iframe' );
	document.body.append( frame );
	const { body, head } = frame.contentDocument;
	body.innerHTML = '<div class="editor-visual-editor__post-title-wrapper"><h1>My title</h1></div>';
	const layout = ( byline ) => `<header><h1 data-sp-title class="headline"></h1><p>${ byline }</p></header><div data-sp-page-slot></div>`;
	const canvas = attachCanvasStyles( body, [ '/main.css' ] );
	canvas.render( layout( 'New' ) );
	const sheet = head.querySelector( 'link' );
	sheet.dispatchEvent( new Event( 'load' ) );
	const title = body.querySelector( 'h1' );
	expect( body.querySelector( 'p' ) ).toHaveTextContent( 'New' );
	canvas.render( layout( 'Saved' ) );
	expect( head.querySelector( 'link' ) ).toBe( sheet );
	expect( body.querySelector( 'h1' ) ).toBe( title );
	expect( title ).toHaveClass( 'headline' );
	expect( body.querySelector( 'p' ) ).toHaveTextContent( 'Saved' );
	canvas.dispose();
	expect( head.querySelector( 'link' ) ).toBeNull();
	frame.remove();
} );

it( 'keeps each wrapper separate instead of merging their classes onto the canvas body', () => {
	const frame = document.createElement( 'iframe' );
	document.body.append( frame );
	const { body } = frame.contentDocument;
	body.className = 'editor-styles-wrapper';
	body.innerHTML = '<div class="editor-visual-editor__post-title-wrapper"><h1>Title</h1></div><div class="is-root-container"><p>Article</p></div>';
	const title = body.firstElementChild;
	const list = body.querySelector( '.is-root-container' );
	const undo = mountCanvasStyles( body, `<div class="shell flex"><header><img src="/icon.png" width="16"></header>
		<main class="column"><div class="prose" id="article" style="color:red" data-variant="guide"><div data-sp-page-slot></div></div></main></div>`, [] );
	// Without the site's styles the canvas keeps the theme's own body.
	expect( body.className ).toBe( 'editor-styles-wrapper' );
	const prose = body.querySelector( '[data-sp-layout] > .shell > main.column > .prose' );
	expect( prose ).toHaveAttribute( 'data-variant', 'guide' );
	expect( prose ).not.toHaveAttribute( 'id' );
	expect( prose ).not.toHaveAttribute( 'style' );
	expect( prose ).toContainElement( list );
	expect( body.querySelector( 'header img' ).closest( '.prose, .column' ) ).toBeNull();
	// The article still answers to selectors written for its wrappers.
	expect( list ).toHaveClass( 'is-root-container', 'prose' );
	expect( list ).not.toHaveClass( 'shell' );
	expect( list ).toHaveAttribute( 'data-variant', 'guide' );
	expect( title ).toHaveClass( 'prose' );
	undo();
	expect( list.className ).toBe( 'is-root-container' );
	expect( list ).not.toHaveAttribute( 'data-variant' );
	expect( title.className ).toBe( 'editor-visual-editor__post-title-wrapper' );
	expect( Array.from( body.children ) ).toEqual( [ title, list ] );
	expect( body.className ).toBe( 'editor-styles-wrapper' );
	frame.remove();
} );

it( 'lets React replace, reorder and unmount the elements it owns', async () => {
	const frame = document.createElement( 'iframe' );
	document.body.append( frame );
	const { documentElement } = frame.contentDocument;
	frame.contentDocument.body.remove();
	const { createRoot } = require( 'react-dom/client' );
	const { createPortal } = require( 'react-dom' );
	const root = createRoot( document.createElement( 'div' ) );
	// Gutenberg renders the canvas body itself through a portal.
	const view = ( key, before ) => act( () => root.render( createPortal( <body>
		{ before && <i>Before</i> }
		<div className="editor-visual-editor__post-title-wrapper"><h1>Title</h1></div>
		<div key={ key } className="is-root-container">{ key }</div>
	</body>, documentElement ) ) );
	view( 'one', false );
	const { body } = frame.contentDocument;
	const undo = mountCanvasStyles( body, '<main class="prose"><div data-sp-page-slot></div></main>', [] );
	expect( body.querySelector( 'main .is-root-container' ) ).toHaveTextContent( 'one' );
	view( 'one', true );
	expect( body.querySelector( 'i' ).parentElement ).toBe( body );
	view( 'two', true );
	await waitFor( () => expect( body.querySelector( 'main .is-root-container' ) ).toHaveTextContent( 'two' ) );
	expect( body.querySelectorAll( '.is-root-container' ) ).toHaveLength( 1 );
	undo();
	expect( Array.from( body.childNodes, ( node ) => node.textContent ) ).toEqual( [ 'Before', 'Title', 'two' ] );
	expect( Object.hasOwn( body, 'removeChild' ) ).toBe( false );
	act( () => root.unmount() );
	expect( frame.contentDocument.body ).toBeNull();
	frame.remove();
} );

it( 'settles when Gutenberg detaches the canvas before the layout is removed', async () => {
	const frame = document.createElement( 'iframe' );
	document.body.append( frame );
	const { body } = frame.contentDocument;
	body.innerHTML = '<div class="is-root-container">Article</div>';
	const undo = mountCanvasStyles( body, '<main><div data-sp-page-slot></div></main>', [] );
	const list = body.querySelector( 'main .is-root-container' );
	body.remove();
	list.append( 'x' );
	// A loop of mutation callbacks would never reach this timer.
	await new Promise( ( done ) => { setTimeout( done, 20 ); } );
	expect( list.closest( 'main' ) ).not.toBeNull();
	undo();
	expect( list.parentElement ).toBe( body );
	frame.remove();
} );

it( 'waits for IME input to finish before it moves the field', async () => {
	const frame = document.createElement( 'iframe' );
	document.body.append( frame );
	const { body } = frame.contentDocument;
	body.innerHTML = '<div class="is-root-container"><p>Article</p></div>';
	const canvas = attachCanvasStyles( body, [] );
	const compose = ( type ) => body.querySelector( 'p' ).dispatchEvent( new Event( type, { bubbles: true } ) );
	compose( 'compositionstart' );
	canvas.render( '<main><div data-sp-page-slot></div></main>' );
	expect( body.querySelector( 'main' ) ).toBeNull();
	compose( 'compositionend' );
	await waitFor( () => expect( body.querySelector( 'main p' ) ).toHaveTextContent( 'Article' ) );
	canvas.dispose();
	frame.remove();
} );

it.each( [ true, false ] )( 'restores focus only when the canvas has it: %s', ( focused ) => {
	const frame = document.createElement( 'iframe' );
	document.body.append( frame );
	const doc = frame.contentDocument;
	doc.body.innerHTML = '<div class="is-root-container"><p tabindex="0">Article</p></div>';
	const block = doc.querySelector( 'p' );
	block.focus();
	doc.hasFocus = () => focused;
	const focus = jest.spyOn( block, 'focus' );
	// jsdom has no moveBefore(), like Safari, so the move drops focus.
	const undo = mountCanvasStyles( doc.body, '<main><div data-sp-page-slot></div></main>', [] );
	expect( focus ).toHaveBeenCalledTimes( focused ? 1 : 0 );
	undo();
	frame.remove();
} );

it( 'keeps an outline icon visible and leaves its paint servers behind', () => {
	const frame = document.createElement( 'iframe' );
	document.body.append( frame );
	const { body } = frame.contentDocument;
	const dispose = mountCanvasStyles( body, `<nav><svg viewBox="0 0 24 24" fill="none" stroke="url(/paint)" stroke-width="2" stroke-linecap="round">
		<path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M5 12h14" /></svg></nav><div data-sp-page-slot></div>`, [] );
	const icon = body.querySelector( 'svg' );
	expect( icon ).toHaveAttribute( 'fill', 'none' );
	expect( icon ).toHaveAttribute( 'stroke', 'currentColor' );
	expect( icon ).toHaveAttribute( 'stroke-width', '2' );
	expect( icon ).toHaveAttribute( 'stroke-linecap', 'round' );
	expect( icon.querySelectorAll( 'path[stroke="none"][fill="none"]' ) ).toHaveLength( 1 );
	dispose();
	frame.remove();
} );

it( 'keeps paint that a logo sets on its paths', () => {
	const frame = document.createElement( 'iframe' );
	document.body.append( frame );
	const { body } = frame.contentDocument;
	const dispose = mountCanvasStyles( body, `<nav>
		<svg><path fill="none" stroke="url(/paint)" stroke-width="3" d="M0 0h10v10z" /></svg>
		<svg fill="none"><path fill="#123456" d="M0 0h10v10z" /></svg></nav><div data-sp-page-slot></div>`, [] );
	const [ outline, filled ] = body.querySelectorAll( 'path' );
	expect( outline ).toHaveAttribute( 'fill', 'none' );
	expect( outline ).toHaveAttribute( 'stroke', 'currentColor' );
	expect( outline ).toHaveAttribute( 'stroke-width', '3' );
	expect( filled ).toHaveAttribute( 'fill', 'currentColor' );
	dispose();
	frame.remove();
} );

it( 'turns wp-admin sheets off only once a site stylesheet has loaded', () => {
	const frame = document.createElement( 'iframe' );
	document.body.append( frame );
	const { body, head } = frame.contentDocument;
	head.innerHTML = '<style id="common-css">.hidden { display: none }</style>';
	const admin = head.querySelector( '#common-css' ).sheet;
	const attach = () => {
		const { dispose } = attachCanvasStyles( body, [ '/main.css', '/more.css' ] );
		return [ dispose, ...head.querySelectorAll( 'link' ) ];
	};
	let [ dispose, main, more ] = attach();
	main.dispatchEvent( new Event( 'error' ) );
	more.dispatchEvent( new Event( 'error' ) );
	expect( admin.disabled ).toBeFalsy();
	dispose();
	[ dispose, main, more ] = attach();
	main.dispatchEvent( new Event( 'error' ) );
	more.dispatchEvent( new Event( 'load' ) );
	expect( admin.disabled ).toBe( true );
	dispose();
	expect( admin.disabled ).toBe( false );
	frame.remove();
} );
