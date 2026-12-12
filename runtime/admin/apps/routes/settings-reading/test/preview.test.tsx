import { render, screen } from '@testing-library/react';
import { route as general } from '../../settings-general/route';
import General from '../../settings-general/stage';
import { route as reading } from '../route';
import Reading from '../stage';

let mockShowCanvas: boolean | undefined;
jest.mock( '@wordpress/preferences', () => ( { store: 'preferences' } ) );
jest.mock( '@wordpress/core-data', () => ( { store: 'core' } ) );
jest.mock( '@wordpress/data', () => ( {
	resolveSelect: () => ( { get: () => mockShowCanvas } ),
	useSelect: ( get ) => get( () => ( { get: () => mockShowCanvas } ) ),
	useDispatch: () => ( {} ),
} ) );
jest.mock( '@wordpress/route', () => ( { useNavigate: () => () => {} } ) );
jest.mock( '@spacepress-admin/admin-toolkit', () => ( {
	Page: ( { title, actions } ) => <div>{ title }{ actions }</div>,
} ) );
jest.mock( '../components/form', () => () => null );

beforeEach( () => {
	mockShowCanvas = undefined;
} );

test( 'app-owned pages omit the homepage canvas and its preview controls', async () => {
	window.spAdmin = { canPreviewHome: false };
	render( <><General /><Reading /></> );
	expect( screen.getByText( 'General settings' ) ).toBeVisible();
	expect( screen.getByText( 'Reading settings' ) ).toBeVisible();
	expect( screen.queryByRole( 'button', { name: 'Preview' } ) ).toBeNull();
	await expect( general.canvas() ).resolves.toBeUndefined();
	await expect( reading.canvas() ).resolves.toBeUndefined();
} );

test( 'a supported homepage respects the saved preview preference', async () => {
	window.spAdmin = { canPreviewHome: true };
	const { rerender } = render( <General /> );
	expect( screen.getByRole( 'button', { name: 'Preview' } ) ).toHaveAttribute( 'aria-pressed', 'true' );
	await expect( general.canvas() ).resolves.toEqual( { isPreview: true, editLink: null } );
	mockShowCanvas = false;
	rerender( <Reading /> );
	expect( screen.getByRole( 'button', { name: 'Preview' } ) ).toHaveAttribute( 'aria-pressed', 'false' );
	await expect( reading.canvas() ).resolves.toBeUndefined();
} );
