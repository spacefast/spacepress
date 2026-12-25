import clsx from 'clsx';
import { IconButton } from '@wordpress/ui';
import { arrowLeft, external, search } from '@wordpress/icons';
import { reportEditor, requestNavigation, useNavigationHost } from '../../host-navigation';
import { lazy, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useLinkProps } from '@wordpress/route';
import { unlock, SiteIconBackButton } from '@spacepress-admin/admin-toolkit';
import { store as coreStore } from '@wordpress/core-data';
import { useDispatch, useSelect } from '@wordpress/data';
import { PluginMoreMenuItem, store as editorStore, privateApis as editorPrivateApis } from '@wordpress/editor';
import { __ } from '@wordpress/i18n';
import { useMediaQuery, useMergeRefs, useRefEffect, usePrevious } from '@wordpress/compose';
import '../media-modal';
import './content-fields-panel';
import './field-binding-revision';
import './block-fields';
import { LayoutImage } from './layout-images';
import { PageNavigation, usePageCanvas } from './page-canvas';
import { InteractExit, useCanvasMode } from './canvas-mode';
import { PagePreview } from './pages/page-preview';
import { PagesCanvas } from './pages/pages-canvas';
import { usePageSwitcher } from './pages/use-page-switcher';
import { inPages, useSession } from './pages/workspace';
import './style.scss';
import { useNavigateToEntity } from './use-navigate-to-entity';
import useIconLabelsPreference from './use-icon-labels-preference';
import { useRedirectOnSave } from './use-redirect-on-save';
import { useStaleSaveNotice } from './use-stale-save-notice';

/* eslint-disable @typescript-eslint/no-unsafe-assignment -- unlock() returns untyped private APIs */
const { Editor, FullscreenMode, BackButton, PreferencesModal } =
	unlock( editorPrivateApis );
/* eslint-enable @typescript-eslint/no-unsafe-assignment */

type SiteEditorProps = {
	settings: Record< string, unknown >;
	postType: string;
	postId: string;
	isPreview?: boolean;
	editLink?: string | null;
};

function PublishedLink() {
	const { permalink, label } = useSelect( ( select ) => {
		const editor = select( editorStore );
		const postType = editor.getCurrentPostType();
		const type = postType ? select( coreStore ).getPostType( postType ) : undefined;
		return {
			permalink: type && editor.isCurrentPostPublished() && editor.getPermalink(),
			label: type?.labels?.view_item,
		};
	}, [] );
	if ( ! permalink ) return null;
	const link = { href: permalink, target: '_blank', rel: 'noopener noreferrer' };
	return (
		<PluginMoreMenuItem icon={ external } { ...link }>
			{ label || __( 'View post', 'spacepress-admin' ) }
		</PluginMoreMenuItem>
	);
}

function EditorNavigation( { to }: { to: string } ) {
	const host = useNavigationHost();
	const showPublishedLink = useMediaQuery(
		host?.compact ? '(max-width: 600px)' : '(max-width: 360px)'
	);
	useEffect( () => {
		if ( ! host ) return;
		reportEditor( true );
		return () => reportEditor( false );
	}, [ host ] );

	// The narrow toolbar moves the permalink into Options even without a host.
	if ( ! host?.compact ) {
		return (
			<>
				{ ! host && <SiteIconBackButton to={ to } canRestore={ () => ! inPages() } /> }
				{ showPublishedLink && <PublishedLink /> }
			</>
		);
	}
	return (
		<nav className="spacepress-editor-navigation" aria-label={ __( 'Dashboard', 'spacepress-admin' ) }>
			<IconButton
				variant="minimal"
				tone="neutral"
				icon={ arrowLeft }
				label={ __( 'Go back', 'spacepress-admin' ) }
				onClick={ () => requestNavigation( 'admin' ) }
			/>
			<PluginMoreMenuItem icon={ search } onClick={ () => requestNavigation( 'palette' ) }>
				{ __( 'Search', 'spacepress-admin' ) }
			</PluginMoreMenuItem>
			{ showPublishedLink && <PublishedLink /> }
		</nav>
	);
}

function backPath( postType: string, _postId: string, editLink: string ) {
	if ( postType === 'sp_tsx_page' ) return '/';
	if ( editLink.startsWith( '/types/' ) ) return `/types/${ encodeURIComponent( postType ) }`;
	return editLink.slice( 0, editLink.lastIndexOf( '/' ) ) || '/';
}

