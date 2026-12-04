import { writeFile, readFile, readdir, mkdir, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join, basename } from 'node:path';

const __dirname = dirname( fileURLToPath( import.meta.url ) );

async function exists( filePath ) {
	try {
		await stat( filePath );
		return true;
	} catch {
		return false;
	}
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
	const adminModules = [];
	const frontendModules = [];
	for ( const moduleName of await listSubdirs( 'build/packages' ) ) {
		const dir = join( 'build/packages', moduleName );
		if (
			! ( await exists( join( dir, 'index.js' ) ) ) ||
			! ( await exists( join( dir, 'index.asset.php' ) ) ) ||
			! ( await exists( join( dir, 'package.json' ) ) )
		) {
			continue;
		}
		const metadata = JSON.parse(
			await readFile( join( dir, 'package.json' ), 'utf8' )
		);
		if ( metadata && metadata.frontendOnly ) {
			frontendModules.push( moduleName );
		} else {
			adminModules.push( {
				name: moduleName,
				init_module: Boolean( metadata && metadata.initModule ),
			} );
		}
	}

	// Pre-discover routes
	const routes = [];
	for ( const routeName of await listSubdirs( 'build/routes' ) ) {
		const dir = join( 'build/routes', routeName );
		const packageFile = join( dir, 'package.json' );
		if ( ! ( await exists( packageFile ) ) ) {
			continue;
		}
		const pkg = JSON.parse( await readFile( packageFile, 'utf8' ) );
		if ( ! pkg || ! pkg.route || typeof pkg.route.path !== 'string' ) {
			continue;
		}
		const hasContent = await exists( join( dir, 'content.js' ) );
		const hasRoute = await exists( join( dir, 'route.js' ) );
		const contentModule = hasContent
			? `${ modulePrefix }-${ routeName }`
			: null;
		const routeModule = hasRoute
			? `${ modulePrefix }-${ routeName }-route`
			: null;
		if ( ! contentModule && ! routeModule ) {
			continue;
		}
		const entry = {
			path: pkg.route.path,
			content_module: contentModule,
			route_module: routeModule,
			before_load: Boolean( pkg.route.beforeLoad ),
			name: routeName,
			has_content_asset:
				hasContent && ( await exists( join( dir, 'content.asset.php' ) ) ),
			has_route_asset:
				hasRoute && ( await exists( join( dir, 'route.asset.php' ) ) ),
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
		routes.push( entry );
	}

	// Pre-discover dashboard widgets
	const dashboardWidgets = [];
	for ( const widgetName of await listSubdirs( 'build/dashboard-widgets' ) ) {
		const dir = join( 'build/dashboard-widgets', widgetName );
		if (
			( await exists( join( dir, 'render.js' ) ) ) &&
			( await exists( join( dir, 'render.asset.php' ) ) ) &&
			( await exists( join( dir, 'widget.js' ) ) ) &&
			( await exists( join( dir, 'widget.asset.php' ) ) )
		) {
			dashboardWidgets.push( widgetName );
		}
	}

	// Pre-discover field collections and their field directories
	const fieldCollections = [];
	for ( const collectionName of await listSubdirs( 'build/fields' ) ) {
		const dir = join( 'build/fields', collectionName );
		if ( ! ( await exists( join( dir, 'index.php' ) ) ) ) {
			continue;
		}
		const fields = [];
		for ( const fieldName of await listSubdirs( dir ) ) {
			if ( await exists( join( dir, fieldName, 'field.php' ) ) ) {
				fields.push( fieldName );
			}
		}
		const hasModule = await exists( join( dir, 'index.js' ) );
		fieldCollections.push( {
			dir: collectionName,
			fields_module: hasModule
				? `${ modulePrefix }-${ collectionName }-fields-module`
				: null,
			has_asset:
				hasModule && ( await exists( join( dir, 'index.asset.php' ) ) ),
			fields,
		} );
	}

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
