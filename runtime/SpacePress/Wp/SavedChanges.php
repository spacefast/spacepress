<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Js;
use SpacePress\Viewer;

/**
 * What the latest saves of a page changed, for someone who may edit it: an agent that sent a person to
 * the editor can tell what they saved. Each save is a WordPress revision, so the answer is what the
 * server stored and not what a browser reported. Private autosaves are never listed. `changes` is null
 * when there is no earlier copy to compare with.
 */
final class SavedChanges {

	private const SAVES   = 10;
	private const CHANGES = 12;
	private const LENGTH  = 200;

	/** @return ?list<array{id: int, savedAt: string, name?: string, changes: ?list<array{before: ?string, after: ?string}>}> Newest first, or null when the type keeps no revisions. */
	public static function of( \WP_Post $post, ?string $collection, Viewer $viewer ): ?array {
		if ( ! wp_revisions_enabled( $post ) ) {
			return null;
		}
		$plugin = Plugin::instance();
		$saves  = self::saves(
			$post,
			// A collection has fields that this viewer may not read. Its own history masks them.
			null !== $collection && null !== $plugin
				? static fn ( \WP_Post $before, \WP_Post $after ): array => array_map(
					static fn ( array $change ): array => self::pair( self::text( $change['from'] ), self::text( $change['to'] ) ),
					$plugin->db()->diffRevisions( $collection, $post->ID, $before->ID, $after->ID, $viewer, byVersion: false )['changes']
				)
				: static fn ( \WP_Post $before, \WP_Post $after ): array => self::diff( self::words( $post, $before ), self::words( $post, $after ) )
		);
		if ( EditableTsx::POST_TYPE === $post->post_type ) {
			foreach ( EditableTsx::shared_documents( $post->ID ) as $name => [ $shared, $texts ] ) {
				foreach ( self::saves( $shared, static fn ( \WP_Post $before, \WP_Post $after ): array => self::diff( $texts( $before ), $texts( $after ) ) ) as $save ) {
					$saves[] = array( 'name' => $name ) + $save;
				}
			}
			usort( $saves, static fn ( array $a, array $b ): int => $b['id'] <=> $a['id'] );
			$saves = array_slice( $saves, 0, self::SAVES );
		}

		return $saves;
	}

	/**
	 * What one copy of a document changes in another, as post fields. `$page` is a page that shows it.
	 *
	 * @param array<string, string> $from @param array<string, string> $to
	 * @return array{changes: list<array{before: ?string, after: ?string}>, more: int}
	 */
	public static function between( \WP_Post $post, array $from, array $to, ?\WP_Post $page, int $limit = self::CHANGES ): array {
		$changes = self::compared( $post, self::copy( $post, $from ), self::copy( $post, $to ), $page );

		return array(
			'changes' => array_slice( $changes, 0, $limit ),
			'more'    => max( 0, count( $changes ) - $limit ),
		);
	}

	private static function copy( \WP_Post $post, array $fields ): \WP_Post {
		$copy = clone $post;
		foreach ( $fields as $part => $value ) {
			$copy->$part = $value;
		}

		return $copy;
	}

	private static function compared( \WP_Post $post, \WP_Post $before, \WP_Post $after, ?\WP_Post $page ): array {
		if ( EditableTsx::TEXT_TYPE === $post->post_type ) {
			foreach ( null === $page ? array() : EditableTsx::shared_documents( $page->ID ) as [ $shared, $texts ] ) {
				if ( $shared->ID === $post->ID ) {
					return self::diff( $texts( $before ), $texts( $after ) );
				}
			}
			return array();
		}

		return self::diff( self::words( $post, $before ), self::words( $post, $after ) );
	}

	private static function saves( \WP_Post $post, callable $compare ): array {
		$revisions = array_values(
			array_filter(
				wp_get_post_revisions(
					$post,
					array(
						'posts_per_page' => self::SAVES + 2,
						'orderby'        => 'ID',
						'order'          => 'DESC',
					)
				),
				static fn ( \WP_Post $revision ): bool => ! wp_is_post_autosave( $revision ) && ! in_array( $revision->post_name, WpPostStore::staged_names( $post->ID ), true )
			)
		);
		// These pages keep a copy of their code before the first save, or when someone opens them. WordPress
		// keeps none of a page it creates, so there the first save has nothing to compare with.
		$copied = in_array( $post->post_type, array( EditableTsx::POST_TYPE, EditableTsx::TEXT_TYPE ), true ) || metadata_exists( 'post', $post->ID, ContentPages::META );
		$keep   = wp_revisions_to_keep( $post );
		$saves  = array();
		foreach ( array_slice( $revisions, 0, self::SAVES ) as $index => $revision ) {
			$before = $revisions[ $index + 1 ] ?? null;
			if ( null === $before && $copied && ( $keep < 0 || count( $revisions ) < $keep ) ) {
				break; // That copy. Once old revisions are dropped, the oldest one left is a save.
			}
			try {
				$changes = null === $before ? null : $compare( $before, $revision );
			} catch ( \Throwable ) {
				// The save happened, also when its fields can no longer be compared.
				$changes = null;
			}
			$saves[] = array(
				'id'      => $revision->ID,
				'savedAt' => Facade::iso_gmt( (string) $revision->post_date_gmt ),
				'changes' => null === $changes ? null : array_slice( $changes, 0, self::CHANGES ),
			);
		}

		return $saves;
	}

