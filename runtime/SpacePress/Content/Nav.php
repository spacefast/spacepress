<?php

declare(strict_types=1);

namespace SpacePress\Content;

use SpacePress\Db;
use SpacePress\JsArray;
use SpacePress\JsObject;
use SpacePress\JsUndefined;
use SpacePress\Seam;
use SpacePress\Wp\KindUrls;
use WP_HTML_Tag_Processor as Tags;

final class Nav {

	private const LIMIT = 2000;

	private static array $items = array();
	private static array $anchored = array();

	public static function id( mixed $row ): ?int {
		if ( null === $row || JsUndefined::Value === $row ) {
			return null;
		}
		$row = Seam::container( $row );
		return is_array( $row ) && is_int( $row['id'] ?? null ) ? $row['id'] : null;
	}

	private static function items( string $kind ): array {
		$viewer = Seam::viewer();
		$key = $kind . ':' . ( null === $viewer ? 'trusted' : ( $viewer->user['id'] ?? 0 ) );
		if ( isset( self::$items[ $key ] ) ) {
			return self::$items[ $key ];
		}
		$spec  = Db::instance()->schema()->collection( $kind );
		$where = ( $spec['drafts'] ?? false ) ? array( 'status' => 'published' ) : array();
		$rows  = Db::instance()->findMany(
			$kind,
			array(
				'where'   => $where,
				'orderBy' => array(
					'order'             => 'asc',
					$spec['primaryKey'] => 'asc',
				),
				'limit'   => self::LIMIT,
				'columns' => array(
					$spec['primaryKey'] => true,
					$spec['title']      => true,
					'parent'            => true,
					'order'             => true,
				),
			),
			$viewer
		);
		$urls  = KindUrls::instance();
		$urls?->prime( $kind, array_map( static fn ( array $row ): int => (int) $row[ $spec['primaryKey'] ], $rows ) );
		$out = array();
		foreach ( $rows as $row ) {
			$id   = (int) $row[ $spec['primaryKey'] ];
			$post = get_post( $id );
			$path = $post instanceof \WP_Post && null !== $urls ? $urls->path( $kind, $post ) : null;
			if ( null === $path ) {
				continue;
			}
			$out[] = array(
				'id'     => $id,
				'title'  => (string) $row[ $spec['title'] ],
				'parent' => null === $row['parent'] ? null : (int) $row['parent'],
				'order'  => (int) $row['order'],
				'href'   => $path,
			);
		}
		usort( $out, static fn ( array $a, array $b ): int => array( $a['order'], strnatcasecmp( $a['title'], $b['title'] ), $a['id'] ) <=> array( $b['order'], 0, $b['id'] ) );

		return self::$items[ $key ] = $out; // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
	}

	private static function by_parent( array $items ): array {
		$ids = array_flip( array_column( $items, 'id' ) );
		$out = array();
		foreach ( $items as $item ) {
			$parent = $item['parent'] ?? 0;
			if ( 0 !== $parent && ! isset( $ids[ $parent ] ) ) {
				continue;
			}
			$out[ $parent ][] = $item;
		}
		return $out;
	}

	public static function tree( string $kind, mixed $current, int $depth ): JsArray {
		$current  = is_int( $current ) ? $current : ( is_float( $current ) ? (int) $current : null );
		$children = self::by_parent( self::items( $kind ) );
		$build    = static function ( int $parent, int $depth ) use ( &$build, $children, $current ): array { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.parentFound -- Preserve the existing PHP parameter name.
			$out = array();
			foreach ( $children[ $parent ] ?? array() as $item ) {
				$below = $depth > 1 ? $build( $item['id'], $depth - 1 ) : array();
				$open  = $item['id'] === $current || array_filter( $below, static fn ( JsObject $c ): bool => $c->p['current'] || $c->p['open'] ) !== array();
				$out[] = new JsObject(
					array(
						'id'       => $item['id'],
						'title'    => $item['title'],
						'href'     => $item['href'],
						'current'  => $item['id'] === $current,
						'open'     => $open,
						'children' => new JsArray( $below ),
					)
				);
			}
			return $out;
		};

		return new JsArray( $build( 0, $depth ) );
	}

	public static function pager( string $kind, mixed $current ): JsObject {
		$current  = is_int( $current ) ? $current : ( is_float( $current ) ? (int) $current : null );
		$children = self::by_parent( self::items( $kind ) );
		$flat     = array();
		$walk     = static function ( int $parent ) use ( &$walk, &$flat, $children ): void { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.parentFound -- Preserve the existing PHP parameter name.
			foreach ( $children[ $parent ] ?? array() as $item ) {
				$flat[] = $item;
				$walk( $item['id'] );
			}
		};
		$walk( 0 );
		$at = null;
		foreach ( $flat as $i => $item ) {
			if ( $item['id'] === $current ) {
				$at = $i;
			}
		}
		$link = static fn ( ?array $item ): ?JsObject => null === $item ? null : new JsObject(
			array(
				'id'    => $item['id'],
				'title' => $item['title'],
				'href'  => $item['href'],
			)
		);

		return new JsObject(
			array(
				'prev' => null === $at ? null : $link( $flat[ $at - 1 ] ?? null ),
				'next' => null === $at ? null : $link( $flat[ $at + 1 ] ?? null ),
			)
		);
	}

