import { Button } from '@spacepress-admin/design-system';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';
import clsx from 'clsx';
import { Icon, Tooltip } from '@wordpress/components';

type IconType = Parameters< typeof Icon >[ 0 ][ 'icon' ];
type ToolProps = Omit< ButtonHTMLAttributes< HTMLButtonElement >, 'aria-label' > & { icon?: IconType; label: string; size?: number; pressed?: boolean; children?: ReactNode };

/** WordPress has a laptop for this, which reads as a third size beside a phone. */
export const monitor = <svg viewBox="0 0 24 24"><path fillRule="evenodd" d="M5 5h14a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 16h-6.25v2H16v1.5H8V18h3.25v-2H5a1.5 1.5 0 0 1-1.5-1.5v-8A1.5 1.5 0 0 1 5 5Zm0 1.5h14v8H5v-8Z" /></svg>;

export const letterH = <svg viewBox="0 0 24 24"><path d="M7 6v12M17 6v12M7 12h10" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>;
export const letterT = <svg viewBox="0 0 24 24"><path d="M6 8.5V6.5h12v2M12 6.5v11M9.5 17.5h5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>;

/** An icon button with its name in a tooltip. */
export const Tool = forwardRef< HTMLButtonElement, ToolProps >( function Tool( { icon, label, size = 18, pressed, className, children, ...props }, ref ) {
	return (
		<Tooltip text={ label } delay={ 500 }>
			<Button variant="ghost" size="icon" ref={ ref } type="button" { ...props } className={ clsx( 'studio-tool', className ) } aria-label={ label } aria-pressed={ pressed }>
				{ icon && <Icon icon={ icon } size={ size } /> }{ children }
			</Button>
		</Tooltip>
	);
} );

export function Pill( { label, className, children }: { label: string; className?: string; children: ReactNode } ) {
	return <div role="group" aria-label={ label } className={ clsx( 'studio-pill', className ) }>{ children }</div>;
}

/** One of a few choices. */
export function Segments< Value extends string >( { label, value, options, onChange, className }: {
	label: string;
	value: Value | null;
	options: { value: Value; label: string; content: ReactNode }[];
	onChange: ( value: Value ) => void;
	className?: string;
} ) {
	return (
		<div role="group" aria-label={ label } className={ clsx( 'studio-segments', className ) }>
			{ options.map( ( option ) => (
				<Button variant="ghost" key={ option.value } type="button" aria-label={ option.label } aria-pressed={ option.value === value } onClick={ () => onChange( option.value ) }>{ option.content }</Button>
			) ) }
		</div>
	);
}
