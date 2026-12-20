import { store as coreStore } from '@wordpress/core-data';
import { useSelect } from '@wordpress/data';

export function withStylesId< T >(
	Component: React.ComponentType< T >
): React.FC<
	Omit< T, 'stylesId' > & {
		postId?: string;
		postType?: string;
	}
> {
	return function WrappedComponent( props ) {
		const stylesId = useSelect(
			( select ) => select( coreStore ).__experimentalGetCurrentGlobalStylesId(),
			[]
		);
		return <Component { ...( props as T ) } stylesId={ stylesId } />;
	};
}
