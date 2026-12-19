import { useEffect, useRef, useState } from 'react';
import apiFetch from '@wordpress/api-fetch';
import { Notice } from '@wordpress/components';
import { Button, InputControl, Spinner, Tabs } from '@wordpress/ui';
import {
	buttonProps,
	isRow,
	PeopleView,
	type Row,
	unwrapEnvelope,
} from '@spacepress/admin-ui';
import '@spacepress/admin-ui/styles.css';
import { __ } from '@wordpress/i18n';
import { Page } from '@spacepress-admin/admin-toolkit';
import { IdentityRows } from './identity-rows';
import { PersonActions, useIdentityPeople } from './people';
import './style.scss';

type TabKey =
	| 'people'
	| 'organizations'
	| 'applications'
	| 'sessions'
	| 'authentication'
	| 'security-events';

const TABS: Array< { key: TabKey; label: string } > = [
	{ key: 'people', label: __( 'People', 'spacepress-admin' ) },
	{ key: 'organizations', label: __( 'Organizations', 'spacepress-admin' ) },
	{ key: 'applications', label: __( 'Applications', 'spacepress-admin' ) },
	{ key: 'sessions', label: __( 'Sessions', 'spacepress-admin' ) },
	{ key: 'authentication', label: __( 'Authentication', 'spacepress-admin' ) },
	{
		key: 'security-events',
		label: __( 'Security Events', 'spacepress-admin' ),
	},
];

function errorMessage( err: unknown ): string {
	if ( err && typeof err === 'object' ) {
		const record = err as Record< string, unknown >;
		if (
			record.error &&
			typeof record.error === 'object' &&
			'message' in record.error
		) {
			return String( ( record.error as { message: unknown } ).message );
		}
		if ( 'message' in record ) {
			return String( record.message );
		}
	}
	return __( 'Unable to complete request.', 'spacepress-admin' );
}

async function identityRequest< T = unknown >(
	op: string,
	method: 'GET' | 'POST' = 'GET',
	data?: Record< string, unknown >
): Promise< T > {
	const res = await apiFetch( {
		path: `/spacepress-identity/v1/admin/${ op }`,
		method,
		data,
	} );
	return unwrapEnvelope( res ) as T;
}

function randomIdempotencyKey(): string {
	const chars =
		'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-';
	let out = '';
	for ( let i = 0; i < 24; i++ ) {
		out += chars[ Math.floor( Math.random() * chars.length ) ];
	}
	return out;
}

