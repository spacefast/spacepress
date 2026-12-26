import { fireEvent, render, screen } from '@testing-library/react';
import { ComponentPanel } from '../studio/component-panel';

// The media library and the tooltip portal are outside the field editor.
jest.mock( '../studio/pictures', () => ( {} ) );
jest.mock( '@wordpress/components', () => ( {
	...jest.requireActual( '@wordpress/components' ),
	Tooltip: ( { children } ) => children,
} ) );

const inline = require( '../../../../../../../../SpacePress/Content/client/inline' );

it( 'edits a nested number and its list in Space Canvas with the block editor’s clearing and ordering rules', () => {
	const fields = { plans: { kind: 'list', minItems: 1, item: { kind: 'object', fields: { price: { kind: 'number', label: 'Price' } } } } };
	const initial = { plans: [ { price: 25 }, { price: 10 } ] };
	let values = initial;
	const onChange = ( path, value ) => {
		const next = value === undefined ? inline.cleared( fields, path, [] ) : value;
		values = { ...values, ...inline.change( values, path, next, [] ) };
	};
	const panel = () => <ComponentPanel inline={ inline } body={ null } active={ { path: 'plans.0.price' } }
		fields={ fields } values={ values } onChange={ onChange } createItem={ inline.empty } renderMedia={ () => null } />;
	const { rerender } = render( panel() );
	const price = screen.getByLabelText( 'Price' );
	expect( price ).toHaveValue( '25' );
	fireEvent.change( price, { target: { value: '' } } );
	expect( values.plans ).toStrictEqual( [ {}, { price: 10 } ] );
	rerender( panel() );
	fireEvent.change( price, { target: { value: '0' } } );
	expect( values.plans[ 0 ] ).toEqual( { price: 0 } );
	rerender( panel() );
	fireEvent.click( screen.getByLabelText( 'Move item down' ) );
	expect( values.plans ).toEqual( [ { price: 10 }, { price: 0 } ] );
	rerender( panel() );
	fireEvent.click( screen.getByLabelText( 'Remove item' ) );
	expect( values.plans ).toEqual( [ { price: 0 } ] );
	rerender( panel() );
	expect( screen.getByLabelText( 'Remove item' ) ).toBeDisabled();
	expect( initial.plans ).toEqual( [ { price: 25 }, { price: 10 } ] );
} );
