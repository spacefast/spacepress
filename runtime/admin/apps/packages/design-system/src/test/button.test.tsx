import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { Button } from '../button';

describe( 'Button', () => {
	it( 'forwards ref', async () => {
		const ref = createRef< HTMLButtonElement >();
		const user = userEvent.setup();
		let saved = false;
		render(
			<form onSubmit={ ( event ) => { event.preventDefault(); saved = true; } }>
				<Button ref={ ref } variant="ghost">Preview</Button>
				<Button type="submit">Save</Button>
			</form>
		);
		const preview = screen.getByRole( 'button', { name: 'Preview' } );
		expect( ref.current ).toBe( preview );
		await user.click( preview );
		expect( saved ).toBe( false );
		await user.click( screen.getByRole( 'button', { name: 'Save' } ) );
		expect( saved ).toBe( true );
	} );
} );
