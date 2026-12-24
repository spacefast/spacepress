import { useLayoutEffect, useState } from 'react';
import { Button, DropdownMenu, MenuGroup, MenuItem } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { brush, chevronDown, play, typography } from '@wordpress/icons';
import { dispatch, useSelect } from '@wordpress/data';
import { store as preferencesStore } from '@wordpress/preferences';

type Mode = 'content' | 'design' | 'interact';

// Both are in Options, under Appearance.
export const CANVAS_PREFERENCES = 'spacepress-admin';
dispatch( preferencesStore ).setDefaults( CANVAS_PREFERENCES, { markFields: true, pageStyles: true } );

// What can be edited, with or without the page's own styles.
const FIELDS = '.is-root-container:not(.is-preview-mode) :is(.sp-inline-preview, .sp-react-island-canvas)';
// A link is marked by its text or picture, or itself when neither can be edited.
const BARE_LINK = '[data-sp-edit-url]:not(:has([data-sp-edit], [data-sp-edit-media]))';
// Twice, to be as specific as the rule for a bare link.
const SHARED = '[data-sp-shared][data-sp-shared]';
const RESTING = ':not(:focus-visible, :hover, [data-sp-revealed])';
const FIELD_STYLES = `
	${ FIELDS } [data-sp-edit] { cursor: text }
	${ FIELDS } :is([data-sp-edit], [data-sp-edit-media], ${ BARE_LINK }):is(:focus-visible, :hover) {
		outline: 2px solid AccentColor;
		outline-offset: 3px;
		border-radius: 3px;
	}
	/* An outline takes no room, so marked text stays where visitors see it. The gray marks gradient text, whose own color is transparent. */
	body[data-sp-mark-fields] ${ FIELDS } :is([data-sp-edit], [data-sp-edit-media])${ RESTING },
	body[data-sp-mark-fields] ${ FIELDS } ${ BARE_LINK }${ RESTING } {
		outline: 1px dashed color-mix(in srgb, currentColor 35%, rgb(128 128 128 / 0.8));
		outline-offset: 3px;
	}
	/* The pieces of one sentence sit side by side, where wider marks would cross. */
	body[data-sp-mark-fields] ${ FIELDS } :is(sp-text, span, a, b, strong, em, i, code)[data-sp-edit]${ RESTING } {
		outline-offset: 0;
	}
	/* A text that other pages show too has the color Gutenberg gives synced patterns. */
	${ FIELDS } ${ SHARED }:is(:focus-visible, :hover) {
		outline-color: var(--wp-block-synced-color);
	}
	body[data-sp-mark-fields] ${ FIELDS } ${ SHARED }${ RESTING } {
		outline-color: color-mix(in srgb, var(--wp-block-synced-color) 75%, currentColor);
	}
	.is-root-container [data-sp-revealed] {
		outline: 2px solid AccentColor;
		outline-offset: 4px;
		border-radius: 3px;
	}
`;

export function useCanvasPreference( name: 'markFields' | 'pageStyles' ) {
	return useSelect( ( select ) => !! select( preferencesStore ).get( CANVAS_PREFERENCES, name ), [ name ] );
}

export function useCanvasMode( body: HTMLElement | null, postType: string, postId: string, preview: boolean ) {
	const [ editing, setEditing ] = useState< 'content' | 'design' >( 'design' );
	const [ interacting, setInteracting ] = useState( false );
	useLayoutEffect( () => {
		setEditing( 'design' );
		setInteracting( false );
	}, [ postType, postId, preview ] );

	// The component owns the whole document. Only its extracted values can be saved.
	const fixed = postType === 'sp_tsx_page';
	const mode: Mode = fixed ? 'content' : interacting ? 'interact' : editing;
	function choose( next: Mode ) {
		if ( next !== 'interact' ) setEditing( next );
		setInteracting( next === 'interact' );
	}

	useLayoutEffect( () => {
		if ( ! body || preview ) return;
		body.dataset.spEditorMode = mode;
		// The backing post title labels the editor. Only the component draws a title on the page.
		const style = fixed ? body.ownerDocument.createElement( 'style' ) : null;
		if ( style ) {
			style.textContent = `
				.editor-visual-editor__post-title-wrapper { display: none !important; }
				/* Gutenberg's room to scroll past the last block. A component's page ends at its footer. */
				body.editor-styles-wrapper::after { height: revert-layer; }
				/* The page is one block, so a frame around the selected block says nothing. */
				.is-root-container > .sp-inline-block::after { display: none !important; }
				body.editor-styles-wrapper .is-root-container,
				body.editor-styles-wrapper .is-root-container > .sp-inline-block {
					max-width: none !important;
					padding: 0;
					margin: 0;
				}
			`;
			body.ownerDocument.head.append( style );
		}
		return () => {
			style?.remove();
			delete body.dataset.spEditorMode;
		};
	}, [ body, preview, mode, fixed ] );

	useLayoutEffect( () => {
		if ( ! body || preview ) return;
		const style = body.ownerDocument.createElement( 'style' );
		style.textContent = FIELD_STYLES;
		body.ownerDocument.head.append( style );
		return () => style.remove();
	}, [ body, preview ] );

	// Only typing shows which text a field holds, so it is marked until the editor turns that off.
	const marked = useCanvasPreference( 'markFields' );
	useLayoutEffect( () => {
		if ( body && ! preview ) body.toggleAttribute( 'data-sp-mark-fields', marked && mode === 'content' );
	}, [ body, preview, marked, mode ] );

	return { mode, fixed, choose, exit: () => setInteracting( false ) };
}