function SiteEditor( {
	settings,
	postType,
	postId,
	isPreview = false,
	editLink: requestedEditLink,
	entityEditorPath,
}: SiteEditorProps & {
	entityEditorPath: ( postType: string, postId: string ) => string;
} ) {
	const editLink = requestedEditLink ?? entityEditorPath(postType, postId);
	useIconLabelsPreference();
	useRedirectOnSave( postType, postId, entityEditorPath );
	useStaleSaveNotice( postType, postId );
	const navigate = useNavigate();
	const iframeBodyRef = useRef< HTMLElement >();
	const inertRef = useRefEffect(
		( element: HTMLElement ) => {
			// We want the iframe contents to be scrollable, so we can't make
			// the iframe itself inert. This also means that clicks will be
			// captured by the iframe, inside the iframe instead of on the
			// button element.
			element.inert = true;
			function onClick() {
				if (requestedEditLink !== null) void navigate( { to: editLink } );
			}
			element.parentElement?.addEventListener( 'click', onClick );
			return () => {
				element.parentElement?.removeEventListener( 'click', onClick );
				element.inert = false;
			};
		},
		[ navigate, editLink, requestedEditLink ]
	);
	const { page, site, pageStyles, images, body, setBody, deck, styleRef, focusRef, revisionsRef } = usePageCanvas( postType, postId, isPreview );
	const canvas = useCanvasMode( body, postType, postId, isPreview );
	const switcher = usePageSwitcher( { postType, postId }, body, !! site?.layout, isPreview, entityEditorPath );
	const { canvas: showsPages } = useSession();
	const [ previewing, setPreviewing ] = useState( false );
	const contentRef = useMergeRefs( [
		styleRef,
		focusRef,
		isPreview ? inertRef : null,
		iframeBodyRef,
		setBody,
	] );
	const linkRef = useRef< HTMLAnchorElement >( null );
	const linkProps = useLinkProps( { to: editLink } );
	const previousIsPreview = usePrevious( isPreview ) ?? isPreview;
	// Move focus to the iframe manually when the link is used.
	useEffect( () => {
		if ( isPreview !== previousIsPreview ) {
			if ( ! isPreview ) {
				iframeBodyRef.current?.focus();
			} else {
				linkRef.current?.focus();
			}
		}
	}, [ isPreview, previousIsPreview ] );

	const navigationEditorSettings = useNavigateToEntity(
		{
			postType,
			postId,
		},
		isPreview,
		entityEditorPath
	);
	// Gutenberg can restore a legacy template preference after mounting.
	// Both preview and edit display the document inside the app layout.
	const needsPostMode = useSelect(
		( select ) => select( editorStore ).getRenderingMode() === 'template-locked',
		[]
	);
	const { setRenderingMode } = useDispatch( editorStore );
	useLayoutEffect( () => {
		if ( needsPostMode ) void setRenderingMode( 'post-only' );
	}, [ needsPostMode, setRenderingMode ] );
	const allEditorSettings = useMemo( () => {
		return {
			...settings,
			...navigationEditorSettings,
			supportsTemplateMode: false,
			availableTemplates: {},
			defaultRenderingMode: 'post-only',
			// Gutenberg merges settings between renders, so explicitly restore
			// the document's own permissions when leaving Content.
			templateLock: canvas.mode === 'content' && settings.templateLock !== 'contentOnly' ? 'all' : settings.templateLock,
			canLockBlocks: canvas.mode === 'content' ? false : settings.canLockBlocks ?? true,
			codeEditingEnabled: canvas.mode === 'content' ? false : settings.codeEditingEnabled ?? true,
			isPreviewMode: isPreview || canvas.mode === 'interact',
		};
	}, [ settings, isPreview, navigationEditorSettings, canvas.mode ] );

	if ( ! postType || ! postId ) {
		return null;
	}
	return (
		<div ref={ revisionsRef } className="spacepress-admin-site-editor" data-fixed-page={ canvas.fixed || undefined } data-editor-mode={ canvas.mode }>
			<Editor
				postType={ postType }
				postId={ postId }
				settings={ allEditorSettings }
				styles={ settings.styles }
				forceDisableBlockTools={ isPreview }
				contentRef={ contentRef }
				iframeProps={ { tabIndex: isPreview ? -1 : 0 } }
			>
				{ ! isPreview && (
					<BackButton>
						<PageNavigation canvas={ canvas } page={ page } site={ site } pageStyles={ pageStyles } body={ body } deck={ deck }
							switcher={ switcher } preview={ () => { switcher.capture(); setPreviewing( true ); } }>
							<EditorNavigation to={ backPath( postType, postId, editLink ) } />
						</PageNavigation>
					</BackButton>
				) }
				{ site && images.map( ( slot, index ) => (
					<LayoutImage key={ postId + ':' + index } postId={ postId } postType={ postType }
						slot={ slot } interact={ canvas.mode === 'interact' } />
				) ) }
				<PreferencesModal />
			</Editor>
			{ showsPages && body && switcher.enabled && switcher.pages.length > 1 && canvas.mode !== 'interact' &&
				<PagesCanvas switcher={ switcher } body={ body } /> }
			{ previewing && <PagePreview switcher={ switcher } exit={ () => setPreviewing( false ) } /> }
			{ canvas.mode === 'interact' && <InteractExit body={ body } exit={ canvas.exit } /> }
			<FullscreenMode isActive={ ! isPreview } />
			{ isPreview && requestedEditLink !== null && (
				<a
					{ ...linkProps }
					className={ clsx(
						'spacepress-admin-site-editor__hyperlink',
						linkProps.className
					) }
					aria-label={ __( 'Edit', 'spacepress-admin' ) }
					ref={ linkRef }
				/>
			) }
		</div>
	);
}

const LazySiteEditor = lazy( async () => {
	const [ { withEditor, withStylesId }, { entityEditorPath } ] =
		await Promise.all( [
			import( '@spacepress-admin/lazy-editor' ),
			import( '@spacepress-admin/schema' ),
		] );
	function BoundSiteEditor( props: SiteEditorProps ) {
		return <SiteEditor { ...props } entityEditorPath={ entityEditorPath } />;
	}
	return { default: withStylesId( withEditor( BoundSiteEditor ) ) };
} );

export default LazySiteEditor;
