<?php

declare(strict_types=1);

namespace SpacePress;

/**
 * `toLocaleUpperCase` and `toLocaleLowerCase`. Turkish, Azeri, Lithuanian and Greek change case by
 * their own rules (Unicode SpecialCasing, and ICU's for Greek capitals); every other language by the
 * common ones. PHP's `el-Upper` and `lt-Upper` transliterators follow older rules than Node.
 */
final class JsCase {

	private const ACCENTS    = array( 0x300, 0x301, 0x302, 0x303, 0x311, 0x342 );
	private const BREATHINGS = array( 0x304, 0x306, 0x313, 0x314, 0x343 );
	private const VOWELS     = array( 0x391, 0x395, 0x397, 0x399, 0x39F, 0x3A5, 0x3A9 );

	public static function convert( string $text, mixed $locales, bool $upper ): string {
		$text = match ( JsUndefined::Value === $locales ? '' : JsIntl::requested_language( $locales ) ) {
			'tr', 'az' => $upper ? strtr( $text, array( 'i' => 'İ' ) ) : self::turkic_lower( $text ),
			'lt' => $upper ? self::lithuanian_upper( $text ) : self::lithuanian_lower( $text ),
			'el' => $upper ? self::greek_upper( $text ) : $text,
			default => $text,
		};
		return $upper ? mb_strtoupper( $text, 'UTF-8' ) : mb_strtolower( $text, 'UTF-8' );
	}

	/**
	 * The place of the first mark above the letter before `$at`, or null.
	 *
	 * @param list<string> $chars
	 */
	private static function mark_above( array $chars, int $at ): ?int {
		for ( $count = count( $chars ); $at < $count; $at++ ) {
			$class = \IntlChar::getCombiningClass( $chars[ $at ] );
			if ( 230 === $class ) {
				return $at; }
			if ( 0 === $class ) {
				return null; }
		}
		return null;
	}

	private static function turkic_lower( string $text ): string {
		$chars = mb_str_split( $text, 1, 'UTF-8' );
		foreach ( $chars as $at => $char ) {
			if ( 'İ' === $char ) {
				$chars[ $at ] = 'i';
			} elseif ( 'I' === $char ) {
				$mark         = self::mark_above( $chars, $at + 1 );
				$dotted       = null !== $mark && "\u{307}" === $chars[ $mark ];
				$chars[ $at ] = $dotted ? 'i' : 'ı';
				if ( $dotted ) {
					array_splice( $chars, $mark, 1, array( '' ) ); }
			}
		}
		return implode( '', $chars );
	}

	private static function lithuanian_lower( string $text ): string {
		$text  = strtr(
			$text,
			array(
				'Ì' => "i\u{307}\u{300}",
				'Í' => "i\u{307}\u{301}",
				'Ĩ' => "i\u{307}\u{303}",
			)
		);
		$chars = mb_str_split( $text, 1, 'UTF-8' );
		$out   = '';
		foreach ( $chars as $at => $char ) {
			$out .= $char;
			if ( in_array( $char, array( 'I', 'J', 'Į' ), true ) && null !== self::mark_above( $chars, $at + 1 ) ) {
				$out .= "\u{307}"; }
		}
		return $out;
	}

	private static function lithuanian_upper( string $text ): string {
		$out  = '';
		$soft = false;
		foreach ( mb_str_split( $text, 1, 'UTF-8' ) as $char ) {
			if ( "\u{307}" === $char && $soft ) {
				$soft = false;
				continue;
			}
			$class = \IntlChar::getCombiningClass( $char );
			if ( 0 === $class || 230 === $class ) {
				$soft = \IntlChar::hasBinaryProperty( $char, \IntlChar::PROPERTY_SOFT_DOTTED ); }
			$out .= $char;
		}
		return $out;
	}

