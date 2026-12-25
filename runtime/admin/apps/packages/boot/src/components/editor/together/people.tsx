import { useState } from 'react';
import { Dropdown, MenuGroup, MenuItem, NavigableMenu } from '@wordpress/components';
import { __, _n, sprintf } from '@wordpress/i18n';
import type { Page } from '../pages/workspace';
import { inkOn, type Person } from './use-people';

/** One person. Their initial stays when the picture cannot be loaded. */
export function Face( { person, size = 22 }: { person: Person; size?: number } ) {
	const [ broken, setBroken ] = useState( false );
	return (
		<span className="studio-face" title={ person.name } style={ { '--size': size + 'px', '--person': person.color, '--person-ink': inkOn( person.color ) } as React.CSSProperties }>
			{ person.avatar && ! broken ? <img src={ person.avatar } alt="" onError={ () => setBroken( true ) } /> : Array.from( person.name )[ 0 ]?.toUpperCase() }
		</span>
	);
}

/** The people on one page, for its name on the canvas and in the list. */
export function FacesOn( { people, page }: { people: Person[]; page: string } ) {
	const there = people.filter( ( person ) => person.page === page );
	if ( ! there.length ) return null;
	return (
		<span className="studio-faces" role="img" aria-label={ sprintf( /* translators: %s: names. */ __( 'Here now: %s', 'spacepress-admin' ), there.map( ( { name } ) => name ).join( ', ' ) ) }>
			{ there.slice( 0, 3 ).map( ( person ) => <Face key={ person.user } person={ person } size={ 16 } /> ) }
			{ there.length > 3 && <small>+{ there.length - 3 }</small> }
		</span>
	);
}

/** Who else edits, and the ways to them. Nothing moves until someone asks for it here. */
export function PeopleMenu( { people, pages, following, go, follow }: { people: Person[]; pages: Page[]; following: number | null; go: ( person: Person ) => void; follow: ( person: Person | null ) => void } ) {
	if ( ! people.length ) return null;
	const where = ( person: Person ) => pages.find( ( page ) => page.key === person.page )?.title ?? __( 'Another page', 'spacepress-admin' );
	return (
		<Dropdown popoverProps={ { placement: 'bottom-end', offset: 6, className: 'studio-menu' } }
			renderToggle={ ( { isOpen, onToggle } ) => (
				<button type="button" className="studio-people" aria-haspopup="true" aria-expanded={ isOpen } onClick={ onToggle }
					aria-label={ sprintf( /* translators: 1: number of people, 2: names. */ _n( '%1$d other person is editing: %2$s', '%1$d other people are editing: %2$s', people.length, 'spacepress-admin' ), people.length, people.map( ( { name } ) => name ).join( ', ' ) ) }>
					{ people.slice( 0, 3 ).map( ( person ) => <Face key={ person.user } person={ person } /> ) }
					{ people.length > 3 && <small>+{ people.length - 3 }</small> }
				</button>
			) }
			renderContent={ ( { onClose } ) => (
				<NavigableMenu role="menu" aria-label={ __( 'People editing', 'spacepress-admin' ) }>
					{ people.map( ( person ) => (
						<MenuGroup key={ person.user } label={ sprintf( /* translators: 1: name, 2: page title. */ __( '%1$s · %2$s', 'spacepress-admin' ), person.name, where( person ) ) }>
							<MenuItem onClick={ () => { onClose(); go( person ); } }>{ sprintf( /* translators: %s: name. */ __( 'Go to %s', 'spacepress-admin' ), person.name ) }</MenuItem>
							<MenuItem onClick={ () => { onClose(); follow( following === person.user ? null : person ); } }>{ following === person.user
								? sprintf( /* translators: %s: name. */ __( 'Stop following %s', 'spacepress-admin' ), person.name )
								: sprintf( /* translators: %s: name. */ __( 'Follow %s', 'spacepress-admin' ), person.name ) }</MenuItem>
						</MenuGroup>
					) ) }
					<p className="studio-hint">{ __( 'They can edit these pages too, and see your changes as you type.', 'spacepress-admin' ) }</p>
				</NavigableMenu>
			) } />
	);
}
