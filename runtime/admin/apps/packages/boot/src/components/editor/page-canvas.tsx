import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import apiFetch from '@wordpress/api-fetch';
import { attachCanvasStyles, mountCanvasStyles, onCanvasLoad, type ImageFields, type ImageSlot } from './site-layout';
import { BlockPlacement } from './block-placement';
import { SectionFocus } from './section-focus';
import { CANVAS_PREFERENCES, ModePicker, useCanvasPreference, type useCanvasMode } from './canvas-mode';
import { ComponentLibrary } from './component-library';
import { RevisionVersions } from './revision-versions';
import { NewFromPage } from './new-from-page';
import { PageSwitcherControls } from './pages/page-switcher';
import type { PageSwitcher } from './pages/use-page-switcher';
import { IconButton } from '@wordpress/ui';
import { arrowLeft, styles } from '@wordpress/icons';
import { EditorHistoryRedo, EditorHistoryUndo, PostLastRevision, store as editorStore, privateApis as editorPrivateApis } from '@wordpress/editor';
import { unlock } from '@spacepress-admin/admin-toolkit';
import { store as blockStore } from '@wordpress/block-editor';
import { useDispatch, useSelect } from '@wordpress/data';
import { store as coreStore } from '@wordpress/core-data';
import { useRefEffect, useViewportMatch } from '@wordpress/compose';
import { __ } from '@wordpress/i18n';
import { store as preferencesStore } from '@wordpress/preferences';
import { store as adminStore } from '../../store';
import type { PageEditing } from '../../store/types';
import { isEmbedded } from '../../embed';
import { returnPath } from '../../return-link';

// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment -- unlock() returns untyped private APIs
const { interfaceStore, MoreMenuPreferenceItem, ViewMoreMenuGroup } = unlock( editorPrivateApis );

type SiteLayout = {
	imageFields?: ImageFields;
	versionId?: string | null;
	postId: string;
	postType: string;
	styles: string[];
	layout: string | null;
	canCopyPage: boolean;
};

// A server preview can grow by a full viewport. Wait for preceding previews
// before scrolling, and abandon the jump as soon as the user takes over.
function revealBlock(
	body: HTMLElement,
	find: () => HTMLElement | null,
	select?: ( node: HTMLElement ) => void,
	onCancel?: () => void
) {
	const observer = new MutationObserver( reveal );
	function reveal() {
		const node = find();
		if ( ! node ) return;
		for ( const spinner of body.querySelectorAll( '.sp-inline-block .components-spinner' ) ) {
			if ( node.contains( spinner ) || spinner.compareDocumentPosition( node ) & Node.DOCUMENT_POSITION_FOLLOWING ) return;
		}
		cleanup();
		select?.( node );
		node.scrollIntoView( { block: 'center' } );
	}
	function cancel() {
		cleanup();
		onCancel?.();
	}
	function cleanup() {
		observer.disconnect();
		body.removeEventListener( 'pointerdown', cancel );
		body.removeEventListener( 'keydown', cancel );
	}
	body.addEventListener( 'pointerdown', cancel );
	body.addEventListener( 'keydown', cancel );
	observer.observe( body, { childList: true, subtree: true } );
	reveal();
	return cleanup;
}

const NO_STYLES: string[] = [];

function revealAtIndex( body: HTMLElement, index: number ) {
	return revealBlock( body, () => body.querySelectorAll< HTMLElement >( '.is-root-container > [data-block]:not(.is-revision-removed)' )[ index ] ?? null );
}

