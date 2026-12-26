import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { InnerBlocks, LinkControl, useBlockProps } from '@wordpress/block-editor';
import * as blocks from '@wordpress/blocks';
import * as components from '@wordpress/components';
import * as element from '@wordpress/element';
import * as hooks from '@wordpress/hooks';
import * as i18n from '@wordpress/i18n';
import * as url from '@wordpress/url';
import { snapshotOf, takeSnapshot } from '../pages/workspace';
import { PageFrame } from '../studio/page-frame';

// Load the editor script with real WordPress controls. Only the surrounding
// editor slots, network and the app's compiled React adapter are fixtures.
jest.mock( '@wordpress/fields', () => ( {} ) );
let home = 'https://example.com';
let tsxPage = null;
const editRecord = jest.fn();
const createWarningNotice = jest.fn();
/** The shared record as the store has it, and its unsaved edits. */
let stored = null;
let drafts = {};
const apiFetch = Object.assign( jest.fn(), { use: jest.fn() } );
const card = {
	tag: 'PriceCard',
	reactIsland: 'demo/PriceCard',
	attributes: { size: { type: 'string' }, tone: { type: 'string' } },
	fields: {
		size: { kind: 'choice', label: 'Size', options: [ 'small', 'large' ] },
		tone: { kind: 'choice', label: 'Tone', options: [ 'light', 'dark' ] },
	},
	required: [ 'size' ],
};

beforeAll( () => {
	window.wp = {
		components, element, hooks, i18n, url, apiFetch,
		blocks,
		blockEditor: {
			InnerBlocks,
			LinkControl,
			useBlockProps: Object.assign( ( props ) => props, { save: useBlockProps.save } ),
			InspectorControls: ( { children } ) => <aside>{ children }</aside>,
			BlockControls: element.Fragment,
			MediaUpload: () => null,
			MediaUploadCheck: () => null,
		},
		data: {
			resolveSelect: () => ( {
				getPostTypes: async () => [ { slug: 'page', labels: { singular_name: 'Page' } } ],
			} ),
			select: () => ( { getSettings: () => ( {} ), getEntityRecord: () => stored, getEditedEntityRecord: () => ( { ...stored, ...drafts } ),
				getEntityRecordNonTransientEdits: () => drafts, hasEditsForEntityRecord: () => Object.keys( drafts ).length > 0, getCurrentPostId: () => tsxPage?.id } ),
			dispatch: () => ( { receiveEntityRecords: () => {}, finishResolution: () => {}, editEntityRecord: editRecord, createWarningNotice } ),
			useSelect: ( read ) => read( ( name ) => ( {
				core: { getEntityRecord: ( kind ) => ( kind === 'root' ? { home } : tsxPage ), hasEntityRecord: () => false },
				'core/editor': { getCurrentPostType: () => ( tsxPage ? 'sp_tsx_page' : 'post' ), getCurrentPostId: () => tsxPage?.id },
			}[ name ] ?? {} ) ),
		},
	};
	window.spContentBlocks = {
		'demo/price-card': card,
		'demo/panel': { tag: 'Panel', reactIsland: 'demo/Panel', attributes: { title: { type: 'string' } }, children: true },
		'demo/intro': {
			tag: 'Intro',
			reactIsland: 'demo/Intro',
			attributes: { banner: { type: 'object' } },
			fields: { banner: { kind: 'object', label: 'Banner', fields: {
				title: { kind: 'text', label: 'Title' },
				layout: { kind: 'choice', label: 'Layout', options: [ 'center', 'left' ] },
			} } },
		},
		'demo/visit': {
			tag: 'Visit',
			editableTsx: true,
			attributes: { title: { type: 'string' }, label: { type: 'string' }, href: { type: 'string' }, more: { type: 'string' } },
			fields: {
				title: { kind: 'text', label: 'Title' },
				label: { kind: 'text', label: 'Label' },
				href: { kind: 'url', label: 'Href' },
				more: { kind: 'url', label: 'More' },
			},
			required: [ 'title', 'label', 'href' ],
		},
		'demo/visit-island': {
			tag: 'VisitIsland',
			reactIsland: 'demo/VisitIsland',
			attributes: { label: { type: 'string' }, href: { type: 'string' } },
			fields: { label: { kind: 'text', label: 'Label' }, href: { kind: 'url', label: 'Href' } },
		},
		'demo/tiers': {
			tag: 'Tiers',
			attributes: { tiers: { type: 'array' }, title: { type: 'string' } },
			fields: { tiers: { kind: 'list', label: 'Tiers', item: { kind: 'object', label: '', required: [ 'label', 'href' ], fields: {
				label: { kind: 'text', label: 'Label' }, href: { kind: 'url', label: 'Href' },
			} } } },
			required: [ 'tiers' ],
		},
		'demo/named': {
			tag: 'Named',
			attributes: { names: { type: 'array' }, href: { type: 'string' } },
			fields: { names: { kind: 'list', label: 'Names', item: { kind: 'text' } }, href: { kind: 'url', label: 'Href' } },
			required: [ 'names', 'href' ],
		},
		'demo/badge': { tag: 'Badge', reactIsland: 'demo/Badge', fields: {} },
	};
	window.spInline = require( '../../../../../../../../SpacePress/Content/client/inline' );
	require( '../../../../../../../../SpacePress/Content/client/shared' );
	require( '../../../../../../../../SpacePress/Content/client/blocks' );
} );

it( 'distinguishes components by content in List View and preserves their type in the inspector', () => {
	const { title, label, __experimentalLabel } = blocks.getBlockType( 'demo/price-card' );
	expect( title ).toBe( 'Price Card' );
	expect( __experimentalLabel ).toBe( label );
	const attributes = { title: {}, headline: 'Business plan' };
	expect( label( attributes, { context: 'list-view' } ) ).toBe( 'Business plan' );
	expect( label( attributes, { context: 'visual' } ) ).toBeUndefined();
} );

