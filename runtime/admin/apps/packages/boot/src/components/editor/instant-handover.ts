import { useEffect, useRef } from 'react';
import { dispatch, select } from '@wordpress/data';
import { store as blockStore } from '@wordpress/block-editor';
import { store as editorStore } from '@wordpress/editor';
import { isEmbedded } from '../../embed';
import type { PageEditing } from '../../store/types';

type HandoverStep =
	| { kind: 'core-text'; blockIndex: number; from: string; to: string }
	| { kind: 'tsx-field'; path: string; record: number | null; from: string; to: string };

type ActiveField =
	| { kind: 'core-text'; blockIndex: number; selectionStart: number; selectionEnd: number }
	| { kind: 'tsx-field'; path: string; selectionStart: number; selectionEnd: number };

type HandoverMessage = {
	type: 'spacepress:handover';
	steps: HandoverStep[];
	active: ActiveField | null;
	scrollY?: number;
	pendingSave?: boolean;
};

type TailMessage = {
	type: 'spacepress:handover-tail';
	text: string;
};

type InlineApi = {
	change: (
		attributes: Record< string, unknown >,
		path: string,
		value: unknown,
		required?: string[]
	) => Record< string, unknown >;
};

type ComponentTextApi = {
	edit: ( record: number, values: Record< string, unknown >, options?: Record< string, unknown > ) => void;
};

type EditorWindowGlobals = {
	spInline?: InlineApi;
	spComponentText?: ComponentTextApi;
	spContentBlocks?: Record< string, { required?: string[] } >;
};

function editorGlobals(): EditorWindowGlobals {
	return window as unknown as EditorWindowGlobals;
}

