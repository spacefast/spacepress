import type { MediaItem } from '../../../types';

export default function AudioRenderer({ post }: { post: MediaItem }) {
	const displayUrl = post?.source_url;
	if (!post) {
		return null;
	}

	return <audio controls={true} src={displayUrl} autoPlay={false} preload="true" />;
}
