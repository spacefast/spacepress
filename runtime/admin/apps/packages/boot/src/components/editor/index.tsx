import clsx from 'clsx';
import { Button, IconButton } from '@wordpress/ui';
import { chevronLeft, search } from '@wordpress/icons';
import { reportEditor, requestNavigation, useNavigationHost } from '../../host-navigation';
import { lazy, useEffect, useMemo, useRef } from 'react';
import { useNavigate, useLinkProps } from '@wordpress/route';
import { unlock, SiteIconBackButton } from '@spacepress-admin/admin-toolkit';
import { privateApis as editorPrivateApis } from '@wordpress/editor';
import { __ } from '@wordpress/i18n';
import { useMergeRefs, useRefEffect, usePrevious } from '@wordpress/compose';
import '../media-modal';
import './content-fields-panel';
import './style.scss';
import { useNavigateToEntity } from './use-navigate-to-entity';
import useIconLabelsPreference from './use-icon-labels-preference';
import { useRedirectOnSave } from './use-redirect-on-save';

/* eslint-disable @typescript-eslint/no-unsafe-assignment -- unlock() returns untyped private APIs */
const { Editor, FullscreenMode, BackButton, PreferencesModal } =
	unlock( editorPrivateApis );
/* eslint-enable @typescript-eslint/no-unsafe-assignment */

type SiteEditorProps = {
	settings: Record< string, unknown >;
	postType: string;
	postId: string;
	templateId?: string;
	isPreview?: boolean;
	editLink?: string | null;
};

function EditorNavigation( { to }: { to: string } ) {
	const host = useNavigationHost();
	useEffect( () => {
		if ( ! host ) return;
		reportEditor( true );
		return () => reportEditor( false );
	}, [ host ] );

	if ( ! host ) return <SiteIconBackButton to={ to } />;
	// On larger screens the dashboard itself displays the breadcrumb and search.
	if ( ! host.compact ) return null;
	return (
		<nav className="spacepress-editor-navigation" aria-label={ __( 'Dashboard', 'spacepress-admin' ) }>
			<Button
				variant="minimal"
				tone="neutral"
				size="compact"
				aria-label={ __( 'Admin', 'spacepress-admin' ) }
				onClick={ () => requestNavigation( 'admin' ) }
			>
				<Button.Icon icon={ chevronLeft } />
				<span>{ __( 'Admin', 'spacepress-admin' ) }</span>
			</Button>
			<IconButton
				variant="minimal"
				tone="neutral"
				size="compact"
				icon={ search }
				label={ __( 'Search', 'spacepress-admin' ) }
				onClick={ () => requestNavigation( 'palette' ) }
			/>
		</nav>
	);
}

function SiteEditor( {
	settings,
	postType,
	postId,
	templateId,
	isPreview = false,
	editLink: requestedEditLink,
	entityEditorPath,
}: SiteEditorProps & {
	entityEditorPath: ( postType: string, postId: string ) => string;
} ) {
	const editLink = requestedEditLink ?? entityEditorPath(postType, postId);
	useIconLabelsPreference();
	useRedirectOnSave( postType, postId, entityEditorPath );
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
	const contentRef = useMergeRefs( [
		isPreview ? inertRef : null,
		iframeBodyRef,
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
	const allEditorSettings = useMemo( () => {
		return {
			...settings,
			...navigationEditorSettings,
			isPreviewMode: isPreview,
		};
	}, [ settings, isPreview, navigationEditorSettings ] );

	if ( ! postType || ! postId ) {
		return null;
	}
	return (
		<div className="spacepress-admin-site-editor">
			<Editor
				postType={ postType }
				postId={ postId }
				templateId={ templateId }
				settings={ allEditorSettings }
				styles={ settings.styles }
				forceDisableBlockTools={ isPreview }
				contentRef={ contentRef }
				iframeProps={ { tabIndex: isPreview ? -1 : 0 } }
			>
				{ ! isPreview && (
					<BackButton>
						<EditorNavigation
							to={
								editLink.startsWith('/types/') ? `/types/${encodeURIComponent(postType)}` : editLink.slice(0, editLink.lastIndexOf('/')) || '/'
							}
						/>
					</BackButton>
				) }
				<PreferencesModal />
			</Editor>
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
