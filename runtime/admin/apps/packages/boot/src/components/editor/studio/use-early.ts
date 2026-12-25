import { useEffect, useRef } from 'react';

const LATEST = 2000;
const EDITS = [ 'End', 'Home', 'Backspace' ];

type Early = { page: string; x: number; y: number; keys: string[] };

/**
 * A page is in sight a moment before its editor can take input. A press on it in that moment, and what
 * someone types right after, goes to the editor as soon as it is there.
 */
export function useEarly( { on, live, page, stage, body }: { on: boolean; live: boolean; page: string; stage: HTMLElement | null; body: HTMLElement | null } ) {
	const early = useRef< Early | null >( null );
	useEffect( () => {
		if ( ! on || ! stage ) return;
		const press = ( event: PointerEvent ) => {
			early.current = null;
			const sheet = live ? null : ( event.target as Element ).closest( '.studio-board[data-active] .studio-board__sheet' );
			if ( ! sheet || event.button !== 0 || ( event.target as Element ).closest( 'button' ) ) return;
			const box = sheet.getBoundingClientRect();
			const scale = box.width / ( sheet.querySelector( 'iframe' )?.offsetWidth || box.width );
			early.current = { page, x: ( event.clientX - box.left ) / scale, y: ( event.clientY - box.top ) / scale, keys: [] };
		};
		const type = ( event: KeyboardEvent ) => {
			const now = early.current;
			if ( ! now || event.altKey || event.isComposing ) return;
			const command = event.ctrlKey || event.metaKey;
			if ( command ? event.key.toLowerCase() !== 'a' : event.key.length > 1 && ! EDITS.includes( event.key ) ) return;
			now.keys.push( command ? 'All' : event.key );
			event.preventDefault();
			event.stopImmediatePropagation();
		};
		// The canvas has the focus before it has all of the text.
		const views = [ window, body?.ownerDocument.defaultView ].filter( ( view ) => !! view );
		for ( const view of views ) {
			view.addEventListener( 'pointerdown', press, true );
			view.addEventListener( 'keydown', type, true );
		}
		return () => {
			for ( const view of views ) {
				view.removeEventListener( 'pointerdown', press, true );
				view.removeEventListener( 'keydown', type, true );
			}
		};
	}, [ on, live, page, stage, body ] );

	useEffect( () => {
		const now = early.current;
		const doc = body?.ownerDocument;
		const view = doc?.defaultView;
		if ( ! live || ! now || ! doc || ! view ) return;
		if ( now.page !== page ) {
			early.current = null;
			return;
		}
		const until = performance.now() + LATEST;
		const selection = doc.getSelection();
		const editable = () => {
			const at = selection?.anchorNode;
			const element = at instanceof view.HTMLElement ? at : at?.parentElement;
			return !! element?.isContentEditable && document.activeElement === view.frameElement;
		};
		let placed = false;
		let tries = 0;
		/** The browser finds nothing in a frame until it has drawn it without `inert`. */
		const place = () => {
			const target = doc.elementFromPoint( now.x, now.y );
			const field = target?.closest( '[data-sp-edit]' );
			if ( ! target || target === doc.documentElement ) return;
			tries++;
			view.focus();
			if ( field ) {
				// A component's text can be typed in once it was clicked.
				field.dispatchEvent( new view.MouseEvent( 'click', { bubbles: true, cancelable: true, detail: 1, clientX: now.x, clientY: now.y } ) );
				return;
			}
			target.closest< HTMLElement >( '[contenteditable="true"], [tabindex]' )?.focus( { preventScroll: true } );
			const caret = doc.caretPositionFromPoint?.( now.x, now.y );
			if ( caret ) selection?.collapse( caret.offsetNode, caret.offset );
		};
		let turn = requestAnimationFrame( function next() {
			if ( early.current !== now ) return;
			if ( ! placed ) {
				if ( editable() ) placed = true;
				else if ( tries < 6 && performance.now() < until ) place();
				else {
					// Not a text. What was pressed is chosen, and there is nowhere to type.
					early.current = null;
					return;
				}
			} else {
				// One key in a frame, so Gutenberg hears of each new caret before the next key.
				const key = now.keys.shift();
				if ( key === undefined ) {
					early.current = null;
					return;
				}
				if ( key === 'All' ) {
					const text = ( selection?.anchorNode instanceof view.Element ? selection.anchorNode : selection?.anchorNode?.parentElement )?.closest( '[contenteditable]' );
					if ( text ) selection?.selectAllChildren( text );
				} else if ( key === 'End' || key === 'Home' ) selection?.modify( 'move', key === 'End' ? 'forward' : 'backward', 'lineboundary' );
				else if ( key === 'Backspace' ) doc.execCommand( 'delete' );
				else {
					let text = key;
					while ( now.keys[ 0 ]?.length === 1 ) text += now.keys.shift();
					doc.execCommand( 'insertText', false, text );
				}
			}
			turn = requestAnimationFrame( next );
		} );
		return () => cancelAnimationFrame( turn );
	}, [ live, page, body ] );
}
