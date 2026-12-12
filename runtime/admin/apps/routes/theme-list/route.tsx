import { redirect } from '@wordpress/route';

// Keep old bookmarks in SpacePress without exposing WordPress theme management.
export const route = {
	beforeLoad: () => {
		throw redirect( { to: '/' } );
	},
};
