import { __unstableSerializeAndClean as serializeAndClean, parse, type Block } from '@wordpress/blocks';
import { store as coreStore } from '@wordpress/core-data';
import type { useRegistry } from '@wordpress/data';
import isEqual from 'fast-deep-equal';
import { pageKey } from '../pages/workspace';
import { DOCUMENT, rawOf, withToken } from '../studio/held';
import { coedited } from './rooms';

type Registry = ReturnType< typeof useRegistry >;
type Row = Record< string, unknown >;

const own = ( value: unknown ) => {
	if ( ! value || typeof value !== 'object' ) return value;
	const { [ DOCUMENT ]: _document, ...rest } = value as Row;
	return rest;
};
// A React page's block names the copy it was read from, and lists notes for this editor alone.
const plain = ( content: string ) => withToken( content.replace( /,?"metadata":\{"noteId":\[[\d,]*\]\}/g, '' ), '' );

const written = new Map< string, { content: string; text: string } >();
/** Saved text as Gutenberg writes the same blocks, so that only a change of theirs is a difference. */
function asWritten( key: string, content: string ) {
	const last = written.get( key );
	if ( last?.content === content ) return last.text;
	const text = plain( serializeAndClean( parse( content ) ) );
	written.set( key, { content, text } );
	return text;
}

/**
 * The text that a record's edits would save. Gutenberg writes blocks out only when they are sent. Where
 * people edit together, the text beside the blocks can be the one from before.
 */
export function textOf( registry: Registry, name: string, id: number | string, content: unknown, shared: boolean ) {
	const record = registry.select( coreStore ).getEditedEntityRecord( 'postType', name, id ) as { blocks?: Block[] } | false;
	if ( shared && record && record.blocks ) return serializeAndClean( record.blocks );
	return typeof content === 'function' ? ( content as ( record: unknown ) => string )( record ) : content;
}

/** What a record's unsaved edits are, and what a save would send of them. */
export function changeOf( registry: Registry, name: string, id: number | string ) {
	const edits = registry.select( coreStore ).getEntityRecordNonTransientEdits( 'postType', name, id ) as Row & { content?: unknown };
	// Gutenberg writes blocks out as text only when they are sent.
	const data: typeof edits = 'content' in edits ? { ...edits, content: textOf( registry, name, id, edits.content, coedited( name ) ) } : edits;
	return { edits, data };
}

const looked = new Map< string, unknown[] >();
/** Forgets edits that say what is saved already. Gutenberg counts every change that arrives as one to save. */
export function settle( registry: Registry, name: string, id: number | string ) {
	const core = registry.select( coreStore );
	const row = core.getEntityRecord( 'postType', name, id ) as Row | undefined;
	const edits = core.getEntityRecordNonTransientEdits( 'postType', name, id ) as Row;
	if ( ! row || ! Object.keys( edits ).length || core.isSavingEntityRecord( 'postType', name, id ) ) return;
	const key = pageKey( name, id );
	const { blocks } = core.getEditedEntityRecord( 'postType', name, id ) as { blocks?: unknown };
	const now = [ row, blocks, ...Object.values( edits ) ];
	const before = looked.get( key );
	if ( before && before.length === now.length && before.every( ( value, at ) => value === now[ at ] ) ) return;
	looked.set( key, now );
	const same = Object.entries( edits ).filter( ( [ field, value ] ) => {
		const saved = rawOf( row[ field ] );
		if ( field !== 'content' ) return isEqual( own( saved ), own( value ) );
		const text = textOf( registry, name, id, value, true );
		return typeof saved === 'string' && typeof text === 'string' && plain( text ) === asWritten( key, saved );
	} );
	// The same as after a save: these edits are what the record has.
	if ( same.length ) void registry.dispatch( coreStore ).receiveEntityRecords( 'postType', name, [ row ], undefined, false, Object.fromEntries( same ) );
}
