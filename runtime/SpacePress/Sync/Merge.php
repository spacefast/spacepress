<?php

declare(strict_types=1);

namespace SpacePress\Sync;

use SpacePress\Vendor\WordPress\Merge\Diff\LineDiffer;
use SpacePress\Vendor\WordPress\Merge\Merge\LineMerger;
use SpacePress\Vendor\WordPress\Merge\Merge\MergeConflict;
use SpacePress\Vendor\WordPress\Merge\MergeStrategy;

final class Merge {

	public static function bodies( string $base, string $ours, string $theirs ): array {
		if ( $ours === $theirs || $theirs === $base ) {
			return array(
				'merged'    => $ours,
				'conflicts' => array(),
			);
		}
		if ( $ours === $base ) {
			return array(
				'merged'    => $theirs,
				'conflicts' => array(),
			);
		}
		$result = ( new MergeStrategy( new LineDiffer(), new LineMerger() ) )->merge( $base, $ours, $theirs );
		if ( ! $result->has_conflicts() ) {
			$merged = $result->get_merged_content();

			return array(
				'merged'    => str_ends_with( $merged, "\n" ) ? substr( $merged, 0, -1 ) : $merged,
				'conflicts' => array(),
			);
		}
		$conflicts = array();
		$line      = 1;
		foreach ( ( new \ReflectionProperty( $result, 'results' ) )->getValue( $result ) as $part ) {
			if ( $part instanceof MergeConflict ) {
				$conflicts[] = array(
					'ours'   => $part->ours,
					'theirs' => $part->theirs,
					'line'   => $line,
				);
				$line       += substr_count( $part->ours, "\n" );
			} else {
				$line += substr_count( (string) $part, "\n" );
			}
		}

		return array(
			'merged'    => null,
			'conflicts' => $conflicts,
		);
	}
}
