import { Button as BaseButton } from '@base-ui/react/button';
import clsx from 'clsx';
import { forwardRef, type ButtonHTMLAttributes } from 'react';
import styles from './button.module.css';

export const buttonClassName = styles.action;

interface ButtonProps extends ButtonHTMLAttributes< HTMLButtonElement > {
	variant?: 'default' | 'tint' | 'ghost' | 'destructive';
	size?: 'default' | 'sm' | 'icon';
}

/** Spacefast action roles, shared by Canvas, screens and dashboard widgets. */
export const Button = forwardRef< HTMLButtonElement, ButtonProps >( function Button(
	{ variant = 'default', size = 'default', className, type = 'button', ...props }, ref
) {
	return (
		<BaseButton
			{ ...props }
			ref={ ref }
			type={ type }
			className={ clsx( buttonClassName, className ) }
			data-variant={ variant }
			data-size={ size }
		/>
	);
} );
