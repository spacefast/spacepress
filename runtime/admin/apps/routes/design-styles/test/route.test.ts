import { route } from '../route';

jest.mock( '@wordpress/core-data', () => ( { store: 'core' } ) );
jest.mock( '@wordpress/data', () => ( {
	resolveSelect: () => ( {
		__experimentalGetCurrentGlobalStylesId: async () => '42',
	} ),
} ) );
jest.mock( '../style-book', () => () => null );

beforeEach( () => {
	window.spAdmin = { canPreviewHome: true };
} );

test( 'an app-owned homepage uses the active style book instead of unrelated posts', async () => {
	window.spAdmin = { canPreviewHome: false };
	await expect( route.canvas( { search: {} } ) ).resolves.toMatchObject( {
		postType: 'wp_global_styles',
		postId: '42',
		component: expect.any( Function ),
		isPreview: true,
	} );
} );

test( 'the homepage previews style changes without a link to the template editor', async () => {
	await expect( route.canvas( { search: {} } ) ).resolves.toEqual( {
		isPreview: true,
		editLink: null,
	} );
} );

test( 'the style book still uses the active styles', async () => {
	await expect(
		route.canvas( { search: { preview: 'stylebook' } } )
	).resolves.toMatchObject( {
		postType: 'wp_global_styles',
		postId: '42',
		isPreview: true,
	} );
} );
