import { render } from '@testing-library/react';
import { calendar, people } from '@wordpress/icons';
import { wrapIcon } from '../components/items';

test( 'empty and unknown sidebar icons leave no glyph or spacer', () => {
	const { container } = render(
		<>
			{ wrapIcon() }
			{ wrapIcon( ' ' ) }
			{ wrapIcon( 'not-a-menu-icon' ) }
		</>
	);
	expect( container.childNodes ).toHaveLength( 0 );
} );

test( 'collection icon names and Dashicon aliases render the matching WordPress icons', () => {
	const { container, rerender } = render( <>{ wrapIcon( 'calendar' ) }</> );
	const calendarSvg = container.querySelector( 'svg' )?.outerHTML;
	expect( calendarSvg ).toBeDefined();
	rerender( <>{ wrapIcon( calendar ) }</> );
	expect( container.querySelector( 'svg' )?.outerHTML ).toBe( calendarSvg );
	rerender( <>{ wrapIcon( 'dashicons-admin-users' ) }</> );
	const peopleSvg = container.querySelector( 'svg' )?.outerHTML;
	expect( peopleSvg ).not.toBe( calendarSvg );
	rerender( <>{ wrapIcon( people ) }</> );
	expect( container.querySelector( 'svg' )?.outerHTML ).toBe( peopleSvg );
} );
