import clsx from 'clsx';
import {
	useEffect,
	useLayoutEffect,
	useMemo,
	useRef,
	createContext,
	useState,
	lazy,
	Suspense,
} from 'react';
import {
	NavigableRegion,
	useColorPreference,
	Page,
	unlock,
	EntityValidityProvider,
	formatDocumentTitle,
	useRouterState,
	useSiteName,
} from '@spacepress-admin/admin-toolkit';
import { IconButton } from '@wordpress/ui';
import { ThemeProvider } from '@wordpress/theme';
import { menu } from '@wordpress/icons';
import {
	__unstableMotion as motion,
	__unstableAnimatePresence as AnimatePresence,
	__unstableUseNavigateRegions as useNavigateRegions,
	SlotFillProvider,
} from '@wordpress/components';
import { store as coreStore } from '@wordpress/core-data';
import { speak } from '@wordpress/a11y';
import { __, sprintf } from '@wordpress/i18n';
import { useViewportMatch, useReducedMotion } from '@wordpress/compose';
import { CommandMenu } from '@wordpress/commands';
import { privateApis as routePrivateApis } from '@wordpress/route';
import {
	useSelect,
	useDispatch,
	select as selectStore,
	dispatch,
} from '@wordpress/data';
import { store as noticesStore, SnackbarNotices } from '@wordpress/notices';
import { PluginArea } from '@wordpress/plugins';
import Sidebar from '../sidebar';
import { useCommands, useHostCommands } from '../commands';
import './style.scss';
import '@spacepress/admin-ui/styles.css';
import './admin-theme.scss';
import { ErrorBoundary } from '../error-boundary';
import { buildSitemapData, preloadSitemapData } from '../../utils/sitemap-context';
import { store as rootStore } from '../../store';
import UnsavedChangesWarning from '../unsaved-changes-warning';
import { findClosestMenuItem } from '../sidebar/path-matching';
import NavigationProgressBar from '../navigation-progress-bar';
import { announceRoute, announceTitle, isEmbedded } from '../../embed';
import { parseEditorTarget, resolveEditorTarget } from '../../editor-target';
import type { EditorTargetInput } from '../../store/types';
import EditorTargetBanner from '../editor-target-banner';
const AIAgent = lazy(() => import('@spacepress-admin/ai-agent'));
const Canvas = lazy( () => import('../canvas') );
import UnsavedChangesModal from '../unsaved-changes-modal';

const { Outlet, useLoaderData } = unlock( routePrivateApis );

const ANIMATION_DURATION = 0.2;

export const OutletContext = createContext< string >( '' );

/**
 * Manages the document title with a three-tier system:
 * 1. Route-level title (from `title()` in route definition, resolved during loader)
 * 2. Menu-based fallback (derived from sidebar menu hierarchy)
 * 3. Component-level override (via `useDocumentTitle` hook — escape hatch)
 *
 * Also announces the page title to screen readers via `speak()` on client-side
 * navigations. Initial page load is not announced — screen readers already read
 * `document.title` on load.
 *
 * @param currentRouteId The current route ID from TanStack Router matches.
 */
function useDocumentTitleManager( currentRouteId: string ) {
	const hasNavigatedRef = useRef( false );
	const pathname = useRouterState( {
		select: ( state ) => state.location.pathname,
	} );

	// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call
	const loaderData = useLoaderData( { from: currentRouteId } ) as
		| { title?: unknown; canvas?: { postType?: string } }
		| undefined;
	const rawTitle: unknown = loaderData?.title;
	// Post list menu links end in /list, so they cannot label sibling
	// edit and create routes. Use the registered, localized action label.
	const editorType = /^\/types\/[^/]+\/(new$|edit\/)/.test( pathname )
		? loaderData?.canvas?.postType
		: undefined;

	const siteName = useSiteName();
	const loaderTitle = typeof rawTitle === 'string' ? rawTitle : undefined;
	// Only the raw inputs come from the stores; the menu scan below reruns only
	// when one of them changes, not on every core-data update.
	const { labels, menuItems } = useSelect(
		( select ) => ( {
			labels:
				! loaderTitle && editorType
					? select( coreStore ).getPostType( editorType )?.labels
					: undefined,
			menuItems: select( rootStore ).getMenuItems(),
		} ),
		[ loaderTitle, editorType ]
	);
	const { fullTitle, leafTitle } = useMemo( () => {
		let routeTitle = loaderTitle;
		if ( ! routeTitle && editorType ) {
			routeTitle = pathname.endsWith( '/new' ) ? labels?.add_new_item : labels?.edit_item;
		}
		const match = findClosestMenuItem( pathname, menuItems );

		if ( routeTitle ) {
			// Route-level title: derive parent section from menu hierarchy.
			// If the closest menu match's label differs from the route title,
			// use it as the parent breadcrumb section.
			const parent =
				match?.label && match.to !== '/' && match.label !== routeTitle
					? match.label
					: undefined;
			return {
				fullTitle: formatDocumentTitle( routeTitle, parent, siteName ),
				leafTitle: routeTitle,
			};
		}

		// Menu-based fallback (existing behavior).
		if ( ! match?.label ) {
			return { fullTitle: undefined, leafTitle: undefined };
		}
		const parentLabel = match.parent
			? menuItems.find( ( item ) => item.id === match.parent )?.label
			: undefined;
		return {
			fullTitle: formatDocumentTitle( match.label, parentLabel, siteName ),
			leafTitle: match.label,
		};
	}, [ pathname, loaderTitle, editorType, labels, menuItems, siteName ] );

	useLayoutEffect( () => {
		if ( fullTitle ) {
			document.title = fullTitle;
		}
	}, [ fullTitle ] );

	useEffect( () => {
		if ( leafTitle ) {
			announceTitle( leafTitle );
		}
	}, [ leafTitle ] );

	useEffect( () => {
		if ( ! hasNavigatedRef.current ) {
			hasNavigatedRef.current = true;
			return;
		}
		if ( leafTitle ) {
			speak( leafTitle, 'assertive' );
		}
	}, [ leafTitle ] );
}

