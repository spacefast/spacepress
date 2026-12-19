import { useSelect } from '@wordpress/data';
import { type Attachment, store as coreStore } from '@wordpress/core-data';

/**
 * The attachment a post's `featured_media` points at. No attachment is looked
 * up when `mediaId` is 0 or unset.
 */
export function useFeaturedMedia(mediaId: number | undefined) {
	return useSelect(
		(select) => {
			const { getEntityRecord } = select(coreStore);
			return mediaId ? getEntityRecord<Attachment>('postType', 'attachment', mediaId) : null;
		},
		[mediaId],
	);
}