export function usePageCanvas( postType: string, postId: string, preview: boolean ) {
	const target = useSelect( ( select ) => select( adminStore ).getDashboardContext().inplace, [] );
	const page = ! preview && target?.postType === postType && target.postId === postId ? target : null;
	const [ body, setBody ] = useState< HTMLElement | null >( null );
	const [ presentation, setPresentation ] = useState< PageEditing | null >( null );
	const styled = useCanvasPreference( 'pageStyles' );
	const [ resolved, setResolved ] = useState< SiteLayout | null >( null );
	const supported = ! preview && ! postType.startsWith( 'wp_' ) && /^[1-9][0-9]*$/.test( postId );
	// The same editor stays mounted after the first save. Refresh the layout
	// and field permissions only when the server confirms the new status or slug.
	const { status, slug } = useSelect( ( select ) => {
		const saved = supported && select( coreStore ).getEntityRecord( 'postType', postType, postId );
		return {
			status: saved && 'status' in saved ? saved.status : undefined,
			slug: saved && 'slug' in saved ? saved.slug : undefined,
		};
	}, [ supported, postType, postId ] );
	const site = supported && resolved?.postId === postId && resolved.postType === postType ? resolved : null;
	// The site layout's stylesheets win; an in-place page's are the fallback. Kept
	// referentially stable so the component library preview does not remount its styles.
	const pageStyles = useMemo(
		() => ( site?.styles.length ? site.styles : page?.styles ?? NO_STYLES ),
		[ site, page ]
	);
	useEffect( () => {
		if ( ! supported ) return;
		const controller = new AbortController();
		void apiFetch< SiteLayout >( {
			path: '/spacepress-admin/v1/page-canvas/' + postId,
			signal: controller.signal,
		} ).then( ( value ) => {
			if ( ! controller.signal.aborted ) setResolved( value );
		} ).catch( () => {
			// A site can run a different runtime release. Keep the document editor available.
			if ( ! controller.signal.aborted ) setResolved( { postId, postType, styles: [], layout: null, canCopyPage: false } );
		} );
		return () => controller.abort();
	}, [ postId, postType, supported, status, slug ] );
	const focused = useRef< PageEditing | null >( null );
	const clientId = useSelect( ( select ) => {
		if ( page?.block == null || focused.current === page ) return null;
		const editor = select( editorStore );
		if ( editor.getCurrentPostType() !== postType || String( editor.getCurrentPostId() ) !== postId ) return null;
		return select( blockStore ).getBlockOrder()[ page.block ] ?? null;
	}, [ page, postType, postId ] );
	const { selectBlock } = useDispatch( blockStore );
	// A React page is one block. Select it so its sections are listed on arrival,
	// without moving focus into the canvas.
	const only = useSelect( ( select ) => {
		const blocks = select( blockStore );
		return ! preview && postType === 'sp_tsx_page' && ! blocks.hasSelectedBlock() ? blocks.getBlockOrder()[ 0 ] ?? null : null;
	}, [ preview, postType ] );
	const { enableComplementaryArea } = useDispatch( interfaceStore );
	const arrived = useRef< string | null >( null );
	useEffect( () => {
		if ( ! only || arrived.current === postId ) return;
		arrived.current = postId;
		void selectBlock( only, null );
		// Gutenberg remembers a sidebar that a phone-sized window closed.
		if ( window.matchMedia( '(min-width: 782px)' ).matches ) void enableComplementaryArea( 'core', 'edit-post/block' );
	}, [ only, postId, selectBlock, enableComplementaryArea ] );
	const [ images, setImages ] = useState< ImageSlot[] >( [] );
	const live = useRef< ReturnType< typeof attachCanvasStyles > >( undefined );
	useLayoutEffect( () => {
		setImages( [] );
		if ( ! body || ! styled || ( ! site && ! page ) ) {
			live.current?.dispose();
			live.current = undefined;
			return;
		}
		if ( ! live.current?.matches( body, pageStyles ) ) {
			live.current?.dispose();
			live.current = attachCanvasStyles( body, pageStyles );
		}
		live.current?.render( site?.layout, false, site?.imageFields ? { fields: site.imageFields, mount: setImages } : undefined );
	}, [ body, page, site, styled, pageStyles ] );
	const revisionBlock = useRef< number | null >( null );
	const lastSelection = useRef< number | null >( null );
	const styleRef = useRefEffect( ( body: HTMLElement ) => {
		return () => {
			live.current?.dispose();
			live.current = undefined;
			const blocks = Array.from( body.querySelectorAll( '.is-root-container > [data-block]' ) );
			const index = blocks.findIndex( ( block ) => block.matches( '.is-selected, .has-child-selected' ) );
			lastSelection.current = index < 0 ? null : index;
		};
	}, [] );
	const revisionsRef = useRefEffect( ( root: HTMLElement ) => {
		if ( ! site && ! page ) return;
		return onCanvasLoad( root, '.editor-revisions-canvas__content iframe[name="editor-canvas"]', ( body ) => {
			const unmount = styled ? mountCanvasStyles( body, site?.layout, pageStyles ) : undefined;
			const index = lastSelection.current ?? page?.block ?? null;
			revisionBlock.current = index;
			const cancel = index === null ? undefined : revealAtIndex( body, index );
			return () => { cancel?.(); unmount?.(); };
		} );
	}, [ styled, page, site, pageStyles ] );
	const focusRef = useRefEffect( ( body: HTMLElement ) => {
		const index = revisionBlock.current;
		if ( index != null ) {
			revisionBlock.current = null;
			return revealAtIndex( body, index );
		}
		if ( page?.block == null || focused.current === page ) return;
		const consume = () => { focused.current = page; };
		return revealBlock(
			body,
			() => site && clientId ? body.querySelector< HTMLElement >( '[data-block="' + clientId + '"]' ) : null,
			( node ) => {
				// A block index alone also occurs on ordinary scrolling pages.
				if ( node.querySelector( ':scope > :is(.sp-inline-preview, .sp-react-island-canvas) > :is(.slide[data-slug], [aria-roledescription="slide"])' ) ) {
					setPresentation( page );
				}
				consume();
				if ( clientId ) void selectBlock( clientId, null );
			},
			consume
		);
	}, [ page, site, clientId, selectBlock ] );
	return { page, site, pageStyles, images, body, setBody, deck: presentation === page, styleRef, focusRef, revisionsRef };
}

