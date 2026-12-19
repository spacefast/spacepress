import { forwardRef } from 'react';
import { useRender, mergeProps } from '@base-ui/react';
import { type EmptyStateTitleProps } from './types';
import styles from './style.module.css';

/**
 * The title is a short heading that communicates the empty state.
 */
export const Title = forwardRef< HTMLHeadingElement, EmptyStateTitleProps >(
	function EmptyStateTitle( { render, ...props }, ref ) {
		const element = useRender( {
			defaultTagName: 'h2',
			render,
			ref,
			props: mergeProps< 'h2' >( { className: styles.title }, props ),
		} );

		return element;
	}
);
