import { registerCoreBlocks, __experimentalGetCoreBlocks } from '@wordpress/block-library';
import { serialize } from '@wordpress/blocks';
import { store as coreStore } from '@wordpress/core-data';
import { dispatch, select } from '@wordpress/data';
import { prepareLegacyContent } from '../components/app/legacy-content';

beforeAll( () => {
	registerCoreBlocks( __experimentalGetCoreBlocks().filter( ( { name } ) =>
		[ 'core/missing', 'core/html', 'core/paragraph', 'core/heading' ].includes( name )
	) );
	dispatch( coreStore ).addEntities( [ 'post', 'page' ].map( ( name ) => ( {
		kind: 'postType', name, syncConfig: {}, rawAttributes: [ 'content' ], transientEdits: { blocks: true },
	} ) ) );
} );

function load( type: string, id: number, raw: string ) {
	dispatch( coreStore ).receiveEntityRecords( 'postType', type, { id, content: { raw } } );
	prepareLegacyContent( type, String( id ), raw );
	return select( coreStore ).getEditedEntityRecord( 'postType', type, id );
}

it( 'makes legacy paragraphs and headings editable without dirtying the post or adding undo history', () => {
	const raw = '<p>Before <em>sunrise</em></p>\n\n<h2>Title</h2>\n<!-- wp:paragraph --><p>Inside</p><!-- /wp:paragraph -->\n<p>After</p>';
	const { content, blocks } = load( 'post', 101, raw );
	expect( blocks.map( ( block ) => block.name ) ).toEqual( [
		'core/paragraph', 'core/heading', 'core/paragraph', 'core/paragraph',
	] );
	expect( serialize( blocks ) ).toContain( '<p>Before <em>sunrise</em></p>' );
	expect( content ).toEqual( raw );
	expect( select( coreStore ).hasEditsForEntityRecord( 'postType', 'post', 101 ) ).toBe( false );
	expect( select( coreStore ).hasUndo() ).toBe( false );
} );

it( 'retains custom markup, comments and missing plugin blocks on a mixed page', () => {
	const html = '<p data-keep="true">Page</p>\n<!-- internal -->\n<custom-card foo="bar">Hi</custom-card>';
	const plugin = '<!-- wp:example/card {"key":"value"} /-->';
	const { blocks } = load( 'page', 102, html + '\n' + plugin );
	expect( blocks.map( ( block ) => block.name ) ).toEqual( [ 'core/html', 'core/missing' ] );
	expect( serialize( blocks ) ).toContain( html );
	expect( serialize( blocks ) ).toContain( plugin );
} );

it( 'does not reset pending edits when returning to a post', () => {
	const raw = '<p>Published</p>';
	load( 'post', 103, raw );
	dispatch( coreStore ).editEntityRecord( 'postType', 'post', 103, { content: 'My draft', blocks: [] } );
	prepareLegacyContent( 'post', '103', raw );
	expect( select( coreStore ).getEditedEntityRecord( 'postType', 'post', 103 ) ).toMatchObject( {
		content: 'My draft', blocks: [],
	} );
} );

it( 'makes a bare line of text editable as a paragraph', () => {
	const { blocks } = load( 'post', 104, 'From the trail' );
	expect( serialize( blocks ) ).toBe(
		'<!-- wp:paragraph -->\n<p>From the trail</p>\n<!-- /wp:paragraph -->'
	);
} );

it( 'leaves live collaboration documents to the sync provider', () => {
	window._wpCollaborationEnabled = true;
	try {
		const raw = '<p>Collaborative</p>';
		const record = load( 'post', 105, raw );
		expect( record.content ).toBe( raw );
		expect( record.blocks ).toBeUndefined();
	} finally {
		delete window._wpCollaborationEnabled;
	}
} );
