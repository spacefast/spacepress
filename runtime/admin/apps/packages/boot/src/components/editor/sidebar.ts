import type { useRegistry } from '@wordpress/data';
import { privateApis as editorPrivateApis } from '@wordpress/editor';
import { unlock } from '@spacepress-admin/admin-toolkit';

type Registry = ReturnType< typeof useRegistry >;

// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment -- unlock() returns untyped private APIs
const { interfaceStore } = unlock( editorPrivateApis );

/** The sidebar that Gutenberg has open. */
export const openSidebar = ( select: Registry[ 'select' ] ) => ( select( interfaceStore ) as unknown as { getActiveComplementaryArea: ( scope: string ) => string | null | undefined } ).getActiveComplementaryArea( 'core' );
export const sidebarActions = ( registry: Registry ) => registry.dispatch( interfaceStore ) as unknown as { enableComplementaryArea: ( scope: string, area: string ) => void; disableComplementaryArea: ( scope: string ) => void };
