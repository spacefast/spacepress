import type { APIFetchMiddleware } from '@wordpress/api-fetch';
import { store as coreStore } from '@wordpress/core-data';
import { select } from '@wordpress/data';
import { addQueryArgs } from '@wordpress/url';
import { isDocumentPostType } from './document-post-type';

// Gutenberg's author picker only searches users who can write posts today.
// The saved author may no longer be on that list. Embed the byline just as
// the list does, keeping core-data's unqueried record for collaboration.
export const embedPostAuthor: APIFetchMiddleware = ( options, next ) => {
	const { path, method = 'GET' } = options;
	if ( method !== 'GET' || ! path ) return next( options );

	// Only core-data's default full edit read. Leave any explicit query alone.
	const match = path.match( /^(\/[^?]+)\/\d+\?context=edit$/ );
	if ( ! match ) return next( options );
	const core = select( coreStore );
	if ( ! core.hasFinishedResolution( 'getEntitiesConfig', [ 'postType' ] ) ) {
		return next( options );
	}

	const types = core.getEntitiesConfig( 'postType' );
	const hasDocument = types.some(
		( { baseURL, name } ) => baseURL === match[ 1 ] && isDocumentPostType( name )
	);
	return next( hasDocument ? { ...options, path: addQueryArgs( path, { _embed: 'author' } ) } : options );
};
