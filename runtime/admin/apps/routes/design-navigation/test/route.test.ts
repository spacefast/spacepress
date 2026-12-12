/** @jest-environment node */
import { route } from '../route';

const mockGetEntityRecords = jest.fn();

jest.mock( '@wordpress/core-data', () => ( { store: 'core' } ) );
jest.mock( '@wordpress/data', () => ( {
	resolveSelect: () => ( { getEntityRecords: mockGetEntityRecords } ),
} ) );

test( 'opens the rendered header even when variations appear first', async () => {
	mockGetEntityRecords.mockResolvedValue( [
		{ id: 'example//header-centered' },
		{ id: 'example//header' },
	] );

	await route.beforeLoad();
	await expect( route.canvas() ).resolves.toEqual( {
		postType: 'wp_template_part',
		postId: 'example//header',
		isPreview: false,
	} );
} );

test( 'opens the menu list when only a header variation exists', async () => {
	mockGetEntityRecords.mockResolvedValue( [ { id: 'example//header-centered' } ] );

	await expect( route.beforeLoad() ).rejects.toMatchObject( {
		options: { to: '/design/navigation/list' },
	} );
	await expect( route.canvas() ).resolves.toBeUndefined();
} );