	public static function headings( mixed $row, string $column ): JsArray {
		$row     = Seam::container( $row );
		$blocks  = is_array( $row ) && is_string( $row[ $column ] ?? null ) ? $row[ $column ] : '';
		$html    = self::render( $blocks );
		$scanned = self::scan( $html );
		if ( '' !== $html ) {
			self::listen();
			// `the_content` gives the page's headings these ids, computed here once: its later
			// filters (wptexturize turns `--` and ` - ` into dashes) must not change them.
			self::$anchored[ md5( $blocks ) ] = array_column( $scanned, 2 );
		}
		$out = array();
		foreach ( $scanned as [$depth, $text, $id] ) {
			if ( $depth >= 2 && $depth <= 3 ) {
				$out[] = new JsObject(
					array(
						'depth' => $depth,
						'text'  => $text,
						'id'    => $id,
					)
				);
			}
		}

		return new JsArray( $out );
	}

	private static function render( string $blocks ): string {
		return '' === $blocks ? '' : do_blocks( $blocks );
	}

	/**
	 * `the_content`, once headings() ran in this request: the same content, rendered for the page
	 * (`<Content value={item.content} />`), gets the ids headings() reported, so its links land.
	 * The content is recognised by its block markup, as `the_content` receives it, not by its
	 * rendered HTML: blocks with per-request ids (gallery, navigation, search) render differently
	 * each time. The ids are added last, after shortcodes and embeds, counting headings in order.
	 */
	private static function listen(): void {
		static $on = false;
		if ( $on ) {
			return;
		}
		$on     = true;
		$marked = null;
		add_filter(
			'the_content',
			static function ( string $source ) use ( &$marked ): string {
				$marked = self::$anchored[ md5( $source ) ] ?? null;
				return $source;
			},
			PHP_INT_MIN
		);
		add_filter(
			'the_content',
			static function ( string $html ) use ( &$marked ): string {
				$ids    = $marked;
				$marked = null;
				return null === $ids ? $html : self::heading_ids( $html, $ids );
			},
			PHP_INT_MAX
		);
	}

	private static function scan( string $html ): array {
		$out  = array();
		$seen = array();
		$doc  = \WP_HTML_Processor::create_fragment( $html );
		if ( null === $doc ) {
			return array();
		}
		$level = 0;
		$text  = '';
		$own   = null;
		while ( $doc->next_token() ) {
			$tag = $doc->get_tag();
			if ( $doc->get_token_type() === '#tag' && is_string( $tag ) && preg_match( '/^H([1-6])$/', $tag, $m ) === 1 ) {
				if ( $doc->is_tag_closer() ) {
					if ( $level > 0 ) {
						$out[] = array( $level, $text, $own );
					}
					$level = 0;
					continue;
				}
				$level = (int) $m[1];
				$text  = '';
				$own   = $doc->get_attribute( 'id' );
				$own   = is_string( $own ) && '' !== $own ? $own : null;
				continue;
			}
			if ( $level > 0 && $doc->get_token_type() === '#text' ) {
				$text .= $doc->get_modifiable_text();
			}
		}
		foreach ( $out as [, , $own] ) {
			if ( null !== $own ) {
				$seen[ $own ] = true;
			}
		}
		foreach ( $out as $i => [$depth, $raw, $own] ) {
			$id = $own;
			if ( null === $id ) {
				$base = self::slug( trim( $raw, " \t\n\r\f" ) );
				$id   = $base;
				for ( $n = 1; isset( $seen[ $id ] ); $n++ ) {
					$id = "$base-$n";
				}
				$seen[ $id ] = true;
			}
			$out[ $i ] = array( $depth, trim( (string) preg_replace( '/\s+/u', ' ', $raw ) ), $id );
		}

		return $out;
	}

	/**
	 * A heading's id from its text, by GitHub's rule (github-slugger, which GitHub, Astro and most
	 * docs tools use): lowercase; keep letters, marks, digits, letter numbers, connector
	 * punctuation (`_`), hyphens and spaces, and the enclosed letters it keeps (Ⓐ, 🅐); drop every
	 * other character; then each space is a hyphen. `What's sp/app/?` is `whats-firstapp`, and
	 * `C++ & Rust` is `c--rust`. A heading whose text keeps nothing is `section`.
	 *
	 * Two differences remain, both outside what headings say in practice: letters added to Unicode
	 * after github-slugger's table (Unicode 13) are kept rather than dropped, and on PHP 8.2 a word
	 * ending in a capital sigma lowercases to `σ`, not `ς` (8.3 follows JavaScript).
	 */
	public static function slug( string $text ): string {
		$kept = (string) preg_replace( '/[^\p{L}\p{M}\p{Nd}\p{Nl}\p{Pc}\x{24B6}-\x{24E9}\x{1F130}-\x{1F149}\x{1F150}-\x{1F169}\x{1F170}-\x{1F189} \-]/u', '', mb_strtolower( $text ) );
		$slug = str_replace( ' ', '-', $kept );

		return '' === $slug ? 'section' : $slug;
	}

	private static function heading_ids( string $html, array $ids ): string {
		if ( ! str_contains( $html, '<h' ) ) {
			return $html;
		}
		$tags = new Tags( $html );
		$i    = 0;
		while ( $tags->next_tag() ) {
			if ( preg_match( '/^H[1-6]$/', (string) $tags->get_tag() ) !== 1 ) {
				continue;
			}
			if ( $tags->get_attribute( 'id' ) === null && isset( $ids[ $i ] ) ) {
				$tags->set_attribute( 'id', $ids[ $i ] );
			}
			++$i;
		}

		return $tags->get_updated_html();
	}
}
