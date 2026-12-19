import type { Post } from '@wordpress/core-data';
import type { Field, DataViewRenderFieldProps } from '@spacepress-admin/dataviews';
import { postExcerptText } from './text';

function ExcerptField( { item }: DataViewRenderFieldProps< Post > ) {
	const excerpt = postExcerptText( item );

	if ( ! excerpt ) {
		return <span className="excerpt-field__empty">—</span>;
	}

	return <div className="excerpt-field__content">{ excerpt }</div>;
}

export const fieldExtensions: Partial< Field< Post > > = {
	render: ExcerptField,
};