function escapeHtml( text: string ): string {
	return text
		.replace( /&/g, '&amp;' )
		.replace( /</g, '&lt;' )
		.replace( />/g, '&gt;' )
		.replace( /"/g, '&quot;' );
}

function setTextCaret( element: HTMLElement, start: number, end: number ): void {
	const doc = element.ownerDocument;
	const selection = doc.getSelection();
	if ( ! selection ) return;
	const walker = doc.createTreeWalker( element, NodeFilter.SHOW_TEXT );
	let node: Node | null = walker.nextNode();
	let offset = 0;
	let anchorNode: Node = element;
	let anchorOffset = 0;
	let focusNode: Node = element;
	let focusOffset = 0;
	let foundStart = false;
	let foundEnd = false;
	let lastText: Node | null = null;
	while ( node ) {
		lastText = node;
		const len = node.textContent?.length ?? 0;
		if ( ! foundStart && start <= offset + len ) {
			anchorNode = node;
			anchorOffset = Math.max( 0, start - offset );
			foundStart = true;
		}
		if ( ! foundEnd && end <= offset + len ) {
			focusNode = node;
			focusOffset = Math.max( 0, end - offset );
			foundEnd = true;
			break;
		}
		offset += len;
		node = walker.nextNode();
	}
	if ( ! foundStart && lastText ) {
		anchorNode = lastText;
		anchorOffset = lastText.textContent?.length ?? 0;
	}
	if ( ! foundEnd ) {
		focusNode = anchorNode;
		focusOffset = anchorOffset;
	}
	try {
		selection.setBaseAndExtent( anchorNode, anchorOffset, focusNode, focusOffset );
	} catch {
		// Fall back to end of element if range offsets cannot be placed.
	}
}

function triggerGutenbergSave(): void {
	const tryClick = ( attempt: number ) => {
		const buttons = Array.from( document.querySelectorAll< HTMLButtonElement >( '.editor-header button' ) );
		const save = buttons.find( ( btn ) => {
			const label = ( btn.getAttribute( 'aria-label' ) || btn.textContent || '' ).trim();
			return ( label === 'Save' || label === 'Publish' ) && ! btn.disabled && btn.getAttribute( 'aria-disabled' ) !== 'true';
		} );
		if ( save ) {
			save.click();
			return;
		}
		if ( attempt < 40 ) {
			setTimeout( () => tryClick( attempt + 1 ), 50 );
		}
	};
	tryClick( 0 );
}

/**
 * Coordinates the instant live-DOM editing surface in `dev-bar.js` with the real Gutenberg
 * editor iframe: signals readiness once the canvas is mounted and replays any early edits,
 * undo steps, caret placement, and pending saves into WordPress's real stores.
 */
export function useInstantHandover(
	body: HTMLElement | null,
	postType: string,
	postId: string,
	page: PageEditing | null,
	siteReady: boolean
) {
	const announcedRef = useRef< string | null >( null );
	const activeElRef = useRef< HTMLElement | null >( null );

	useEffect( () => {
		if ( ! isEmbedded() || window.parent === window || ! page || ! body ) return;

		const applySteps = ( steps: HandoverStep[] ) => {
			const blocks = select( blockStore );
			const blockDispatch = dispatch( blockStore );
			const order = blocks.getBlockOrder();

			for ( const step of steps ) {
				if ( step.kind === 'core-text' ) {
					const clientId = order[ step.blockIndex ];
					if ( ! clientId ) continue;
					blockDispatch.updateBlockAttributes( clientId, {
						content: escapeHtml( step.to ),
					} );
				} else if ( step.kind === 'tsx-field' ) {
					const globals = editorGlobals();
					if ( typeof step.record === 'number' && globals.spComponentText ) {
						globals.spComponentText.edit( step.record, { [ step.path ]: step.to }, { isCached: false } );
					} else {
						const clientId = order[ 0 ];
						if ( ! clientId ) continue;
						const current = ( blocks.getBlockAttributes( clientId ) ?? {} ) as Record< string, unknown >;
						const blockName = blocks.getBlockName( clientId );
						const spec = blockName ? globals.spContentBlocks?.[ blockName ] : undefined;
						const next = globals.spInline
							? globals.spInline.change( current, step.path, step.to, spec?.required )
							: { [ step.path ]: step.to };
						blockDispatch.updateBlockAttributes( clientId, next );
					}
				}
			}
		};

		const focusTarget = ( active: ActiveField | null, scrollY?: number ) => {
			if ( typeof scrollY === 'number' && scrollY > 0 ) {
				body.ownerDocument.defaultView?.scrollTo( 0, scrollY );
			}
			if ( ! active ) {
				activeElRef.current = null;
				return;
			}
			const order = select( blockStore ).getBlockOrder();
			if ( active.kind === 'core-text' ) {
				const clientId = order[ active.blockIndex ];
				if ( ! clientId ) return;
				void dispatch( blockStore ).selectBlock( clientId );
				const blockEl = body.querySelector< HTMLElement >( `[data-block="${ clientId }"]` );
				const editable = blockEl?.matches( '[contenteditable="true"]' )
					? blockEl
					: blockEl?.querySelector< HTMLElement >( '[contenteditable="true"]' ) ?? blockEl;
				if ( editable ) {
					activeElRef.current = editable;
					editable.focus( { preventScroll: true } );
					setTextCaret( editable, active.selectionStart, active.selectionEnd );
				}
			} else if ( active.kind === 'tsx-field' ) {
				const selector = `[data-sp-edit="${ CSS.escape( active.path ) }"]`;
				const fieldEl = body.querySelector< HTMLElement >( selector );
				if ( fieldEl ) {
					activeElRef.current = fieldEl;
					// Clicking activates blocks.js's plaintext-only editing session cleanly.
					fieldEl.click();
					setTextCaret( fieldEl, active.selectionStart, active.selectionEnd );
				}
			}
		};

		const onMessage = ( event: MessageEvent ) => {
			if ( event.source !== window.parent || event.origin !== window.location.origin ) return;
			const data = event.data as HandoverMessage | TailMessage | null;
			if ( ! data || typeof data !== 'object' ) return;

			if ( data.type === 'spacepress:handover' ) {
				const steps = Array.isArray( data.steps ) ? data.steps : [];
				if ( steps.length ) {
					applySteps( steps );
				}
				const finish = () => {
					focusTarget( data.active ?? null, data.scrollY );
					window.parent.postMessage(
						{ type: 'spacepress:handover-done', postType, postId },
						window.location.origin
					);
					if ( data.pendingSave ) {
						triggerGutenbergSave();
					}
				};
				if ( steps.length ) {
					requestAnimationFrame( () => requestAnimationFrame( finish ) );
				} else {
					finish();
				}
			} else if ( data.type === 'spacepress:handover-tail' && data.text ) {
				const target = activeElRef.current;
				if ( target && target.isConnected ) {
					target.focus( { preventScroll: true } );
					try {
						target.ownerDocument.execCommand( 'insertText', false, data.text );
					} catch {
						// Ignore if execCommand is unavailable.
					}
				}
			}
		};

		window.addEventListener( 'message', onMessage );
		return () => window.removeEventListener( 'message', onMessage );
	}, [ body, postType, postId, page ] );

	useEffect( () => {
		if ( ! isEmbedded() || window.parent === window || ! page || ! body || ! siteReady ) return;
		const key = `${ postType }:${ postId }`;
		if ( announcedRef.current === key ) return;

		let cancelled = false;
		const announceIfReady = () => {
			if ( cancelled || announcedRef.current === key ) return false;
			const editor = select( editorStore );
			if ( editor.getCurrentPostType() !== postType || String( editor.getCurrentPostId() ) !== postId ) {
				return false;
			}
			const order = select( blockStore ).getBlockOrder();
			if ( ! order.length ) return false;
			if ( postType === 'sp_tsx_page' && ! body.querySelector( '[data-sp-edit]' ) ) {
				return false;
			}
			// Wait for the root container and first rendered block element in the canvas iframe.
			if ( ! body.querySelector( '.is-root-container' ) || ! body.querySelector( `[data-block="${ order[ 0 ] }"]` ) ) {
				return false;
			}
			announcedRef.current = key;
			window.parent.postMessage(
				{ type: 'spacepress:editor-ready', postType, postId },
				window.location.origin
			);
			return true;
		};

		if ( announceIfReady() ) return;
		const observer = new MutationObserver( () => {
			if ( announceIfReady() ) observer.disconnect();
		} );
		observer.observe( body, { childList: true, subtree: true, attributes: true } );
		const poll = window.setInterval( () => {
			if ( announceIfReady() ) {
				observer.disconnect();
				window.clearInterval( poll );
			}
		}, 30 );
		return () => {
			cancelled = true;
			observer.disconnect();
			window.clearInterval( poll );
		};
	}, [ body, postType, postId, page, siteReady ] );
}