function Card() {
	const [ attributes, setAttributes ] = element.useState( { size: 'small' } );
	const Edit = blocks.getBlockType( 'demo/price-card' ).edit;
	return <Edit attributes={ attributes } setAttributes={ ( patch ) => setAttributes( { ...attributes, ...patch } ) } />;
}

it( 'edits the live React preview from both the block toolbar and inspector', async () => {
	const adapter = {
		mount( node, props ) {
			const update = ( values ) => { node.textContent = values.size + ' ' + ( values.tone || 'auto' ); };
			update( props );
			return { update, unmount: () => {} };
		},
	};
	window.spReactBlocks = { 'demo/price-card': adapter };
	render( <Card /> );
	const inspector = within( screen.getByRole( 'complementary' ) );
	const size = inspector.getByLabelText( 'Size' );
	const tone = inspector.getByLabelText( 'Tone' );
	expect( Array.from( size.options, ( option ) => option.value ) ).toEqual( [ 'small', 'large' ] );
	fireEvent.click( screen.getByRole( 'button', { name: /Size/ } ) );
	expect( await screen.findByRole( 'menuitemradio', { name: 'small' } ) ).toBeChecked();
	fireEvent.click( screen.getByRole( 'menuitemradio', { name: 'large' } ) );
	expect( size ).toHaveValue( 'large' );
	fireEvent.change( tone, { target: { value: 'dark' } } );
	expect( screen.getByText( 'large dark' ) ).toBeInTheDocument();
	fireEvent.change( tone, { target: { value: '' } } );
	expect( within( tone ).getByRole( 'option', { name: 'Not set' } ) ).toHaveProperty( 'selected', true );
	expect( screen.getByText( 'large auto' ) ).toBeInTheDocument();
} );

it( 'picks up a React adapter loaded before the listener attaches and skips empty settings', () => {
	window.spReactBlocks = {};
	const Badge = blocks.getBlockType( 'demo/badge' ).edit;
	function App() {
		element.useLayoutEffect( () => {
			window.spReactBlocks[ 'demo/badge' ] = {
				mount( node ) {
					node.textContent = 'Available';
					return { update: () => {}, unmount: () => {} };
				},
			};
			window.dispatchEvent( new CustomEvent( 'sp:react-block-ready', { detail: { name: 'demo/badge' } } ) );
		}, [] );
		return <Badge attributes={ {} } />;
	}
	render( <App /> );
	expect( screen.getByText( 'Available' ) ).toBeInTheDocument();
	expect( screen.queryByRole( 'complementary' ) ).toBeNull();
} );

it( 'renders revision previews with only the component attributes accepted by WordPress', async () => {
	window.spReactBlocks = {};
	const Edit = blocks.getBlockType( 'demo/price-card' ).edit;
	const attributes = Object.freeze( { size: 'large', tone: 'dark', __revisionDiffStatus: 'added' } );
	apiFetch.mockImplementationOnce( async ( { data } ) => {
		if ( '__revisionDiffStatus' in data.attributes ) throw new Error( 'rest_additional_properties_forbidden' );
		return { rendered: data.attributes.size + ' ' + data.attributes.tone + ' card' };
	} );
	render( <Edit attributes={ attributes } /> );
	expect( await screen.findByText( 'large dark card' ) ).toBeInTheDocument();
} );

it( 'retries an empty preview and keeps the last preview and settings after a failed edit', async () => {
	window.spReactBlocks = {};
	apiFetch.mockResolvedValueOnce( { rendered: '' } )
		.mockResolvedValueOnce( { rendered: '<strong>small card</strong>' } )
		.mockRejectedValueOnce( new Error( 'offline' ) )
		.mockImplementationOnce( async ( { data } ) => ( { rendered: data.attributes.size + ' card' } ) );
	const { container } = render( <Card /> );
	fireEvent.click( await screen.findByRole( 'button', { name: 'Retry preview' } ) );
	expect( await screen.findByText( 'small card' ) ).toBeInTheDocument();
	const size = screen.getByLabelText( 'Size', { selector: 'select' } );
	fireEvent.change( size, { target: { value: 'large' } } );
	expect( await within( container ).findByText( 'The block preview is out of date.' ) ).toBeInTheDocument();
	expect( screen.getByText( 'small card' ) ).toBeInTheDocument();
	expect( size ).toHaveValue( 'large' );
	fireEvent.click( screen.getByRole( 'button', { name: 'Retry preview' } ) );
	expect( await screen.findByText( 'large card' ) ).toBeInTheDocument();
	expect( screen.queryByRole( 'button', { name: 'Retry preview' } ) ).toBeNull();
} );

it( 'edits a nested React prop without losing the caret, leaving app clicks to Interact', () => {
	const Edit = blocks.getBlockType( 'demo/intro' ).edit;
	function Intro() {
		const [ attributes, setAttributes ] = element.useState( { banner: { title: 'Plans', layout: 'left' } } );
		return <Edit attributes={ attributes } setAttributes={ setAttributes } />;
	}
	window.spReactBlocks = {
		'demo/intro': {
			mount( node, props, children, slot, field ) {
				const button = node.ownerDocument.createElement( 'button' );
				button.dataset.spEdit = field( [ 'banner', 'title' ], 'text' );
				button.onclick = () => { button.dataset.clicked = 'yes'; };
				node.append( button );
				expect( field( [ 'banner', 'layout' ], 'text' ) ).toBeUndefined();
				expect( field( [ 'banner', 'title', 'length' ], 'text' ) ).toBeUndefined();
				const update = ( values ) => { button.textContent = values.banner.title; };
				update( props );
				return { update, unmount: () => {} };
			},
		},
	};
	render( <Intro /> );
	const button = screen.getByRole( 'button', { name: 'Plans' } );
	fireEvent.click( button );
	expect( button ).toHaveFocus();
	expect( button.dataset.clicked ).toBeUndefined();
	button.textContent = 'Rates';
	const cursor = button.firstChild;
	fireEvent.input( button );
	expect( button.firstChild ).toBe( cursor );
	expect( screen.getByLabelText( 'Title' ) ).toHaveValue( 'Rates' );
	expect( screen.getByLabelText( 'Layout' ) ).toHaveValue( 'left' );
	fireEvent.blur( button );
	fireEvent.change( screen.getByLabelText( 'Title' ), { target: { value: 'Costs' } } );
	expect( button ).toHaveTextContent( 'Costs' );
	document.body.dataset.spEditorMode = 'interact';
	try {
		fireEvent.click( button );
		expect( button.dataset.clicked ).toBe( 'yes' );
		expect( button ).not.toHaveAttribute( 'contenteditable' );
	} finally {
		delete document.body.dataset.spEditorMode;
	}
} );

