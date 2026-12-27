import { type ReactNode } from 'react';
import { type Dialog as BaseUIDialog } from '@base-ui/react/dialog';
import type { Button } from '../button';
import type { Icon } from '@wordpress/icons';
import type { ComponentProps } from '../utils/types';

export interface RootProps
	extends Pick<
		BaseUIDialog.Root.Props,
		'open' | 'onOpenChange' | 'defaultOpen'
	> {
	/**
	 * The title text for the dialog. This is required to be a string to ensure
	 * accessible labeling of the dialog.
	 */
	title: string;

	/**
	 * The content to be rendered inside the component.
	 */
	children?: ReactNode;
}

export interface TriggerProps extends ComponentProps< 'button' > {
	/**
	 * The content to be rendered inside the component.
	 */
	children?: ReactNode;
}

export interface PopupProps extends ComponentProps< 'div' > {
	/**
	 * The content to be rendered inside the component.
	 */
	children?: ReactNode;

	/**
	 * Renders the dialog at a preset width.
	 */
	size?: 'small' | 'medium' | 'large';
}
export type ActionProps = React.ComponentPropsWithoutRef< typeof Button >;

export interface FooterProps extends ComponentProps< 'div' > {
	/**
	 * The content to be rendered inside the component.
	 */
	children?: ReactNode;
}

export interface HeaderProps extends ComponentProps< 'div' > {
	/**
	 * The content to be rendered inside the component.
	 */
	children?: ReactNode;
}

export type HeadingProps = ComponentProps< 'div' >;

export interface CloseIconProps extends Omit< React.ButtonHTMLAttributes< HTMLButtonElement >, 'children' > {
	label?: string;
	icon?: React.ComponentProps< typeof Icon >[ 'icon' ];
}
