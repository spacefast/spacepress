import { store as coreDataNextStore } from '@spacepress-admin/core-data-next';
import loadAssets from '@spacepress-admin/load-assets';
import { useState, useEffect } from '@wordpress/element';
import { dispatch, resolveSelect } from '@wordpress/data';
import { setCategories } from '@wordpress/blocks';

let activeLoad: {
	context: number | ( () => Promise< void > );
	promise: Promise< void >;
} | undefined;
let hostLoader: (() => Promise<void>) | undefined;

export function configureEditorAssets( load: () => Promise<void> ): void {
	hostLoader = load;
}

export function editorPost( postType?: string, postId?: string ) {
	return postType?.startsWith( 'sp_' ) && postId && /^[1-9]\d*$/.test( postId ) ? Number( postId ) : undefined;
}

type PreloadedEditor = {
	post: number;
	adapters?: string[];
};

const failedPreloadedAdapters = new Map< string, number >();

async function loadPreloadedAdapter( src: string ) {
	const url = new URL( src, document.baseURI );
	const key = url.href;
	const attempt = failedPreloadedAdapters.get( key ) ?? 0;
	if ( attempt ) url.searchParams.set( 'sp-retry', String( attempt ) );
	try {
		await import( /* webpackIgnore: true */ url.href );
	} catch ( error ) {
		failedPreloadedAdapters.set( key, attempt + 1 );
		throw error;
	}
}

function waitForDocumentScripts(): Promise< void > {
	if ( typeof document === 'undefined' || document.readyState !== 'loading' ) {
		return Promise.resolve();
	}
	return new Promise< void >( ( resolve ) => {
		document.addEventListener( 'DOMContentLoaded', () => resolve(), { once: true } );
	} );
}

export function loadEditorAssets( post?: number ): Promise< void > {
	const context = hostLoader ?? post ?? 0;
	if ( activeLoad?.context === context ) return activeLoad.promise;

	// Registration changes a single WordPress block registry. Apply contexts
	// in navigation order and restore the categories on a return visit.
	const previous = activeLoad?.promise;
	const load = async () => {
		if ( typeof context === 'function' ) return context();
		const data = resolveSelect( coreDataNextStore );
		const preloaded = ( window as unknown as { spAdminPreloadedEditor?: PreloadedEditor } ).spAdminPreloadedEditor;
		if ( preloaded && preloaded.post === ( post ?? 0 ) ) {
			// Ensure every HTML-enqueued classic editor script has executed before mounting the editor or adapters.
			await waitForDocumentScripts();
			const adapters = Array.isArray( preloaded.adapters ) ? preloaded.adapters : [];
			const [ settings ] = await Promise.all( [
				data.getEditorSettings( post ),
				...adapters.map( loadPreloadedAdapter ),
			] );
			if ( Array.isArray( settings?.blockCategories ) ) {
				setCategories( settings.blockCategories );
			}
			// Mark consumed so a later navigation to another post context loads its own assets.
			delete ( window as unknown as { spAdminPreloadedEditor?: PreloadedEditor } ).spAdminPreloadedEditor;
			return;
		}
		const [ assets, settings ] = await Promise.all( [
			data.getEditorAssets( post ),
			data.getEditorSettings( post ),
		] );
		if ( Array.isArray( settings?.blockCategories ) ) {
			setCategories( settings.blockCategories );
		}
		await loadAssets(
			assets.scripts || {},
			assets.inline_scripts || { before: {}, after: {} },
			assets.styles || {},
			assets.inline_styles || { before: {}, after: {} }
		);
	};
	const promise = ( previous ? previous.then( load, load ) : load() ).catch( ( error ) => {
		if ( activeLoad?.promise === promise ) activeLoad = undefined;
		if ( typeof context !== 'function' ) {
			const store = dispatch( coreDataNextStore );
			store.invalidateResolution( 'getEditorAssets', [ post ] );
			store.invalidateResolution( 'getEditorSettings', [ post ] );
		}
		throw error;
	} );
	activeLoad = { context, promise };
	return promise;
}

/**
 * This is a React hook that handles loading editor assets from the REST API.
 *
 * @return Editor assets loading state.
 */
export function useEditorAssets( post?: number ) {
	const [ loaded, setLoaded ] = useState< number >();
	const [ loadError, setLoadError ] = useState< Error >();

	useEffect( () => {
		let active = true;
		setLoaded( undefined );
		loadEditorAssets( post ).then(
			() => { if ( active ) setLoaded( post ?? 0 ); },
			( error ) => { if ( active ) setLoadError( error ); }
		);
		return () => { active = false; };
	}, [ post ] );

	if ( loadError ) throw loadError;
	return { isReady: loaded === ( post ?? 0 ) };
}
