import { MediaLoading } from '../../../packages/boot/src/media-loading';
import { useFeaturedMedia } from '../featured_media/use-featured-media';
import { postExcerptText } from '../excerpt/text';
import type { Post } from '@wordpress/core-data';
import type { Field, DataViewRenderFieldProps } from '@spacepress-admin/dataviews';
import './style.scss';

function FeaturedMixed({ item }: DataViewRenderFieldProps<Post>) {
	const { resource } = useFeaturedMedia(item.featured_media);

	if (resource.kind !== 'ready') return <MediaLoading resource={resource} />;
	if (resource.url) {
		return <img className="fields-controls__featured-image-image" src={resource.url} alt="" />;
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
