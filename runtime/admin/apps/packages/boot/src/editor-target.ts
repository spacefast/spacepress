import { __ } from '@wordpress/i18n';
import type { EditorTarget, EditorTargetKind } from './store/types';

const VALID_KINDS = new Set< EditorTargetKind >( [ 'preview', 'draft', 'live' ] );
const CONTROL_CHARS = /[\x00-\x1F\x7F]+/g;

function cleanText( value: unknown, maxLength: number ): string | null {
	if ( typeof value !== 'string' ) {
		return null;
	}
	const trimmed = value.replace( CONTROL_CHARS, ' ' ).trim();
	if ( ! trimmed ) {
		return null;
	}
	return trimmed.slice( 0, maxLength );
}

function defaultLabel( kind: EditorTargetKind ): string {
	if ( kind === 'preview' ) {
		return __( 'Editing Preview', 'spacepress-admin' );
	}
	if ( kind === 'draft' ) {
		return __( 'Editing Draft', 'spacepress-admin' );
	}
	return __( 'Editing Live', 'spacepress-admin' );
}

function defaultDetail( kind: EditorTargetKind ): string | null {
	if ( kind === 'preview' ) {
		return __( 'Changes stay in this preview.', 'spacepress-admin' );
	}
	if ( kind === 'draft' ) {
		return __( 'Changes stay in this draft.', 'spacepress-admin' );
	}
	return null;
}

/**
 * Validates and normalizes an editor-target descriptor from boot context or props.
 * Accepts either a kind shorthand (`'preview' | 'draft' | 'live'`) or an object
 * `{ kind, label?, detail? }`.
 */
export function parseEditorTarget( value: unknown ): EditorTarget | null {
	if ( typeof value === 'string' ) {
		const normalized = value.trim().toLowerCase() as EditorTargetKind;
		if ( ! VALID_KINDS.has( normalized ) ) {
			return null;
		}
		return {
			kind: normalized,
			label: defaultLabel( normalized ),
			detail: defaultDetail( normalized ),
		};
	}

	if ( ! value || typeof value !== 'object' ) {
		return null;
	}

	const raw = value as Record< string, unknown >;
	const rawKind =
		typeof raw.kind === 'string'
			? ( raw.kind.trim().toLowerCase() as EditorTargetKind )
			: null;
	if ( ! rawKind || ! VALID_KINDS.has( rawKind ) ) {
		return null;
	}

	const label = cleanText( raw.label, 120 ) ?? defaultLabel( rawKind );
	const detail = Object.hasOwn( raw, 'detail' )
		? cleanText( raw.detail, 240 )
		: defaultDetail( rawKind );

	return {
		kind: rawKind,
		label,
		detail,
	};
}

/** Resolves `editorTarget` (or snake_case `editor_target`) from a boot context record. */
export function resolveEditorTarget(
	context?: Record< string, unknown > | null
): EditorTarget | null {
	if ( ! context ) {
		return null;
	}
	return parseEditorTarget( context.editorTarget ?? context.editor_target );
}
