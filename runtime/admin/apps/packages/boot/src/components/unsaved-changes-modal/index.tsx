/**
 * External dependencies
 */
import {
	type DirtyEntityRecord,
	errorMessage,
	getNoticeFromSettledResults,
	saveDirtyEntitiesSettled,
	useBlocker,
	useRouter,
} from '@spacepress-admin/admin-toolkit';
import { Button, Icon } from '@wordpress/ui';
import { Dialog } from '@spacepress-admin/design-system';
import { store as coreStore } from '@wordpress/core-data';
import { useDispatch, useRegistry, useSelect } from '@wordpress/data';
import { doAction } from '@wordpress/hooks';
import { __ } from '@wordpress/i18n';
import { error as errorIcon } from '@wordpress/icons';
import { store as noticesStore } from '@wordpress/notices';
import { useEffect, useRef, useState } from 'react';
import { useUnsavedChanges } from '../../use-unsaved-changes';
import { inWorkspace, isPageSwitch, leaveWorkspace, saverOf } from '../editor/pages/workspace';

const SAVE_ERROR_NOTICE = {
	type: 'snackbar',
	id: 'spacepress-admin-unsaved-changes-save-error',
} as const;

export default function UnsavedChangesModal() {
	const router = useRouter();
	const registry = useRegistry();
	const {
		isValid: isEntityValid,
		isDirty: hasUnsavedChanges,
		documentChanges,
		dirtyEntityRecords: entityRecords,
	} = useUnsavedChanges();
	const { clearEntityRecordEdits } = useDispatch( coreStore );
	const { createErrorNotice } = useDispatch( noticesStore );
	const isSaving = useSelect(
		( select ) =>
			entityRecords.some( ( record ) =>
				select( coreStore ).isSavingEntityRecord(
					record.kind,
					record.name,
					record.key
				)
			),
		[ entityRecords ]
	);
	const [ isPendingSave, setIsPendingSave ] = useState( false );
	const isPendingSaveRef = useRef( false );
	const shouldClearOnNavigationRef = useRef( false );
	const recordsToClearRef = useRef< DirtyEntityRecord[] >( entityRecords );
	const changesRef = useRef(hasUnsavedChanges);
	changesRef.current = hasUnsavedChanges;
	// Only core-data keeps edits while another page is open. Invalid fields and plain documents live in their form.
	const keptRef = useRef( false );
	keptRef.current = isEntityValid && ! documentChanges?.dirty;
	const isSaveInFlight = isPendingSave || isSaving || Boolean(documentChanges?.saving);
	const blocker = useBlocker( {
		shouldBlockFn: ( { current, next } ) =>
			changesRef.current && current.pathname !== next.pathname &&
			! ( keptRef.current && isPageSwitch( current.pathname, next.pathname ) ),
		withResolver: true,
		enableBeforeUnload: hasUnsavedChanges,
	} ) ?? {
		status: 'idle',
		proceed: () => undefined,
	};

	useEffect( () => {
		return router.subscribe( 'onResolved', ( { toLocation }: { toLocation: { pathname: string } } ) => {
			if ( ! inWorkspace( toLocation.pathname ) ) leaveWorkspace();
			if ( ! shouldClearOnNavigationRef.current ) {
				return;
			}

			for ( const entityRecord of recordsToClearRef.current ) {
				if ( entityRecord.key === undefined ) {
					continue;
				}

				void clearEntityRecordEdits(
					entityRecord.kind,
					entityRecord.name,
					entityRecord.key
				);
			}

			shouldClearOnNavigationRef.current = false;
			recordsToClearRef.current = [];
		} );
	}, [ clearEntityRecordEdits, router ] );

	const modalTitle = isEntityValid
		? __( 'Save changes before leaving?', 'spacepress-admin' )
		: __( 'Fix errors before leaving?', 'spacepress-admin' );

	const modalDescription = isEntityValid
		? __(
				'You have unsaved changes. Choose whether to save or discard them before continuing.',
				'spacepress-admin'
		  )
		: __(
				'Some fields need attention before you can save your changes. Continue editing or discard changes.',
				'spacepress-admin'
		  );

	const discardLabel = __( 'Discard changes', 'spacepress-admin' );

	const primaryActionLabel = isEntityValid
		? saverOf() ? __( 'Save Version', 'spacepress-admin' ) : __( 'Save changes', 'spacepress-admin' )
		: __( 'Continue editing', 'spacepress-admin' );

	const showSaveError = ( message: string ) =>
		void createErrorNotice( message, {
			...SAVE_ERROR_NOTICE,
			icon: <Icon icon={ errorIcon } />,
		} );

	const closeDialog = () => {
		shouldClearOnNavigationRef.current = false;
		recordsToClearRef.current = [];
		blocker.reset?.();
	};

	return blocker.status === 'blocked' ? (
		<Dialog.Root
			open
			title={ modalTitle }
			onOpenChange={ ( open ) => {
				if ( ! open ) {
					closeDialog();
				}
			} }
		>
			<Dialog.Popup>
				<Dialog.Header>
					<Dialog.Heading />
					<Dialog.CloseIcon />
				</Dialog.Header>
				<p>{ modalDescription }</p>
				<Dialog.Footer>
					<Button
						variant="minimal"
						tone="neutral"
						disabled={ isSaveInFlight }
						onClick={ () => {
							shouldClearOnNavigationRef.current = true;
							recordsToClearRef.current = [ ...entityRecords ];
							// @fires spAdmin.unsavedChangesDiscarded
							doAction( 'spAdmin.unsavedChangesDiscarded' );
							void blocker.proceed();
						} }
					>
						{ discardLabel }
					</Button>
					<Button
						loading={ isEntityValid && isSaveInFlight }
						disabled={ isSaveInFlight }
						loadingAnnouncement={ __(
							'Saving changes',
							'spacepress-admin'
						) }
						onClick={ async () => {
							if ( ! isEntityValid ) {
								closeDialog();
								return;
							}

							if ( isPendingSaveRef.current ) {
								return;
							}

							isPendingSaveRef.current = true;
							setIsPendingSave( true );

							shouldClearOnNavigationRef.current = false;
							recordsToClearRef.current = [];
							try {
								const saver = saverOf();
								if ( saver ) {
									// It says itself why it could not save.
									if ( await saver() ) void blocker.proceed();
									return;
								}
								const results = await saveDirtyEntitiesSettled(
									{
										registry,
										dirtyEntityRecords: entityRecords,
									}
								);
								if (documentChanges?.dirty) {
									results.push(...await Promise.allSettled([documentChanges.save()]));
								}

								if (
									results.every(
										( result ) =>
											result.status === 'fulfilled'
									)
								) {
									void blocker.proceed();
									return;
								}

								const notice = getNoticeFromSettledResults( {
									results,
									messages: {
										error: __(
											'Failed to save changes. Please try again.',
											'spacepress-admin'
										),
										success: () => '',
									},
								} );

								if ( notice.kind === 'error' ) {
									showSaveError( notice.message );
								}
							} catch ( error: unknown ) {
								showSaveError(
									errorMessage(
										error,
										__( 'Unable to save changes.', 'spacepress-admin' )
									)
								);
							} finally {
								isPendingSaveRef.current = false;
								setIsPendingSave( false );
							}
						} }
					>
						{ primaryActionLabel }
					</Button>
				</Dialog.Footer>
			</Dialog.Popup>
		</Dialog.Root>
	) : null;
}
