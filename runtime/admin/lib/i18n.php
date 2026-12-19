<?php
/**
 * Adding support for i18n of script modules in SpacePress Admin
 *
 * @package SpacePressAdmin
 */

/**
 * Prints the import map with translations and scopes.
 */
function sp_admin_print_import_map() {
	// Too many useful methods in `WP_Script_Modules` are private, we need to work around that.
	$script_modules        = wp_script_modules();
	$reflection            = new ReflectionClass( $script_modules );
	$get_import_map_method = $reflection->getMethod( 'get_import_map' );
	$get_import_map_method->setAccessible( true );
	$import_map = $get_import_map_method->invoke( $script_modules );

	if ( empty( $import_map['imports'] ) ) {
		return;
	}

	// Determine the translation file (a JSON chunk file name) for each module URL. One dummy script
	// takes each module's URL as its src in turn; its translations are intercepted, never printed.
	$handle            = 'spacepress-admin-translations';
	$translation_files = array();
	$module_url        = '';
	// phpcs:ignore WordPress.WP.EnqueuedResourceParameters.MissingVersion
	wp_register_script( $handle, '', array(), null, false );
	wp_set_script_translations( $handle, 'spacepress-admin', plugin_dir_path( __FILE__ ) . 'languages' );
	$intercept_translation_file = static function ( $translations, $file ) use ( &$translation_files, &$module_url ) {
		if ( $translations && ! isset( $translation_files[ $module_url ] ) ) {
			$translation_files[ $module_url ] = $file;
			return null;
		}
	};
	add_filter( 'load_script_translations', $intercept_translation_file, 10, 2 );
	foreach ( $import_map['imports'] as $module_url ) {
		wp_scripts()->registered[ $handle ]->src = $module_url;
		wp_scripts()->print_translations( $handle );
	}
	remove_filter( 'load_script_translations', $intercept_translation_file );
	wp_deregister_script( $handle );

	// Initialize scopes if it doesn't exist.
	if ( ! isset( $import_map['scopes'] ) ) {
		$import_map['scopes'] = array();
	}

	// Add the default/fallback `__i18n__` module that resolves to an empty JS data URL.
	$import_map['scopes']['/'] = array(
		'__i18n__' => 'data:application/javascript,',
	);

	foreach ( $translation_files as $module_url => $file ) {
		$file_url = esc_js( str_replace( WP_CONTENT_DIR, content_url(), $file ) );

		// Create the JavaScript code for loading translations.
		$translation_code = <<<JS
import translations from '$file_url' with { type: 'json' };
const localeData = translations.locale_data['spacepress-admin'] || translations.locale_data.messages;
localeData[''].domain = 'spacepress-admin';
wp.i18n.setLocaleData( localeData, 'spacepress-admin' );
JS;

		// Create a data URL with the translation loading code.
		// phpcs:ignore WordPress.PHP.DiscouragedPHPFunctions.obfuscation_base64_encode
		$data_url = 'data:application/javascript;base64,' . base64_encode( $translation_code );

		// Add to scopes, mapping the module URL to the data URL.
		$import_map['scopes'][ $module_url ] = array(
			'__i18n__' => $data_url,
		);
	}

	wp_print_inline_script_tag(
		wp_json_encode( $import_map, JSON_HEX_TAG | JSON_HEX_AMP ),
		array(
			'type' => 'importmap',
			'id'   => 'wp-importmap',
		)
	);
}
