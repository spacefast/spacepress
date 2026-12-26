import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import * as Dialog from '../index';

describe( 'Dialog', () => {
	it( 'forwards ref', async () => {
		const user = userEvent.setup();
		const triggerRef = createRef< HTMLButtonElement >();
		const popupRef = createRef< HTMLDivElement >();
		const actionRef = createRef< HTMLButtonElement >();
		const headingRef = createRef< HTMLDivElement >();
		const closeIconRef = createRef< HTMLButtonElement >();
		const footerRef = createRef< HTMLDivElement >();

		render(
			<Dialog.Root title="Test Dialog">
				<Dialog.Trigger ref={ triggerRef }>Open Dialog</Dialog.Trigger>
				<Dialog.Popup ref={ popupRef }>
					<Dialog.Header>
						<Dialog.Heading ref={ headingRef } />
						<Dialog.CloseIcon ref={ closeIconRef } />
					</Dialog.Header>
					<Dialog.Footer ref={ footerRef }>
						<Dialog.Action ref={ actionRef }>Done</Dialog.Action>
					</Dialog.Footer>
				</Dialog.Popup>
			</Dialog.Root>
		);

		// Test trigger ref before interaction
		expect( triggerRef.current ).toBeInstanceOf( HTMLButtonElement );

		// Click trigger to open dialog
		const trigger = screen.getByRole( 'button', { name: 'Open Dialog' } );
		await user.click( trigger );

		// Wait for the dialog to appear, at which point inner refs will be available
		await waitFor( () => {
			expect( popupRef.current ).toBeInstanceOf( HTMLDivElement );
			expect( headingRef.current ).toBeInstanceOf( HTMLHeadingElement );
			expect( closeIconRef.current ).toBeInstanceOf( HTMLButtonElement );
			expect( actionRef.current ).toBeInstanceOf( HTMLButtonElement );
			expect( footerRef.current ).toBeInstanceOf( HTMLDivElement );
		} );
		await user.click( screen.getByRole( 'button', { name: 'Done' } ) );
		await waitFor( () => expect( trigger ).toHaveFocus() );
	} );
} );
