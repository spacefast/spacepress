import { redirect } from '@wordpress/route';
export const route = {
	beforeLoad: () => {
		throw redirect( {
			to: '/users/list/$slug',
			params: {
				slug: 'all',
			},
		} );
	},
};
