import { writeFile, readFile, readdir, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join, basename } from 'node:path';
import { exists } from './utils.js';

const __dirname = dirname( fileURLToPath( import.meta.url ) );

const allExist = async ( paths ) =>
	( await Promise.all( paths.map( exists ) ) ).every( Boolean );

// Run fn for every subdirectory of dirPath in parallel, keeping sorted order
// and dropping the null results.
async function mapSubdirs( dirPath, fn ) {
	const results = await Promise.all(
		( await listSubdirs( dirPath ) ).map( ( name ) =>
			fn( name, join( dirPath, name ) )
		)
	);
	return results.filter( ( result ) => result !== null );
}

async function listSubdirs( dirPath ) {
	const entries = await readdir( dirPath, { withFileTypes: true } ).catch(
		( error ) => {
			if ( error.code === 'ENOENT' ) {
				return [];
			}
			throw error;
		}
	);
	return entries
		.filter( ( entry ) => entry.isDirectory() )
		.map( ( entry ) => entry.name )
		.sort( ( a, b ) => ( a < b ? -1 : a > b ? 1 : 0 ) );
}

function phpString( value ) {
	return (
		"'" +
		String( value ).replaceAll( '\\', '\\\\' ).replaceAll( "'", "\\'" ) +
		"'"
	);
}

function toPhpLiteral( value, indent = '\t' ) {
	if ( value === null || value === undefined ) {
		return 'null';
	}
	if ( typeof value === 'boolean' ) {
		return value ? 'true' : 'false';
	}
	if ( typeof value === 'number' ) {
		return String( value );
	}
	if ( typeof value === 'string' ) {
		return phpString( value );
	}
	if ( Array.isArray( value ) ) {
		if ( value.length === 0 ) {
			return 'array()';
		}
		const childIndent = indent + '\t';
		const items = value.map(
			( item ) => `${ childIndent }${ toPhpLiteral( item, childIndent ) },`
		);
		return `array(\n${ items.join( '\n' ) }\n${ indent })`;
	}
	if ( typeof value === 'object' ) {
		const entries = Object.entries( value );
		if ( entries.length === 0 ) {
			return 'array()';
		}
		const childIndent = indent + '\t';
		const items = entries.map(
			( [ k, v ] ) =>
				`${ childIndent }${ phpString( k ) } => ${ toPhpLiteral( v, childIndent ) },`
		);
		return `array(\n${ items.join( '\n' ) }\n${ indent })`;
	}
	throw new Error( `Unsupported PHP literal value: ${ typeof value }` );
}

/**
 * Generate the PHP index file that combines modules.php, routes.php, dashboard widgets and field collections functionality.
 * Pre-discovers all built directories and package metadata at build time so runtime requests execute zero glob()/json_decode() calls.
 */
