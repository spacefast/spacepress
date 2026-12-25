import { act, fireEvent, render, screen } from '@testing-library/react';
import apiFetch from '@wordpress/api-fetch';
import Stage from '../stage';

let mockId = '7';
jest.mock( '@wordpress/api-fetch' );
jest.mock( '@wordpress/route', () => ( { useParams: () => ( { id: mockId } ) } ) );
jest.mock( '@spacepress-admin/admin-toolkit', () => ( {
	Page: ( { title, subTitle, actions, children }: Record< string, React.ReactNode > ) => <main><h1>{ title }</h1><p>{ subTitle }</p>{ actions }{ children }</main>,
	...jest.requireActual< object >( '../../../packages/admin-toolkit/src/components/review' ),
} ) );
jest.mock( '../style.scss', () => ( {} ) );
jest.mock( '../../../packages/admin-toolkit/src/components/review/style.scss', () => ( {} ) );

type Call = { path: string; method?: string; resolve: ( value: unknown ) => void; reject: ( error: unknown ) => void };
let calls: Call[] = [];
beforeEach( () => {
	calls = [];
	mockId = '7';
	( apiFetch as unknown as jest.Mock ).mockImplementation( ( options: { path: string; method?: string } ) =>
		new Promise( ( resolve, reject ) => calls.push( { ...options, resolve, reject } ) ) );
} );
const review = ( id: number, more = {} ) => ( {
	id, title: `Review ${ id }`, state: 'ready', author: 'Ada', createdAt: '2027-01-04T10:00:00.000Z', outdated: false,
	items: [ { id: 1, title: 'Ferry', shared: false, where: null, more: 0, link: `http://localhost/ferry-${ id }/`, stale: false, changes: [ { before: 'Two boats', after: 'Three boats' } ] } ], ...more,
} );
const settle = ( run: () => void ) => act( async () => { run(); } );
// Notices are also read out from a region that nobody sees.
const seen = ( text: RegExp | string ) => screen.queryByText( text, { ignore: '.a11y-speak-region' } );
const button = ( name: string ) => screen.queryByRole( 'button', { name } );

it( 'shows nothing of the review before while another one opens, and ignores its late answer', async () => {
	const { rerender } = render( <Stage /> );
	await settle( () => calls[ 0 ].resolve( review( 7 ) ) );
	expect( screen.getByRole( 'heading', { name: 'Review 7' } ) ).toBeInTheDocument();
	fireEvent.click( button( 'Publish all changes' )! );
	mockId = '8';
	rerender( <Stage /> );
	expect( screen.queryByText( 'Three boats' ) ).toBeNull();
	expect( screen.queryByTitle( 'Preview' ) ).toBeNull();
	expect( button( 'Publish all changes' ) ).toBeNull();
	// The first review's publication ends, and is read, after the second one is asked for.
	await settle( () => calls[ 1 ].resolve( { ok: true } ) );
	await settle( () => calls.filter( ( { path } ) => path.endsWith( '/7' ) ).at( -1 )!.resolve( review( 7, { state: 'published' } ) ) );
	expect( screen.queryByRole( 'heading', { name: 'Review 7' } ) ).toBeNull();
	await settle( () => calls.find( ( { path } ) => path.endsWith( '/8' ) )!.resolve( review( 8 ) ) );
	expect( screen.getByRole( 'heading', { name: 'Review 8' } ) ).toBeInTheDocument();
	fireEvent.click( button( 'Publish all changes' )! );
	expect( calls.filter( ( { method } ) => method === 'POST' ).map( ( { path } ) => path ) ).toEqual( [
		'/spacepress-admin/v1/reviews/7/publish', '/spacepress-admin/v1/reviews/8/publish',
	] );
} );

it( 'takes no action on an answer about another review', async () => {
	render( <Stage /> );
	await settle( () => calls[ 0 ].resolve( review( 9 ) ) );
	expect( button( 'Publish all changes' ) ).toBeNull();
	expect( screen.queryByText( 'Three boats' ) ).toBeNull();
	expect( button( 'Try again' ) ).toBeInTheDocument();
} );

it( 'says the result is unknown until it has been read', async () => {
	render( <Stage /> );
	await settle( () => calls[ 0 ].resolve( review( 7 ) ) );
	fireEvent.click( button( 'Publish all changes' )! );
	await settle( () => calls[ 1 ].resolve( { ok: true } ) );
	await settle( () => calls[ 2 ].reject( new Error( 'Offline' ) ) );
	expect( seen( /not known yet whether these changes are published/ ) ).toBeInTheDocument();
	expect( button( 'Publish all changes' ) ).toBeNull();
	expect( button( 'Close without publishing' ) ).toBeNull();
	fireEvent.click( button( 'Check again' )! );
	await settle( () => calls[ 3 ].resolve( review( 7, { state: 'published' } ) ) );
	expect( seen( /not known yet/ ) ).toBeNull();
	expect( screen.getByText( /^Published\. Shared by Ada/ ) ).toBeInTheDocument();
	expect( calls.filter( ( { method } ) => method === 'POST' ) ).toHaveLength( 1 );
} );

it( 'sends one publication for a double-click, and tells where shared text shows and what is not listed', async () => {
	render( <Stage /> );
	const items = [ { ...review( 7 ).items[ 0 ], title: 'Closing banner', shared: true, where: { pages: [ '/story/', '/plain/' ], more: true }, more: 3 } ];
	await settle( () => calls[ 0 ].resolve( review( 7, { items } ) ) );
	expect( screen.getByText( /Also on \/story\/, \/plain\/ and more\./ ) ).toBeInTheDocument();
	expect( screen.getByText( /3 more changes are not listed/ ) ).toBeInTheDocument();
	const publish = button( 'Publish all changes' )!;
	act( () => { publish.click(); publish.click(); } );
	expect( calls.filter( ( { method } ) => method === 'POST' ) ).toHaveLength( 1 );
} );

it( 'keeps a refusal and the review it was about, and cannot publish an outdated page', async () => {
	render( <Stage /> );
	await settle( () => calls[ 0 ].resolve( review( 7 ) ) );
	fireEvent.click( button( 'Publish all changes' )! );
	await settle( () => calls[ 1 ].reject( new Error( '“Ferry” has been saved since.' ) ) );
	const items = [ { ...review( 7 ).items[ 0 ], stale: true } ];
	await settle( () => calls[ 2 ].resolve( review( 7, { items } ) ) );
	expect( seen( '“Ferry” has been saved since.' ) ).toBeInTheDocument();
	expect( screen.getByText( /Saved by someone since/ ) ).toBeInTheDocument();
	expect( button( 'Publish all changes' ) ).toBeDisabled();
} );
