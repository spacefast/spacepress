import { useState } from 'react';
import apiFetch from '@wordpress/api-fetch';
import { Button, CheckboxControl, Modal, Notice } from '@wordpress/components';
import { __, sprintf } from '@wordpress/i18n';
import { errorMessage } from '@spacepress-admin/admin-toolkit';
import type { VersionState } from '../studio/use-versions';

/** Which pages of their own saved version someone wants to bring to a chat. Nothing is sent from here. */
export function ChatPages( { versions, close }: { versions: VersionState; close: () => void } ) {
	const [ draft ] = useState( versions.draft );
	const [ chosen, setChosen ] = useState( () => versions.versions.find( ( { id } ) => id === draft?.id )?.chat ?? [] );
	const [ busy, setBusy ] = useState( false );
	const [ error, setError ] = useState( '' );
	if ( ! draft ) return null;
	async function save() {
		setBusy( true );
		setError( '' );
		try {
			await apiFetch( { path: `/spacepress-admin/v1/reviews/${ draft!.id }/chat`, method: 'POST', data: { pages: chosen } } );
			await versions.reload();
			close();
		} catch ( reason ) {
			setError( errorMessage( reason, __( 'The pages could not be chosen. Try again.', 'spacepress-admin' ) ) );
			setBusy( false );
		}
	}
	return (
		<Modal title={ sprintf( /* translators: %d: version number. */ __( 'Choose pages of Version %d for a chat', 'spacepress-admin' ), draft.number ) } className="studio-chat" onRequestClose={ close }>
			<p>{ __( 'The review card in your own chat will have these pages selected. The chat gets their text only when you press “Tell the chat” there. Editor notes, names of others and changes after this version are never included.', 'spacepress-admin' ) }</p>
			{ error && <Notice status="error" isDismissible={ false }>{ error }</Notice> }
			{ draft.items.map( ( { id, title } ) => (
				<CheckboxControl key={ id } __nextHasNoMarginBottom label={ title || __( '(no title)', 'spacepress-admin' ) } checked={ chosen.includes( id ) } disabled={ busy }
					onChange={ ( on ) => setChosen( on ? [ ...chosen, id ] : chosen.filter( ( page ) => page !== id ) ) } />
			) ) }
			<footer>
				<Button variant="tertiary" onClick={ close }>{ __( 'Cancel', 'spacepress-admin' ) }</Button>
				<Button variant="primary" isBusy={ busy } disabled={ busy } onClick={ () => void save() }>{ __( 'Use these pages', 'spacepress-admin' ) }</Button>
			</footer>
		</Modal>
	);
}