	/** A Greek letter without its marks, or null for anything else. @return array{int, list<int>}|null */
	private static function greek_letter( string $char ): ?array {
		$code = mb_ord( $char, 'UTF-8' );
		if ( ! ( $code >= 0x370 && $code <= 0x3FF || $code >= 0x1F00 && $code <= 0x1FFF || 0x2126 === $code ) || ! \IntlChar::isalpha( $char ) ) {
			return null;
		}
		$parts = array_map( static fn ( string $part ): int => mb_ord( $part, 'UTF-8' ), mb_str_split( Js::normalize( $char, 'NFD' ), 1, 'UTF-8' ) );
		$base  = mb_ord( mb_strtoupper( mb_chr( array_shift( $parts ), 'UTF-8' ), 'UTF-8' ), 'UTF-8' );
		return $base >= 0x370 && $base <= 0x3FF ? array( $base, $parts ) : null;
	}

	/** Greek capitals drop their accents, and keep or gain a dialytika (ICU's GreekUpper). */
	private static function greek_upper( string $text ): string {
		$chars       = mb_str_split( $text, 1, 'UTF-8' );
		$count       = count( $chars );
		$out         = '';
		$after_cased = false;
		$stressed    = null;
		for ( $at = 0; $at < $count; ) {
			$char      = $chars[ $at++ ];
			$ignorable = \IntlChar::hasBinaryProperty( $char, \IntlChar::PROPERTY_CASE_IGNORABLE );
			$was_cased = $after_cased;
			if ( ! $ignorable ) {
				$after_cased = \IntlChar::hasBinaryProperty( $char, \IntlChar::PROPERTY_CASED ); }
			$before   = $stressed;
			$stressed = null;
			$letter   = self::greek_letter( $char );
			if ( null === $letter ) {
				$out .= $char;
				continue;
			}
			[$upper, $marks] = $letter;
			$vowel           = in_array( $upper, self::VOWELS, true );
			$whole           = array() !== array_intersect( $marks, self::ACCENTS );
			$accent          = $whole;
			$joined          = in_array( 0x308, $marks, true );
			$apart           = false;
			$iotas           = count( array_keys( $marks, 0x345, true ) );
			if ( null !== $before && ( 0x399 === $upper || 0x3A5 === $upper ) ) {
				$joined = $joined || 'whole' === $before;
				$apart  = 'whole' !== $before;
			}
			for ( ; $at < $count; $at++ ) {
				$mark = mb_ord( $chars[ $at ], 'UTF-8' );
				if ( 0x345 === $mark ) {
					++$iotas;
				} elseif ( 0x308 === $mark || 0x344 === $mark ) {
					$apart  = true;
					$accent = $accent || 0x344 === $mark;
				} elseif ( in_array( $mark, self::ACCENTS, true ) ) {
					$accent = true;
				} elseif ( ! in_array( $mark, self::BREATHINGS, true ) ) {
					break; }
			}
			if ( $vowel && $accent && ! $joined && ! $apart ) {
				$stressed = $whole ? 'whole' : 'apart'; }
			$tonos = false;
			if ( 0x397 === $upper && $accent && 0 === $iotas && ! $was_cased && ! self::cased_follows( $chars, $at ) ) {
				// The word "or" keeps its accent.
				$upper = $whole ? 0x389 : $upper;
				$tonos = ! $whole;
			} elseif ( $joined && ( 0x399 === $upper || 0x3A5 === $upper ) ) {
				$upper  = 0x399 === $upper ? 0x3AA : 0x3AB;
				$joined = false;
				$apart  = false;
			}
			$out .= mb_chr( $upper, 'UTF-8' ) . ( $joined || $apart ? "\u{308}" : '' ) . ( $tonos ? "\u{301}" : '' ) . str_repeat( "\u{399}", $iotas );
		}
		return $out;
	}

	/** @param list<string> $chars */
	private static function cased_follows( array $chars, int $at ): bool {
		for ( $count = count( $chars ); $at < $count; $at++ ) {
			if ( ! \IntlChar::hasBinaryProperty( $chars[ $at ], \IntlChar::PROPERTY_CASE_IGNORABLE ) ) {
				return \IntlChar::hasBinaryProperty( $chars[ $at ], \IntlChar::PROPERTY_CASED ); }
		}
		return false;
	}
}
