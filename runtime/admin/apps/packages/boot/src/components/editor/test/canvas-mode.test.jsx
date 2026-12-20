import { fireEvent, render, screen } from '@testing-library/react';
import { InteractExit, ModePicker, useCanvasMode } from '../canvas-mode';

function Editor( { body, id = '1', type = 'page' } ) {
	const canvas = useCanvasMode( body, type, id, false );
	return canvas.mode === 'interact'
		? <InteractExit body={ body } exit={ canvas.exit } />
		: <ModePicker { ...canvas } />;
}

function switchTo( name ) {
	fireEvent.click( screen.getByRole( 'button', { name: 'Editing mode' } ) );
	fireEvent.click( screen.getByRole( 'menuitemradio', { name } ) );
}

it( 'allows app controls in Interact while preventing navigation and form submission, then restores the previous mode', () => {
	const iframe = document.createElement( 'iframe' );
	document.body.append( iframe );
	const { body } = iframe.contentDocument;
	body.innerHTML = '<form><button type="button">Try</button></form><a href="/elsewhere"><span>Go</span></a>';
	const { rerender, unmount } = render( <Editor body={ body } /> );
	expect( body.dataset.spEditorMode ).toBe( 'design' );
	switchTo( 'Content' );
	expect( body.dataset.spEditorMode ).toBe( 'content' );
	switchTo( 'Interact' );
	expect( body.dataset.spEditorMode ).toBe( 'interact' );
	body.querySelector( 'form' ).onsubmit = () => { body.dataset.result = 'submitted'; };
	body.querySelector( 'a' ).onclick = () => { body.dataset.result = 'clicked'; };
	expect( fireEvent.click( body.querySelector( 'button' ) ) ).toBe( true );
	expect( fireEvent.click( body.querySelector( 'span' ) ) ).toBe( false );
	expect( body.dataset.result ).toBe( 'clicked' );
	expect( fireEvent.submit( body.querySelector( 'form' ) ) ).toBe( false );
	expect( body.dataset.result ).toBe( 'submitted' );
	fireEvent.keyDown( body, { key: 'Escape' } );
	expect( body.dataset.spEditorMode ).toBe( 'content' );
	expect( fireEvent.submit( body.querySelector( 'form' ) ) ).toBe( true );
	rerender( <Editor body={ body } id="2" /> );
	expect( body.dataset.spEditorMode ).toBe( 'design' );
	unmount();
	expect( body.dataset.spEditorMode ).toBeUndefined();
	iframe.remove();
} );

it( 'keeps a TSX page in Content mode without changing the next document', () => {
	const body = document.createElement( 'div' );
	const { rerender } = render( <Editor body={ body } type="sp_tsx_page" /> );
	expect( body.dataset.spEditorMode ).toBe( 'content' );
	rerender( <Editor body={ body } /> );
	expect( body.dataset.spEditorMode ).toBe( 'design' );
} );
