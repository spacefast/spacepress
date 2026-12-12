import { resolveSelect } from '@wordpress/data';
import { store as coreStore } from '@wordpress/core-data';
import { redirect } from '@wordpress/route';

const TEMPLATE_PART_POST_TYPE = 'wp_template_part';

async function getHeaderTemplatePart(): Promise< { id: string } | null > {
	// SpacePress's default app page renders the theme's "header" part.
	// Themes can also register variations ahead of it in the REST result.
	const parts: readonly unknown[] | null = await resolveSelect( coreStore ).getEntityRecords(
		'postType',
		TEMPLATE_PART_POST_TYPE,
		{ area: 'header', per_page: -1 }
	);
	let fallback: { id: string } | null = null;
	for ( const part of parts ?? [] ) {
		if (
			part &&
			typeof part === 'object' &&
			'id' in part &&
			typeof part.id === 'string'
		) {
			if ( part.id.endsWith( '//header' ) ) {
				return { id: part.id };
			}
			fallback ??= { id: part.id };
		}
	}
	return fallback;
}

export const route = {
	canvas: async () => {
		const part = await getHeaderTemplatePart();

		if ( ! part ) {
			return;
		}

		return {
			postType: TEMPLATE_PART_POST_TYPE,
			postId: part.id,
			isPreview: false,
		};
	},
	beforeLoad: async () => {
		const part = await getHeaderTemplatePart();

		if ( ! part ) {
			throw redirect( { to: '/design/navigation/list' } );
		}
	},
};
