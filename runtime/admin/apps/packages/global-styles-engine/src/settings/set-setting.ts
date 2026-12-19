import { getGlobalStylesPath, setImmutably } from '../utils/object';
import type { GlobalStylesConfig } from '../types';

export function setSetting< T = any >(
	globalStyles: GlobalStylesConfig,
	path: string,
	newValue: T | undefined,
	blockName?: string
): GlobalStylesConfig {
	return setImmutably(
		globalStyles,
		getGlobalStylesPath( 'settings', path, blockName ).split( '.' ),
		newValue
	) as GlobalStylesConfig;
}
