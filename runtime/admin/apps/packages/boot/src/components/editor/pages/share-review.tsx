import { useState } from 'react';
import apiFetch from '@wordpress/api-fetch';
import { Button, Modal, Notice, TextControl } from '@wordpress/components';
import { store as coreStore } from '@wordpress/core-data';
import { useDispatch, useRegistry, useSelect } from '@wordpress/data';
import { __, _n, sprintf } from '@wordpress/i18n';
import { store as noticesStore } from '@wordpress/notices';
import { useNavigate } from '@wordpress/route';
import { errorMessage } from '@spacepress-admin/admin-toolkit';
import { coedited } from '../together/rooms';
import { textOf } from '../together/settle';
import { seenRecords } from './workspace';

type Change = { name: string; key: number | string; title: string };
type Edits = Record< string, unknown > & { content?: unknown };

const PATHS: Record< string, string > = { page: 'pages', sp_tsx_page: 'sp-tsx-pages', sp_tsx_text: 'sp-tsx-text' };
const REVIEWS = '/spacepress-admin/v1/reviews';

/** Sends the saves that Save would send, to be kept in a review instead. Edits stay until every one is there. */
export function ShareReview( { close }: { close: () => void } ) {
	const registry = useRegistry();
	const navigate = useNavigate();
	const { createSuccessNotice } = useDispatch( noticesStore );
	const { clearEntityRecordEdits } = useDispatch( coreStore );
	const dirty = useSelect( ( select ) => select( coreStore ).__experimentalGetDirtyEntityRecords(), [] );
	const changes: Change[] = dirty.flatMap( ( { kind, name, key, title } ) =>
		kind === 'postType' && key !== undefined && Object.hasOwn( PATHS, name ) ? [ { name, key, title: title || __( '(no title)', 'spacepress-admin' ) } ] : [] );
	const others = dirty.length - changes.length;
	const [ title, setTitle ] = useState( '' );
	const [ sharing, setSharing ] = useState( false );
	const [ error, setError ] = useState( '' );

	async function share() {
		if ( sharing || ! changes.length ) return;
		setSharing( true );
		setError( '' );
		try {
			const core = registry.select( coreStore );
			const { id } = await apiFetch< { id: number } >( { path: REVIEWS, method: 'POST', data: { title: title.trim() } } );
			for ( const { name, key } of changes ) {
				const edits = core.getEntityRecordNonTransientEdits( 'postType', name, key ) as Edits;
				// Gutenberg writes blocks out as text only when they are sent.
				const data = 'content' in edits ? { ...edits, content: textOf( registry, name, key, edits.content, coedited( name ) ) } : edits;
				await apiFetch( { path: `/wp/v2/${ PATHS[ name ] }/${ key }`, method: 'POST', data: { ...data, sp_review: id } } );
			}
			await apiFetch( { path: `${ REVIEWS }/${ id }/seal`, method: 'POST', data: { count: changes.length } } );
			// In one step, and not one that Undo could have made.
			registry.batch( () => {
				for ( const { name, key } of changes ) {
					// Others still have these changes on their page. Here they stay too.
					if ( coedited( name ) ) continue;
					seenRecords.delete( name + '/' + key );
					void clearEntityRecordEdits( 'postType', name, key );
				}
			} );
			close();
			if ( changes.some( ( { name } ) => coedited( name ) ) ) {
				void createSuccessNotice( __( 'Shared for review. The pages stay open here with your changes.', 'spacepress-admin' ), { type: 'snackbar' } );
				return;
			}
			// The leave prompt goes by the last render.
			await new Promise( ( resolve ) => setTimeout( resolve ) );
			await navigate( { to: '/reviews/' + id } );
		} catch ( reason ) {
			setError( errorMessage( reason, __( 'The changes could not be shared. They are still here.', 'spacepress-admin' ) ) );
			setSharing( false );
		}
	}

	return (
		<Modal title={ __( 'Share for review', 'spacepress-admin' ) } onRequestClose={ () => { if ( ! sharing ) close(); } } isDismissible={ ! sharing }>
			<form className="spacepress-share-review" onSubmit={ ( event ) => { event.preventDefault(); void share(); } }>
				<p>{ __( 'Anyone who can edit these pages can preview the changes and publish them together. Visitors see nothing until then.', 'spacepress-admin' ) }</p>
				<ul>{ changes.map( ( change ) => <li key={ change.name + change.key }>{ change.title }</li> ) }</ul>
				{ others > 0 && <p>{ sprintf( /* translators: %d: number of changes. */ _n( '%d other change is not part of a page. It stays here for you to save.', '%d other changes are not part of a page. They stay here for you to save.', others, 'spacepress-admin' ), others ) }</p> }
				{ error && <Notice status="error" isDismissible={ false }>{ error }</Notice> }
				<TextControl __next40pxDefaultSize __nextHasNoMarginBottom label={ __( 'Name', 'spacepress-admin' ) } value={ title } onChange={ setTitle }
					placeholder={ __( 'June programme', 'spacepress-admin' ) } disabled={ sharing } />
				<Button type="submit" variant="primary" isBusy={ sharing } disabled={ sharing || ! changes.length }>{ __( 'Share', 'spacepress-admin' ) }</Button>
			</form>
		</Modal>
	);
}
