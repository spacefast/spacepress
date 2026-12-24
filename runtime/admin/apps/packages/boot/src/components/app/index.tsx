/* eslint-disable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-unsafe-member-access -- TanStack Router private APIs via unlock() and dynamic imports are untyped */
import { createRoot } from 'react-dom/client';
import apiFetch from '@wordpress/api-fetch';
import { embedPostAuthor } from './post-author';
import { privateApis as routePrivateApis } from '@wordpress/route';
import { useMemo, StrictMode } from 'react';
import { unlock } from '@spacepress-admin/admin-toolkit';
import { useSelect, dispatch } from '@wordpress/data';
import '@wordpress/theme';
import { getRouter, loadAdminModule } from './router';
import { configureSite } from '../../site';
import { configureEmbed } from '../../embed';
import { configureReturnPath } from '../../return-link';
import { store as spAdminStore } from '../../store';
import { updateMenuIcons } from '../../icons';
import { ModalRenderer } from '../modal-renderer';
import type { Route, FlatMenuItem, DashboardContext } from '../../store/types';
import './legacy-components-overrides.scss';
import './popover-compatibility.scss';
import './legacy-wpds-compatibility.scss';
import './legacy-admin-ui-bridge.scss';

declare global {
	interface Window {
		/** Resolves with the block in view once a prepared editor is shown (runtime/admin/lib/inplace.php). */
		spPrepared?: Promise< number | null >;
	}
}

const { RouterProvider } = unlock( routePrivateApis );
apiFetch.use( embedPostAuthor );

function App() {
	const routes = useSelect(
		( select ) => select( spAdminStore ).getRoutes(),
		[]
	);

	const router = useMemo( () => {
		return getRouter( routes );
	}, [ routes ] );

	return <RouterProvider router={ router } />;
}

/**
 * Initialize the application.
 *
 * @param routes
 * @param menuItems
 * @param metaMenuItems
 * @param initModules
 * @param dashboardContext
 */
async function init(
	routes: Route[],
	menuItems: FlatMenuItem[],
	metaMenuItems: FlatMenuItem[],
	initModules?: string[],
	dashboardContext?: DashboardContext,
	element?: HTMLElement
) {
	const rootElement = element ?? document.getElementById( 'spacepress-admin-app' );
	if ( ! rootElement ) {
		throw new Error( "Root element with id 'spacepress-admin-app' not found." );
	}
	const context = ( dashboardContext ?? {} ) as Record< string, unknown >;
	// Where the site mounts the admin and its wp-admin live, from `site_url()` and `admin_url()`.
	configureSite( context );
	// `?embed=1[&theme=light|dark]`: framed by a host page (embed.ts).
	configureEmbed( context );
	// `?return=<relative-path>`: same-tab return link back to the live page. Configured
	// after the embed flag, because embed mode always clears it.
	configureReturnPath( context );

	routes.forEach( dispatch( spAdminStore ).registerRoute );

	menuItems.forEach( ( menuItem ) => {
		void dispatch( spAdminStore ).registerMenuItem(
			menuItem.id,
			menuItem
		);
	} );

	metaMenuItems.forEach( ( menuItem ) => {
		void dispatch( spAdminStore ).registerSiteHubHelpMenuItem(
			menuItem.id,
			menuItem
		);
	} );

	updateMenuIcons( dispatch( spAdminStore ).updateMenuItem );

	if ( initModules?.length ) {
		await Promise.all(
			initModules.map( async ( initModule ) => {
				try {
					const module = await loadAdminModule( initModule );
					if ( typeof module.init === 'function' ) {
						await module.init();
					}
				} catch ( error ) {
					// eslint-disable-next-line no-console
					console.error(
						`Failed to load init module ${ initModule }:`,
						error
					);
				}
			} )
		);
	}

	if ( dashboardContext?.dashboard_widget_types ) {
		void dispatch(spAdminStore).setDashboardWidgetTypes(dashboardContext.dashboard_widget_types);
	}
	if ( dashboardContext?.dashboard_default_layout ) {
		void dispatch(spAdminStore).setDashboardDefaultLayout(dashboardContext.dashboard_default_layout);
	}
	if ( dashboardContext ) {
		void dispatch( spAdminStore ).setDashboardContext( dashboardContext );
		// Loaded before its page showed it (runtime/admin/prepare-editor.js): only now is
		// it known which section the reader was at.
		const { inplace } = dashboardContext;
		if ( inplace ) {
			void window.spPrepared?.then( ( block ) => {
				if ( block !== null ) void dispatch( spAdminStore ).setDashboardContext( { ...dashboardContext, inplace: { ...inplace, block } } );
			} );
		}
	}

	// We need to apply different view transitions for Safari, because it
	// doesn't fully support object-fit on the pseudo images and we need a
	// different, lesser, approach.
	if ( /^((?!chrome|android).)*safari/i.test( navigator.userAgent ) ) {
		document.documentElement.classList.add( 'is-safari' );
	}

	const root = createRoot( rootElement );
	root.render(
		<StrictMode>
			<App />
			<ModalRenderer />
		</StrictMode>
	);
	return () => {
		root.unmount();
		for (const route of routes) void dispatch(spAdminStore).unregisterRoute(route.path);
		for (const item of menuItems) void dispatch(spAdminStore).unregisterMenuItem(item.id);
		for (const item of metaMenuItems) void dispatch(spAdminStore).unregisterSiteHubHelpMenuItem(item.id);
	};
}

// Export the init function without executing it
export default init;
/* eslint-enable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-unsafe-member-access */
