import { useSelect } from '@wordpress/data';
import { useMemo, useState, useEffect } from '@wordpress/element';
import { useEvent } from '@wordpress/compose';
import type { Field } from '@spacepress-admin/dataviews';
import { store } from '../store';
import type { FieldCollection } from '../store/types';

/**
 * Hook to get field collections for a specific entity and transform them into Field objects.
 *
 * @param kind                  Entity kind (e.g., 'postType', 'taxonomy', 'user')
 * @param name                  Entity name (e.g., 'attachment', 'post', 'category')
 * @param options               Options for filtering fields
 * @param options.allowedFields Optional list of field IDs to include
 * @return Array of Field objects from field collections
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- generic variance requires any for covariant Field<T> assignment
export function useFieldCollections< T = any >(
	kind: string,
	name: string,
	options?: { allowedFields?: string[] }
): Field< T >[] {
	/* eslint-disable @typescript-eslint/no-unsafe-type-assertion -- selector returns untyped store data */
	const fieldCollections = useSelect(
		( select ) => {
			const { getEntityFieldCollections } = select( store );
			return getEntityFieldCollections(
				kind,
				name
			) as FieldCollection< T >[];
		},
		[ kind, name ]
	);
	/* eslint-enable @typescript-eslint/no-unsafe-type-assertion */

	const [ loadedModules, setLoadedModules ] = useState<
		Record< string, Partial< Field< T > >[] >
	>( {} );

	// Load the script modules of collections not loaded yet, in one state update.
	const loadMissingModules = useEvent(
		async ( collections: FieldCollection< T >[] ) => {
			const missing = collections.filter(
				( collection ) => ! ( collection.id in loadedModules )
			);
			if ( missing.length === 0 ) {
				return;
			}
			const loaded = await Promise.all(
				missing.map( async ( collection ) => {
					if ( ! collection.fields_module ) {
						return [ collection.id, [] ] as const;
					}
					/* eslint-disable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access */
					const module = await import( collection.fields_module );
					return [
						collection.id,
						( module.default || [] ) as Partial< Field< T > >[],
					] as const;
					/* eslint-enable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access */
				} )
			);
			setLoadedModules( ( prev ) => ( {
				...prev,
				...Object.fromEntries( loaded ),
			} ) );
		}
	);

	// Load script modules and merge extensions
	useEffect( () => {
		if ( ! fieldCollections || fieldCollections.length === 0 ) {
			return;
		}
		void loadMissingModules( fieldCollections );
	}, [ fieldCollections, loadMissingModules ] );

	const enhancedFields: Field< T >[] = useMemo( () => {
		if ( ! fieldCollections || fieldCollections.length === 0 ) {
			return [];
		}

		// Verify every current collection has a loaded module (not just count).
		// When switching entities, stale keys from the previous entity can make
		// the count match while new collections are still loading.
		const allLoaded = fieldCollections.every(
			( collection ) => collection.id in loadedModules
		);
		if ( ! allLoaded ) {
			return [];
		}

		return fieldCollections.flatMap( ( collection ) => {
			// The first extension with a given id wins, as with find().
			const extensions = new Map< unknown, Partial< Field< T > > >();
			for ( const extension of loadedModules[ collection.id ] ) {
				if ( ! extensions.has( extension.id ) ) {
					extensions.set( extension.id, extension );
				}
			}
			return collection.fields.map( ( field: Field< T > ) => {
				const extensionField = extensions.get( field.id );
				return extensionField ? { ...field, ...extensionField } : field;
			} );
		} );
	}, [ fieldCollections, loadedModules ] );

	const allowedFields = options?.allowedFields;
	const filteredFields = useMemo( () => {
		if ( ! allowedFields || allowedFields.length === 0 ) {
			return enhancedFields;
		}
		return enhancedFields.filter( ( field ) =>
			allowedFields.includes( field.id )
		);
	}, [ enhancedFields, allowedFields ] );

	return filteredFields;
}
