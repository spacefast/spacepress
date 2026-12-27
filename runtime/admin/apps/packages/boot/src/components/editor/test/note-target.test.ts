import { findTarget } from '../together/anchor';

jest.mock( '@wordpress/block-editor', () => ( { store: {} } ) );

const crew = ( ...names: string[] ) => {
	document.body.innerHTML = '<h1 data-sp-edit="title">Crew</h1>' + names.map( ( name, at ) => `<h3 data-sp-edit="crew.${ at }.name">${ name }</h3>` ).join( '' );
	return document.body;
};
const about = { field: 'crew.1.name', label: 'Name', words: 'Piet', length: 3 };
const path = ( body: HTMLElement, target = about ) => findTarget( body, target )?.getAttribute( 'data-sp-edit' ) ?? null;

it( 'keeps a note on its field while that text is edited', () => {
	expect( path( crew( 'Ada', 'Piet', 'Noor' ) ) ).toBe( 'crew.1.name' );
	expect( path( crew( 'Ada', 'Piet Vos', 'Noor' ) ) ).toBe( 'crew.1.name' );
	expect( path( crew( 'Ada' ), { field: 'title', label: 'Title', words: 'Team', length: 0 } ) ).toBe( 'title' );
} );

it( 'follows a list item that moved', () => {
	expect( path( crew( 'Piet', 'Ada', 'Noor' ) ) ).toBe( 'crew.0.name' );
	expect( path( crew( 'New', 'Ada', 'Piet', 'Noor' ) ) ).toBe( 'crew.2.name' );
} );

it( 'asks for a new place rather than guess one', () => {
	expect( path( crew( 'Ada', 'Noor' ) ) ).toBeNull();
	expect( path( crew( 'Piet', 'Ada', 'Piet' ) ) ).toBeNull();
	expect( path( document.createElement( 'div' ) ) ).toBeNull();
} );
