<?php

declare(strict_types=1);

namespace SpacePress\Render;

use SpacePress\Html;
use SpacePress\JsArray;

final class FileList {

	public static function render( mixed $paths ): Html {
		$paths = $paths instanceof JsArray ? $paths->a : $paths;
		static $row_template, $list_template;
		$row_template  ??= rtrim( (string) file_get_contents( __DIR__ . '/FileListRow.html' ) );
		$list_template ??= rtrim( (string) file_get_contents( __DIR__ . '/FileList.html' ) );

		if ( wp_register_style( 'spacepress-file-list', false, array(), null ) ) {
			wp_add_inline_style( 'spacepress-file-list', (string) file_get_contents( __DIR__ . '/FileList.css' ) );
		}
		wp_enqueue_style( 'spacepress-file-list' );

		$rows = '';
		foreach ( is_array( $paths ) ? $paths : array() as $path ) {
			if ( ! is_string( $path ) || ! str_starts_with( $path, '/' ) || str_contains( $path, '\\' ) || preg_match( '/[\x00-\x1f\x7f]/', $path ) ) {
				continue;
			}
			$segments = explode( '/', substr( $path, 1 ) );
			if ( array_intersect( $segments, array( '', '.', '..' ) ) !== array() ) {
				continue;
			}
			$name = $segments[ count( $segments ) - 1 ];
			$ext  = strrchr( $name, '.' );
			$tile = '<span aria-hidden="true">';
			if ( false !== $ext && $ext !== $name && preg_match( '/^\.[a-zA-Z0-9]{1,4}\z/', $ext ) ) {
				$tile .= '<span>' . Html::escape( substr( $ext, 1 ) ) . '</span>';
			}
			$tile .= '</span>';

			$rows .= strtr(
				$row_template,
				array(
					'{{href}}'  => '/' . implode( '/', array_map( 'rawurlencode', $segments ) ),
					'{{label}}' => $tile . Html::escape( $name ),
				)
			);
		}
		$list = str_replace( '{{rows}}', $rows, $list_template );
		return Html::raw( '<div class="sp-file-list">' . $list . '</div>' );
	}
}
