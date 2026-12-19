import type { MediaItem } from '../../../types';
import ImagePreview from './preview';
import ImageCropper from './editing-tools/image-cropper';
import { useMediaEditorState } from '../../../provider/with-media-editor-state-provider';

export default function ImageRenderer( { post }: { post: MediaItem } ) {
	const { isImageEditorOpen, isEditInProgress } = useMediaEditorState();
	const displayUrl = post?.source_url;

	if ( ! post ) {
		return null;
	}

	if (isEditInProgress) return null;
	return isImageEditorOpen
		? <ImageCropper src={displayUrl ?? ''} />
		: <ImagePreview sourceUrl={ displayUrl ?? '' } altText={ post.alt_text } />;
}
