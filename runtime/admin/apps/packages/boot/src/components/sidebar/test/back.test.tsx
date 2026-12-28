import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { dispatch } from '@wordpress/data';
import Sidebar from '../index';
import { store } from '../../../store';
import type { FlatMenuItem } from '../../../store/types';

let mockPath = '/';
let mockRerender = () => {};
const mockNavigate = jest.fn( async ( { to }: { to: string } ) => {
	mockPath = to;
	act( () => mockRerender() );
} );

jest.mock( '@wordpress/route', () => ( {
	useNavigate: () => mockNavigate,
} ) );
jest.mock( '@spacepress-admin/admin-toolkit', () => ( {
	useMatches: () => [ { pathname: mockPath } ],
} ) );
jest.mock( '../../router-link-item', () => ( {
	__esModule: true,
	default: ( {
		to,
		children,
		onClick,
	}: {
		to: string;
		children: React.ReactNode;
		onClick?: React.MouseEventHandler;
	} ) => (
		<a
			href={ to }
			onClick={ ( event ) => {
				event.preventDefault();
				onClick?.( event );
				void mockNavigate( { to } );
			} }
		>
			{ children }
		</a>
	),
} ) );
jest.mock( '../../site-hub', () => () => null );
jest.mock( '../../user-menu-button', () => () => null );
jest.mock( '../../meta-menu', () => () => null );
jest.mock( '../../nudges', () => ( { NudgeDisplay: () => null } ) );

const menu: FlatMenuItem[] = [
	{ id: 'home', to: '/', label: 'Home' },
	{
		id: 'settings',
		to: '/settings/general',
		label: 'Settings',
		parent_type: 'submenu',
	},
	{
		id: 'settings-general',
		to: '/settings/general',
		label: 'General',
		parent: 'settings',
	},
	{
		id: 'settings-advanced',
		to: '/settings/advanced',
		label: 'Advanced',
		parent: 'settings',
		parent_type: 'submenu',
	},
	{
		id: 'settings-advanced-cache',
		to: '/settings/advanced/cache',
		label: 'Cache',
		parent: 'settings-advanced',
	},
];

const back = () => screen.findByRole( 'button', { name: 'Back' } );

beforeEach( () => {
	for ( const { id, ...item } of menu ) {
		void dispatch( store ).registerMenuItem( id, item );
	}
} );

afterEach( () => {
	for ( const { id } of menu ) {
		void dispatch( store ).unregisterMenuItem( id );
	}
} );

function open( path: string ) {
	mockPath = path;
	const view = render( <Sidebar /> );
	mockRerender = () => view.rerender( <Sidebar /> );
}

test( 'Back from a top-level submenu lists the main menu again', async () => {
	open( '/' );
	await userEvent.click( screen.getByRole( 'link', { name: 'Settings' } ) );
	expect( await screen.findByRole( 'link', { name: 'General' } ) ).toBeInTheDocument();

	await userEvent.click( await back() );
	// The screens that slide out stay in the page until they are gone: only the main menu has no Back.
	await waitFor( () => expect( screen.queryByRole( 'button', { name: 'Back' } ) ).not.toBeInTheDocument() );
	expect( screen.getByRole( 'link', { name: 'Home' } ) ).toBeInTheDocument();
	expect( screen.getByRole( 'link', { name: 'Settings' } ) ).toBeInTheDocument();
	expect( mockPath ).toBe( '/' );
} );

test( 'Back from a nested submenu lists each level above it', async () => {
	open( '/settings/advanced/cache' );
	expect( screen.getByRole( 'link', { name: 'Cache' } ) ).toBeInTheDocument();

	await userEvent.click( await back() );
	await waitFor( () => expect( screen.queryByRole( 'link', { name: 'Cache' } ) ).not.toBeInTheDocument() );
	expect( screen.getByRole( 'link', { name: 'General' } ) ).toBeInTheDocument();
	expect( screen.getByRole( 'link', { name: 'Advanced' } ) ).toBeInTheDocument();
	expect( mockPath ).toBe( '/settings/general' );

	await userEvent.click( await back() );
	await waitFor( () => expect( screen.queryByRole( 'button', { name: 'Back' } ) ).not.toBeInTheDocument() );
	expect( screen.getByRole( 'link', { name: 'Home' } ) ).toBeInTheDocument();
	expect( mockPath ).toBe( '/' );
} );

test( 'Back from a submenu whose parent is not registered lists the main menu', async () => {
	void dispatch( store ).unregisterMenuItem( 'settings' );
	open( '/settings/advanced/cache' );

	await userEvent.click( await back() );
	await waitFor( () => expect( screen.queryByRole( 'button', { name: 'Back' } ) ).not.toBeInTheDocument() );
	expect( screen.getByRole( 'link', { name: 'Home' } ) ).toBeInTheDocument();
} );
