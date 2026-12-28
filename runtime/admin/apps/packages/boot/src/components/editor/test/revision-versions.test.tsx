import { act, fireEvent, render, screen } from '@testing-library/react';
import apiFetch from '@wordpress/api-fetch';
import { SharedVersions } from '../revision-versions';

jest.mock( '@wordpress/api-fetch', () => ( { __esModule: true, default: jest.fn() } ) );
jest.mock( '@wordpress/editor', () => ( { store: {} } ) );
jest.mock( '@spacepress-admin/admin-toolkit', () => ( { unlock: ( value: unknown ) => value } ) );

it( 'brings back the text of a chosen revision as an edit, and none from other code', async () => {
	jest.mocked( apiFetch ).mockResolvedValue( [
		{ id: 3, date: '2026-12-23T10:00:00', versionId: 'v2', title: 'x', c_1_heading: 'Newer' },
		{ id: 2, date: '2026-12-22T10:00:00', c_1_heading: 'Older', c_1_go: 'Go' },
		{ id: 1, date: '2026-12-21T10:00:00', versionId: 'v1' },
		{ id: 4, date: '2026-12-20T10:00:00', versionId: 'v1', textGone: true },
	] );
	const edit = jest.fn();
	window.spComponentText = { edit };
	render( <SharedVersions id={ 11 } name="Closing banner" /> );
	await act( async () => { fireEvent.click( screen.getByRole( 'button', { name: 'History of Closing banner' } ) ); } );
	expect( apiFetch ).toHaveBeenCalledWith( expect.objectContaining( { path: expect.stringContaining( '/sp-tsx-text/11/revisions' ) } ) );
	const [ newer, older, earlier, gone ] = screen.getAllByRole( 'menuitem' );
	expect( newer ).toHaveTextContent( 'Build v2' );
	expect( older ).not.toHaveTextContent( 'Build' );
	expect( earlier ).toHaveTextContent( 'Made for earlier code' );
	expect( gone ).toHaveTextContent( 'Its text is no longer stored' );
	fireEvent.click( gone! );
	fireEvent.click( earlier! );
	expect( edit ).not.toHaveBeenCalled();
	fireEvent.click( older! );
	expect( edit ).toHaveBeenCalledWith( 11, { c_1_heading: 'Older', c_1_go: 'Go' } );
} );
