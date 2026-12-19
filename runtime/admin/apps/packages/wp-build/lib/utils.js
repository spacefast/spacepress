import { access, readdir, readFile, stat } from 'node:fs/promises';
import path from 'path';

export async function exists( pathToCheck ) {
	try {
		await stat( pathToCheck );
		return true;
	} catch {
		return false;
	}
}

/**
 * Names of the subdirectories of dir, sorted for deterministic output, or []
 * when dir cannot be read.
 */
async function sortedSubdirs( dir ) {
	let entries;
	try {
		entries = await readdir( dir, { withFileTypes: true } );
	} catch {
		return [];
	}
	return entries
		.filter( ( entry ) => entry.isDirectory() )
		.map( ( entry ) => entry.name )
		.sort( ( a, b ) => a.localeCompare( b ) );
}

/**
 * Get all routes from the routes directory.
 */
export async function getAllRoutes() {
	const routesDir = 'routes';
	const routes = await Promise.all(
		( await sortedSubdirs( routesDir ) ).map( async ( name ) => {
			const routeDir = path.join( routesDir, name );
			try {
				const packageJson = JSON.parse(
					await readFile( path.join( routeDir, 'package.json' ), 'utf8' )
				);
				return { name, dir: routeDir, path: packageJson.route?.path };
			} catch ( error ) {
				console.warn(
					`Failed to read package.json for route ${ name }:`,
					error.message
				);
				return null;
			}
		} )
	);
	return routes.filter( Boolean );
}

/**
 * Get all dashboard widgets from the dashboard-widgets directory.
 */
export async function getAllDashboardWidgets() {
	const dashboardWidgetsDir = 'dashboard-widgets';
	return ( await sortedSubdirs( dashboardWidgetsDir ) ).map( ( name ) => ( {
		name,
		dir: path.join( dashboardWidgetsDir, name ),
	} ) );
}

/**
 * Get all WP modules from the packages directory.
 */
export async function getAllWpModules() {
	const packagesDir = 'packages';
	const wpModules = await Promise.all(
		( await sortedSubdirs( packagesDir ) ).map( async ( name ) => {
			const packageDir = path.join( packagesDir, name );
			try {
				const packageJson = JSON.parse(
					await readFile(
						path.join( packageDir, 'package.json' ),
						'utf8'
					)
				);
				return packageJson.wpModule === true
					? { name, dir: packageDir, packageName: packageJson.name }
					: null;
			} catch ( error ) {
				console.warn(
					`Failed to read package.json for package ${ name }:`,
					error.message
				);
				return null;
			}
		} )
	);
	return wpModules.filter( Boolean );
}

/**
 * Get all field collections from the fields directory.
 */
export async function getAllFieldCollections() {
	const fieldsDir = 'fields';
	const fieldCollections = await Promise.all(
		( await sortedSubdirs( fieldsDir ) ).map( async ( name ) => {
			const collectionDir = path.join( fieldsDir, name );
			// Check if it has both required files
			try {
				await Promise.all( [
					access( path.join( collectionDir, 'index.php' ) ),
					access( path.join( collectionDir, 'package.json' ) ),
				] );
				return { name, dir: collectionDir };
			} catch {
				console.warn(
					`Skipping field collection ${ name }: missing index.php or package.json`
				);
				return null;
			}
		} )
	);
	return fieldCollections.filter( Boolean );
}
