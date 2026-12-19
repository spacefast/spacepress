import { useSelect } from '@wordpress/data';
import { type Attachment, store as coreStore } from '@wordpress/core-data';
import { useMediaResource } from '../../../packages/boot/src/use-media-url';

/**
 * The attachment a post's `featured_media` points at, and the resource to
 * display it from. No attachment is looked up when `mediaId` is 0 or unset.
 */
export function useFeaturedMedia(mediaId: number | undefined) {
	const media = useSelect(
		(select) => {
			const { getEntityRecord } = select(coreStore);
			return mediaId ? getEntityRecord<Attachment>('postType', 'attachment', mediaId) : null;
		},
		[mediaId],
	);
	const resource = useMediaResource(media?.id, media?.source_url, media?.modified);
	return { media, resource };
}
