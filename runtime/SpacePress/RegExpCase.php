<?php

declare(strict_types=1);

namespace SpacePress;

/**
 * What `i` in a regular expression without the u flag compares: each UTF-16 unit as the single unit it becomes in
 * capitals (ECMA-262, Canonicalize). A character beyond ASCII never becomes an ASCII one, and one that becomes
 * several (`ß`) stays. The list is Node 22's, for Unicode 17.0; tests/php/regexp_case.php checks it against Node.
 */
final class RegExpCase {

	/** From, to, step, and the distance to the capital. */
	private const RUNS = array(
		array( 0xB5, 0xB5, 1, 743 ),
		array( 0xE0, 0xF6, 1, -32 ),
		array( 0xF8, 0xFE, 1, -32 ),
		array( 0xFF, 0xFF, 1, 121 ),
		array( 0x101, 0x12F, 2, -1 ),
		array( 0x133, 0x137, 2, -1 ),
		array( 0x13A, 0x148, 2, -1 ),
		array( 0x14B, 0x177, 2, -1 ),
		array( 0x17A, 0x17E, 2, -1 ),
		array( 0x180, 0x180, 1, 195 ),
		array( 0x183, 0x185, 2, -1 ),
		array( 0x188, 0x188, 1, -1 ),
		array( 0x18C, 0x18C, 1, -1 ),
		array( 0x192, 0x192, 1, -1 ),
		array( 0x195, 0x195, 1, 97 ),
		array( 0x199, 0x199, 1, -1 ),
		array( 0x19A, 0x19A, 1, 163 ),
		array( 0x19B, 0x19B, 1, 42561 ),
		array( 0x19E, 0x19E, 1, 130 ),
		array( 0x1A1, 0x1A5, 2, -1 ),
		array( 0x1A8, 0x1A8, 1, -1 ),
		array( 0x1AD, 0x1AD, 1, -1 ),
		array( 0x1B0, 0x1B0, 1, -1 ),
		array( 0x1B4, 0x1B6, 2, -1 ),
		array( 0x1B9, 0x1B9, 1, -1 ),
		array( 0x1BD, 0x1BD, 1, -1 ),
		array( 0x1BF, 0x1BF, 1, 56 ),
		array( 0x1C5, 0x1C5, 1, -1 ),
		array( 0x1C6, 0x1C6, 1, -2 ),
		array( 0x1C8, 0x1C8, 1, -1 ),
		array( 0x1C9, 0x1C9, 1, -2 ),
		array( 0x1CB, 0x1CB, 1, -1 ),
		array( 0x1CC, 0x1CC, 1, -2 ),
		array( 0x1CE, 0x1DC, 2, -1 ),
		array( 0x1DD, 0x1DD, 1, -79 ),
		array( 0x1DF, 0x1EF, 2, -1 ),
		array( 0x1F2, 0x1F2, 1, -1 ),
		array( 0x1F3, 0x1F3, 1, -2 ),
		array( 0x1F5, 0x1F5, 1, -1 ),
		array( 0x1F9, 0x21F, 2, -1 ),
		array( 0x223, 0x233, 2, -1 ),
		array( 0x23C, 0x23C, 1, -1 ),
		array( 0x23F, 0x240, 1, 10815 ),
		array( 0x242, 0x242, 1, -1 ),
		array( 0x247, 0x24F, 2, -1 ),
		array( 0x250, 0x250, 1, 10783 ),
		array( 0x251, 0x251, 1, 10780 ),
		array( 0x252, 0x252, 1, 10782 ),
		array( 0x253, 0x253, 1, -210 ),
		array( 0x254, 0x254, 1, -206 ),
		array( 0x256, 0x257, 1, -205 ),
		array( 0x259, 0x259, 1, -202 ),
		array( 0x25B, 0x25B, 1, -203 ),
		array( 0x25C, 0x25C, 1, 42319 ),
		array( 0x260, 0x260, 1, -205 ),
		array( 0x261, 0x261, 1, 42315 ),
		array( 0x263, 0x263, 1, -207 ),
		array( 0x264, 0x264, 1, 42343 ),
		array( 0x265, 0x265, 1, 42280 ),
		array( 0x266, 0x266, 1, 42308 ),
		array( 0x268, 0x268, 1, -209 ),
		array( 0x269, 0x269, 1, -211 ),
		array( 0x26A, 0x26A, 1, 42308 ),
		array( 0x26B, 0x26B, 1, 10743 ),
		array( 0x26C, 0x26C, 1, 42305 ),
		array( 0x26F, 0x26F, 1, -211 ),
		array( 0x271, 0x271, 1, 10749 ),
		array( 0x272, 0x272, 1, -213 ),
		array( 0x275, 0x275, 1, -214 ),
		array( 0x27D, 0x27D, 1, 10727 ),
		array( 0x280, 0x280, 1, -218 ),
		array( 0x282, 0x282, 1, 42307 ),
		array( 0x283, 0x283, 1, -218 ),
		array( 0x287, 0x287, 1, 42282 ),
		array( 0x288, 0x288, 1, -218 ),
		array( 0x289, 0x289, 1, -69 ),
		array( 0x28A, 0x28B, 1, -217 ),
		array( 0x28C, 0x28C, 1, -71 ),
		array( 0x292, 0x292, 1, -219 ),
		array( 0x29D, 0x29D, 1, 42261 ),
		array( 0x29E, 0x29E, 1, 42258 ),
		array( 0x345, 0x345, 1, 84 ),
		array( 0x371, 0x373, 2, -1 ),
		array( 0x377, 0x377, 1, -1 ),
		array( 0x37B, 0x37D, 1, 130 ),
		array( 0x3AC, 0x3AC, 1, -38 ),
		array( 0x3AD, 0x3AF, 1, -37 ),
		array( 0x3B1, 0x3C1, 1, -32 ),
		array( 0x3C2, 0x3C2, 1, -31 ),
		array( 0x3C3, 0x3CB, 1, -32 ),
		array( 0x3CC, 0x3CC, 1, -64 ),
		array( 0x3CD, 0x3CE, 1, -63 ),
		array( 0x3D0, 0x3D0, 1, -62 ),
		array( 0x3D1, 0x3D1, 1, -57 ),
		array( 0x3D5, 0x3D5, 1, -47 ),
		array( 0x3D6, 0x3D6, 1, -54 ),
		array( 0x3D7, 0x3D7, 1, -8 ),
		array( 0x3D9, 0x3EF, 2, -1 ),
		array( 0x3F0, 0x3F0, 1, -86 ),
		array( 0x3F1, 0x3F1, 1, -80 ),
		array( 0x3F2, 0x3F2, 1, 7 ),
		array( 0x3F3, 0x3F3, 1, -116 ),
		array( 0x3F5, 0x3F5, 1, -96 ),
		array( 0x3F8, 0x3F8, 1, -1 ),
		array( 0x3FB, 0x3FB, 1, -1 ),
		array( 0x430, 0x44F, 1, -32 ),
		array( 0x450, 0x45F, 1, -80 ),
		array( 0x461, 0x481, 2, -1 ),
		array( 0x48B, 0x4BF, 2, -1 ),
		array( 0x4C2, 0x4CE, 2, -1 ),
		array( 0x4CF, 0x4CF, 1, -15 ),
		array( 0x4D1, 0x52F, 2, -1 ),
		array( 0x561, 0x586, 1, -48 ),
		array( 0x10D0, 0x10FA, 1, 3008 ),
		array( 0x10FD, 0x10FF, 1, 3008 ),
		array( 0x13F8, 0x13FD, 1, -8 ),
		array( 0x1C80, 0x1C80, 1, -6254 ),
		array( 0x1C81, 0x1C81, 1, -6253 ),
		array( 0x1C82, 0x1C82, 1, -6244 ),
		array( 0x1C83, 0x1C84, 1, -6242 ),
		array( 0x1C85, 0x1C85, 1, -6243 ),
		array( 0x1C86, 0x1C86, 1, -6236 ),
		array( 0x1C87, 0x1C87, 1, -6181 ),
		array( 0x1C88, 0x1C88, 1, 35266 ),
		array( 0x1C8A, 0x1C8A, 1, -1 ),
		array( 0x1D79, 0x1D79, 1, 35332 ),
		array( 0x1D7D, 0x1D7D, 1, 3814 ),
		array( 0x1D8E, 0x1D8E, 1, 35384 ),
		array( 0x1E01, 0x1E95, 2, -1 ),
		array( 0x1E9B, 0x1E9B, 1, -59 ),
		array( 0x1EA1, 0x1EFF, 2, -1 ),
		array( 0x1F00, 0x1F07, 1, 8 ),
		array( 0x1F10, 0x1F15, 1, 8 ),
		array( 0x1F20, 0x1F27, 1, 8 ),
		array( 0x1F30, 0x1F37, 1, 8 ),
		array( 0x1F40, 0x1F45, 1, 8 ),
		array( 0x1F51, 0x1F57, 2, 8 ),
		array( 0x1F60, 0x1F67, 1, 8 ),
		array( 0x1F70, 0x1F71, 1, 74 ),
		array( 0x1F72, 0x1F75, 1, 86 ),
		array( 0x1F76, 0x1F77, 1, 100 ),
		array( 0x1F78, 0x1F79, 1, 128 ),
		array( 0x1F7A, 0x1F7B, 1, 112 ),
		array( 0x1F7C, 0x1F7D, 1, 126 ),
		array( 0x1FB0, 0x1FB1, 1, 8 ),
		array( 0x1FBE, 0x1FBE, 1, -7205 ),
		array( 0x1FD0, 0x1FD1, 1, 8 ),
		array( 0x1FE0, 0x1FE1, 1, 8 ),
		array( 0x1FE5, 0x1FE5, 1, 7 ),
		array( 0x214E, 0x214E, 1, -28 ),
		array( 0x2170, 0x217F, 1, -16 ),
		array( 0x2184, 0x2184, 1, -1 ),
		array( 0x24D0, 0x24E9, 1, -26 ),
		array( 0x2C30, 0x2C5F, 1, -48 ),
		array( 0x2C61, 0x2C61, 1, -1 ),
		array( 0x2C65, 0x2C65, 1, -10795 ),
		array( 0x2C66, 0x2C66, 1, -10792 ),
		array( 0x2C68, 0x2C6C, 2, -1 ),
		array( 0x2C73, 0x2C73, 1, -1 ),
		array( 0x2C76, 0x2C76, 1, -1 ),
		array( 0x2C81, 0x2CE3, 2, -1 ),
		array( 0x2CEC, 0x2CEE, 2, -1 ),
		array( 0x2CF3, 0x2CF3, 1, -1 ),
		array( 0x2D00, 0x2D25, 1, -7264 ),
		array( 0x2D27, 0x2D27, 1, -7264 ),
		array( 0x2D2D, 0x2D2D, 1, -7264 ),
		array( 0xA641, 0xA66D, 2, -1 ),
		array( 0xA681, 0xA69B, 2, -1 ),
		array( 0xA723, 0xA72F, 2, -1 ),
		array( 0xA733, 0xA76F, 2, -1 ),
		array( 0xA77A, 0xA77C, 2, -1 ),
		array( 0xA77F, 0xA787, 2, -1 ),
		array( 0xA78C, 0xA78C, 1, -1 ),
		array( 0xA791, 0xA793, 2, -1 ),
		array( 0xA794, 0xA794, 1, 48 ),
		array( 0xA797, 0xA7A9, 2, -1 ),
		array( 0xA7B5, 0xA7C3, 2, -1 ),
		array( 0xA7C8, 0xA7CA, 2, -1 ),
		array( 0xA7CD, 0xA7DB, 2, -1 ),
		array( 0xA7F6, 0xA7F6, 1, -1 ),
		array( 0xAB53, 0xAB53, 1, -928 ),
		array( 0xAB70, 0xABBF, 1, -38864 ),
		array( 0xFF41, 0xFF5A, 1, -32 ),
	);

