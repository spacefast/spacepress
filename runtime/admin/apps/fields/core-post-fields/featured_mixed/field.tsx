import { useFeaturedMedia } from '../featured_media/use-featured-media';
import { postExcerptText } from '../excerpt/text';
import type { Post } from '@wordpress/core-data';
import type { Field, DataViewRenderFieldProps } from '@spacepress-admin/dataviews';
import './style.scss';

function FeaturedMixed({ item }: DataViewRenderFieldProps<Post>) {
	const url = useFeaturedMedia(item.featured_media)?.source_url;

	if (url) {
		return <img className="fields-controls__featured-image-image" src={url} alt="" />;
	}

	return (
		<div className="dataviews-media-field__featured-mixed">
			<p>{postExcerptText(item)}</p>
		</div>
	);
}

export const fieldExtensions: Partial<Field<Post>> = {
	render: FeaturedMixed,
};
