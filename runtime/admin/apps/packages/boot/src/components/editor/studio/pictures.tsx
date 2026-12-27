import { Button } from '@spacepress-admin/design-system';
import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { FormFileUpload, Icon } from '@wordpress/components';
import { store as coreStore } from '@wordpress/core-data';
import { useDispatch, useSelect } from '@wordpress/data';
import { store as blockStore } from '@wordpress/block-editor';
import { __, sprintf } from '@wordpress/i18n';
import { arrowLeft } from '@wordpress/icons';
import { store as noticesStore } from '@wordpress/notices';
import { useStudio } from './context';

export type Picture = { url: string; alt: string; id?: number };
/** A description that was written for the picture before this one. */
type Question = { url: string; alt: string; suggestion: string };
const questions = new Map< string, Question >();
const askers = new Set< () => void >();
const ask = ( at: string, question?: Question ) => {
	if ( question ) questions.set( at, question );
	else questions.delete( at );
	for ( const tell of askers ) tell();
};

/** Descriptions that the media library gives its own pictures. Nobody wrote those for this page. */
const libraryAlt = new Map< string, string >();
const pathOf = ( url: string ) => URL.canParse( url, window.location.origin ) ? new URL( url, window.location.origin ).pathname : url;

/**
 * The description to keep when a picture takes the place of another. The library's own follows its picture.
 * One that somebody wrote stays, and so does none at all, which says that a picture is decoration. Then
 * the settings ask whether that still fits.
 */
export function replacePicture( at: string, old: { url?: string; alt: string }, next: Picture ) {
	if ( ! old.url ) return old.alt || next.alt;
	if ( pathOf( old.url ) === pathOf( next.url ) ) return old.alt;
	const known = libraryAlt.get( pathOf( old.url ) );
	if ( old.alt && old.alt === known ) return next.alt;
	ask( at, old.alt === next.alt ? undefined : { url: next.url, alt: old.alt, suggestion: next.alt } );
	return old.alt;
}

function OldDescription( { at, url, alt, describe }: { at: string; url?: string; alt: string; describe: ( alt: string ) => void } ) {
	const question = useSyncExternalStore( ( tell ) => { askers.add( tell ); return () => askers.delete( tell ); }, () => questions.get( at ) );
	// Undo, or a description of its own, answers it.
	if ( ! question || question.url !== url || question.alt !== alt ) return null;
	const { suggestion } = question;
	return (
		<div className="studio-ask" role="group" aria-label={ __( 'Description of the new picture', 'spacepress-admin' ) }>
			<p role="status">{ alt ? sprintf( /* translators: %s: description of a picture. */ __( '“%s” was written for the picture before this one.', 'spacepress-admin' ), alt ) : __( 'The picture before this one had no description, as decoration has none.', 'spacepress-admin' ) }</p>
			<div>
				{ suggestion && <Button variant="tint" type="button" className="studio-action" onClick={ () => { ask( at ); describe( suggestion ); } }>{ sprintf( /* translators: %s: description of a picture. */ __( 'Use “%s”', 'spacepress-admin' ), suggestion ) }</Button> }
				{ alt && <Button variant="tint" type="button" className="studio-action" onClick={ () => { ask( at ); describe( '' ); } }>{ __( 'Clear it', 'spacepress-admin' ) }</Button> }
				<Button variant="tint" type="button" className="studio-action" onClick={ () => ask( at ) }>{ alt ? __( 'Keep it', 'spacepress-admin' ) : __( 'Leave it empty', 'spacepress-admin' ) }</Button>
			</div>
		</div>
	);
}
type Attachment = { id: number; source_url: string; alt_text?: string; media_details?: { sizes?: Record< string, { source_url: string } > } };
type Upload = ( options: { allowedTypes: string[]; filesList: FileList; onFileChange: ( files: { id?: number; url?: string; alt?: string }[] ) => void; onError: ( error: { message?: string } | string ) => void } ) => void;

type Shown = Picture & { thumb: string };
const PAGES = 12;

/** The site's own pictures in a document, as the addresses that its code uses. */
function picturesIn( doc: Document | null, base: string ) {
	const found: Shown[] = [];
	for ( const image of doc?.images ?? [] ) {
		const source = image.getAttribute( 'src' );
		if ( ! source || /^(data|blob):/.test( source ) || ! URL.canParse( source, base ) ) continue;
		const url = new URL( source, base );
		if ( url.origin === window.location.origin ) found.push( { url: source.startsWith( '/' ) ? source : url.href, alt: image.alt, thumb: url.href } );
	}
	return found;
}

/** Pictures on the open page, then on the site's other pages. */
function useShownPictures( links: string[] ) {
	const [ shown, setShown ] = useState< Shown[] >( () => Array.from( document.querySelectorAll< HTMLIFrameElement >( '.studio iframe' ) ).flatMap( ( frame ) => picturesIn( frame.contentDocument, window.location.origin ) ) );
	const [ pages ] = useState( links );
	useEffect( () => {
		const controller = new AbortController();
		void Promise.all( pages.slice( 0, PAGES ).map( async ( link ) => {
			const answer = await fetch( link, { signal: controller.signal } );
			return answer.ok ? picturesIn( new DOMParser().parseFromString( await answer.text(), 'text/html' ), link ) : [];
		} ) ).then( ( found ) => setShown( ( now ) => [ ...now, ...found.flat() ] ), () => {
			// The open page's pictures and the library are still there.
		} );
		return () => controller.abort();
	}, [ pages ] );
	return shown;
}

