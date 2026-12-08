<?php

declare(strict_types=1);

namespace SpacePress\Sync;

final class Blocks {

	public static function boot(): void {
		if ( ! function_exists( 'parse_blocks' ) ) {
			throw new \LogicException( 'SpacePress\\Sync\\Blocks needs WordPress loaded (parse_blocks)' );
		}
	}

	public static function parse( string $markup ): array {
		self::boot();

		return parse_blocks( $markup );
	}

	public static function serialize( array $blocks ): string {
		self::boot();

		return serialize_blocks( $blocks );
	}

	public static function innerHtml( array $block ): string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$html  = '';
		$index = 0;
		foreach ( $block['innerContent'] ?? array() as $chunk ) {
			if ( is_string( $chunk ) ) {
				$html .= $chunk;
			} elseif ( is_array( $child = $block['innerBlocks'][ $index++ ] ?? null ) ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
				$html .= self::innerHtml( $child );
			}
		}

		return $html;
	}
}
