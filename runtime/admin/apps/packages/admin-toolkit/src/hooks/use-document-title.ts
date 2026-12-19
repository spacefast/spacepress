import { useEffect } from '@wordpress/element';
import { useSelect } from '@wordpress/data';
import { store as coreStore } from '@wordpress/core-data';
import { decodeEntities } from '@wordpress/html-entities';
import { __ } from '@wordpress/i18n';
import { speak } from '@wordpress/a11y';
import type { UnstableBase } from '@wordpress/core-data';

export const DEFAULT_SITE_NAME = 'SpacePress Admin';

// Module-level flag to skip the initial page load announcement.
// A ref wouldn't work here because useDocumentTitle unmounts/remounts per route.
let hasNavigated = false;

export function useSiteName(): string {
	return useSelect( ( select ) => {
		const base = select( coreStore ).getEntityRecord< UnstableBase >(
			'root',
			'__unstableBase'
		);
		if ( base?.name ) return decodeEntities( base.name );
		const boot = window.spAdmin;
		if (
			boot && typeof boot === 'object' && 'documentTitle' in boot &&
			typeof boot.documentTitle === 'string' && boot.documentTitle
		) {
			return boot.documentTitle;
		}
		return document.body.classList.contains( 'is-embedded' )
			? __( 'Content', 'spacepress-admin' )
			: DEFAULT_SITE_NAME;
	}, [] );
}

/** The document title format: `Title ‹ Parent — Site`, without the parent when there is none. */
export function formatDocumentTitle(
	title: string,
	parent: string | undefined,
	siteName: string
): string {
	const pageTitle = parent ? `${ title } \u2039 ${ parent }` : title;
	return `${ pageTitle } \u2014 ${ siteName }`;
}

export default function useDocumentTitle( title?: string, parent?: string ) {
	const siteName = useSiteName();

	useEffect( () => {
		if ( title ) {
			document.title = formatDocumentTitle( title, parent, siteName );

			if ( hasNavigated ) {
				speak( title, 'assertive' );
			} else {
				hasNavigated = true;
			}
		}
	}, [ title, parent, siteName ] );
}
