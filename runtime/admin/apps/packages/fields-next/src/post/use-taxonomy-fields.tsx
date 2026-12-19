import { useMemo } from '@wordpress/element';
import { useSelect } from '@wordpress/data';
import { store as coreStore } from '@wordpress/core-data';
import type { Post, Taxonomy, Term } from '@wordpress/core-data';
import type { Field } from '@spacepress-admin/dataviews';
import { TaxonomyTerms } from './taxonomy-terms';

/**
 * Hook that generates taxonomy fields for a given post type.
 *
 * Creates dynamic fields that show taxonomy terms (like categories, tags)
 * associated with posts. Each field displays readable term names instead of IDs.
 *
 * @param postType - The post type to generate taxonomy fields for
 * @return Array of taxonomy field configurations for DataViews
 */
export function useTaxonomyFields(postType: string): Field<Post>[] {
	const allTaxonomies = useSelect(
		(select) => {
			const { getTaxonomies, getPostType } = select(coreStore);
			const postTypeObj = getPostType(postType);

			// Only fetch taxonomies if the post type actually has them to avoid failing requests
			return (postTypeObj?.taxonomies?.length ?? 0) > 0
				? getTaxonomies({ type: postType })
				: [];
		},
		[postType],
	);

	const taxonomies = useMemo(
		() => allTaxonomies?.filter((taxonomy) => taxonomy.visibility?.show_ui !== false),
		[allTaxonomies],
	);
	// We load all terms for each taxonomy in a single request to avoid multiple
	// requests per taxonomy field. The selector returns the store's own record
	// arrays, so useSelect only re-renders when one of them changes.
	const taxonomyTerms: Record<string, Term[] | null> = useSelect(
		(select) => {
			const { getEntityRecords } = select(coreStore);
			const terms: Record<string, Term[] | null> = {};

			for (const taxonomy of taxonomies || []) {
				terms[taxonomy.slug] = getEntityRecords<Term>('taxonomy', taxonomy.slug, {
					per_page: -1,
				});
			}

			return terms;
		},
		[taxonomies],
	);

	return useMemo((): Field<Post>[] => {
		if (!taxonomies?.length) {
			return [];
		}

		return taxonomies.map((taxonomy: Taxonomy) => {
			const termMap = new Map(
				(taxonomyTerms[taxonomy.slug] || []).map((term: Term) => [term.id, term]),
			);
			const getTermIds = (item: Post): number[] => {
				const termIds = item[taxonomy.rest_base as keyof Post];
				return Array.isArray(termIds) ? termIds.filter((id) => typeof id === 'number') : [];
			};

			return {
				id: taxonomy.slug,
				label: taxonomy.name,
				type: 'text',
				enableSorting: false,
				filterBy: false,
				render: ({ item }: { item: Post }) => {
					const termNames = getTermIds(item)
						.map((termId) => termMap.get(termId)?.name)
						.filter(Boolean) as string[];

					return <TaxonomyTerms termNames={termNames} />;
				},
			};
		});
	}, [taxonomies, taxonomyTerms]);
}