	private static function words( \WP_Post $post, \WP_Post $revision ): array {
		return array(
			$revision->post_title,
			...self::texts( parse_blocks( $revision->post_content ) ),
			...( EditableTsx::POST_TYPE === $post->post_type ? EditableTsx::component_words( $post->ID, $revision ) : array() ),
		);
	}

	/** The words of a document in reading order: what blocks show, and the text of component fields. */
	private static function texts( array $blocks ): array {
		$texts = array();
		$walk  = static function ( mixed $value, int|string $key ) use ( &$texts ): void {
			if ( is_string( $value ) && ! str_starts_with( (string) $key, '_' ) ) {
				$texts[] = $value;
			}
		};
		foreach ( $blocks as $block ) {
			$component = isset( $block['blockName'] ) && ! str_starts_with( $block['blockName'], 'core/' );
			if ( $component ) {
				// How a section looks is not what it says.
				$attrs = array_diff_key( $block['attrs'] ?? array(), array_flip( \SpacePress\Content\Blocks::looks_of( $block['blockName'] ) ) );
				array_walk_recursive( $attrs, $walk );
			} elseif ( is_string( $block['attrs']['url'] ?? null ) ) {
				$texts[] = $block['attrs']['url'];
			}
			if ( ! $component ) {
				// Text after an inner block belongs after it.
				$inner = array_values( $block['innerBlocks'] ?? array() );
				foreach ( $block['innerContent'] ?? array() as $part ) {
					if ( null === $part ) {
						array_push( $texts, ...self::texts( array( array_shift( $inner ) ) ) );
					} else {
						array_push( $texts, ...self::pictures( $part ), ...array( $part ) );
					}
				}
			} else {
				array_push( $texts, ...self::texts( $block['innerBlocks'] ?? array() ) );
			}
		}

		return array_values( array_filter( array_map( self::text( ... ), $texts ), static fn ( ?string $text ): bool => null !== $text ) );
	}

	/** Which pictures a piece of a page shows, and how it describes them to people who cannot see them. */
	private static function pictures( string $html ): array {
		$found = array();
		$tags  = new \WP_HTML_Tag_Processor( $html );
		while ( $tags->next_tag( 'img' ) ) {
			array_push( $found, $tags->get_attribute( 'src' ), $tags->get_attribute( 'alt' ) );
		}

		return array_filter( $found, is_string( ... ) );
	}

	private static function text( mixed $value ): ?string {
		$text = trim( (string) preg_replace( '/\s+/u', ' ', wp_strip_all_tags( is_string( $value ) ? $value : ( null === $value ? '' : (string) Js::jsonStringify( $value ) ) ) ) );

		return '' === $text ? null : $text;
	}

	/** One change, shortened around the first difference: a long text that changed near its end still shows how. */
	private static function pair( ?string $before, ?string $after ): array {
		$start = 0;
		if ( null !== $before && null !== $after && max( mb_strlen( $before ), mb_strlen( $after ) ) > self::LENGTH ) {
			// Equal bytes can end inside a character, which mb_strcut() steps back from.
			$same  = strspn( $before ^ $after, "\0" );
			$start = max( 0, mb_strlen( mb_strcut( $before, 0, $same ) ) - 40 );
		}
		$cut = static function ( ?string $text ) use ( $start ): ?string {
			if ( null === $text || ( 0 === $start && mb_strlen( $text ) <= self::LENGTH ) ) {
				return $text;
			}
			$shown = mb_substr( $text, $start, self::LENGTH );

			return ( $start > 0 ? '…' : '' ) . $shown . ( mb_strlen( $text ) > $start + self::LENGTH ? '…' : '' );
		};

		return array(
			'before' => $cut( $before ),
			'after'  => $cut( $after ),
		);
	}

	/** @param list<?string> $before @param list<?string> $after */
	private static function diff( array $before, array $after ): array {
		require_once ABSPATH . WPINC . '/wp-diff.php';
		$changes = array();
		foreach ( ( new \Text_Diff( 'auto', array( array_map( strval( ... ), $before ), array_map( strval( ... ), $after ) ) ) )->getDiff() as $part ) {
			if ( $part instanceof \Text_Diff_Op_copy ) {
				continue;
			}
			$from  = is_array( $part->orig ) ? $part->orig : array();
			$to    = is_array( $part->final ) ? $part->final : array();
			$count = max( count( $from ), count( $to ) );
			for ( $i = 0; $i < $count; $i++ ) {
				$changes[] = self::pair( self::text( $from[ $i ] ?? null ), self::text( $to[ $i ] ?? null ) );
			}
		}

		return $changes;
	}
}