it( 'uses edited props for still previews while leaving an animation in progress on the page', () => {
	const frame = document.createElement( 'iframe' );
	document.body.append( frame );
	const doc = frame.contentDocument;
	doc.body.innerHTML = '<div data-type="demo/price-card" data-block="card"><div class="sp-react-island-canvas">Anim</div></div>';
	window.spReactBlocks = { 'demo/price-card': { renderHtml: ( props ) => '<strong>' + props.size + '</strong>' } };
	takeSnapshot( 'page/17', doc.body, {}, ( id ) => id === 'card' ? { size: 'Updated' } : null );
	const copy = new DOMParser().parseFromString( snapshotOf( 'page/17' ), 'text/html' );
	expect( copy.body.textContent ).toBe( 'Updated' );
	expect( doc.body ).toHaveTextContent( 'Anim' );
	frame.remove();
} );

it( 'draws a late React block in a script-free preview without overwriting server content or slot children', async () => {
	window.spReactBlocks = {};
	const editor = document.implementation.createHTMLDocument();
	editor.documentElement.className = 'editor';
	const { unmount } = render( <PageFrame page={ { title: 'Plans', link: '/plans', path: '/plans' } } copy={ null } editorBody={ editor.body } /> );
	const frame = screen.getByTitle( 'Plans' );
	const doc = frame.contentDocument;
	doc.open();
	doc.write( `<html class="light editor"><body class="spacepress-app">
		<div data-sp-react-island="demo/Panel" data-sp-props='{"title":"Membership"}'><sp-slot><b>Details</b></sp-slot></div>
		<div data-sp-react-island="demo/PriceCard" data-sp-props='{"size":"large"}'></div>
		<div data-sp-react-island="demo/PriceCard" data-sp-props='{}' data-sp-ssr="1">Saved text</div>
		<div data-sp-react-island="demo/PriceCard" data-sp-props='{}'><sp-slot>Keep me</sp-slot></div>
	</body>` );
	doc.close();
	await waitFor( () => expect( doc.readyState ).toBe( 'complete' ) );
	fireEvent.load( frame );
	expect( frame ).toHaveAttribute( 'sandbox', 'allow-same-origin' );
	expect( doc.querySelector( 'strong' ) ).toBeNull();
	window.spReactBlocks = {
		'demo/panel': { renderHtml: ( props ) => '<h2>' + props.title + '</h2><sp-slot data-sp-children></sp-slot>' },
		'demo/price-card': { renderHtml: ( props ) => '<strong>' + props.size + '</strong>' },
	};
	window.dispatchEvent( new CustomEvent( 'sp:react-block-ready' ) );
	expect( doc.querySelector( 'h2' ) ).toHaveTextContent( 'Membership' );
	expect( doc.querySelector( 'sp-slot b' ) ).toHaveTextContent( 'Details' );
	expect( doc.querySelector( 'strong' ) ).toHaveTextContent( 'large' );
	expect( doc.body ).toHaveTextContent( 'Saved text' );
	expect( doc.body ).toHaveTextContent( 'Keep me' );
	expect( Array.from( editor.documentElement.classList ) ).toEqual( [ 'editor', 'light' ] );
	unmount();
	expect( editor.documentElement.className ).toBe( 'editor' );
} );

it( 'upgrades Markdown React children to a valid island without dropping their blocks or props', () => {
	window.spReactBlocks = { 'demo/price-card': { renderHtml: ( props ) => '<strong>' + props.size + '</strong>' } };
	const markdown = '<!-- wp:demo/panel {"title":"Offers"} --><!-- wp:demo/price-card {"size":"large"} /--><!-- /wp:demo/panel -->';
	const [ panel ] = blocks.parse( markdown, { __unstableSkipMigrationLogs: true } );
	expect( panel.isValid ).toBe( true );
	const saved = blocks.serialize( [ panel ] );
	expect( saved ).toContain( 'data-sp-react-island="demo/Panel"' );
	expect( saved ).toContain( '<sp-slot' );
	expect( saved ).toContain( '<strong>large</strong>' );
	expect( blocks.parse( saved ) ).toMatchObject( [ {
		name: 'demo/panel', isValid: true, attributes: { title: 'Offers' },
		innerBlocks: [ { name: 'demo/price-card', isValid: true, attributes: { size: 'large' } } ],
	} ] );
} );