export default function IdentityStage() {
	const [ tab, setTab ] = useState< TabKey >( 'people' );
	const [ loaded, setLoaded ] = useState< { tab: TabKey; value: unknown } | null >(
		null
	);
	const [ phase, setPhase ] = useState< 'loading' | 'ready' | 'saving' | 'failed' >( 'ready' );
	const people = useIdentityPeople( tab === 'people' );
	const loading = tab === 'people' ? people.view.loading : phase === 'loading';
	const saving = phase === 'saving';
	const busy = tab === 'people'
		? saving || loading || Boolean( people.view.error )
		: phase !== 'ready';
	const [ error, setError ] = useState( '' );
	const [ notice, setNotice ] = useState( '' );
	const [ revision, setRevision ] = useState( 0 );

	// New OAuth Application form state
	const [ appName, setAppName ] = useState( '' );
	const [ appRedirect, setAppRedirect ] = useState( '' );
	const [ appOrigin, setAppOrigin ] = useState( '' );
	const attempts = useRef( new Map< string, string >() );

	function reload() {
		if ( tab === 'people' ) {
			people.refresh();
			setPhase( 'ready' );
			return;
		}
		// Keep actions locked until the refreshed rows replace the previous ones.
		setPhase( 'loading' );
		setRevision( ( r ) => r + 1 );
	}

	useEffect( () => {
		setError( '' );
		if ( tab === 'people' ) {
			setLoaded( null );
			return;
		}
		let active = true;
		setLoaded( ( prev ) => ( prev?.tab === tab ? prev : null ) );
		identityRequest( tab )
			.then( ( res ) => {
				if ( active ) {
					setLoaded( { tab, value: res } );
					setPhase( 'ready' );
				}
			} )
			.catch( ( err: unknown ) => {
				if ( active ) {
					setError( errorMessage( err ) );
					setPhase( 'failed' );
				}
			} );
		return () => {
			active = false;
		};
	}, [ tab, revision ] );

	const runMutation = async (
		fn: () => Promise< unknown >,
		successMessage: string
	) => {
		if ( busy ) {
			return;
		}
		setPhase( 'saving' );
		setError( '' );
		setNotice( '' );
		try {
			await fn();
			setNotice( successMessage );
			if ( tab === 'people' ) {
				people.refreshUsers();
				setPhase( 'ready' );
			} else {
				reload();
			}
		} catch ( err: unknown ) {
			setError( errorMessage( err ) );
			setPhase( 'ready' );
		}
	};

	const renderBody = () => {
		if ( tab === 'people' ) {
			return (
				<PeopleView
					{ ...people.view }
					saving={ saving }
					renderActions={ ( person ) => (
						<PersonActions
							user={ people.users.get( person.id ) }
							busy={ busy }
							run={ runMutation }
						/>
					) }
				/>
			);
		}
		if ( loading && loaded?.tab !== tab ) {
			return (
				<div className="sp-identity-loading">
					<Spinner />
					<span>{ __( 'Loading…', 'spacepress-admin' ) }</span>
				</div>
			);
		}
		if ( ! loaded || loaded.tab !== tab ) {
			return null;
		}
		const data = loaded.value;

		const rows = Array.isArray( data ) ? data.filter( isRow ) : [];

		if ( tab === 'organizations' || tab === 'security-events' ) {
			return <IdentityRows section={ tab } rows={ rows } loading={ loading } />;
		}
		if ( tab === 'applications' ) {
			const application = {
				name: appName.trim(),
				redirect_uri: appRedirect.trim(),
				origin: appOrigin.trim(),
			};
			const disabled = busy || ! application.name || ! application.redirect_uri || ! application.origin;
			return (
				<>
					<form
						className="sp-identity-card"
						onSubmit={ ( e ) => {
							e.preventDefault();
							if ( disabled ) {
								return;
							}
							void runMutation( async () => {
								// The server may have registered the application before a response was lost.
								const payload = JSON.stringify( application );
								const key = attempts.current.get( payload ) ?? randomIdempotencyKey();
								attempts.current.set( payload, key );
								await identityRequest( 'applications', 'POST', {
									...application,
									idempotency_key: key,
								} );
								attempts.current.clear();
								setAppName( '' );
								setAppRedirect( '' );
								setAppOrigin( '' );
							}, __( 'OAuth application registered.', 'spacepress-admin' ) );
						} }
					>
						<h3>{ __( 'Register OAuth Application', 'spacepress-admin' ) }</h3>
						<div className="sp-identity-form-grid">
							<InputControl
								className="sp-ui-field"
								label={ __( 'Name', 'spacepress-admin' ) }
								disabled={ saving }
								value={ appName }
								onValueChange={ setAppName }
								placeholder="My Client App"
							/>
							<InputControl
								className="sp-ui-field"
								label={ __( 'Redirect URI', 'spacepress-admin' ) }
								disabled={ saving }
								value={ appRedirect }
								onValueChange={ setAppRedirect }
								placeholder="https://app.example.com/callback"
							/>
							<InputControl
								className="sp-ui-field"
								label={ __( 'Allowed Origin', 'spacepress-admin' ) }
								disabled={ saving }
								value={ appOrigin }
								onValueChange={ setAppOrigin }
								placeholder="https://app.example.com"
							/>
							<Button
								type="submit"
								{ ...buttonProps( 'primary' ) }
								disabled={ disabled }
							>
								{ __( 'Add Application', 'spacepress-admin' ) }
							</Button>
						</div>
					</form>

					<IdentityRows section={ tab } rows={ rows } loading={ loading } actions={ [ {
						id: 'status',
						label: ( items ) => Number( items[ 0 ]?.enabled ) === 1
							? __( 'Disable application', 'spacepress-admin' )
							: __( 'Enable application', 'spacepress-admin' ),
						isEligible: () => ! busy,
						callback: ( [ item ] ) => {
							const enabled = Number( item.enabled ) !== 1;
							void runMutation(
								() => identityRequest( 'applications/status', 'POST', { id: String( item.id ), enabled } ),
								enabled
									? __( 'Application enabled.', 'spacepress-admin' )
									: __( 'Application disabled.', 'spacepress-admin' )
							);
						},
					} ] } />
				</>
			);
		}

		if ( tab === 'sessions' ) {
			return (
				<IdentityRows section={ tab } rows={ rows } loading={ loading } actions={ [ {
					id: 'revoke',
					label: __( 'Revoke session', 'spacepress-admin' ),
					isEligible: ( item ) => ! busy && ! item.revoked_at,
					callback: ( [ item ] ) => {
						void runMutation(
							() => identityRequest( 'sessions/revoke', 'POST', {
								user_id: String( item.wp_user_id ),
								id: String( item.id ),
							} ),
							__( 'Session revoked.', 'spacepress-admin' )
						);
					},
				} ] } />
			);
		}

		const auth = isRow( data ) ? data : {};
		const providers = Array.isArray( auth.providers )
			? auth.providers.map( String )
			: [];
		const callbacks =
			auth.callbacks && typeof auth.callbacks === 'object'
				? ( auth.callbacks as Record< string, unknown > )
				: {};
		const keysObj =
			auth.keys && typeof auth.keys === 'object'
				? ( auth.keys as { keys?: Row[] } )
				: {};
		const jwks = Array.isArray( keysObj.keys ) ? keysObj.keys : [];
		return (
			<>
				<div className="sp-identity-card">
					<h3>{ __( 'Sign-in Providers', 'spacepress-admin' ) }</h3>
					{ providers.length === 0 ? (
						<p className="sp-identity-muted">
							{ __( 'Email & password sign-in active. No external OAuth providers configured.', 'spacepress-admin' ) }
						</p>
					) : (
						<table className="sp-identity-table">
							<thead>
								<tr>
									<th>{ __( 'Provider', 'spacepress-admin' ) }</th>
									<th>{ __( 'Redirect URI', 'spacepress-admin' ) }</th>
								</tr>
							</thead>
							<tbody>
								{ providers.map( ( p ) => (
									<tr key={ p }>
										<td>
											<span className="sp-identity-badge is-success">
												{ p }
											</span>
										</td>
										<td className="sp-identity-code">
											{ String( callbacks[ p ] ?? '—' ) }
										</td>
									</tr>
								) ) }
							</tbody>
						</table>
					) }
					<p className="sp-identity-muted">
						{ __(
							'Add Google with SP_IDENTITY_GOOGLE_CLIENT_ID and SP_IDENTITY_GOOGLE_CLIENT_SECRET, or an OpenID Connect provider with discovery and a UserInfo endpoint (Okta, Auth0, Microsoft Entra ID, Keycloak) with SP_IDENTITY_OIDC_ISSUER, SP_IDENTITY_OIDC_CLIENT_ID, SP_IDENTITY_OIDC_CLIENT_SECRET and SP_IDENTITY_OIDC_NAME. Register the redirect URI shown with the provider.',
							'spacepress-admin'
						) }
					</p>
				</div>
				<div className="sp-identity-card">
					<div className="sp-identity-toolbar">
						<h3>{ __( 'Signing Keys (JWKS)', 'spacepress-admin' ) }</h3>
						<Button
							{ ...buttonProps( 'secondary' ) }
							disabled={ busy }
							loading={ saving }
							loadingAnnouncement={ __( 'Rotating keys…', 'spacepress-admin' ) }
							onClick={ () =>
								void runMutation(
									() => identityRequest( 'keys/rotate', 'POST' ),
									__( 'Signing keys rotated.', 'spacepress-admin' )
								)
							}
						>
							{ __( 'Rotate Keys', 'spacepress-admin' ) }
						</Button>
					</div>
					<p className="sp-identity-muted">
						{ jwks.length } { __( 'active signing key(s).', 'spacepress-admin' ) }
					</p>
					{ jwks.map( ( k, idx ) => (
						<div key={ String( k.kid ?? idx ) } className="sp-identity-code">
							kid: { String( k.kid ?? '—' ) } ({ String( k.alg ?? k.kty ?? '' ) })
						</div>
					) ) }
				</div>
			</>
		);
	};

	const tabBar = (
		<Tabs.List
			className="sp-identity-tabs"
			aria-label={ __( 'Identity & Auth', 'spacepress-admin' ) }
		>
			{ TABS.map( ( item ) => (
				<Tabs.Tab
					key={ item.key }
					value={ item.key }
					className="sp-ui-tab"
					disabled={ saving && item.key !== tab }
				>
					{ item.label }
				</Tabs.Tab>
			) ) }
		</Tabs.List>
	);

	return (
		<Tabs.Root
			className="sp-identity"
			value={ tab }
			onValueChange={ ( value ) => {
				const next = TABS.find( ( item ) => item.key === value );
				if ( next && next.key !== tab && ! saving ) {
					setNotice( '' );
					setPhase( next.key === 'people' ? 'ready' : 'loading' );
					setTab( next.key );
				}
			} }
		>
			<Page
				title={ __( 'Identity & Auth', 'spacepress-admin' ) }
				subTitle={ __(
					'Accounts, organizations, OAuth applications, sessions, and security logs.',
					'spacepress-admin'
				) }
				tabs={ tabBar }
				actions={
					<Button
						{ ...buttonProps( 'secondary', 'compact' ) }
						disabled={ loading || saving }
						loading={ tab === 'people' ? people.refreshing : loading && loaded?.tab === tab }
						loadingAnnouncement={ __( 'Refreshing…', 'spacepress-admin' ) }
						onClick={ reload }
					>
						{ __( 'Refresh', 'spacepress-admin' ) }
					</Button>
				}
			>
				{ TABS.map( ( item ) => (
					<Tabs.Panel key={ item.key } value={ item.key }>
						{ tab === item.key && (
							<div className="sp-identity-body">
								{ error && (
									<Notice status="error" isDismissible={ phase !== 'failed' } onRemove={ () => setError( '' ) }>
										{ error }
										{ phase === 'failed' && loaded?.tab === tab && (
											<p>{ __( 'Showing previous data. Select Refresh to try again.', 'spacepress-admin' ) }</p>
										) }
									</Notice>
								) }
								{ notice && (
									<Notice status="success" isDismissible onRemove={ () => setNotice( '' ) }>
										{ notice }
									</Notice>
								) }
								{ renderBody() }
							</div>
						) }
					</Tabs.Panel>
				) ) }
			</Page>
		</Tabs.Root>
	);
}
