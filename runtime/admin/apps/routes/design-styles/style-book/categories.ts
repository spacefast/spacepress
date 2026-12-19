import type { Example, Category, CategoryExamples } from './types';

/**
 * Returns category examples for a given category definition and list of examples.
 * @param {Category}  categoryDefinition The category definition.
 * @param {Example[]} examples           An array of block examples.
 * @return {CategoryExamples} An object containing the category examples.
 */
export function getExamplesByCategory(
	categoryDefinition: Category,
	examples: Example[]
): CategoryExamples | undefined {
	if ( ! categoryDefinition?.slug || ! examples?.length ) {
		return undefined;
	}

	const categories: Category[] = categoryDefinition?.subcategories ?? [];
	if ( categories.length ) {
		const subcategoryResults = categories
			.map( ( subcategoryDefinition ) => {
				return getExamplesByCategory( subcategoryDefinition, examples );
			} )
			.filter(
				( result ): result is CategoryExamples => result !== undefined
			);

		return {
			title: categoryDefinition.title,
			slug: categoryDefinition.slug,
			subcategories:
				subcategoryResults.length > 0 ? subcategoryResults : undefined,
		};
	}

	const blocksToInclude = categoryDefinition?.blocks || [];
	const blocksToExclude = categoryDefinition?.exclude || [];
	const categoryExamples = examples.filter( ( example ) => {
		return (
			! blocksToExclude.includes( example.name ) &&
			( example.category === categoryDefinition.slug ||
				blocksToInclude.includes( example.name ) )
		);
	} );

	if ( ! categoryExamples.length ) {
		return undefined;
	}

	return {
		title: categoryDefinition.title,
		slug: categoryDefinition.slug,
		examples: categoryExamples,
	};
}