describe( 'links and fixed text on a React page', () => {
	// The server's preview marks each value with an invisible pair. See inline.js.
	const mark = ( ...args ) => window.spInline.mark( ...args );
	const Visit = ( { name = 'demo/visit', initial, isSelected = true, seen } ) => {
		const [ attributes, setAttributes ] = element.useState( initial );
		seen.current = attributes;
		seen.set = setAttributes;
		const Edit = blocks.getBlockType( name ).edit;
		return (
			<components.SlotFillProvider>
				<Edit attributes={ attributes } isSelected={ isSelected } setAttributes={ ( patch ) => setAttributes( ( now ) => ( { ...now, ...patch } ) ) } />
			</components.SlotFillProvider>
		);
	};
	const page = ( values ) =>
		`<main><h1>${ mark( 'title', values.title ) }</h1><small>Open daily</small><a class="visit" href="${ mark( 'href', values.href ?? '', true ) }">${ mark( 'label', values.label ?? '' ) }</a><a class="more" href="${ mark( 'more', values.more ?? '', true ) }">More</a></main>`;
	async function open( values, target = '.visit', how = fireEvent.click, html = page ) {
		window.spReactBlocks = {};
		apiFetch.mockReset().mockImplementation( async ( { data } ) => ( { rendered: html( data.attributes ) } ) );
		const seen = { current: null };
		const initial = { title: 'Studio', label: 'Visit', href: '/visit/', ...values };
		const view = render( <Visit initial={ initial } seen={ seen } /> );
		await waitFor( () => expect( view.container.querySelector( target ) ).toBeInTheDocument() );
		await act( async () => { how( view.container.querySelector( target ) ); } );
		return { ...view, seen, initial };
	}
	const enter = ( node ) => {
		node.focus();
		fireEvent.keyDown( node, { key: 'Enter' } );
	};
	const settle = () => act( () => new Promise( ( done ) => setTimeout( done, 700 ) ) );
	async function address( value ) {
		fireEvent.click( screen.getByRole( 'button', { name: 'Edit link' } ) );
		fireEvent.change( screen.getByRole( 'combobox' ), { target: { value } } );
		await act( async () => { fireEvent.click( screen.getByRole( 'button', { name: 'Apply' } ) ); } );
	}

	it.each( [ 'docs/intro.md', '?tab=2', '#plans', '' ] )( 'changes a label and leaves the address %p alone', async ( href ) => {
		const { seen, initial } = await open( { href } );
		fireEvent.change( screen.getByLabelText( 'Text' ), { target: { value: 'Come by' } } );
		expect( seen.current ).toEqual( { ...initial, label: 'Come by' } );
		fireEvent.change( screen.getByLabelText( 'Text' ), { target: { value: '' } } );
		expect( seen.current ).toEqual( { ...initial, label: '' } );
	} );

	it( 'stores a page of this site by its path, unless the site is below another', async () => {
		const { seen, unmount } = await open();
		await address( 'https://example.com/hours/?day=1#late' );
		expect( seen.current.href ).toBe( '/hours/?day=1#late' );
		await address( 'https://example.community/hours/' );
		expect( seen.current.href ).toBe( 'https://example.community/hours/' );
		// Without the site's address, these would open another site.
		for ( const other of [ 'https://example.com//other.example/guide', 'https://example.com/\\other.example/guide' ] ) {
			await address( other );
			expect( seen.current.href ).toBe( other );
		}
		unmount();
		home = 'https://example.com/studio';
		try {
			const below = await open();
			await address( 'https://example.com/studio/hours/' );
			expect( below.seen.current.href ).toBe( 'https://example.com/studio/hours/' );
		} finally {
			home = 'https://example.com';
		}
	} );

	it( 'gives back an untouched address as it was', async () => {
		const { seen, initial } = await open( { href: 'docs/intro.md' } );
		fireEvent.click( screen.getByRole( 'button', { name: 'Edit link' } ) );
		fireEvent.keyDown( screen.getByRole( 'combobox' ), { key: 'Enter', keyCode: 13 } );
		await settle();
		expect( seen.current ).toEqual( initial );
	} );

	it( 'takes a web address typed over the same one without https', async () => {
		const { seen } = await open( { href: 'partner.example/signup' } );
		await address( 'https://partner.example/signup' );
		expect( seen.current.href ).toBe( 'https://partner.example/signup' );
	} );

	it( 'gives back an untouched address after a cancelled edit', async () => {
		const { seen, initial } = await open( { href: 'docs/intro.md' } );
		fireEvent.click( screen.getByRole( 'button', { name: 'Edit link' } ) );
		fireEvent.change( screen.getByRole( 'combobox' ), { target: { value: 'https://partner.example/' } } );
		fireEvent.click( screen.getByRole( 'button', { name: 'Cancel' } ) );
		fireEvent.click( screen.getByRole( 'button', { name: 'Edit link' } ) );
		fireEvent.keyDown( screen.getByRole( 'combobox' ), { key: 'Enter', keyCode: 13 } );
		await settle();
		expect( seen.current ).toEqual( initial );
	} );

	it( 'stores an address at once and keeps the focus in the popover', async () => {
		const { seen } = await open();
		fireEvent.click( screen.getByRole( 'button', { name: 'Edit link' } ) );
		fireEvent.change( screen.getByRole( 'combobox' ), { target: { value: '/hours/' } } );
		fireEvent.click( screen.getByRole( 'button', { name: 'Apply' } ) );
		expect( seen.current.href ).toBe( '/hours/' );
		await settle();
		expect( document.activeElement.closest( '.sp-inline-link' ) ).not.toBeNull();
	} );

	it( 'keeps the popover while a label is replaced, and returns the focus to the new link', async () => {
		const hides = ( values ) => ( values.label ? page( values ) : `<main><h1>${ mark( 'title', values.title ) }</h1></main>` );
		const { container, seen } = await open( {}, '.visit', enter, hides );
		const text = screen.getByLabelText( 'Text' );
		text.focus();
		fireEvent.change( text, { target: { value: '' } } );
		await settle();
		expect( container.querySelector( '.visit' ) ).toBeNull();
		expect( text ).toHaveFocus();
		fireEvent.change( text, { target: { value: 'Come by' } } );
		fireEvent.keyDown( text, { key: 'Escape', keyCode: 27 } );
		await settle();
		expect( seen.current.label ).toBe( 'Come by' );
		expect( screen.queryByLabelText( 'Text' ) ).toBeNull();
		expect( container.querySelector( '.visit' ) ).toHaveFocus();
	} );

	it( 'leaves the focus where it moved to before the new link appears', async () => {
		const hides = ( values ) => ( values.label ? page( values ) : `<main><h1>${ mark( 'title', values.title ) }</h1></main>` );
		const { container } = await open( {}, '.visit', enter, hides );
		const text = screen.getByLabelText( 'Text' );
		text.focus();
		fireEvent.change( text, { target: { value: '' } } );
		await settle();
		fireEvent.change( text, { target: { value: 'Come by' } } );
		fireEvent.keyDown( text, { key: 'Escape', keyCode: 27 } );
		const elsewhere = document.body.appendChild( document.createElement( 'button' ) );
		elsewhere.focus();
		await settle();
		expect( container.querySelector( '.visit' ) ).toBeInTheDocument();
		expect( elsewhere ).toHaveFocus();
		elsewhere.remove();
	} );

	it.each( [ [ 'an empty link', '' ], [ 'its own words', 'Read more' ] ] )( 'keeps an emptied label at hand when the preview shows %s', async ( _, fallback ) => {
		const plain = ( values ) => ( values.label ? page( values ) : `<main><a class="visit" href="${ mark( 'href', values.href, true ) }">${ fallback }</a></main>` );
		const { seen } = await open( {}, '.visit', fireEvent.click, plain );
		const text = screen.getByLabelText( 'Text' );
		act( () => text.focus() );
		fireEvent.change( text, { target: { value: '' } } );
		await settle();
		expect( text ).toHaveFocus();
		fireEvent.change( text, { target: { value: 'Come by' } } );
		await settle();
		expect( seen.current.label ).toBe( 'Come by' );
	} );

	it( 'edits the label that a new preview shows in the link', async () => {
		const swaps = ( values ) => `<main><a class="visit" href="${ mark( 'href', values.href, true ) }">${ values.href === '/visit/' ? mark( 'label', values.label ) : mark( 'title', values.title ) }</a></main>`;
		const { seen } = await open( {}, '.visit', fireEvent.click, swaps );
		await address( '/hours/' );
		await settle();
		expect( screen.getByLabelText( 'Text' ) ).toHaveValue( 'Studio' );
		fireEvent.change( screen.getByLabelText( 'Text' ), { target: { value: 'Workshop' } } );
		expect( seen.current ).toMatchObject( { title: 'Workshop', label: 'Visit' } );
	} );

	it( 'keeps the focus on a link when a new preview replaces it', async () => {
		const { container } = await open( {}, '.visit', enter );
		const old = container.querySelector( '.visit' );
		const text = screen.getByLabelText( 'Text' );
		text.focus();
		fireEvent.change( text, { target: { value: 'Come by' } } );
		fireEvent.keyDown( text, { key: 'Escape', keyCode: 27 } );
		await settle();
		expect( old ).not.toBeInTheDocument();
		expect( container.querySelector( '.visit' ) ).toHaveFocus();
	} );

	it( 'types into one of the texts of a link from the keyboard', async () => {
		const two = ( values ) => `<main><a href="${ mark( 'href', values.href, true ) }"><h3>${ mark( 'title', values.title ) }</h3><p>${ mark( 'label', values.label ) }</p></a></main>`;
		const { container } = await open( {}, 'h3', enter, two );
		expect( container.querySelector( 'h3' ) ).toHaveAttribute( 'contenteditable' );
		expect( container.querySelector( 'h3' ) ).toHaveFocus();
		expect( screen.queryByLabelText( 'Text' ) ).toBeNull();
	} );

	it( 'shows and keeps the undone text when typing has not ended', async () => {
		const { container, seen } = await open( {}, 'h1' );
		const heading = container.querySelector( 'h1' );
		heading.textContent = 'Workshop';
		fireEvent.input( heading );
		act( () => seen.set( ( now ) => ( { ...now, title: 'Studio' } ) ) );
		fireEvent.blur( heading );
		await settle();
		expect( seen.current.title ).toBe( 'Studio' );
		expect( container.querySelector( 'h1' ) ).toHaveTextContent( 'Studio' );
	} );

	it( 'drops pasted formatting that leaves the text as it was', async () => {
		const { container, seen, initial } = await open( {}, 'h1' );
		const heading = container.querySelector( 'h1' );
		heading.innerHTML = '<b>Studio</b>';
		fireEvent.input( heading );
		fireEvent.blur( heading );
		await settle();
		expect( container.querySelector( 'h1 b' ) ).toBeNull();
		expect( seen.current ).toEqual( initial );
	} );

	describe( 'with text that other pages show too', () => {
		const shared = ( label, sharedWith, more = {} ) => ( { kind: 'text', label, file: 'components/closing.tsx', sharedName: 'Closing banner', sharedWith, record: 11, ...more } );
		const html = ( values ) => page( values ).replace( '</main>', `<h2>${ mark( 'c_1_heading', 'Closing' ) }</h2><a class="go" href="${ mark( 'c_1_href', '/go/', true ) }">${ mark( 'c_1_go', 'Go' ) }</a></main>` );
		const given = ( sharedWith, more ) => ( {
			id: 7,
			tsxFields: { c_1_heading: shared( 'Heading', sharedWith, more ), c_1_go: shared( 'Link text', sharedWith, more ), c_1_href: { ...shared( 'Link address', sharedWith, more ), kind: 'url' } },
			tsxShared: [ { id: 11, c_1_heading: 'Closing', c_1_go: 'Go', c_1_href: '/go/' } ],
		} );
		beforeEach( () => editRecord.mockClear() );
		afterEach( () => { tsxPage = null; stored = null; drafts = {}; } );

		it( 'says whose history can have edits that are missing, and nothing otherwise', async () => {
			createWarningNotice.mockClear();
			tsxPage = { ...given( [] ), tsxOlder: { page: false, shared: [] } };
			const { unmount } = await open( {}, 'main h2', fireEvent.click, html );
			expect( createWarningNotice.mock.calls.filter( ( [ , { id } ] ) => id.startsWith( 'sp-older-edits' ) ) ).toEqual( [] );
			unmount();
			tsxPage = { ...given( [] ), tsxOlder: { page: true, shared: [ 'Closing banner' ] } };
			await open( {}, 'main h2', fireEvent.click, html );
			const said = new Map( createWarningNotice.mock.calls.map( ( [ text, { id } ] ) => [ id, text ] ) );
			expect( said.get( 'sp-older-edits-page' ) ).toContain( 'Look for them in the page’s revisions' );
			expect( said.get( 'sp-older-edits-Closing banner' ) ).toContain( 'Earlier edits of Closing banner may be missing' );
		} );

		it( 'marks it, and names it and its other pages when it is clicked', async () => {
			tsxPage = given( [ '/es/', '/pricing/', '/story/' ] );
			const { container } = await open( {}, 'main h2', fireEvent.click, html );
			expect( container.querySelector( 'main h2' ) ).toHaveAttribute( 'data-sp-shared' );
			expect( container.querySelector( 'main h1' ) ).not.toHaveAttribute( 'data-sp-shared' );
			const note = document.querySelector( '.sp-inline-shared' );
			expect( note ).toHaveTextContent( 'Closing banner · Also on 3 other pages' );
			await act( async () => { fireEvent.click( within( note ).getByRole( 'button', { name: 'Also on 3 other pages' } ) ); } );
			expect( within( note ).getAllByRole( 'listitem' ).map( ( item ) => item.textContent ) ).toEqual( [ '/es/', '/pricing/', '/story/' ] );
			await act( async () => { fireEvent.click( container.querySelector( 'main h1' ) ); } );
			expect( document.querySelector( '.sp-inline-shared' ) ).toBeNull();
		} );

		it.each( [
			[ [ '/es/' ], {}, 'Also on /es/' ],
			[ [], { sharedMore: true }, 'Also on other pages' ],
			[ [ '/a/', '/b/' ], { sharedMore: true }, 'Also on 2 other pages and more' ],
			[ [], {}, 'Only on this page' ],
		] )( 'says where else it shows: %j %j', async ( sharedWith, more, where ) => {
			tsxPage = given( sharedWith, more );
			await open( {}, 'main h2', fireEvent.click, html );
			expect( document.querySelector( '.sp-inline-shared' ) ).toHaveTextContent( 'Closing banner · ' + where );
		} );

		it( 'names it in the popover of a link, and edits the shared record instead of the page', async () => {
			tsxPage = given( [ '/es/' ] );
			const { seen, initial } = await open( {}, '.go', fireEvent.click, html );
			expect( document.querySelector( '.sp-inline-shared' ) ).toBeNull();
			expect( document.querySelector( '.sp-inline-link' ) ).toHaveTextContent( 'Closing banner · Also on /es/' );
			fireEvent.change( screen.getByLabelText( 'Text' ), { target: { value: 'Start' } } );
			expect( editRecord ).toHaveBeenCalledWith( 'postType', 'sp_tsx_text', 11, { c_1_go: 'Start' }, { isCached: false } );
			expect( seen.current ).toEqual( initial );
		} );

		it( 'does not outline it when no other page shows it', async () => {
			tsxPage = given( [] );
			const { container } = await open( {}, 'main h2', fireEvent.click, html );
			expect( container.querySelector( 'main h2' ) ).not.toHaveAttribute( 'data-sp-shared' );
		} );

		it( 'says of the whole record when only some of its texts are on another page', () => {
			const { c_1_heading: heading, c_1_go: go } = given( [ '/es/' ] ).tsxFields;
			const all = ( fields ) => {
				tsxPage = { ...given( [] ), tsxFields: fields };
				let spec;
				const Probe = () => { ( { spec } = window.spComponentText.useComponentText( { fields: {} }, {}, () => {} ) ); return null; };
				render( <Probe /> );
				return spec.fields.c_1_heading.shared.all.where;
			};
			expect( all( { c_1_heading: heading, c_1_go: go } ) ).toBe( 'Also on /es/' );
			expect( all( { c_1_heading: heading, c_1_go: { ...go, sharedWith: [ '/es/', '/a/' ] } } ) ).toBe( 'Some of it is on 2 other pages' );
			expect( all( { c_1_heading: { ...heading, sharedWith: [ '/es/', '/a/' ] }, c_1_go: { ...go, sharedWith: [] } } ) ).toBe( 'Some of it is on 2 other pages' );
		} );

		describe( 'saves an edit of the copy it was made to', () => {
			let sent;
			const save = async ( id ) => {
				const [ [ middleware ] ] = apiFetch.use.mock.calls.filter( ( [ use ] ) => use.length === 2 );
				await middleware( { path: `/wp/v2/sp-tsx-text/${ id }`, method: 'PUT', data: {} }, async ( { data } ) => {
					sent = data._rev;
					stored = { ...stored, ...drafts, _rev: `${ data._rev }+` };
					return stored;
				} );
				drafts = {};
				return sent;
			};
			const edit = ( id, text ) => {
				window.spComponentText.edit( id, { c_1_go: text } );
				drafts = { c_1_go: text };
			};
			beforeEach( () => {
				tsxPage = given( [ '/es/' ] );
				drafts = {};
				stored = { _rev: 'mine', c_1_go: 'First' };
			} );
			afterEach( () => { stored = null; drafts = {}; } );

			it( 'whatever was read since', async () => {
				edit( 21, 'Mine' );
				stored = { _rev: 'theirs', c_1_go: 'Theirs' };
				edit( 21, 'Mine too' );
				expect( await save( 21 ) ).toBe( 'mine' );
				edit( 21, 'Again' );
				expect( await save( 21 ) ).toBe( 'mine+' );
			} );

			it( 'when Undo brings one back after a save', async () => {
				edit( 22, 'Mine' );
				await save( 22 );
				drafts = { c_1_go: 'First' };
				expect( await save( 22 ) ).toBe( 'mine+' );
				// Another page reads a colleague's save before the next Undo.
				stored = { _rev: 'theirs', c_1_go: 'Theirs' };
				drafts = { c_1_go: 'Mine' };
				expect( await save( 22 ) ).toBe( 'mine++' );
			} );

			it( 'when Undo goes back past an edit of newer text', async () => {
				edit( 23, 'Mine' );
				await save( 23 );
				stored = { _rev: 'theirs', c_1_go: 'Theirs' };
				edit( 23, 'On top of theirs' );
				expect( await save( 23 ) ).toBe( 'theirs' );
				drafts = { c_1_go: 'Theirs' };
				expect( await save( 23 ) ).toBe( 'theirs+' );
				drafts = { c_1_go: 'First' };
				expect( await save( 23 ) ).toBe( 'mine+' );
			} );
		} );
	} );

	describe( 'in a list', () => {
		const tiers = [ { label: 'Solo', href: '/solo/' }, { label: 'Team', href: '/team/' } ];
		let set;
		beforeEach( async () => {
			window.spReactBlocks = {};
			apiFetch.mockReset().mockImplementation( async ( { data } ) => ( { rendered: '<ul>' + data.attributes.tiers.map( ( tier, i ) =>
				`<li><a href="${ mark( `tiers.${ i }.href`, tier.href, true ) }">${ mark( `tiers.${ i }.label`, tier.label ) }</a></li>` ).join( '' ) + '</ul>' } ) );
			const { edit: Edit } = blocks.getBlockType( 'demo/tiers' );
			function Tiers() {
				const [ attributes, setAttributes ] = element.useState( { tiers } );
				set = ( next, more ) => act( () => setAttributes( { tiers: next, ...more } ) );
				return <components.SlotFillProvider><Edit attributes={ attributes } isSelected setAttributes={ setAttributes } /></components.SlotFillProvider>;
			}
			render( <Tiers /> );
			await waitFor( () => expect( document.querySelector( 'li a' ) ).toBeInTheDocument() );
			await act( async () => { fireEvent.click( document.querySelector( 'li a' ) ); } );
			expect( screen.getByRole( 'button', { name: 'Edit link' } ) ).toBeInTheDocument();
		} );

		it( 'closes the link of an item that moves', async () => {
			await act( async () => { fireEvent.click( within( document.querySelector( '.sp-inline-item' ) ).getByRole( 'button', { name: 'Move down' } ) ); } );
			expect( screen.queryByRole( 'button', { name: 'Edit link' } ) ).toBeNull();
			expect( document.querySelector( '.sp-inline-item' ) ).toBeNull();
		} );

		// The sidebar and Undo change the list without the canvas's own buttons.
		it.each( [
			[ 'moves', [ tiers[ 1 ], tiers[ 0 ] ] ],
			[ 'gets another before it', [ { label: 'Free', href: '/free/' }, ...tiers ] ],
			[ 'is removed', [ tiers[ 1 ] ] ],
		] )( 'closes the link of an item that %s from elsewhere', ( _, next ) => {
			set( next );
			expect( screen.queryByRole( 'button', { name: 'Edit link' } ) ).toBeNull();
			expect( document.querySelector( '.sp-inline-item' ) ).toBeNull();
		} );

		it( 'edits nothing in an item that moved until the canvas shows where it went', async () => {
			const first = () => document.querySelector( 'li a' );
			const click = () => act( async () => { fireEvent.click( first() ); } );
			const closed = () => {
				expect( first() ).not.toHaveAttribute( 'contenteditable' );
				expect( screen.queryByRole( 'button', { name: 'Edit link' } ) ).toBeNull();
				expect( document.querySelector( '.sp-inline-item' ) ).toBeNull();
			};
			fireEvent.blur( first() );
			await settle();
			const server = apiFetch.getMockImplementation();
			apiFetch.mockRejectedValue( new Error( 'offline' ) );
			set( [ tiers[ 1 ], tiers[ 0 ] ] );
			await click();
			closed();
			// A preview that fails leaves the old canvas in place.
			await settle();
			expect( first() ).toHaveTextContent( 'Solo' );
			await click();
			closed();
			apiFetch.mockImplementation( server );
			fireEvent.click( screen.getByRole( 'button', { name: 'Retry preview' } ) );
			await settle();
			expect( first() ).toHaveTextContent( 'Team' );
			await click();
			expect( screen.getByLabelText( 'Text' ) ).toHaveValue( 'Team' );
		} );

		it( 'edits an item again once Undo puts it back where the canvas shows it', async () => {
			fireEvent.blur( document.querySelector( 'li a' ) );
			await settle();
			set( [ tiers[ 1 ], tiers[ 0 ] ] );
			set( tiers );
			await settle();
			await act( async () => { fireEvent.click( document.querySelector( 'li a' ) ); } );
			expect( screen.getByLabelText( 'Text' ) ).toHaveValue( 'Solo' );
		} );

		it( 'edits an item again once Undo puts it back, whatever else changed', async () => {
			fireEvent.blur( document.querySelector( 'li a' ) );
			await settle();
			apiFetch.mockRejectedValue( new Error( 'offline' ) );
			set( tiers, { title: 'New' } );
			set( [ tiers[ 1 ], tiers[ 0 ] ], { title: 'New' } );
			await act( async () => { fireEvent.click( document.querySelector( 'li a' ) ); } );
			expect( screen.queryByLabelText( 'Text' ) ).toBeNull();
			set( tiers, { title: 'New' } );
			await settle();
			await act( async () => { fireEvent.click( document.querySelector( 'li a' ) ); } );
			expect( screen.getByLabelText( 'Text' ) ).toHaveValue( 'Solo' );
		} );

		it( 'edits one item after another without waiting for the canvas', async () => {
			apiFetch.mockRejectedValue( new Error( 'offline' ) );
			for ( const [ i, value ] of [ [ 0, 'One' ], [ 1, 'Two' ], [ 0, 'Uno' ] ] ) {
				await act( async () => { fireEvent.click( document.querySelectorAll( 'li a' )[ i ] ); } );
				fireEvent.change( screen.getByLabelText( 'Text' ), { target: { value } } );
				expect( screen.getByLabelText( 'Text' ) ).toHaveValue( value );
			}
			await settle();
		} );

		it( 'keeps the link open while its own item changes', async () => {
			fireEvent.change( screen.getByLabelText( 'Text' ), { target: { value: 'One' } } );
			await settle();
			expect( screen.getByLabelText( 'Text' ) ).toHaveValue( 'One' );
			set( tiers );
			expect( screen.getByLabelText( 'Text' ) ).toHaveValue( 'Solo' );
		} );
	} );

	it( 'closes a link, and opens none, when the list its label comes from has moved', async () => {
		window.spReactBlocks = {};
		apiFetch.mockReset().mockImplementation( async ( { data: { attributes: { names, href } } } ) => ( { rendered: `<a href="${ mark( 'href', href, true ) }">${ mark( 'names.0', names[ 0 ] ) }</a>` } ) );
		const { edit: Edit } = blocks.getBlockType( 'demo/named' );
		let set;
		function Named() {
			const [ attributes, setAttributes ] = element.useState( { names: [ 'Solo', 'Team' ], href: '/go/' } );
			set = ( names ) => act( () => setAttributes( { names, href: '/go/' } ) );
			return <components.SlotFillProvider><Edit attributes={ attributes } isSelected setAttributes={ setAttributes } /></components.SlotFillProvider>;
		}
		render( <Named /> );
		await waitFor( () => expect( document.querySelector( '.sp-inline-preview a' ) ).toBeInTheDocument() );
		const click = () => act( async () => { fireEvent.click( document.querySelector( '.sp-inline-preview a' ) ); } );
		await click();
		expect( screen.getByLabelText( 'Text' ) ).toHaveValue( 'Solo' );
		fireEvent.blur( document.querySelector( '.sp-inline-preview a' ) );
		await settle();
		apiFetch.mockRejectedValue( new Error( 'offline' ) );
		set( [ 'Team', 'Solo' ] );
		expect( document.querySelector( '.sp-inline-link' ) ).toBeNull();
		await click();
		expect( document.querySelector( '.sp-inline-link' ) ).toBeNull();
		await settle();
	} );

	it( 'has the label of a link that a React island draws', async () => {
		window.spReactBlocks = { 'demo/visit-island': { mount( node, props, children, slot, field ) {
			const link = node.ownerDocument.createElement( 'a' );
			link.className = 'visit';
			link.dataset.spEditUrl = field( [ 'href' ], 'url' );
			link.dataset.spEdit = field( [ 'label' ], 'text' );
			node.append( link );
			const update = ( values ) => { link.textContent = values.label; };
			update( props );
			return { update, unmount: () => {} };
		} } };
		const { container } = render( <Visit name="demo/visit-island" initial={ { label: 'Visit', href: '/visit/' } } seen={ {} } /> );
		await act( async () => { fireEvent.click( container.querySelector( '.visit' ) ); } );
		expect( screen.getByLabelText( 'Text' ) ).toHaveValue( 'Visit' );
	} );

	it( 'removes only a link the component can do without', async () => {
		const required = await open();
		expect( screen.queryByRole( 'button', { name: 'Remove link' } ) ).toBeNull();
		required.unmount();
		const { seen } = await open( { more: '/more/' }, '.more' );
		expect( screen.queryByLabelText( 'Text' ) ).toBeNull();
		fireEvent.click( screen.getByRole( 'button', { name: 'Remove link' } ) );
		expect( seen.current.more ).toBeUndefined();
		expect( screen.queryByRole( 'button', { name: 'Edit link' } ) ).toBeNull();
	} );

	it( 'opens a link with the keyboard without typing into it, and closes it with the selection', async () => {
		const { container, rerender, seen, initial } = await open( {}, '.visit', enter );
		expect( screen.getByLabelText( 'Text' ) ).toHaveValue( 'Visit' );
		expect( container.querySelector( '.visit' ) ).not.toHaveAttribute( 'contenteditable' );
		rerender( <Visit initial={ initial } seen={ seen } isSelected={ false } /> );
		rerender( <Visit initial={ initial } seen={ seen } /> );
		expect( screen.queryByLabelText( 'Text' ) ).toBeNull();
	} );

	it( 'keeps saying that text is set in code when a field was left as it was', async () => {
		const { container } = await open( {}, 'h1' );
		expect( container.querySelector( 'h1' ) ).toHaveAttribute( 'contenteditable' );
		const requests = apiFetch.mock.calls.length;
		fireEvent.blur( container.querySelector( 'h1' ) );
		fireEvent.click( container.querySelector( 'small' ) );
		await settle();
		expect( apiFetch ).toHaveBeenCalledTimes( requests );
		expect( screen.getByText( 'This text is set in the page’s code.' ) ).toBeInTheDocument();
	} );

	it( 'keeps the note beside its text when the preview is replaced', async () => {
		const { container, seen } = await open( {}, 'h1' );
		const heading = container.querySelector( 'h1' );
		heading.textContent = 'Workshop';
		fireEvent.input( heading );
		fireEvent.blur( heading );
		const small = container.querySelector( 'small' );
		fireEvent.click( small );
		await settle();
		expect( seen.current.title ).toBe( 'Workshop' );
		expect( small ).not.toBeInTheDocument();
		expect( screen.getByText( 'This text is set in the page’s code.' ) ).toBeInTheDocument();
	} );
} );