export function PageNavigation( { page, site, pageStyles, body, deck, canvas, switcher, preview, children }: {
	switcher: PageSwitcher;
	preview: () => void;
	canvas: ReturnType< typeof useCanvasMode >;
	body: HTMLElement | null;
	deck: boolean;
	page: PageEditing | null;
	site: SiteLayout | null;
	pageStyles: string[];
	children: ReactNode;
} ) {
	function leave() {
		if ( isEmbedded() && window.parent !== window ) {
			window.parent.postMessage( { type: 'spacepress:close-editor' }, window.location.origin );
		} else {
			try {
				window.sessionStorage.setItem( 'spacepress:back-to-page', '1' );
			} catch {
				// The hosting bar can restore scroll only if this tab permits storage.
			}
			window.location.assign( returnPath() ?? '/' );
		}
	}
	// Gutenberg leaves out Undo and Redo below this width.
	const roomy = useViewportMatch( 'medium' );
	// This bar stays while a revision is shown. Its Options menu has no Appearance.
	const revisions = useSelect( ( select ) => ( unlock( select( editorStore ) ) as { isRevisionsMode: () => boolean } ).isRevisionsMode(), [] );
	const styled = useCanvasPreference( 'pageStyles' );
	const { toggle } = useDispatch( preferencesStore );
	const hasStyles = !! site?.layout || pageStyles.length > 0;
	return (
		<nav className="spacepress-page-navigation" data-fixed={ canvas.fixed || undefined } data-sp-page-exit={ page ? '' : undefined } aria-label={ __( 'Page editing', 'spacepress-admin' ) }>
			{ page ? (
				<IconButton variant="minimal" tone="neutral" icon={ arrowLeft }
					label={ __( 'Back to page', 'spacepress-admin' ) } onClick={ leave } />
			) : children }
			{ body && ! revisions && switcher.enabled && <PageSwitcherControls switcher={ switcher } preview={ preview } /> }
			{ body && ! canvas.fixed && <ModePicker { ...canvas } /> }
			{ ! roomy && ! revisions && <><EditorHistoryUndo size="compact" /><EditorHistoryRedo size="compact" /></> }
			<ViewMoreMenuGroup>
				{ canvas.mode === 'content' && <MoreMenuPreferenceItem scope={ CANVAS_PREFERENCES } name="markFields" label={ __( 'Mark editable text', 'spacepress-admin' ) } /> }
				{ hasStyles && <MoreMenuPreferenceItem scope={ CANVAS_PREFERENCES } name="pageStyles" label={ __( 'Use page styles', 'spacepress-admin' ) } /> }
			</ViewMoreMenuGroup>
			{ revisions && hasStyles && <IconButton variant="minimal" tone="neutral" icon={ styles }
				label={ __( 'Use page styles', 'spacepress-admin' ) }
				aria-pressed={ styled } onClick={ () => void toggle( CANVAS_PREFERENCES, 'pageStyles' ) } /> }
			{ page && body && ! canvas.fixed && <SectionFocus key={ `focus-${ page.postId }` } body={ body } deck={ deck }
				initial={ page.block } design={ canvas.mode === 'design' } /> }
			{ canvas.mode === 'design' && <>
				{ body && <ComponentLibrary layout={ site?.layout } styles={ pageStyles } /> }
				<BlockPlacement />
			</> }
			{ site?.canCopyPage && <NewFromPage postId={ site.postId } postType={ site.postType } /> }
			{ site?.versionId && <RevisionVersions key={ `versions-${ site.postId }` } postId={ site.postId } current={ site.versionId } /> }
			{ ( page?.history || canvas.fixed ) && <PostLastRevision /> }
		</nav>
	);
}
