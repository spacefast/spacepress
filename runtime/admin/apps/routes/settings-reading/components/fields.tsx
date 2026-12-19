import { RadioGroupControl, SelectControl } from '@spacepress-admin/design-system';
import type { Field } from '@spacepress-admin/dataviews';
import { __ } from '@wordpress/i18n';
import {
	type Settings,
	store as coreStore,
	type Page,
} from '@wordpress/core-data';
import { useSelect } from '@wordpress/data';

/**
 * A page picker for a static front page setting, enabled when the homepage
 * displays a static page.
 *
 * @param placeholder Label of the "no page" option.
 */
function pageSelectEdit( placeholder: string ): Field< Settings >[ 'Edit' ] {
	return function PageSelectEdit( { data, field, onChange } ) {
		const pages = useSelect( ( select ) => {
			return select( coreStore ).getEntityRecords< Page >(
				'postType',
				'page',
				{ per_page: -1 }
			);
		}, [] );
		return (
			<SelectControl
				label={ field.label }
				disabled={ data.show_on_front !== 'page' || ! pages }
				items={ [
					{ label: placeholder, value: '0' },
					...( pages || [] ).map( ( page: Page ) => ( {
						label: page.title.rendered,
						value: page.id.toString(),
					} ) ),
				] }
				value={ String( data[ field.id as keyof Settings ] ) }
				onValueChange={ ( value ) => {
					onChange( { [ field.id ]: value } );
				} }
			/>
		);
	};
}

export const fields: Field< Settings >[] = [
	{
		id: 'title',
		label: __( 'Title', 'spacepress-admin' ),
		type: 'text',
	},
	{
		id: 'description',
		label: __( 'Description', 'spacepress-admin' ),
		type: 'text',
	},
	{
		id: 'language',
		label: __( 'Language', 'spacepress-admin' ),
		type: 'text',
		Edit( { data, field, onChange } ) {
			return (
				<SelectControl
					label={ field.label }
					items={ [
						{
							label: __( 'English', 'spacepress-admin' ),
							value: '',
						},
						{
							label: __( 'Deutsch', 'spacepress-admin' ),
							value: 'de_DE',
						},
					] }
					value={ data.language }
					onValueChange={ ( value ) => {
						onChange( { [ field.id ]: value } );
					} }
				/>
			);
		},
	},
	{
		id: 'show_on_front',
		label: __( 'Your homepage displays', 'spacepress-admin' ),
		type: 'text',
		Edit( { data, field, onChange } ) {
			return (
				<RadioGroupControl
					label={ field.label }
					items={ [
						{
							label: __( 'Your latest posts', 'spacepress-admin' ),
							value: 'posts',
						},
						{
							label: __(
								'A static page (select below)',
								'spacepress-admin'
							),
							value: 'page',
						},
					] }
					value={ data.show_on_front }
					onValueChange={ ( value ) => {
						onChange( { [ field.id ]: value } );
					} }
				/>
			);
		},
	},
	{
		id: 'page_on_front',
		label: __( 'Home page', 'spacepress-admin' ),
		type: 'text',
		Edit: pageSelectEdit( __( '— Select —', 'spacepress-admin' ) ),
	},
	{
		id: 'page_for_posts',
		label: __( 'Posts page', 'spacepress-admin' ),
		type: 'text',
		Edit: pageSelectEdit( '— Select —' ),
	},
];
