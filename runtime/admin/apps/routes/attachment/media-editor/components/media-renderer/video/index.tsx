import type { MediaItem } from '../../../types';

export default function VideoRenderer({ post }: { post: MediaItem }) {
	const displayUrl = post?.source_url;
	if (!post) {
		return null;
	}

	return (
		<video
			className="spacepress-admin-media-editor-content__video"
			controls={true}
			// poster={ % use the attachment's featured image % }
			preload="true"
			src={displayUrl}
		/>
	);
}
