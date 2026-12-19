import type { View } from '@spacepress-admin/dataviews';

export default function viewToQuery( view: View, postType: string ) {
	const result: Record<
		string,
		string | number | string[] | number[] | boolean
	> = {};

	// Pagination, sorting, search.
	if ( undefined !== view.perPage ) {
		result.per_page = view.perPage;
	}

	if ( undefined !== view.page ) {
		result.page = view.page;
	}

	if ( view.search !== undefined && view.search !== '' ) {
		result.search = view.search;
	}

	if ( undefined !== view.sort?.field ) {
		let sortField = view.sort.field;

		if ( sortField === 'attached_to' ) {
			sortField = 'parent';
		}

		result.orderby = sortField;
	}

	if ( undefined !== view.sort?.direction ) {
		result.order = view.sort.direction;
	}

	if ( view.showLevels ) {
		result.orderby_hierarchy = true;
	}

	// Filters.
	// Filter values from @spacepress-admin/dataviews are typed as `any`.
	/* eslint-disable @typescript-eslint/no-unsafe-assignment */
	const status = view.filters?.find(
		( filter ) => filter.field === 'status'
	);
	if ( status ) {
		result.status = status.value;
	} else if ( postType === 'attachment' ) {
		result.status = 'inherit';
	} else {
		result.status = 'draft,future,pending,private,publish';
	}

	// `is` maps to the REST key itself and `isNot` to its `_exclude` twin.
	for ( const field of [ 'author', 'comment_status' ] ) {
		const filter = view.filters?.find(
			( candidate ) => candidate.field === field
		);
		if ( filter?.operator === 'is' ) {
			result[ field ] = filter.value;
		} else if ( filter?.operator === 'isNot' ) {
			result[ `${ field }_exclude` ] = filter.value;
		}
	}

	const mediaType = view.filters?.find(
		( filter ) => filter.field === 'media_type'
	);

	if ( mediaType ) {
		result.media_type = mediaType.value;
	}
	/* eslint-enable @typescript-eslint/no-unsafe-assignment */

	// Embed author for all post types to display author name in list views.
	// For attachments, also embed the parent (attached to) post to get its title.
	if ( postType === 'attachment' ) {
		result._embed = 'author,wp:attached-to';
	} else {
		result._embed = 'author';
	}

	return result;
}
