import { useEffect, useRef } from 'react';

/**
 * A page is in sight a moment before its editor can take input. A press on it in that moment, and what
 * someone types right after, goes to the editor as soon as it is there.
 */
export function useEarly( { on, live, page, stage, body }: { on: boolean; live: boolean; page: string; stage: HTMLElement | null; body: HTMLElement | null } ) {
	const early = useRef< { page: string; x: number; y: number; text: string } | null >( null );
	useEffect( () => {
		if ( ! on || live || ! stage ) return;
		const press = ( event: PointerEvent ) => {
			const sheet = ( event.target as Element ).closest( '.studio-board[data-active] .studio-board__sheet' );
			const box = sheet?.getBoundingClientRect();
			early.current = null;
			if ( ! sheet || ! box || event.button !== 0 || ( event.target as Element ).closest( 'button' ) ) return;
			const scale = box.width / ( sheet.querySelector( 'iframe' )?.offsetWidth || box.width );
			early.current = { page, x: ( event.clientX - box.left ) / scale, y: ( event.clientY - box.top ) / scale, text: '' };
		};
		const type = ( event: KeyboardEvent ) => {
			const now = early.current;
			if ( ! now || event.ctrlKey || event.metaKey || event.altKey || event.isComposing ) return;
			if ( event.key === 'Backspace' ) now.text = now.text.slice( 0, -1 );
			else if ( event.key.length === 1 ) now.text += event.key;
			else return;
			event.preventDefault();
		};
		stage.addEventListener( 'pointerdown', press, true );
		window.addEventListener( 'keydown', type, true );
		return () => {
			stage.removeEventListener( 'pointerdown', press, true );
			window.removeEventListener( 'keydown', type, true );
		};
	}, [ on, live, page, stage ] );

	useEffect( () => {
		const now = early.current;
		const doc = body?.ownerDocument;
		if ( ! live || ! now || ! doc?.defaultView ) return;
		early.current = null;
		if ( now.page !== page ) return;
		const target = doc.elementFromPoint( now.x, now.y );
		if ( ! target ) return;
		doc.defaultView.focus();
		const field = target.closest( '[data-sp-edit]' );
		if ( field ) {
			// A component's text can be typed in once it was clicked.
			field.dispatchEvent( new doc.defaultView.MouseEvent( 'click', { bubbles: true, cancelable: true, detail: 1, clientX: now.x, clientY: now.y } ) );
		} else {
			target.closest< HTMLElement >( '[contenteditable="true"], [tabindex]' )?.focus( { preventScroll: true } );
			const caret = doc.caretPositionFromPoint?.( now.x, now.y );
			if ( caret && ( caret.offsetNode.parentElement?.isContentEditable ) ) doc.getSelection()?.collapse( caret.offsetNode, caret.offset );
		}
		// Gutenberg hears of the new caret first, and then of the text at it.
		if ( now.text ) requestAnimationFrame( () => doc.execCommand( 'insertText', false, now.text ) );
	}, [ live, page, body ] );
}
