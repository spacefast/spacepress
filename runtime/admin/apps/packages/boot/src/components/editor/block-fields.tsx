import { SectionFields, buttonProps, type SectionFieldsProps } from '@spacepress/admin-ui';
import { MediaUpload, MediaUploadCheck } from '@wordpress/block-editor';
import { addFilter } from '@wordpress/hooks';
import { __ } from '@wordpress/i18n';
import { Button } from '@wordpress/ui';

type BlockFields = Omit< SectionFieldsProps, 'renderMedia' >;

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

// The runtime's content-blocks script registers the blocks and owns their attributes.
// It has its own controls for editors without SpacePress Admin.
addFilter( 'spacepress.blockFields', 'spacepress/editor', ( _fallback: unknown, props: BlockFields ) => (
	<SectionFields { ...props } renderMedia={ renderMedia } />
) );
