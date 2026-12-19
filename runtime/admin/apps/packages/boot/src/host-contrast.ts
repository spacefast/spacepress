// The color each role is sampled from: `--sp-<role>`, except the destructive
// hover fill, which comes straight from the theme.
const SAMPLES: Record< string, string > = {
	...Object.fromEntries(
		[
			'bg', 'card', 'popover', 'fg', 'field', 'muted', 'muted-hover', 'muted-fg', 'ring',
			'primary', 'primary-fg', 'primary-hover', 'destructive', 'destructive-fg',
			'destructive-text', 'destructive-soft', 'warning-text', 'warning-soft',
			'error-text', 'error-soft',
		].map( ( role ) => [ role, `var(--sp-${ role })` ] )
	),
	'destructive-hover': 'var(--wpds-color-background-interactive-error-strong-active)',
};

// Resolve the same CSS as the controls, including mixed colors, system colors
// and light-dark(). Read all samples together, only when the host changes colors.
function resolvedColors() {
	const samples = document.createElement( 'div' );
	samples.hidden = true;
	const roles = Object.keys( SAMPLES );
	for ( const color of Object.values( SAMPLES ) ) {
		const sample = document.createElement( 'span' );
		sample.style.color = `color(from ${ color } srgb r g b)`;
		samples.append( sample );
	}
	document.body.append( samples );
	const colors: Record< string, number[] > = {};
	for ( const [ index, role ] of roles.entries() ) {
		const { color } = getComputedStyle( samples.children[ index ] );
		const channels = /^color\(srgb (.+)\)$/.exec( color )?.[ 1 ];
		if ( channels ) {
			colors[ role ] = channels.split( /[ /]+/ ).map( Number );
		}
	}
	samples.remove();
	// Keep the mode defaults when the browser can't resolve every role.
	return roles.every( ( role ) => colors[ role ]?.every( Number.isFinite ) ) ? colors : null;
}

function over( ink: number[], paper: number[] ) {
	const alpha = ink[ 3 ] ?? 1;
	return ink.slice( 0, 3 ).map( ( value, index ) => value * alpha + paper[ index ] * ( 1 - alpha ) );
}

function luminance( rgb: number[] ) {
	const [ r, g, b ] = rgb.map( ( value ) => {
		const c = Math.max( 0, Math.min( 1, value ) );
		return c <= 0.04045 ? c / 12.92 : ( ( c + 0.055 ) / 1.055 ) ** 2.4;
	} );
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function legible( ink: number[], paper: number[], minimum = 4.5 ) {
	const a = luminance( over( ink, paper ) );
	const b = luminance( paper );
	return ( Math.max( a, b ) + 0.05 ) / ( Math.min( a, b ) + 0.05 ) >= minimum;
}

// A partial message can pair a perfectly valid fill with an unreadable
// default label. Keep unrelated customizations when a pair fails.
export function checkHostContrast( reset: ( ...roles: string[] ) => void ) {
	const initial = resolvedColors();
	if ( ! initial ) {
		reset();
		return;
	}
	let resetDestructive = false;
	for ( const role of [ 'primary', 'destructive' ] ) {
		const label = initial[ role + '-fg' ];
		const fill = initial[ role ];
		if ( ( fill[ 3 ] ?? 1 ) < 1 || ! legible( label, fill ) || ! legible( label, initial[ role + '-hover' ] ) ) {
			reset( role, role + '-foreground' );
			if ( role === 'destructive' ) resetDestructive = true;
		}
	}
	// The notice tint follows the button fill, including its fallback.
	const colors = resetDestructive ? resolvedColors() : initial;
	if ( ! colors ) {
		reset();
		return;
	}
	const surfaces = [ colors.bg, colors.card, colors.popover ];
	const unreadableFills = ( palette: Record< string, number[] > ) =>
		[ 'field', 'muted', 'muted-hover' ].filter( ( role ) => surfaces.some( ( surface ) => {
			const fill = over( palette[ role ], surface );
			return ! legible( palette.fg, fill ) || ! legible( palette[ 'muted-fg' ], fill );
		} ) );
	// Dates and URLs keep their muted text when the row behind them changes.
	// Only drop the conflicting colors, then check their defaults on the host's surfaces.
	const failed = unreadableFills( colors );
	const mutedReadable = ( palette: Record< string, number[] > ) =>
		surfaces.every( ( surface ) => legible( palette[ 'muted-fg' ], surface ) );
	let readable = surfaces.every( ( surface ) =>
		( surface[ 3 ] ?? 1 ) === 1 &&
		legible( colors.fg, surface ) &&
		legible( colors.ring, surface, 3 )
	);
	if ( readable && ( failed.length || ! mutedReadable( colors ) ) ) {
		reset( 'muted-foreground', ...failed );
		const fallback = resolvedColors();
		readable = !! fallback && mutedReadable( fallback ) && ! unreadableFills( fallback ).length;
	}
	const notice = ( role: string ) => surfaces.every( ( surface ) => {
		const text = colors[ role + '-text' ];
		return legible( text, surface ) && legible( text, over( colors[ role + '-soft' ], surface ) );
	} );
	const useDefaultError = ! notice( 'destructive' );
	if ( useDefaultError ) {
		reset( 'destructive-text', 'destructive-soft' );
	}
	// Reset surfaces together: a default ring or label can still be invisible
	// on a custom popover, even after removing a bad override.
	if ( ! readable || ! notice( 'warning' ) || ( useDefaultError && ! notice( 'error' ) ) ) {
		reset(
			'background', 'foreground', 'card', 'popover', 'field', 'muted',
			'muted-hover', 'muted-foreground', 'ring', 'destructive-text', 'destructive-soft'
		);
	}
}
