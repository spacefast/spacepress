import type { ViewConfig } from '@spacepress-admin/core-data-next';
import type { Taxonomy } from '@wordpress/core-data';
import type { Form, View } from '@spacepress-admin/dataviews';

export const DEFAULT_TERM_FORM: Form = {
	layout: { type: 'regular' },
	fields: [ 'name', 'description', 'slug' ],
};

/**
 * The add or edit form for a term: the view config's layout and its fields
 * when it lists any, otherwise the defaults.
 *
 * @param config The view config's `add_form` or `edit_form`.
 */
export function resolveTermForm( config?: Form | null ): Form {
	return {
		...DEFAULT_TERM_FORM,
		layout: config?.layout ?? DEFAULT_TERM_FORM.layout,
		fields: config?.fields?.length
			? config.fields
			: DEFAULT_TERM_FORM.fields,
	};
}

const DEFAULT_VIEW: View = {
	type: 'table',
	layout: {} as const,
	sort: {
		field: 'slug',
		direction: 'asc',
	},
	filters: [],
	fields: [ 'slug', 'count' ],
	titleField: 'name',
	descriptionField: 'description',
};

function cloneView( view: View ): View {
	const filters = view.filters
		? view.filters.map( ( filter ) => ( { ...filter } ) )
		: view.filters;
	const fields = view.fields ? [ ...view.fields ] : view.fields;

	if (
		view.type === 'table' ||
		view.type === 'grid' ||
		view.type === 'pickerGrid'
	) {
		return {
			...view,
			layout: view.layout ? { ...view.layout } : view.layout,
			filters,
			fields,
		};
	}

	return {
		...view,
		filters,
		fields,
	};
}

export function getDefaultView(
	taxonomy: Taxonomy | undefined,
	viewConfig?: ViewConfig | null
) {
	const baseView = cloneView( viewConfig?.default_view ?? DEFAULT_VIEW );

	return {
		...baseView,
		showLevels: baseView.showLevels ?? !! taxonomy?.hierarchical,
	} as View;
}

export function viewToQuery( view: View ) {
	const result: Record< string, unknown > = {};

	if ( undefined !== view.perPage ) {
		result.per_page = view.perPage;
	}

	if ( undefined !== view.page ) {
		result.page = view.page;
	}

	if ( ! [ undefined, '' ].includes( view.search ) ) {
		result.search = view.search;
	}

	if ( undefined !== view.sort?.field ) {
		result.orderby = view.sort.field;
	}

	if ( undefined !== view.sort?.direction ) {
		result.order = view.sort.direction;
	}

	if ( view.showLevels ) {
		result.orderby_hierarchy = true;
	}

	if ( view.filters && view.filters.length > 0 ) {
		view.filters.forEach( ( filter ) => {
			if ( filter.field === 'count' && filter.operator === 'is' ) {
				result.hide_empty = filter.value === 'hide_empty';
			}
		} );
	}

	return result;
}
