import { useState } from 'react';
import apiFetch from '@wordpress/api-fetch';
import { Button, Modal, Notice, TextControl } from '@wordpress/components';
import { copy } from '@wordpress/icons';
import { __ } from '@wordpress/i18n';
import { IconButton } from '@wordpress/ui';
import { errorMessage } from '@spacepress-admin/admin-toolkit';

export function NewFromPage( { postId, postType }: { postId: string; postType: string } ) {
	const [ open, setOpen ] = useState( false );
	if ( postType !== 'page' ) return null;
	return (
		<>
			<IconButton variant="minimal" tone="neutral" icon={ copy }
				label={ __( 'Create page from this', 'spacepress-admin' ) } onClick={ () => setOpen( true ) } />
			{ open && <CopyDialog key={ postId } postId={ postId } close={ () => setOpen( false ) } /> }
		</>
	);
}

function CopyDialog( { postId, close }: { postId: string; close: () => void } ) {
	const [ title, setTitle ] = useState( '' );
	const [ slug, setSlug ] = useState( '' );
	const [ saving, setSaving ] = useState( false );
	const [ error, setError ] = useState( '' );
	const [ edit, setEdit ] = useState( '' );

	async function create() {
		if ( saving || ! title.trim() ) return;
		setSaving( true );
		setError( '' );
		try {
			const draft = await apiFetch< { edit: string } >( {
				path: '/spacepress-admin/v1/pages/' + postId + '/copy',
				method: 'POST',
				data: { title: title.trim(), slug: slug.trim() },
			} );
			setEdit( draft.edit );
		} catch ( reason ) {
			setError( errorMessage( reason, __( 'Unable to create the draft. Try again.', 'spacepress-admin' ) ) );
		} finally {
			setSaving( false );
		}
	}

	return (
		<Modal title={ edit ? __( 'Draft created', 'spacepress-admin' ) : __( 'Create page from this', 'spacepress-admin' ) }
			onRequestClose={ () => { if ( ! saving ) close(); } } isDismissible={ ! saving }>
			{ edit ? (
				<>
					<p>{ __( 'Your new page is a draft. The original page is unchanged.', 'spacepress-admin' ) }</p>
					<Button variant="primary" href={ edit } target="_blank" rel="noopener noreferrer" onClick={ close }>
						{ __( 'Open draft in a new tab', 'spacepress-admin' ) }
					</Button>
				</>
			) : (
				<form onSubmit={ ( event ) => { event.preventDefault(); void create(); } }>
					<p>{ __( 'Start a WordPress draft with this page’s saved blocks and layout. Unsaved edits stay here.', 'spacepress-admin' ) }</p>
					{ error && <Notice status="error" isDismissible={ false }>{ error }</Notice> }
					<TextControl label={ __( 'Page title', 'spacepress-admin' ) } required disabled={ saving }
						__next40pxDefaultSize __nextHasNoMarginBottom value={ title } onChange={ setTitle } />
					<TextControl label={ __( 'Slug', 'spacepress-admin' ) } disabled={ saving }
						help={ __( 'Leave blank to use the page title.', 'spacepress-admin' ) }
						__next40pxDefaultSize __nextHasNoMarginBottom value={ slug } onChange={ setSlug } />
					<Button type="submit" variant="primary" isBusy={ saving } disabled={ saving || ! title.trim() }>
						{ __( 'Create draft', 'spacepress-admin' ) }
					</Button>
				</form>
			) }
		</Modal>
	);
}
