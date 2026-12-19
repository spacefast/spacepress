import { MediaLoading } from '../../../packages/boot/src/media-loading';
import { useFeaturedMedia } from './use-featured-media';
import { Button, __experimentalGrid as Grid } from '@wordpress/components';
import { useCallback } from '@wordpress/element';
import { MediaUpload } from '@wordpress/block-editor';
import { lineSolid } from '@wordpress/icons';
import { __ } from '@wordpress/i18n';
import type { Post } from '@wordpress/core-data';
import type { DataFormControlProps } from '@spacepress-admin/dataviews';

export const FeaturedImageEdit = ({ data, field, onChange }: DataFormControlProps<Post>) => {
	const { id } = field;

	const value = field.getValue({ item: data });

	const { media, resource } = useFeaturedMedia(value);

	const onChangeControl = useCallback(
		(newValue: number) =>
			onChange({
				[id]: newValue,
			}),
		[id, onChange],
	);

	if (resource.kind !== 'ready') return <MediaLoading resource={resource} />;
	const url = resource.url;
	const title = media?.title?.rendered;
	return (
		<fieldset className="fields-controls__featured-image">
			<div className="fields-controls__featured-image-container">
				<MediaUpload
					onSelect={(selectedMedia: { id: number }) => {
						onChangeControl(selectedMedia.id);
					}}
					allowedTypes={['image']}
					render={({ open }: { open: () => void }) => {
						return (
							<div
								role="button"
								tabIndex={-1}
								onClick={() => {
									open();
								}}
								onKeyDown={open}
							>
								<Grid rowGap={0} columnGap={8} templateColumns="24px 1fr 24px">
									{url ? (
										<>
											<img
												className="fields-controls__featured-image-image"
												alt=""
												width={24}
												height={24}
												src={url}
											/>
											<span className="fields-controls__featured-image-title">
												{title}
											</span>
											<Button
												size="small"
												className="fields-controls__featured-image-remove-button"
												icon={lineSolid}
												onClick={(
													event: React.MouseEvent<HTMLButtonElement>,
												) => {
													event.stopPropagation();
													onChangeControl(0);
												}}
											/>
										</>
									) : (
										<>
											<span
												className="fields-controls__featured-image-placeholder"
												style={{
													width: '24px',
													height: '24px',
												}}
											/>
											<span className="fields-controls__featured-image-title">
												{__('Choose an image…', 'spacepress-admin')}
											</span>
										</>
									)}
								</Grid>
							</div>
						);
					}}
				/>
			</div>
		</fieldset>
	);
};
