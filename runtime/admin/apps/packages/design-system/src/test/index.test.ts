import { glob, readdir, readFile } from 'node:fs/promises';
import { basename, join, dirname, resolve } from 'node:path';

const FILE_IGNORE_PATTERN = /\.stories\.tsx$/;
const FORWARDS_REF_TEST = "it( 'forwards ref',";

/**
 * Reads every file in a component's `test/` directory.
 *
 * @param testDir Absolute path to the `test/` directory.
 * @return The file contents, or an empty list when the directory is missing.
 */
async function readTestFiles( testDir: string ): Promise< string[] > {
	try {
		const names = await readdir( testDir );
		return await Promise.all(
			names.map( ( name ) => readFile( join( testDir, name ), 'utf-8' ) )
		);
	} catch {
		return [];
	}
}

describe( '@spacepress-admin/design-system', () => {
	it( 'consistently forwards refs in each component', async () => {
		const files = glob( '../../src/**/*.tsx', { cwd: __dirname } );
		const testFilesByDir = new Map< string, Promise< string[] > >();
		const missing: string[] = [];

		for await ( const file of files ) {
			if ( FILE_IGNORE_PATTERN.test( file ) ) {
				continue;
			}

			const dir = dirname( file );
			if ( basename( dir ) === 'test' ) {
				continue;
			}

			// Any test file next to the component may hold its ref test;
			// compound components usually cover every part in one file.
			const testDir = resolve( __dirname, dir, 'test' );
			if ( ! testFilesByDir.has( testDir ) ) {
				testFilesByDir.set( testDir, readTestFiles( testDir ) );
			}
			const contents = await testFilesByDir.get( testDir )!;
			if (
				! contents.some( ( content ) =>
					content.includes( FORWARDS_REF_TEST )
				)
			) {
				missing.push( file );
			}
		}

		expect( missing ).toEqual( [] );
	} );
} );
