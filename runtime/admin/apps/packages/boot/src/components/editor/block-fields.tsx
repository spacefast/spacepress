import { SectionFields, buttonProps, type SectionFieldsProps } from '@spacepress/admin-ui';
import { MediaUpload, MediaUploadCheck } from '@wordpress/block-editor';
import { addFilter } from '@wordpress/hooks';
import { __ } from '@wordpress/i18n';
import { select } from '@wordpress/data';
import { store as editorStore } from '@wordpress/editor';
import { Button } from '@wordpress/ui';
import { SharedVersions } from './revision-versions';

type BlockFields = Omit< SectionFieldsProps, 'renderMedia' | 'renderShared' >;

const renderMedia: SectionFieldsProps[ 'renderMedia' ] = ( { value, onSelect } ) => (
	<>
		{ value && <img className="sp-ui-content-thumb" src={ value } alt="" /> }
		<MediaUploadCheck>
			<MediaUpload allowedTypes={ [ 'image' ] } onSelect={ ( media: { url: string } ) => onSelect( media.url ) }
				render={ ( { open }: { open: () => void } ) => (
					<Button { ...buttonProps( 'secondary', 'compact' ) } onClick={ open }>
						{ value ? __( 'Replace image', 'spacepress-admin' ) : __( 'Choose image', 'spacepress-admin' ) }
					</Button>
				) } />
		</MediaUploadCheck>
	</>
);

const renderShared: SectionFieldsProps[ 'renderShared' ] = ( { id, name } ) => id ? <SharedVersions key={ id } id={ id } name={ name } /> : null;

// A React page is one locked block, so Gutenberg's Block tab holds the page's own content.
addFilter( 'i18n.gettext_default', 'spacepress/editor', ( translation: string, text: string ) =>
	text === 'Block' && select( editorStore ).getCurrentPostType() === 'sp_tsx_page' ? __( 'Content', 'spacepress-admin' ) : translation );

// The runtime's content-blocks script registers the blocks and owns their attributes.
// It has its own controls for editors without SpacePress Admin.
addFilter( 'spacepress.blockFields', 'spacepress/editor', ( _fallback: unknown, props: BlockFields ) => (
	<SectionFields { ...props } renderMedia={ renderMedia } renderShared={ renderShared } />
) );
