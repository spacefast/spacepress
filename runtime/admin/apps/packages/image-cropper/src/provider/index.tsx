import { createContext, useContext } from '@wordpress/element';
import useCropper, { DEFAULT_CROPPER_STATE } from './use-image-cropper';
import type { ImageCropperContextValue } from '../types';

export const ImageCropperContext = createContext< ImageCropperContextValue >( {
	cropperState: DEFAULT_CROPPER_STATE,
	setCropperState: () => {},
	resetState: null,
	setResetState: () => {},
	isDirty: false,
	reset: () => {},
	getCroppedImage: () => Promise.resolve( null ),
} );

export default function ImageCropperProvider( {
	children,
}: {
	children: React.ReactNode;
} ) {
	return (
		<ImageCropperContext.Provider value={ useCropper() }>
			{ children }
		</ImageCropperContext.Provider>
	);
}

export const useImageCropper = () => useContext( ImageCropperContext );
