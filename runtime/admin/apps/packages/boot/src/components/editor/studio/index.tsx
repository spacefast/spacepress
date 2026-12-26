import { lazy, type ComponentType } from 'react';

type Document = { postType: string; postId: string; isPreview?: boolean };

/** Puts the pages of the site around an editor of one document. */
export function withStudio< Props extends Document >( Editor: ComponentType< Props > ) {
	return lazy( async () => {
		const [ { Studio }, { entityEditorPath } ] = await Promise.all( [ import( './studio' ), import( '@spacepress-admin/schema' ) ] );
		return {
			default: ( props: Props ) => (
				<Studio postType={ props.postType } postId={ props.postId } isPreview={ !! props.isPreview } entityEditorPath={ entityEditorPath }>
					<Editor { ...props } />
				</Studio>
			),
		};
	} );
}
