import { act, render, screen } from '@testing-library/react';
import { dispatch, select } from '@wordpress/data';
import { store as editorStore } from '@wordpress/editor';
import { store as preferencesStore } from '@wordpress/preferences';
import SiteEditor from '../index';

// Keep Gutenberg's actual editor and preferences stores across route changes.
// Only replace the visual shell and its asset loaders.
jest.mock( '@wordpress/fields', () => ( {} ) );
jest.mock( '@wordpress/editor', () => ( {
	store: jest.requireActual( '@wordpress/editor' ).store,
	privateApis: {
		BackButton: () => null,
		Editor: ( { templateId }: { templateId?: string } ) => (
			<output>{ templateId ?? 'document' }</output>
		),
		FullscreenMode: () => null,
		PreferencesModal: () => null,
	},
} ) );
jest.mock( '@spacepress-admin/admin-toolkit', () => ( { unlock: ( api: unknown ) => api } ) );
jest.mock( '@spacepress-admin/lazy-editor', () => ( {
	withEditor: ( component: unknown ) => component,
	withStylesId: ( component: unknown ) => component,
} ) );
jest.mock( '@spacepress-admin/schema', () => ( { entityEditorPath: () => '/types/page/edit/42' } ) );
jest.mock( '@wordpress/route', () => ( { useLinkProps: () => ( {} ), useNavigate: () => jest.fn() } ) );
jest.mock( '../use-navigate-to-entity', () => ( { useNavigateToEntity: () => ( {} ) } ) );
jest.mock( '../use-redirect-on-save', () => ( { useRedirectOnSave: () => {} } ) );
jest.mock( '../content-fields-panel', () => ( {} ) );
jest.mock( '../../media-modal', () => ( {} ) );
jest.mock( '../style.scss', () => ( {} ) );

it( 'edits the page after a locked preview without changing the saved preview preference', async () => {
	const modes = { example: { page: 'template-locked' } };
	await dispatch( preferencesStore ).set( 'core', 'renderingModes', modes );
	await dispatch( editorStore ).setRenderingMode( 'template-locked' );
	const page = { settings: {}, postType: 'page', postId: '42', templateId: 'example//page' };
	const { rerender } = render( <SiteEditor { ...page } isPreview /> );
	expect( await screen.findByText( page.templateId ) ).toBeInTheDocument();
	expect( select( editorStore ).getRenderingMode() ).toBe( 'template-locked' );

	rerender( <SiteEditor { ...page } /> );
	expect( screen.getByText( 'document' ) ).toBeInTheDocument();
	expect( select( editorStore ).getRenderingMode() ).toBe( 'post-only' );
	// Gutenberg can apply preferences after the content route mounts.
	await act( async () => {
		await dispatch( editorStore ).setRenderingMode( 'template-locked' );
	} );
	expect( select( editorStore ).getRenderingMode() ).toBe( 'post-only' );
	expect( select( preferencesStore ).get( 'core', 'renderingModes' ) ).toEqual( modes );

	rerender( <SiteEditor { ...page } isPreview /> );
	await act( async () => {
		await dispatch( editorStore ).setRenderingMode( 'template-locked' );
	} );
	expect( select( editorStore ).getRenderingMode() ).toBe( 'template-locked' );
	rerender( <SiteEditor { ...page } postType="wp_template" postId={ page.templateId } /> );
	expect( screen.getByText( page.templateId ) ).toBeInTheDocument();
	expect( select( editorStore ).getRenderingMode() ).toBe( 'template-locked' );
} );
