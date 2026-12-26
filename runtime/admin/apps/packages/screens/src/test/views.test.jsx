import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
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

it( 'activates the current command by keyboard and prevents another edit while busy', async () => {
	const user = userEvent.setup();
	const row = { id: 1 };
	const packed = [];
	const view = {
		placement: 'page',
		rows: [ row ],
		actions: [ { id: 'pack', label: 'Pack' } ],
		run: ( action, item ) => packed.push( [ action, item.id ] ),
	};
	const { rerender } = render( <ViewAction view={ view } action="pack" row={ row } /> );
	await user.tab();
	await user.keyboard( '{Enter}' );
	expect( packed ).toEqual( [ [ 'pack', 1 ] ] );
	rerender( <ViewAction view={ { ...view, busy: true } } action="pack" row={ row } /> );
	expect( screen.getByRole( 'button', { name: 'Pack' } ) ).toBeDisabled();
} );
