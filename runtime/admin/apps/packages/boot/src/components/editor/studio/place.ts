/**
 * A place on a page, by what is written there. The editor and the preview draw the same page at different
 * widths, so a number of pixels alone would name another section.
 */
export type Place = { heading: string; nth: number; share: number; /** Where it was, for the same canvas. */ y: number };

function headingsOf( doc: Document ) {
	const from = doc.defaultView?.scrollY ?? 0;
	const seen = new Map< string, number >();
	return Array.from( doc.querySelectorAll( 'h1, h2, h3, h4' ) ).flatMap( ( element ) => {
		const box = element.getBoundingClientRect();
		const heading = ( element.textContent ?? '' ).replace( /\s+/g, ' ' ).trim();
		if ( ! box.height || ! heading ) return [];
		const nth = seen.get( heading ) ?? 0;
		seen.set( heading, nth + 1 );
		return [ { heading, nth, top: box.top + from } ];
	} );
}

const endOf = ( doc: Document ) => doc.documentElement.scrollHeight;

/** What stands at `y`: the heading above it, and how far it is on the way to the next one. */
export function placeAt( doc: Document, y: number ): Place {
	const all = headingsOf( doc );
	const at = all.findLastIndex( ( { top } ) => top <= y + 1 );
	const from = at < 0 ? 0 : all[ at ].top;
	const to = all[ at + 1 ]?.top ?? endOf( doc );
	return { heading: all[ at ]?.heading ?? '', nth: all[ at ]?.nth ?? 0, share: to > from ? ( y - from ) / ( to - from ) : 0, y };
}

export function topOf( doc: Document, place: Place ) {
	const all = headingsOf( doc );
	const at = place.heading ? all.findIndex( ( { heading, nth } ) => heading === place.heading && nth === place.nth ) : -1;
	if ( place.heading && at < 0 ) return Math.min( place.y, endOf( doc ) );
	const from = at < 0 ? 0 : all[ at ].top;
	return from + place.share * ( ( all[ at + 1 ]?.top ?? endOf( doc ) ) - from );
}
