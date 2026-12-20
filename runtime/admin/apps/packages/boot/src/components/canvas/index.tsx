import { privateApis as routePrivateApis } from '@wordpress/route';
import { useEffect, useState } from '@wordpress/element';
import { ProgressBar } from '@wordpress/components';
import { unlock } from '@spacepress-admin/admin-toolkit';
import type { RouteCanvas } from '../../store/types';
import Editor from '../editor';
import CenteredFill from '../centered-fill';
import EditorPreview from '../editor-preview';
import FrontEndPreview from '../front-end-preview';
import { canvasLoader, EditorAssetError } from '../app/canvas-loader';

// unlock() returns `any` — useLoaderData is untyped until @wordpress/route exports proper types.
// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
const { useLoaderData } = unlock( routePrivateApis );

function DefaultCanvas(
	props: Exclude< RouteCanvas, undefined > & {
		template?: Record< string, unknown >[];
	}
) {
	if ( 'url' in props ) {
		return <FrontEndPreview url={ props.url } />;
	}

	if (
		props.template &&
		props.template.length > 0 &&
		'postType' in props &&
		'postId' in props
	) {
		// REFACTOR: This is a temporary solution to support the editor preview not tied to a postId/templateId.
		// We should use the `Editor` component from `@wordpress/editor` package instead when it's ready to accept template as a prop.
		return (
			<EditorPreview
				template={ props.template }
				postType={ props.postType }
				postId={ props.postId }
			/>
		);
	}

	return props.postId ? (
		<Editor
			postType={ props.postType }
			postId={ props.postId }
			isPreview={ props.isPreview }
			editLink={ props.editLink }
		/>
	) : null;
}

const getCanvasData = async (
	canvas: RouteCanvas,
	canvasLoaded?: Promise< void >
) => {
	// Await the canvasLoader promise that was started during route loading.
	// Falls back to calling canvasLoader directly if no promise was provided
	// (e.g., for routes that don't go through the standard loader path).
	try {
		await ( canvasLoaded ?? canvasLoader( canvas ) );
	} catch ( error ) {
		// A rejected route preload stays in loader data across Try Again.
		// Retry it once when mounting the canvas, before resolving any post.
		if ( ! canvasLoaded || ! ( error instanceof EditorAssetError ) ) throw error;
		await canvasLoader( canvas );
	}
	const template =
		canvas && 'getTemplate' in canvas
			? await canvas.getTemplate?.()
			: undefined;
	return {
		template,
	};
};

type CanvasLoaderData = {
	canvas?: RouteCanvas & { component?: typeof DefaultCanvas };
	canvasLoaded?: Promise< void >;
};

// useLoaderData returns `any` — all values destructured from loader data are untyped.
/* eslint-disable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-argument */
export default function Canvas( {
	currentRouteId,
}: {
	currentRouteId: string;
} ) {
	const { canvas, canvasLoaded } = ( useLoaderData( {
		from: currentRouteId,
	} ) ?? {} ) as CanvasLoaderData;

	const [ assetError, setAssetError ] = useState< EditorAssetError >();
	const [ canvasData, setCanvasData ] = useState< {
		isLoaded: boolean;
		template: Record< string, unknown >[] | undefined;
	} >( {
		isLoaded: false,
		template: [],
	} );

	useEffect( () => {
		let ignore = false;
		if ( canvas ) {
			getCanvasData( canvas, canvasLoaded )
				.then( ( data ) => {
					if ( ! ignore ) {
						setCanvasData( {
							isLoaded: true,
							template: data.template,
						} );
					}
				} )
				.catch( ( error ) => {
					// Mounting without block adapters can cache empty or invalid
					// blocks. Keep the document closed until the user retries.
					if ( error instanceof EditorAssetError ) {
						if ( ! ignore ) setAssetError( error );
						return;
					}
					// Canvas loading failed (network error, missing data,
					// etc.). Mark as loaded so the user isn't stuck on an
					// infinite progress bar.
					if ( ! ignore ) {
						setCanvasData( {
							isLoaded: true,
							template: undefined,
						} );
					}
				} );
		}
		return () => {
			ignore = true;
		};
	}, [ canvas, canvasLoaded ] );

	if ( assetError ) throw assetError;

	if ( ! canvas ) return null;
	const { component: CanvasComponent = DefaultCanvas, ...canvasProps } = canvas;

	if ( ! canvasData.isLoaded ) {
		return (
			<CenteredFill>
				<ProgressBar />
			</CenteredFill>
		);
	}

	return (
		<CanvasComponent
			{ ...canvasProps }
			template={ canvasData.template ?? [] }
		/>
	);
}
/* eslint-enable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-argument */
