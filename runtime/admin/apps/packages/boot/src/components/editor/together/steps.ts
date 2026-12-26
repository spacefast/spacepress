import { store as coreStore } from '@wordpress/core-data';
import type { useRegistry } from '@wordpress/data';
import { unlock } from '@spacepress-admin/admin-toolkit';

type Entry = { id: string | { kind: string; name: string; recordId: string | number }; changes: Record< string, { from: unknown; to: unknown } > };
type History = { addRecord: ( record?: Entry[], staged?: boolean ) => void; undo: () => Entry[] | undefined; redo: () => Entry[] | undefined };

const MARK = 'spacepress/theirs';
const wrapped = new WeakSet< History >();
/** Pages whose steps in reach are from before someone else's text came, and how many times it came since. */
const before = new Map< string, number >();
let count = 0;

/**
 * Someone else's text took the place of this person's saved text, on a page that one person edits at a time.
 * A step from before that would put the old text back over theirs, so Undo passes over it. Steps on other
 * pages, and later ones on this page, stay as they are.
 */
export function theirs( registry: ReturnType< typeof useRegistry >, key: string ) {
	const history = ( unlock( registry.select( coreStore ) ) as { getUndoManager: () => History } ).getUndoManager();
	if ( ! wrapped.has( history ) ) {
		wrapped.add( history );
		const { undo, redo } = history;
		// Core goes on to the next step when one has nothing left to change.
		const pass = ( record: Entry[] | undefined, by: 1 | -1 ) => record?.filter( ( { id } ) => {
			if ( typeof id === 'string' ) return true;
			const at = `${ id.name }/${ id.recordId }`;
			if ( id.kind !== MARK ) return ! before.get( at );
			before.set( at, ( before.get( at ) ?? 0 ) + by );
			return false;
		} );
		history.undo = () => pass( undo(), 1 );
		history.redo = () => pass( redo(), -1 );
	}
	void registry.dispatch( coreStore ).__unstableCreateUndoLevel();
	const [ , name, recordId ] = /^(.+)\/([^/]+)$/.exec( key )!;
	history.addRecord( [ { id: { kind: MARK, name, recordId }, changes: { text: { from: count, to: ++count } } } ] );
}
