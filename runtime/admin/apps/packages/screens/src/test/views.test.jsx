import { act, render, screen } from '@testing-library/react';
import { registerView, useViewComponent, ViewAction } from '../views';

function Host( { placement } ) {
	const View = useViewComponent( 'orders', placement );
	return View ? <View /> : <p>{ placement } default</p>;
}

it( 'registers named placements atomically and restores the built-in renderer on disposal', () => {
	render( <><Host placement="widget" /><Host placement="page" /></> );
	let remove;
	act( () => { remove = registerView( 'orders', () => <p>Compact orders</p>, [ 'widget' ] ); } );
	expect( screen.getByText( 'Compact orders' ) ).toBeVisible();
	expect( () => registerView( 'orders', () => null, [ 'page', 'widget' ] ) ).toThrow( /already registered/ );
	expect( screen.getByText( 'page default' ) ).toBeVisible();
	act( () => remove() );
	expect( screen.getByText( 'widget default' ) ).toBeVisible();
	let replace;
	act( () => {
		replace = registerView( 'orders', () => <p>Today's orders</p>, [ 'widget' ] );
		remove();
	} );
	expect( screen.getByText( "Today's orders" ) ).toBeVisible();
	act( () => replace() );
} );

it( 'offers only declared commands for current rows in the full editor', () => {
	const row = { id: 1 };
	const view = { placement: 'canvas', rows: [ row ], actions: [ { id: 'pack', label: 'Pack' } ] };
	render( <>
		<ViewAction view={ view } action="pack" row={ row } />
		<ViewAction view={ view } action="pack" row={ { ...row } }>Stale</ViewAction>
		<ViewAction view={ view } action="refund" row={ row }>Unknown</ViewAction>
		<ViewAction view={ { ...view, placement: 'widget' } } action="pack" row={ row }>Widget</ViewAction>
	</> );
	expect( screen.getAllByRole( 'button' ).map( ( button ) => button.textContent ) ).toEqual( [ 'Pack' ] );
} );
