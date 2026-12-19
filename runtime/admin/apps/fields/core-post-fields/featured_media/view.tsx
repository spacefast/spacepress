import { MediaLoading } from '../../../packages/boot/src/media-loading';
import { useFeaturedMedia } from './use-featured-media';
import type { Post } from '@wordpress/core-data';
import type { DataViewRenderFieldProps } from '@spacepress-admin/dataviews';

export const FeaturedImageView = ({ item, config }: DataViewRenderFieldProps<Post>) => {
	const mediaId = item.featured_media;

	const { media, resource } = useFeaturedMedia(mediaId);

	if (resource.kind !== 'ready') return <MediaLoading resource={resource} />;
	const url = resource.url;
	if (url) {
		return (
			<img
				className="fields-controls__featured-image-image"
				src={url}
				alt=""
				srcSet={
					media?.media_details?.sizes
						? Object.values(media.media_details.sizes)
								.map((size: any) => `${size.source_url} ${size.width}w`)
								.join(', ')
						: undefined
				}
				sizes={config?.sizes || '100vw'}
			/>
		);
	}

	return <span className="fields-controls__featured-image-placeholder" data-empty={mediaId ? undefined : ''} />;
};