export function ModePicker( { mode, choose }: { mode: Mode; choose: ( mode: Mode ) => void } ) {
	const options = {
		content: { icon: typography, title: __( 'Content', 'spacepress-admin' ), info: __( 'Edit fields and keep the layout in place.', 'spacepress-admin' ) },
		design: { icon: brush, title: __( 'Design', 'spacepress-admin' ), info: __( 'Insert, move and style blocks.', 'spacepress-admin' ) },
		interact: { icon: play, title: __( 'Interact', 'spacepress-admin' ), info: __( 'Try live components. App actions can affect real data.', 'spacepress-admin' ) },
	};
	return (
		<DropdownMenu label={ __( 'Editing mode', 'spacepress-admin' ) }
			text={ options[ mode ].title } icon={ chevronDown }
			toggleProps={ { size: 'compact', iconPosition: 'right' } }>
			{ ( { onClose } ) => (
				<MenuGroup>
					{ ( [ 'content', 'design', 'interact' ] as const ).map( ( value ) => (
						<MenuItem key={ value } role="menuitemradio" aria-label={ options[ value ].title } isSelected={ value === mode }
							icon={ options[ value ].icon } info={ options[ value ].info }
							onClick={ () => { onClose(); choose( value ); } }>
							{ options[ value ].title }
						</MenuItem>
					) ) }
				</MenuGroup>
			) }
		</DropdownMenu>
	);
}

// Gutenberg's preview hides the entire header and turns off its edit shortcuts.
// Keep an exit outside that header and leave local React interactions enabled.
export function InteractExit( { body, exit }: { body: HTMLElement | null; exit: () => void } ) {
	useLayoutEffect( () => {
		const doc = body?.ownerDocument;
		// Gutenberg's preview disables all descendants of each block. Let
		// interactive islands receive clicks even when page styling is off.
		const style = doc?.createElement( 'style' );
		if ( doc && style ) {
			style.textContent = `
				body[data-sp-editor-mode="interact"] .is-preview-mode .sp-react-island-block > .sp-react-island-canvas {
					pointer-events: auto;
				}
			`;
			doc.head.append( style );
		}
		function escape( event: KeyboardEvent ) {
			if ( event.key === 'Escape' && ! event.isComposing && ! event.defaultPrevented ) {
				event.preventDefault();
				exit();
			}
		}
		function preventNavigation( event: Event ) {
			const target = event.target as Element | null;
			if ( event.type === 'submit' || target?.closest( 'a[href], area[href]' ) ) {
				event.preventDefault();
				// App handlers still receive the event. Only native navigation is suppressed.
			}
		}
		document.addEventListener( 'keydown', escape );
		doc?.addEventListener( 'keydown', escape );
		doc?.addEventListener( 'click', preventNavigation, true );
		doc?.addEventListener( 'auxclick', preventNavigation, true );
		doc?.addEventListener( 'submit', preventNavigation, true );
		return () => {
			style?.remove();
			document.removeEventListener( 'keydown', escape );
			doc?.removeEventListener( 'keydown', escape );
			doc?.removeEventListener( 'click', preventNavigation, true );
			doc?.removeEventListener( 'auxclick', preventNavigation, true );
			doc?.removeEventListener( 'submit', preventNavigation, true );
		};
	}, [ body, exit ] );
	return (
		<div className="spacepress-interact-exit">
			<Button variant="primary" size="compact" onClick={ exit } shortcut="Esc">
				{ __( 'Back to editing', 'spacepress-admin' ) }
			</Button>
		</div>
	);
}
