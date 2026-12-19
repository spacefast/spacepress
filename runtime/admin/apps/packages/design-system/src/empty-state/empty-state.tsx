import { forwardRef } from 'react';
import { useRender, mergeProps } from '@base-ui/react';
import { type EmptyStateRootProps } from './types';
import styles from './style.module.css';

/**
 * The root container for an empty state component.
 */
export const Root = forwardRef< HTMLDivElement, EmptyStateRootProps >(
	function EmptyStateRoot( { render, ...props }, ref ) {
		const element = useRender( {
			defaultTagName: 'div',
			render,
			ref,
			props: mergeProps< 'div' >( { className: styles.root }, props ),
		} );

		return element;
	}
);
