<?php

declare(strict_types=1);

namespace SpacePress\Wp;

/**
 * Native editors open a post with ensure_post(), then parse_blocks() and serialize_block()
 * before submitting only content. Give that copy the same revision as a REST read, without
 * storing a new attribute that earlier runtimes would reject. Never look up a newer revision
 * while parsing an old copy.
 */
final class TsxEditorParser extends \WP_Block_Parser {

	private static array $opened = array();

	public static function open( \WP_Post $post, string $revision ): void {
		if ( ! self::$opened ) {
			add_filter( 'block_parser_class', static fn ( $parser ) => 'WP_Block_Parser' === $parser ? self::class : $parser );
		}
		self::$opened[ get_current_blog_id() ][ get_current_user_id() ][ $post->post_content ] = $revision;
	}

	public function parse( $document ): array {
		$blocks   = parent::parse( $document );
		$revision = is_string( $document ) ? self::$opened[ get_current_blog_id() ][ get_current_user_id() ][ $document ] ?? null : null;
		if ( null !== $revision && 1 === count( $blocks ) && is_array( $blocks[0]['attrs'] ) ) {
			$blocks[0]['attrs'][ Rev::FIELD ] = $revision;
		}

		return $blocks;
	}
}