	/** @var ?array<string, string> */
	private static ?array $map     = null;
	private static string $resized = '';

	/** @return array<string, string> each character beyond ASCII that has another capital */
	public static function map(): array {
		if ( null === self::$map ) {
			self::$map = array();
			$resized   = '';
			foreach ( self::RUNS as [$first, $last, $step, $distance] ) {
				for ( $code = $first; $code <= $last; $code += $step ) {
					$from               = mb_chr( $code, 'UTF-8' );
					$to                 = mb_chr( $code + $distance, 'UTF-8' );
					self::$map[ $from ] = $to;
					$resized           .= strlen( $from ) === strlen( $to ) ? '' : $from;
				}
			}
			self::$resized = "/[$resized]/u";
		}
		return self::$map;
	}

	/** Finds a character that has another number of bytes than its capital. */
	public static function resized(): string {
		self::map();
		return self::$resized;
	}

	/** The capitals of the units from `$first` to `$last`, for a character class. */
	public static function of_range( int $first, int $last ): string {
		$out = '';
		foreach ( array( array( 0x61, 0x7A, 1, -32 ), ...self::RUNS ) as [$from, $to, $step, $distance] ) {
			$start = $from >= $first ? $from : $from + $step * intdiv( $first - $from + $step - 1, $step );
			$end   = min( $to, $last );
			for ( $code = $start; $code <= $end; $code += $step ) {
				$out .= sprintf( '\x{%x}', $code + $distance );
			}
		}
		return $out;
	}
}
