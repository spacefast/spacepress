import { render, screen } from '@testing-library/react';
import { parseEditorTarget, resolveEditorTarget } from '../editor-target';
import { EditorTargetBanner } from '../components/editor-target-banner';

describe( 'parseEditorTarget', () => {
	it( 'returns null for absent or unknown values', () => {
		expect( parseEditorTarget( null ) ).toBeNull();
		expect( parseEditorTarget( undefined ) ).toBeNull();
		expect( parseEditorTarget( '' ) ).toBeNull();
		expect( parseEditorTarget( 'staging' ) ).toBeNull();
		expect( parseEditorTarget( { kind: 'staging' } ) ).toBeNull();
		expect( parseEditorTarget( 42 ) ).toBeNull();
	} );

	it( 'normalizes string shorthands with default labels and details', () => {
		expect( parseEditorTarget( 'preview' ) ).toEqual( {
			kind: 'preview',
			label: 'Editing Preview',
			detail: 'Changes stay in this preview.',
		} );
		expect( parseEditorTarget( 'DRAFT' ) ).toEqual( {
			kind: 'draft',
			label: 'Editing Draft',
			detail: 'Changes stay in this draft.',
		} );
		expect( parseEditorTarget( ' live ' ) ).toEqual( {
			kind: 'live',
			label: 'Editing Live',
			detail: null,
		} );
	} );

	it( 'sanitizes custom labels and details and respects explicit null detail', () => {
		expect(
			parseEditorTarget( {
				kind: 'preview',
				label: "  Editing Preview\tv12\n",
				detail: '  Changes stay in v12. ',
			} )
		).toEqual( {
			kind: 'preview',
			label: 'Editing Preview v12',
			detail: 'Changes stay in v12.',
		} );

		expect(
			parseEditorTarget( {
				kind: 'preview',
				label: 'Editing Preview v4',
				detail: null,
			} )
		).toEqual( {
			kind: 'preview',
			label: 'Editing Preview v4',
			detail: null,
		} );
	} );

	it( 'resolves camelCase and snake_case keys from boot context', () => {
		expect(
			resolveEditorTarget( {
				editorTarget: { kind: 'live', label: 'Editing Live v3' },
			} )
		).toEqual( {
			kind: 'live',
			label: 'Editing Live v3',
			detail: null,
		} );

		expect(
			resolveEditorTarget( {
				editor_target: 'preview',
			} )
		).toEqual( {
			kind: 'preview',
			label: 'Editing Preview',
			detail: 'Changes stay in this preview.',
		} );
	} );
} );

describe( 'EditorTargetBanner', () => {
	it( 'renders nothing when no target is configured', () => {
		const { container } = render( <EditorTargetBanner target={ null } /> );
		expect( container.firstChild ).toBeNull();
	} );

	it( 'renders preview banner with status role, kind class, label, and detail', () => {
		render(
			<EditorTargetBanner
				target={ {
					kind: 'preview',
					label: 'Editing Preview v7',
					detail: 'Changes stay in this preview.',
				} }
			/>
		);

		const status = screen.getByRole( 'status' );
		expect( status ).toHaveClass(
			'spacepress-admin-editor-target',
			'is-preview'
		);
		expect( status ).toHaveAttribute( 'data-editor-target', 'preview' );
		expect( status ).toHaveTextContent( 'Editing Preview v7' );
		expect( status ).toHaveTextContent( 'Changes stay in this preview.' );
	} );

	it( 'renders live banner without detail text by default', () => {
		render( <EditorTargetBanner target="live" /> );

		const status = screen.getByRole( 'status' );
		expect( status ).toHaveClass(
			'spacepress-admin-editor-target',
			'is-live'
		);
		expect( status ).toHaveTextContent( 'Editing Live' );
		expect(
			status.querySelector( '.spacepress-admin-editor-target__detail' )
		).toBeNull();
	} );

	it( 'renders draft banner with draft styling and default detail', () => {
		render( <EditorTargetBanner target="draft" /> );

		const status = screen.getByRole( 'status' );
		expect( status ).toHaveClass(
			'spacepress-admin-editor-target',
			'is-draft'
		);
		expect( status ).toHaveTextContent( 'Editing Draft' );
		expect( status ).toHaveTextContent( 'Changes stay in this draft.' );
	} );
} );