function Root( {
	editorTarget: editorTargetProp,
}: {
	editorTarget?: EditorTargetInput | null;
} = {} ) {
	const { agentEnabled, bootEditorTarget } = useSelect( ( select ) => {
		const context = select( rootStore ).getDashboardContext();
		return {
			agentEnabled: context.ai_agent_enabled === true,
			bootEditorTarget: context.editorTarget ?? context.editor_target,
		};
	}, [] );
	const activeEditorTarget = useMemo(
		() =>
			editorTargetProp !== undefined
				? parseEditorTarget( editorTargetProp )
				: resolveEditorTarget( { editorTarget: bootEditorTarget } ),
		[ editorTargetProp, bootEditorTarget ]
	);
	const { themeColorSettings } = useColorPreference();
	const isMobileViewport = useViewportMatch( 'medium', '<' );
	const [ isMobileSidebarOpen, setIsMobileSidebarOpen ] = useState( false );
	const navigateRegionsProps = useNavigateRegions();
	const disableMotion = useReducedMotion();
	// Select only what Root reads, so other router state updates (loading flags,
	// intent preloads) do not re-render the whole shell.
	const currentRouteId = useRouterState( {
		select: ( state ) => String( state.matches.at( -1 )?.routeId ?? '' ),
	} );
	const pathname = useRouterState( {
		select: ( state ) => state.location.pathname,
	} );
	useDocumentTitleManager( currentRouteId );
	useCommands();
	useHostCommands();

	// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
	const { createErrorNotice } = useDispatch( noticesStore );

	function onPluginAreaError( name: string ) {
		// eslint-disable-next-line @typescript-eslint/no-floating-promises
		createErrorNotice(
			sprintf(
				/* translators: %s: plugin name */
				__(
					'The "%s" plugin has encountered an error and cannot be rendered.',
					'spacepress-admin'
				),
				name
			)
		);
	}

	// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call
	const { canvas } = ( useLoaderData( { from: currentRouteId } ) ?? {} ) as {
		canvas?: { isPreview?: boolean; size?: string };
	};

	useEffect( () => {
		setIsMobileSidebarOpen( false );
	}, [ pathname, isMobileViewport ] );

	// Embed mode: the host frame shows its own navigation, so the admin shows none.
	const embedded = isEmbedded();
	const showCanvasDrawer = canvas?.isPreview && isMobileViewport && ! embedded;
	useEffect( () => {
		announceRoute( pathname );
	}, [ pathname ] );

	useEffect(() => {
		if (!agentEnabled) return;
		let active = true;
		let loadedStore:
			| (typeof import('@spacepress-admin/ai-agent'))['store']
			| undefined;
		void preloadSitemapData();
		void import('@spacepress-admin/ai-agent').then(({ store: agentContextStore }) => {
			if (!active) return;
			loadedStore = agentContextStore;
			void dispatch(agentContextStore).addContextEntry({
				id: 'sitemap',
				type: 'sitemap',
				getData: () => buildSitemapData(
					selectStore(rootStore).getRoutes(),
					selectStore(rootStore).getMenuItems()
				),
			});
		}).catch(() => {});
		return () => {
			active = false;
			if (loadedStore) {
				void dispatch(loadedStore).removeContextEntry('sitemap');
			}
		};
	}, [agentEnabled]);

	const openSidebarButton = (
		<IconButton
			variant="minimal"
			tone="neutral"
			icon={ menu }
			onClick={ () => setIsMobileSidebarOpen( true ) }
			label={ __( 'Open sidebar', 'spacepress-admin' ) }
			size="compact"
		/>
	);
	const transition = {
		type: 'tween',
		duration: disableMotion ? 0 : ANIMATION_DURATION,
		ease: 'easeOut',
	} as const;

	return (
		<SlotFillProvider>
			<EntityValidityProvider>
				<ThemeProvider isRoot color={ themeColorSettings.app } cornerRadius="moderate">
					<NavigationProgressBar />
					{
						// The inner ThemeProvider applies the chosen scheme to its children
					 }
					<ThemeProvider color={ themeColorSettings.sidebar }>
						{ isMobileViewport && ! embedded && (
							<Page.SidebarToggleFill>
								{ openSidebarButton }
							</Page.SidebarToggleFill>
						) }
						<UnsavedChangesWarning />
						<UnsavedChangesModal />
						<CommandMenu />
						<SnackbarNotices className="spacepress-admin-notices__snackbar" />
						{ /* eslint-disable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access */ }
						<div
							{ ...navigateRegionsProps }
							ref={ navigateRegionsProps.ref }
							className={ clsx(
								'spacepress-admin-layout',
								navigateRegionsProps.className,
								{
									'is-embedded': embedded,
									'has-editor-target': Boolean( activeEditorTarget ),
									'has-full-canvas':
										canvas && ! canvas.isPreview,
									'is-canvas-compact':
										canvas?.size === 'compact',
								}
							) }
						>
							<div className="spacepress-admin-layout__content">
								<AnimatePresence>
									{ isMobileViewport &&
										isMobileSidebarOpen && (
											<motion.div
												initial={ { opacity: '0' } }
												animate={ { opacity: 1 } }
												exit={ { opacity: 0 } }
												transition={ transition }
												role="button"
												tabIndex={ -1 }
												className="spacepress-admin-layout__sidebar-backdrop"
												onClick={ () =>
													setIsMobileSidebarOpen(
														false
													)
												}
												onKeyDown={ ( event ) => {
													if (
														event.key === 'Escape'
													) {
														setIsMobileSidebarOpen(
															false
														);
													}
												} }
											/>
										) }
								</AnimatePresence>
								<AnimatePresence>
									{ isMobileViewport &&
										isMobileSidebarOpen &&
										! embedded && (
											<motion.div
												initial={ { x: '-100%' } }
												animate={ { x: 0 } }
												exit={ { x: '-100%' } }
												transition={ transition }
												className="spacepress-admin-layout__sidebar is-mobile"
											>
												<Sidebar />
											</motion.div>
										) }
								</AnimatePresence>
								{ ! isMobileViewport && ! embedded && (
									<NavigableRegion
										ariaLabel={ __(
											'Navigation',
											'spacepress-admin'
										) }
										className="spacepress-admin-layout__sidebar-region"
									>
										<div className="spacepress-admin-layout__sidebar">
											<Sidebar />
										</div>
									</NavigableRegion>
								) }
								<OutletContext.Provider value="base">
									<Outlet />
								</OutletContext.Provider>
								<OutletContext.Provider value="stage">
									<Outlet />
								</OutletContext.Provider>
								<OutletContext.Provider value="inspector">
									<Outlet />
								</OutletContext.Provider>
								{ canvas && (
									// The canvas must be mounted in the root. We should not
									// mount it in route components, otherwise it will
									// remount when navigating.
									<ThemeProvider
										color={ themeColorSettings.app }
									>
										<div className="spacepress-admin-layout__canvas-container">
											{ showCanvasDrawer && (
													<div className="spacepress-admin-layout__mobile-sidebar-drawer">
														{ openSidebarButton }
													</div>
												) }
											<div
												className={ clsx(
													'spacepress-admin-layout__canvas',
													{
														'is-full-canvas':
															! canvas.isPreview,
														'has-mobile-drawer':
															showCanvasDrawer,
													}
												) }
											>
												<ErrorBoundary>
													<Suspense fallback={null}><Canvas
														currentRouteId={
															currentRouteId
														}
													/></Suspense>
												</ErrorBoundary>
											</div>
										</div>
									</ThemeProvider>
								) }
							</div>
							<EditorTargetBanner target={ activeEditorTarget } />
						</div>
						{ /* eslint-enable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access */ }
					</ThemeProvider>
				</ThemeProvider>
				<PluginArea onError={ onPluginAreaError } />
				{agentEnabled && <ErrorBoundary><Suspense fallback={null}><AIAgent /></Suspense></ErrorBoundary>}
			</EntityValidityProvider>
		</SlotFillProvider>
	);
}

export default Root;
