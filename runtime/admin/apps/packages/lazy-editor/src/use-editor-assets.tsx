import { store as coreDataNextStore } from '@spacepress-admin/core-data-next';
import loadAssets from '@spacepress-admin/load-assets';
import { useState, useEffect } from '@wordpress/element';
import { resolveSelect, useSelect } from '@wordpress/data';

let loadAssetsPromise: Promise< void > | undefined;
let hostLoader: (() => Promise<void>) | undefined;

export function configureEditorAssets( load: () => Promise<void> ): void {
	hostLoader = load;
}

export async function loadEditorAssets() {
	const load = async () => {
		if (hostLoader) return hostLoader();
		const editorAssets =
			await resolveSelect( coreDataNextStore ).getEditorAssets();
		await loadAssets(
			editorAssets.scripts || {},
			editorAssets.inline_scripts || { before: {}, after: {} },
			editorAssets.styles || {},
			editorAssets.inline_styles || { before: {}, after: {} }
		);
	};

	if ( ! loadAssetsPromise ) {
		loadAssetsPromise = load().catch( ( error ) => {
			loadAssetsPromise = undefined;
			throw error;
		} );
	}

	return loadAssetsPromise;
}

/**
 * This is a React hook that handles loading editor assets from the REST API.
 *
 * @return Editor assets loading state.
 */
export function useEditorAssets() {
	const editorAssets = useSelect( ( select ) => {
		return select( coreDataNextStore ).getEditorAssets();
	}, [] );

	const [ assetsLoaded, setAssetsLoaded ] = useState( false );
	const [ loadError, setLoadError ] = useState< Error >();

	useEffect( () => {
		if ( (hostLoader || editorAssets) && ! assetsLoaded ) {
			loadEditorAssets()
				.then( () => {
					setAssetsLoaded( true );
				} )
				.catch( setLoadError );
		}
	}, [ editorAssets, assetsLoaded ] );

	// Surface a failure to the canvas error boundary so Try Again can
	// remount this hook and request the missing adapters in the same tab.
	if ( loadError ) throw loadError;

	return {
		isReady: ( !! hostLoader || !! editorAssets ) && assetsLoaded,
		assetsLoaded,
	};
}
