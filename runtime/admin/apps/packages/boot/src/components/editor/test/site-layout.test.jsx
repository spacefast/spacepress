import { waitFor } from '@testing-library/react';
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
	const shadow = body.shadowRoot;
	expect( shadow.querySelector( 'time' ) ).toHaveTextContent( 'Today' );
	expect( shadow.querySelector( 'h1' ) ).toBeNull();
	expect( body.querySelectorAll( 'h1' ) ).toHaveLength( 1 );
	expect( title.parentElement.slot ).toBe( 'sp-title' );
	expect( shadow.querySelector( 'header > slot[name="sp-title"]' ).closest( '[inert]' ) ).toBeNull();
	expect( shadow.querySelector( 'time' ).closest( '[inert]' ) ).not.toBeNull();
	expect( title ).toHaveTextContent( 'Draft title' );
	expect( title ).toHaveClass( 'native', 'headline' );
	title.className = 'native is-selected';
	await waitFor( () => expect( title ).toHaveClass( 'native', 'is-selected', 'headline' ) );
	expect( shadow.querySelectorAll( 'svg path' ) ).toHaveLength( 1 );
	expect( shadow.querySelector( '[href], [onload], use, path[fill]' ) ).toBeNull();
	expect( targets ).toHaveLength( 1 );
	expect( targets[ 0 ].target.closest( '[inert]' ) ).toBeNull();
	expect( shadow.querySelector( '[data-sp-image-field="private"]' ) ).toHaveAttribute( 'inert' );
	expect( body.querySelector( 'main [data-sp-image-field]' ) ).toHaveAttribute( 'hidden' );
	undo();
	expect( title.parentElement ).not.toHaveAttribute( 'slot' );
	expect( title ).toHaveClass( 'native' );
	expect( title ).not.toHaveClass( 'headline' );
	expect( shadow.querySelector( '[data-sp-layout]' ) ).toBeNull();
	expect( shadow.querySelector( 'slot' ) ).not.toBeNull();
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
	body.shadowRoot.querySelectorAll( 'link' ).forEach( ( link ) => link.dispatchEvent( new Event( 'load' ) ) );
	expect( body.shadowRoot.querySelector( 'nav' ) ).toBeNull();
	missing.dispatchEvent( new Event( 'error' ) );
	expect( body.shadowRoot.querySelector( 'nav' ) ).toHaveTextContent( 'Navigation' );
	dispose();
	const cancel = mountCanvasStyles( body, layout, [ '/late.css' ] );
	const late = [ head, body.shadowRoot ].map( ( root ) => root.querySelector( 'link' ) );
	cancel();
	late.forEach( ( link ) => link.dispatchEvent( new Event( 'load' ) ) );
	expect( body.shadowRoot.querySelector( 'nav' ) ).toBeNull();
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
	body.shadowRoot.querySelector( 'link' ).dispatchEvent( new Event( 'load' ) );
	const title = body.querySelector( 'h1' );
	expect( body.shadowRoot.querySelector( 'p' ) ).toHaveTextContent( 'New' );
	canvas.render( layout( 'Saved' ) );
	expect( head.querySelector( 'link' ) ).toBe( sheet );
	expect( body.querySelector( 'h1' ) ).toBe( title );
	expect( title ).toHaveClass( 'headline' );
	expect( body.shadowRoot.querySelector( 'p' ) ).toHaveTextContent( 'Saved' );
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
	expect( body.className ).toBe( 'editor-styles-wrapper spacepress-app' );
	const { shadowRoot } = body;
	const prose = shadowRoot.querySelector( '.shell > main.column > .prose' );
	expect( prose ).toHaveAttribute( 'data-variant', 'guide' );
	expect( prose ).not.toHaveAttribute( 'id' );
	expect( prose ).not.toHaveAttribute( 'style' );
	expect( prose.firstElementChild.localName ).toBe( 'slot' );
	expect( shadowRoot.querySelector( 'header img' ).closest( '.prose, .column' ) ).toBeNull();
	// The article still answers to selectors written for its wrappers.
	expect( list ).toHaveClass( 'is-root-container', 'shell', 'column', 'prose' );
	expect( list ).toHaveAttribute( 'data-variant', 'guide' );
	expect( list.parentElement ).toBe( body );
	expect( title ).toHaveClass( 'shell', 'column', 'prose' );
	undo();
	expect( list.className ).toBe( 'is-root-container' );
	expect( list ).not.toHaveAttribute( 'data-variant' );
	expect( title.className ).toBe( 'editor-visual-editor__post-title-wrapper' );
	expect( body.className ).toBe( 'editor-styles-wrapper' );
	frame.remove();
} );