export async function generatePhpIndex() {
	const templatePath = join( __dirname, 'templates', 'index.php' );

	// Ensure build directory exists
	await mkdir( 'build', { recursive: true } );

	// Read root package metadata
	const packageJson = JSON.parse( await readFile( 'package.json', 'utf8' ) );
	const modulePrefix = packageJson.name.replace( /[^a-zA-Z0-9_-]/g, '-' );

	// Pre-discover WP modules (admin and frontendOnly)
	const modules = await mapSubdirs( 'build/packages', async ( name, dir ) => {
		if (
			! ( await allExist( [
				join( dir, 'index.js' ),
				join( dir, 'index.asset.php' ),
				join( dir, 'package.json' ),
			] ) )
		) {
			return null;
		}
		const metadata = JSON.parse(
			await readFile( join( dir, 'package.json' ), 'utf8' )
		);
		return { name, metadata };
	} );
	const frontendModules = modules
		.filter( ( { metadata } ) => metadata && metadata.frontendOnly )
		.map( ( { name } ) => name );
	const adminModules = modules
		.filter( ( { metadata } ) => ! ( metadata && metadata.frontendOnly ) )
		.map( ( { name, metadata } ) => ( {
			name,
			init_module: Boolean( metadata && metadata.initModule ),
		} ) );

	// Pre-discover routes
	const routes = await mapSubdirs( 'build/routes', async ( routeName, dir ) => {
		const packageFile = join( dir, 'package.json' );
		if ( ! ( await exists( packageFile ) ) ) {
			return null;
		}
		const pkg = JSON.parse( await readFile( packageFile, 'utf8' ) );
		if ( ! pkg || ! pkg.route || typeof pkg.route.path !== 'string' ) {
			return null;
		}
		const [ hasContent, hasRoute, hasContentAsset, hasRouteAsset ] =
			await Promise.all( [
				exists( join( dir, 'content.js' ) ),
				exists( join( dir, 'route.js' ) ),
				exists( join( dir, 'content.asset.php' ) ),
				exists( join( dir, 'route.asset.php' ) ),
			] );
		const contentModule = hasContent
			? `${ modulePrefix }-${ routeName }`
			: null;
		const routeModule = hasRoute
			? `${ modulePrefix }-${ routeName }-route`
			: null;
		if ( ! contentModule && ! routeModule ) {
			return null;
		}
		const entry = {
			path: pkg.route.path,
			content_module: contentModule,
			route_module: routeModule,
			before_load: Boolean( pkg.route.beforeLoad ),
			name: routeName,
			has_content_asset: hasContent && hasContentAsset,
			has_route_asset: hasRoute && hasRouteAsset,
		};
		if (
			pkg.route.staticData &&
			Object.keys( pkg.route.staticData ).length > 0
		) {
			entry.static_data = pkg.route.staticData;
		}
		if ( pkg.route.gcTime !== undefined ) {
			entry.gc_time = pkg.route.gcTime;
		}
		return entry;
	} );

	// Pre-discover dashboard widgets
	const dashboardWidgets = await mapSubdirs(
		'build/dashboard-widgets',
		async ( widgetName, dir ) =>
			( await allExist( [
				join( dir, 'render.js' ),
				join( dir, 'render.asset.php' ),
				join( dir, 'widget.js' ),
				join( dir, 'widget.asset.php' ),
			] ) )
				? widgetName
				: null
	);

	// Pre-discover field collections and their field directories
	const fieldCollections = await mapSubdirs(
		'build/fields',
		async ( collectionName, dir ) => {
			const [ hasIndex, hasModule, hasAsset, fields ] = await Promise.all(
				[
					exists( join( dir, 'index.php' ) ),
					exists( join( dir, 'index.js' ) ),
					exists( join( dir, 'index.asset.php' ) ),
					mapSubdirs( dir, async ( fieldName, fieldDir ) =>
						( await exists( join( fieldDir, 'field.php' ) ) )
							? fieldName
							: null
					),
				]
			);
			if ( ! hasIndex ) {
				return null;
			}
			return {
				dir: collectionName,
				fields_module: hasModule
					? `${ modulePrefix }-${ collectionName }-fields-module`
					: null,
				has_asset: hasModule && hasAsset,
				fields,
			};
		}
	);

	// Generate a unique function prefix based on the current working directory
	const pluginName = basename( process.cwd() ).replace(
		/[^a-zA-Z0-9_]/g,
		'_'
	);
	const functionPrefix = `wp_plugin_build_${ pluginName }_`;

	// Rename template functions before substituting route/module metadata so values
	// inside staticData can never be rewritten by the function-prefix pass.
	const rawTemplate = await readFile( templatePath, 'utf8' );
	const functionMatches = Array.from(
		rawTemplate.matchAll( /^\s*function (?<name>[^\(]+)/gm )
	);
	const prefixedTemplate = functionMatches.reduce( ( content, match ) => {
		const { name } = match.groups;
		return content.replace(
			new RegExp( name + '(?![a-zA-Z0-9_])', 'g' ),
			( m ) => functionPrefix + m.replace( /^wp_plugin_build_/, '' )
		);
	}, rawTemplate );

	const replacements = {
		__PLUGIN_MODULE_PREFIX__: modulePrefix,
		__ADMIN_MODULES__: toPhpLiteral( adminModules, '\t' ),
		__FRONTEND_MODULES__: frontendModules.map( phpString ).join( ', ' ),
		__ROUTES__: toPhpLiteral( routes, '\t' ),
		__DASHBOARD_WIDGETS__: toPhpLiteral( dashboardWidgets, '\t' ),
		__FIELD_COLLECTIONS__: toPhpLiteral( fieldCollections, '\t' ),
	};
	const uniquePhp = prefixedTemplate.replace(
		/__(?:PLUGIN_MODULE_PREFIX|ADMIN_MODULES|FRONTEND_MODULES|ROUTES|DASHBOARD_WIDGETS|FIELD_COLLECTIONS)__/g,
		( token ) => replacements[ token ]
	);

	await writeFile( 'build/index.php', uniquePhp );
}