export function Pictures( { value, of, choose, back }: { value?: string; /** The picture's description, if it has one. */ of?: { at: string; alt: string; describe: ( alt: string ) => void }; choose: ( picture: Picture ) => void; back: () => void } ) {
	const shown = useShownPictures( useStudio().links );
	const [ uploading, setUploading ] = useState( false );
	const { createErrorNotice } = useDispatch( noticesStore );
	const { library, upload } = useSelect( ( select ) => ( {
		library: select( coreStore ).getEntityRecords( 'postType', 'attachment', { media_type: 'image', per_page: 30, orderby: 'date', order: 'desc' } ) as Attachment[] | null,
		upload: ( select( blockStore ).getSettings() as { mediaUpload?: Upload } ).mediaUpload,
	} ), [] );
	useEffect( () => { for ( const item of library ?? [] ) libraryAlt.set( pathOf( item.source_url ), item.alt_text ?? '' ); }, [ library ] );
	const all = useMemo( () => {
		const found = new Map< string, Shown >();
		for ( const item of library ?? [] ) found.set( pathOf( item.source_url ), { id: item.id, url: item.source_url, alt: item.alt_text ?? '', thumb: item.media_details?.sizes?.thumbnail?.source_url ?? item.source_url } );
		// A page shows one of the library's sizes or the picture itself. The path tells them apart.
		return Array.from( new Map( [ ...shown.map( ( picture ): [ string, Shown ] => [ pathOf( picture.url ), found.get( pathOf( picture.url ) ) ?? picture ] ), ...found ] ).values() );
	}, [ shown, library ] );
	const current = value && pathOf( value );

	function send( files: FileList | null ) {
		if ( ! files?.length || ! upload ) return;
		setUploading( true );
		upload( {
			allowedTypes: [ 'image' ], filesList: files,
			onFileChange: ( [ file ] ) => {
				// The first answer shows the file from this computer. Only the stored one can be kept.
				if ( ! file?.id || ! file.url || file.url.startsWith( 'blob:' ) ) return;
				setUploading( false );
				choose( { id: file.id, url: file.url, alt: file.alt ?? '' } );
			},
			onError: ( error ) => {
				setUploading( false );
				void createErrorNotice( ( typeof error === 'string' ? error : error.message ) || __( 'The picture could not be uploaded.', 'spacepress-admin' ), { type: 'snackbar' } );
			},
		} );
	}

	return (
		<div className="studio-pictures">
			<header>
				<Button variant="ghost" type="button" className="studio-tool" aria-label={ __( 'Back', 'spacepress-admin' ) } onClick={ back }><Icon icon={ arrowLeft } size={ 18 } /></Button>
				<h2>{ __( 'Pictures', 'spacepress-admin' ) }</h2>
				{ upload && <FormFileUpload className="studio-action" accept="image/*" disabled={ uploading } onChange={ ( event ) => send( event.currentTarget.files ) }>{ uploading ? __( 'Uploading', 'spacepress-admin' ) : __( 'Upload', 'spacepress-admin' ) }</FormFileUpload> }
			</header>
			{ of && <OldDescription { ...of } url={ value } /> }
			<ul>
				{ all.map( ( { thumb, ...picture } ) => (
					<li key={ picture.url }>
						<button type="button" aria-label={ picture.alt || picture.url.split( '/' ).pop() } aria-pressed={ pathOf( picture.url ) === current } onClick={ () => choose( picture ) }><img src={ thumb } alt="" loading="lazy" /></button>
					</li>
				) ) }
			</ul>
			{ ! all.length && library !== null && <p className="studio-hint">{ __( 'No pictures yet. Upload one.', 'spacepress-admin' ) }</p> }
		</div>
	);
}

/** The chosen picture: what it shows, and its description for people who cannot see it. */
export function PictureRows( { at, url, alt, replace, remove, describe }: {
	/** Names the picture while its description is asked about. */
	at?: string;
	url?: string;
	alt?: string;
	replace: () => void;
	remove?: () => void;
	describe?: ( alt: string ) => void;
} ) {
	return (
		<>
			{ url && <div className="studio-picture"><img src={ url } alt="" /></div> }
			<div className="studio-pair">
				<Button variant="tint" type="button" className="studio-action" onClick={ replace }>{ url ? __( 'Replace', 'spacepress-admin' ) : __( 'Choose picture', 'spacepress-admin' ) }</Button>
				{ url && remove && <Button variant="tint" type="button" className="studio-action" onClick={ remove }>{ __( 'Remove', 'spacepress-admin' ) }</Button> }
			</div>
			{ at && describe && <OldDescription at={ at } url={ url } alt={ alt ?? '' } describe={ describe } /> }
			{ url && describe && (
				<label className="studio-row"><span>{ __( 'Describe', 'spacepress-admin' ) }</span>
					<input type="text" value={ alt ?? '' } placeholder={ __( 'What it shows', 'spacepress-admin' ) } onChange={ ( event ) => describe( event.target.value ) } />
				</label>
			) }
		</>
	);
}
