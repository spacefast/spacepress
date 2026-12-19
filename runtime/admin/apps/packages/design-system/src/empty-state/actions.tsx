import { forwardRef } from 'react';
import { useRender, mergeProps } from '@base-ui/react';
import { type EmptyStateActionsProps } from './types';
import styles from './style.module.css';

/**
 * A container for action buttons in an empty state. Actions are optional, and
 * can include a primary and optional secondary action button.
 */
export const Actions = forwardRef< HTMLDivElement, EmptyStateActionsProps >(
	function EmptyStateActions( { render, ...props }, ref ) {
		const element = useRender( {
			defaultTagName: 'div',
			render,
			ref,
			props: mergeProps< 'div' >( { className: styles.actions }, props ),
		} );

		return element;
	}
);
