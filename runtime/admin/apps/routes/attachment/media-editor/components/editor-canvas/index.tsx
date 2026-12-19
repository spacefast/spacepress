import clsx from 'clsx';
// eslint-disable-next-line @spacepress-admin/design-system/use-new-components
import { Stack } from '@spacepress-admin/design-system';
import { useSelect } from '@wordpress/data';
import { store as coreStore, useEntityId } from '@wordpress/core-data';
import MediaRenderer from '../media-renderer';
import { useMediaEditorState } from '../../provider/with-media-editor-state-provider';

export default function MediaEditorCanvas() {
	const postId = useEntityId( 'postType', 'attachment' );
	const post = useSelect(
		( select ) =>
			select( coreStore ).getEntityRecord(
				'postType',
				'attachment',
				postId,
				{ _embed: 'wp:attached-to' }
			),
		[ postId ]
	);
	const { isImageEditorOpen } = useMediaEditorState();
	if ( ! post ) {
		return null;
	}

	return (
		<Stack
			className={ clsx( 'spacepress-admin-media-details__content-container', {
				'spacepress-admin-media-details__content-container--cropper':
					isImageEditorOpen,
			} ) }
			direction="column"
			justify="center"
			align="center"
			gap={ 2 }
		>
			<MediaRenderer post={ post } />
		</Stack>
	);
}
