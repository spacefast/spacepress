import { __, _n, sprintf } from '@wordpress/i18n';
import { Link } from '@wordpress/ui';
import {
	__experimentalVStack as VStack,
	__experimentalHStack as HStack,
	__experimentalText as Text,
} from '@wordpress/components';
import type { WpOrgPlugin } from './plugin-detail-types';
import { useMemo } from '@wordpress/element';
import {
	sanitizeHtml,
	humanTimeDiff,
	formatActiveInstalls,
	numberFormat,
} from './plugin-detail-utils';

interface PluginDetailsInfoProps {
	data: WpOrgPlugin;
	baseUrl: string;
	totalRatings: number;
}

function renderStars( percent: number ): JSX.Element {
	const width = Math.max( 0, Math.min( 100, percent || 0 ) );
	return (
		<span className="plugin-details-stars" aria-hidden>
			<span className="stars-base">★★★★★</span>
			<span className="stars-filled" style={ { width: `${ width }%` } }>
				★★★★★
			</span>
		</span>
	);
}

function InfoRow( {
	label,
	children,
}: {
	label: string;
	children: React.ReactNode;
} ) {
	return (
		<Text variant="muted">
			<strong className="plugin-details-label">{ label }</strong>
			{ children }
		</Text>
	);
}

function getAvatarWithSize( avatar: string, size: number = 36 ): string {
	return avatar + ( avatar.includes( '?' ) ? '&' : '?' ) + `s=${ size }`;
}

export default function PluginDetailsInfo( {
	data,
	baseUrl,
	totalRatings,
}: PluginDetailsInfoProps ) {
	const authorHtml = useMemo(
		() => ( data.author ? sanitizeHtml( data.author ) : '' ),
		[ data.author ]
	);
	const donateLink = data.donate_link && (
		<Link href={ data.donate_link } openInNewTab>
			{ __( 'Donate', 'spacepress-admin' ) }
		</Link>
	);
	return (
		<VStack spacing={ 3 } className="plugin-details-info">
			{ data.short_description && (
				<Text>{ data.short_description }</Text>
			) }

			{ data.author && (
				<InfoRow label={ __( 'Author:', 'spacepress-admin' ) }>
					<span
						className="plugin-details-author"
						dangerouslySetInnerHTML={ { __html: authorHtml } }
					/>
				</InfoRow>
			) }

			{ data.version && (
				<InfoRow label={ __( 'Version:', 'spacepress-admin' ) }>
					{ data.version }
				</InfoRow>
			) }

			{ data.last_updated && (
				<InfoRow label={ __( 'Last updated:', 'spacepress-admin' ) }>
					{ humanTimeDiff( data.last_updated ) }
				</InfoRow>
			) }

			{ data.requires && (
				<InfoRow
					label={ __( 'Requires WordPress version:', 'spacepress-admin' ) }
				>
					{ data.requires } { __( 'or higher', 'spacepress-admin' ) }
				</InfoRow>
			) }
			{ data.tested && (
				<InfoRow label={ __( 'Compatible up to:', 'spacepress-admin' ) }>
					{ data.tested }
				</InfoRow>
			) }
			{ data.requires_php && (
				<InfoRow label={ __( 'Requires PHP version:', 'spacepress-admin' ) }>
					{ data.requires_php } { __( 'or higher', 'spacepress-admin' ) }
				</InfoRow>
			) }
			{ typeof data.active_installs !== 'undefined' && (
				<InfoRow
					label={ __( 'Active installations:', 'spacepress-admin' ) }
				>
					{ formatActiveInstalls( data.active_installs ) }
				</InfoRow>
			) }

			{ data.slug && ! data.external && (
				<Link href={ baseUrl } openInNewTab>
					{ __( 'WordPress.org Plugin Page', 'spacepress-admin' ) }
				</Link>
			) }

			{ /* When we don't have contributors we render here, otherwise we render in the Contributors section below. */ }
			{ ! data.contributors && donateLink }

			{ /* Ratings */ }
			{ totalRatings > 0 && (
				<VStack spacing={ 2 } className="plugin-details-ratings">
					<Text className="plugin-details-side-title">
						{ __( 'Average rating', 'spacepress-admin' ) }
					</Text>
					<div className="plugin-details-average-stars">
						{ renderStars( data.rating || 0 ) }
					</div>
					<Text variant="muted">
						{ sprintf(
							// translators: %s is the total number of reviews (already formatted).
							_n(
								'(based on %s review)',
								'(based on %s reviews)',
								totalRatings,
								'spacepress-admin'
							),
							numberFormat.format( totalRatings )
						) }
					</Text>
					<Text className="plugin-details-side-title">
						{ __( 'Reviews', 'spacepress-admin' ) }
					</Text>

					{ /* Render star reviews */ }
					{ [ 5, 4, 3, 2, 1 ].map( ( stars ) => {
						const count = data.ratings?.[ String( stars ) ] || 0;
						const width = totalRatings
							? Math.round( 92 * ( count / totalRatings ) )
							: 0;
						const href = `https://wordpress.org/support/plugin/${ data.slug }/reviews/?filter=${ stars }`;
						return (
							<HStack
								key={ stars }
								spacing={ 2 }
								alignment={ 'left' }
								className="plugin-details-breakdown-row"
							>
								<Link
									href={ href }
									openInNewTab
									className="plugin-details-breakdown-label"
								>
									{ sprintf(
										// translators: %d is the number of stars the plugin has.
										_n(
											'%d star',
											'%d stars',
											stars,
											'spacepress-admin'
										),
										stars
									) }
								</Link>
								<span
									className="plugin-details-breakdown-bar"
									aria-hidden
								>
									<span style={ { width } } />
								</span>
								<Text
									variant="muted"
									className="plugin-details-breakdown-count"
								>
									{ numberFormat.format( count ) }
								</Text>
							</HStack>
						);
					} ) }
				</VStack>
			) }

			{ /* Contributors */ }
			{ data.contributors && (
				<VStack spacing={ 1 }>
					<Text className="plugin-details-contributors-title">
						{ __( 'Contributors', 'spacepress-admin' ) }
					</Text>
					<div>
						{ Object.entries( data.contributors ).map(
							// The key contains the contributor name too, slightly different from the display_name.
							( [ key, contributor ] ) => (
								<Link
									key={ key }
									href={ contributor.profile || '#' }
									openInNewTab
									className="plugin-details-contributors-link"
								>
									{ contributor.avatar && (
										<img
											src={ getAvatarWithSize(
												contributor.avatar
											) }
											className="plugin-details-contributors-avatar"
											alt={ key }
											width={ 18 }
											height={ 18 }
										/>
									) }
									<span>
										{ contributor.display_name || key }
									</span>
								</Link>
							)
						) }
					</div>
					{ donateLink }
				</VStack>
			) }
		</VStack>
	);
}
