import { select, resolveSelect } from '@wordpress/data';
import type {
	PostTypeInfo,
	ExpandedRoute,
	EnrichedMenuItem,
	RelatedRoutes,
	SitemapData,
} from '@spacepress-admin/ai-agent';
import type { Route, FlatMenuItem } from '../store/types';

const CORE_STORE = 'core';

// Track if we've already preloaded to avoid duplicate requests, especially in strict mode
let hasPreloadedSitemapData = false;

/**
 * Preload data needed for core sitemap context
 * This ensures necessary data is loaded before building the sitemap
 */
export async function preloadSitemapData(): Promise< void > {
	if ( hasPreloadedSitemapData ) {
		return;
	}

	hasPreloadedSitemapData = true;

	try {
		await resolveSelect( CORE_STORE ).getPostTypes( { per_page: -1 } );
	} catch {
		hasPreloadedSitemapData = false;
	}
}

/**
 * Get all post types that should be shown in the UI
 */
function getAvailablePostTypes(): PostTypeInfo[] {
	try {
		const coreSelect = select( CORE_STORE ) as any;
		const postTypes = coreSelect?.getPostTypes?.( {
			per_page: -1,
		} ) as any[];

		if ( ! postTypes || ! Array.isArray( postTypes ) ) {
			return [];
		}

		const filtered = postTypes.filter(
			( postType ) =>
				postType.visibility?.show_ui !== false &&
				postType.rest_base &&
				postType.viewable !== false
		);

		return filtered.map( ( postType ) => ( {
			slug: postType.slug,
			label: postType.labels?.name || postType.name,
			restBase: postType.rest_base,
			description: postType.description,
			viewable: postType.viewable,
		} ) );
	} catch {
		return [];
	}
}

// Route patterns expanded once per post type, in output order.
const ROUTE_PATTERNS: Array< {
	pattern: string;
	action: ExpandedRoute[ 'action' ];
	path: ( routePath: string ) => string;
	describe: ( label: string ) => string;
} > = [
	{
		pattern: '/types/$type/new',
		action: 'create',
		path: ( routePath ) => routePath,
		describe: ( label ) => `Create new ${ label }`,
	},
	{
		pattern: '/types/$type/edit/$id',
		action: 'edit',
		path: ( routePath ) => routePath.replace( '$id', '{id}' ),
		describe: ( label ) => `Edit ${ label } by ID`,
	},
	{
		pattern: '/types/$type/list/$slug',
		action: 'list',
		path: ( routePath ) => routePath.replace( '$slug', 'all' ),
		describe: ( label ) => `View all ${ label }`,
	},
];

/**
 * Expand a route pattern with actual post types
 * @param routePath - Route path pattern
 * @param postTypes - Available post types
 */
function expandRoutePattern(
	routePath: string,
	postTypes: PostTypeInfo[]
): ExpandedRoute[] {
	// Skip product type - it has special handling
	const types = postTypes.filter( ( postType ) => postType.slug !== 'product' );
	return ROUTE_PATTERNS.filter( ( { pattern } ) =>
		routePath.includes( pattern )
	).flatMap( ( { action, path, describe } ) =>
		types.map( ( postType ) => ( {
			path: path( routePath.replace( '$type', postType.slug ) ),
			action,
			entityType: postType.slug,
			description: describe( postType.label ),
		} ) )
	);
}

/**
 * Extract entity type from a path
 * Examples:
 *   /types/post/list/all -> post
 *   /types/page -> page
 *   /types/post/taxonomies/category -> null (taxonomy, not entity)
 * @param path - Route path
 */
function extractEntityType( path: string ): string | null {
	// Exclude taxonomy paths - they shouldn't get entity routes
	if ( path.includes( '/taxonomies/' ) ) {
		return null;
	}

	// Handle standard /types/$type routes (with or without trailing content)
	const typesMatch = path.match( /\/types\/([^/]+)(?:\/|$)/ );
	if ( typesMatch ) {
		return typesMatch[ 1 ];
	}

	if ( path.includes( '/woocommerce/products' ) ) {
		return 'product';
	}

	if ( path.includes( '/woocommerce/coupons' ) ) {
		return 'shop_coupon';
	}

	return null;
}

/**
 * Enrich menu items with related routes
 * @param menuItems      - Flat menu items
 * @param expandedRoutes - Expanded routes
 */
function enrichMenuItems(
	menuItems: FlatMenuItem[],
	expandedRoutes: ExpandedRoute[]
): EnrichedMenuItem[] {
	// Group related routes by entity type once; later routes win.
	const relatedByType = new Map< string, RelatedRoutes >();
	for ( const route of expandedRoutes ) {
		if ( route.action === 'view' ) {
			continue;
		}
		const related = relatedByType.get( route.entityType ) ?? {};
		related[ route.action ] = route.path;
		relatedByType.set( route.entityType, related );
	}

	return menuItems.map( ( menuItem ) => {
		const base: EnrichedMenuItem = {
			id: menuItem.id,
			to: menuItem.to,
			label: menuItem.label,
			parent: menuItem.parent || null,
		};
		const entityType = extractEntityType( menuItem.to );
		const relatedRoutes = entityType
			? relatedByType.get( entityType )
			: undefined;

		// Only add relatedRoutes if we found any
		return relatedRoutes ? { ...base, relatedRoutes: { ...relatedRoutes } } : base;
	} );
}

/**
 * Build complete core sitemap data from routes and menu items
 * This is the main function called by the getData closure in the context entry.
 * App-specific extensions (e.g., WooCommerce) should register separate context entries.
 *
 * @param routes    - Routes from store
 * @param menuItems - Menu items from store
 */
export function buildSitemapData(
	routes: Route[],
	menuItems: FlatMenuItem[]
): SitemapData {
	try {
		const postTypes = getAvailablePostTypes();
		const expandedRoutes = routes.flatMap( ( route ) =>
			expandRoutePattern( route.path, postTypes )
		);
		const enrichedMenuItems = enrichMenuItems( menuItems, expandedRoutes );

		return {
			menuItems: enrichedMenuItems,
			postTypes,
			expandedRoutes,
		};
	} catch {
		// Return minimal valid sitemap on error
		return {
			menuItems: [],
			postTypes: [],
			expandedRoutes: [],
		};
	}
}
