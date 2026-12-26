<?php

declare(strict_types=1);

namespace SpacePress;

/**
 * A JavaScript RegExp, translated to a PCRE pattern per instance.
 *
 * PCRE always runs in UTF mode, so offsets are UTF-8 byte offsets internally and
 * `.`/classes consume whole code points. JS semantics kept explicitly: ASCII-only
 * \d \w \b, JS \s, `.` excluding JS line terminators, `$` only at the very end
 * (without m), `[]`/`[^]`, and backreferences to unset groups matching empty.
 *
 * Without the u flag JS matches UTF-16 units, so `.` takes half an emoji. Such a pattern
 * and its text are matched in a form where each half is a character of its own: the unit
 * 0xD83D is U+10D83D there. Offsets are offsets into subject(), and text() turns a part
 * of it back into a string.
 *
 * With `i` and no u flag, JavaScript compares two units by the single unit each becomes in capitals
 * (Canonicalize), and PCRE's own `i` follows other rules. So the pattern and a copy of the text have every unit
 * replaced by that one, and PCRE compares exactly.
 */
final class RegExp implements \Stringable {

	private const LINE_TERMINATORS = '\n\r\x{2028}\x{2029}';
	private const WORD             = 'A-Za-z0-9_';
	/** Added to half of a surrogate pair, which UTF-8 can't hold, to make it a character. */
	private const HALF = 0x100000;

	public readonly string $source;
	public readonly string $flags;
	public readonly bool $global;
	public readonly bool $sticky;
	public mixed $lastIndex = 0; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Preserve the existing PHP property name.
	/** The compiled PCRE pattern, including delimiters and modifiers. */
	public readonly string $pattern;
	private readonly string $anchoredPattern; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Preserve the existing PHP property name.
	private bool $has_named_capture = false;
	private int $groupCount         = 0; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Preserve the existing PHP property name.

	// translation state
	private string $src;
	private readonly string $original;
	private int $pos;
	private bool $dotAll; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Preserve the existing PHP property name.
	private bool $multiline;
	private bool $unicode;
	private bool $ignore_case;
	/** Whether the pattern is matched against capitals(). */
	private bool $folds;

	public function __construct( string $source, string $flags = '' ) {
		$chars = str_split( $flags );
		foreach ( $chars as $f ) {
			if ( 'd' === $f || 'v' === $f ) {
				throw new JsError( "RegExp flag '$f' is not supported", 'SyntaxError' );
			}
			if ( ! in_array( $f, array( 'g', 'i', 'm', 's', 'u', 'y' ), true ) ) {
				throw new JsError( "Invalid regular expression flags '$flags'", 'SyntaxError' );
			}
		}
		if ( count( array_unique( $chars ) ) !== count( $chars ) ) {
			throw new JsError( "Invalid regular expression flags '$flags'", 'SyntaxError' );
		}
		$order = array_flip( array( 'd', 'g', 'i', 'm', 's', 'u', 'v', 'y' ) );
		usort( $chars, static fn ( $a, $b ) => $order[ $a ] <=> $order[ $b ] );

		$this->original    = $source;
		$this->source      = self::escape_source( $source );
		$this->flags       = implode( '', $chars );
		$this->global      = in_array( 'g', $chars, true );
		$this->sticky      = in_array( 'y', $chars, true );
		$this->dotAll      = in_array( 's', $chars, true ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		$this->multiline   = in_array( 'm', $chars, true );
		$this->unicode     = in_array( 'u', $chars, true );
		$this->ignore_case = in_array( 'i', $chars, true );

		$this->folds = $this->ignore_case && ! $this->unicode;

		$this->check_capture_contract( $source );
		$this->src             = $this->subject( $source );
		$this->pos             = 0;
		$body                  = $this->translate();
		$this->pattern         = '/' . $body . '/u' . ( $this->ignore_case && $this->unicode ? 'i' : '' );
		$this->anchoredPattern = $this->pattern . 'A'; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.

		set_error_handler( static fn () => true );
		try {
			$ok = preg_match( $this->pattern, '' ) !== false;
		} finally {
			restore_error_handler();
		}
		if ( ! $ok ) {
			throw new JsError( "Invalid regular expression: /$source/{$this->flags}: " . preg_last_error_msg(), 'SyntaxError' );
		}
	}

	/** Persist source and observable state; regenerate translation caches when restoring. */
	public function __serialize(): array {
		return array(
			'source'    => $this->original,
			'flags'     => $this->flags,
			'lastIndex' => $this->lastIndex, // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		);
	}

	public function __unserialize( array $data ): void {
		$this->__construct( $data['source'], $data['flags'] );
		$this->lastIndex = $data['lastIndex']; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
	}

	/** Text with each unit as `i` compares it without the u flag. The number of characters stays. */
	private static function capitals( string $text ): string {
		$text = strtoupper( $text );
		return 1 === preg_match( '/[\x80-\xff]/', $text ) ? strtr( $text, RegExpCase::map() ) : $text;
	}

	/**
	 * The last texts matched with `i`, by themselves: the capitals, and where a character has another number of bytes
	 * in the two, the byte after it in each. Many, since a loop can test several texts in turn.
	 *
	 * @var array<array-key, array{string, list<int>, list<int>}>
	 */
	private static array $folded = array();

	/** About how many bytes they take, and how many they may take. */
	private static int $folded_bytes = 0;

	private const FOLDED_BYTES = 4_000_000;

	/** @return array{string, list<int>, list<int>} */
	private static function folded( string $s ): array {
		if ( isset( self::$folded[ $s ] ) ) {
			return self::$folded[ $s ];
		}
		$capitals = self::capitals( $s );
		$here     = array();
		$there    = array();
		if ( $capitals !== $s && preg_match_all( RegExpCase::resized(), $s, $found, PREG_OFFSET_CAPTURE ) > 0 ) {
			$shift = 0;
			foreach ( $found[0] as [$char, $byte] ) {
				$shift  += strlen( RegExpCase::map()[ $char ] ) - strlen( $char );
				$here[]  = $byte + strlen( $char );
				$there[] = $byte + strlen( $char ) + $shift;
			}
		}
		$size = 2 * strlen( $s ) + 32 * count( $here ) + 500;
		if ( self::$folded_bytes + $size > self::FOLDED_BYTES ) {
			self::$folded       = array();
			self::$folded_bytes = 0;
		}
		self::$folded_bytes += $size;
		self::$folded[ $s ]  = array( $capitals, $here, $there );
		return self::$folded[ $s ];
	}

	/**
	 * The byte in one text of the character at `$byte` in the other.
	 *
	 * @param list<int> $from
	 * @param list<int> $to
	 */
	private static function same_place( int $byte, array $from, array $to ): int {
		$low  = 0;
		$high = count( $from );
		while ( $low < $high ) {
			$middle = intdiv( $low + $high, 2 );
			if ( $from[ $middle ] <= $byte ) {
				$low = $middle + 1;
			} else {
				$high = $middle;
			}
		}
		return 0 === $low ? $byte : $byte + $to[ $low - 1 ] - $from[ $low - 1 ];
	}

	private static function escape_source( string $source ): string {
		if ( '' === $source ) {
			return '(?:)'; }
		$out      = '';
		$escaped  = false;
		$in_class = false;
		foreach ( mb_str_split( $source, 1, 'UTF-8' ) as $char ) {
			$line = match ( $char ) {
				"\n" => '\\n', "\r" => '\\r', "\u{2028}" => '\\u2028', "\u{2029}" => '\\u2029', default => null,
			};
			if ( null !== $line ) {
				if ( $escaped ) {
					$out = substr( $out, 0, -1 ); }
				$out    .= $line;
				$escaped = false;
				continue;
			}
			if ( ! $escaped ) {
				if ( '[' === $char ) {
					$in_class = true; } elseif ( ']' === $char ) {
					$in_class = false; } elseif ( '/' === $char && ! $in_class ) {
						$out .= '\\'; }
			}
			$out    .= $char;
			$escaped = '\\' === $char && ! $escaped;
		}
		return $out;
	}

	public function __toString(): string {
		return '/' . $this->source . '/' . $this->flags;
	}

	public function test( string $s ): bool {
		return $this->execMatch( $this->subject( $s ) ) !== null;
	}

	/** The last text and its subject(). @var ?array{string, string} */
	private static ?array $last = null;

	/** The last subject, with a place in it as UTF-16 units and as bytes. @var ?array{string, bool, int, int} */
	private static ?array $place = null;

	/** The text this pattern is matched against. */
	public function subject( string $s ): string {
		if ( $this->unicode ) {
			return $s;
		}
		// A loop asks for the same text at every step.
		if ( null === self::$last || self::$last[0] !== $s ) {
			self::$last = array( $s, self::halves( $s, false ) );
		}
		return self::$last[1];
	}

	/** A part of subject() as a string. Half an emoji has no UTF-8 form and prints as U+FFFD, as in a browser. */
	public function text( string $part ): string {
		return $this->unicode ? $part : self::whole( $part, false );
	}

	/** The number of UTF-16 units in a part of subject(). */
	public function length( string $part ): int {
		return $this->unicode ? Js::length( $part ) : mb_strlen( $part, 'UTF-8' );
	}

	/** The UTF-16 position of a byte offset in subject(). It counts on from the last one asked for. */
	public function position( string $subject, int $bytes ): int {
		$near            = null !== self::$place && self::$place[1] === $this->unicode && self::$place[3] <= $bytes && self::$place[0] === $subject;
		[$units, $start] = $near ? array( self::$place[2], self::$place[3] ) : array( 0, 0 );
		$units          += $this->length( substr( $subject, $start, $bytes - $start ) );
		self::$place     = array( $subject, $this->unicode, $units, $bytes );
		return $units;
	}

	/** Splits each character outside the BMP into its two units. `$kept` leaves units a callback was given alone. */
	public static function halves( string $s, bool $kept ): string {
		if ( ! preg_match( '/[\xf0-\xf4]/', $s ) ) {
			return $s;
		}
		return preg_replace_callback(
			'/[\x{10000}-\x{10FFFF}]/u',
			static function ( array $m ) use ( $kept ): string {
				$code = mb_ord( $m[0], 'UTF-8' );
				if ( $kept && $code >= self::HALF + 0xD800 && $code <= self::HALF + 0xDFFF ) {
					return $m[0];
				}
				$code -= 0x10000;
				return mb_chr( self::HALF + 0xD800 + ( $code >> 10 ), 'UTF-8' ) . mb_chr( self::HALF + 0xDC00 + ( $code & 0x3FF ), 'UTF-8' );
			},
			$s
		) ?? $s;
	}

	/** Joins the halves again. `$keep` leaves one without its other half as it is, for a callback that may return it. */
	public static function whole( string $s, bool $keep ): string {
		if ( ! str_contains( $s, "\xf4" ) ) {
			return $s;
		}
		return preg_replace_callback(
			'/([\x{10D800}-\x{10DBFF}])([\x{10DC00}-\x{10DFFF}])|[\x{10D800}-\x{10DFFF}]/u',
			static fn ( array $m ): string => isset( $m[2] )
				? mb_chr( 0x10000 + ( ( mb_ord( $m[1], 'UTF-8' ) - self::HALF - 0xD800 ) << 10 ) + mb_ord( $m[2], 'UTF-8' ) - self::HALF - 0xDC00, 'UTF-8' )
				: ( $keep ? $m[0] : "\u{FFFD}" ),
			$s
		) ?? $s;
	}

	/** RegExpBuiltinExec against subject(): reads and writes lastIndex with the g and y flags. */
	public function execMatch( string $subject ): ?array {
		$stateful = $this->global || $this->sticky;
		$index    = $this->lastIndex; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		$index    = is_int( $index ) ? $index : Js::toInteger( Js::toNumber( $index ) );
		$offset   = 0;
		if ( $stateful && $index > 0 ) {
			$offset = $this->offset( $subject, $index );
			if ( null === $offset ) {
				$this->lastIndex = 0; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
				return null;
			}
		}
		$match = $this->matchAt( $subject, $offset, $this->sticky );
		if ( $stateful ) {
			$this->lastIndex = null === $match ? 0 : $this->position( $subject, $match[1] ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		}
		return $match;
	}

	/** The byte offset of a UTF-16 position, or null past the end. With the u flag, one inside a pair is the pair's start. */
	private function offset( string $subject, int|float $index ): ?int {
		if ( null !== self::$place && self::$place[2] === $index && self::$place[1] === $this->unicode && self::$place[0] === $subject ) {
			return self::$place[3];
		}
		if ( $this->unicode ) {
			$bytes = Js::byte_offset( $subject, $index );
			if ( null === $bytes || $this->sticky || ! $this->one_pair() || ( $subject[ $bytes ] ?? '' ) < "\xF0" ) {
				return $bytes;
			}
			return Js::length( substr( $subject, 0, $bytes ) ) < $index ? $bytes + 4 : $bytes;
		}
		return $index > mb_strlen( $subject, 'UTF-8' ) ? null : strlen( mb_substr( $subject, 0, (int) $index, 'UTF-8' ) );
	}

	/** Whether the pattern is one character outside the BMP. Node looks for that as plain text, so from inside a pair it finds the next one. */
	private function one_pair(): bool {
		return ! $this->ignore_case && 1 === preg_match( '/^(?:[\x{10000}-\x{10FFFF}]|\\\\u\{0*(?:10|[1-9a-f])[0-9a-f]{4}\}|\\\\ud[89ab][0-9a-f]{2}\\\\ud[c-f][0-9a-f]{2})$/Diu', $this->original );
	}

	public function hasNamedGroups(): bool {
		return $this->has_named_capture;
	}

	/**
	 * SpacePress match at or after byte offset $offset.
	 *
	 * @return ?array{int, int, list<?string>, array<string, ?string>} [start, end, groups, named groups]
	 */
	public function matchAt( string $s, int $offset, bool $anchored = false ): ?array {
		if ( ! $this->folds ) {
			return $this->run( $s, $offset, $anchored );
		}
		[$text, $here, $there] = self::folded( $s );
		$found                 = $this->run( $text, self::same_place( $offset, $here, $there ), $anchored, true );
		if ( null === $found ) {
			return null;
		}
		$place = static fn ( int $byte ): int => self::same_place( $byte, $there, $here );
		$part  = static fn ( ?array $at ): ?string => null === $at ? null : substr( $s, $place( $at[1] ), $place( $at[1] + strlen( $at[0] ) ) - $place( $at[1] ) );
		return array( $place( $found[0] ), $place( $found[1] ), array_map( $part, $found[2] ), array_map( $part, $found[3] ) );
	}

	/** The match in the text PCRE gets. With `$places`, a group is its text and byte. */
	private function run( string $s, int $offset, bool $anchored, bool $places = false ): ?array {
		$r = preg_match( $anchored ? $this->anchoredPattern : $this->pattern, $s, $m, PREG_OFFSET_CAPTURE | PREG_UNMATCHED_AS_NULL, $offset ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		if ( false === $r ) {
			throw new JsError( 'RegExp execution failed: ' . preg_last_error_msg() );
		}
		if ( 0 === $r ) {
			return null;
		}
		$groups = array();
		$named  = array();
		foreach ( $m as $k => $at ) {
			$text = ! $places ? $at[0] : ( null === $at[0] ? null : $at );
			if ( is_int( $k ) && $k > 0 ) {
				$groups[] = $text;
			} elseif ( is_string( $k ) ) {
				$named[ $k ] = $text;
			}
		}
		// PCRE omits trailing unset groups; JS reports them as undefined.
		for ( $i = count( $groups ); $i < $this->groupCount; $i++ ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			$groups[] = null;
		}

		return array( $m[0][1], $m[0][1] + strlen( $m[0][0] ), $groups, $named );
	}

	/**
	 * All matches left to right. An empty match advances one character of subject(): one UTF-16
	 * unit, or one code point with the u flag.
	 *
	 * @return list<array{int, int, list<?string>, array<string, ?string>}>
	 */
	public function matchAll( string $subject ): array {
		return iterator_to_array( $this->matches( $subject ), false );
	}

	/** matchAll() one match at a time, from a UTF-16 position. */
	public function matches( string $subject, int|float $index = 0 ): \Generator {
		$offset = $index > 0 ? $this->offset( $subject, $index ) : 0;
		$size   = strlen( $subject );
		while ( null !== $offset && $offset <= $size ) {
			$m = $this->matchAt( $subject, $offset, $this->sticky );
			if ( null === $m ) {
				break;
			}
			yield $m;
			$offset = $m[1] === $m[0] ? $m[1] + Js::charLenAt( $subject, $m[1] ) : $m[1];
		}
	}

	private function check_capture_contract( string $source ): void {
		$stack    = array();
		$captures = 0;
		$in_class = false;
		for ( $i = 0, $length = strlen( $source ); $i < $length; $i++ ) {
			$c = $source[ $i ];
			if ( '\\' === $c ) {
				$kind = $source[ ++$i ] ?? '';
				if ( $this->unicode && in_array( $kind, array( 'u', 'p', 'P' ), true ) && ( $source[ $i + 1 ] ?? '' ) === '{' ) {
					$end = strpos( $source, '}', $i + 2 );
					if ( false !== $end ) {
						$i = $end; }
				}
				continue;
			}
			if ( '[' === $c ) {
				$in_class = true;
				continue; }
			if ( ']' === $c ) {
				$in_class = false;
				continue; }
			if ( $in_class ) {
				continue; }
			$quantifier = in_array( $c, array( '*', '+', '?' ), true );
			if ( '{' === $c && preg_match( '/\G[0-9]+(?:,[0-9]*)?\}/A', $source, $bound, 0, $i + 1 ) ) {
				$i         += strlen( $bound[0] );
				$quantifier = true;
			}
			$next = $source[ $i + 1 ] ?? '';
			if ( $quantifier && ( in_array( $next, array( '*', '+', '{' ), true )
				|| '?' === $next && in_array( $source[ $i + 2 ] ?? '', array( '*', '+', '?', '{' ), true ) ) ) {
				throw new JsError( 'This RegExp quantifier sequence is not supported', 'SyntaxError' );
			}
			if ( '(' === $c ) {
				$tail    = substr( $source, $i + 1 );
				$special = str_starts_with( $tail, '?' );
				$named   = str_starts_with( $tail, '?<' ) && ! str_starts_with( $tail, '?<=' ) && ! str_starts_with( $tail, '?<!' );
				if ( str_starts_with( $tail, '*' ) || $special && ! $named && ! preg_match( '/^\?(?::|=|!|<=|<!)/', $tail ) ) {
					throw new JsError( 'This regex group syntax is not supported', 'SyntaxError' );
				}
				if ( $named ) {
					if ( preg_match( '/^\?<([A-Za-z_$][\w$]*)>/', $tail, $group ) && str_contains( $group[1], '$' ) ) {
						throw new JsError( "Group name '{$group[1]}' is not supported", 'SyntaxError' );
					}
					$this->has_named_capture = true;
				}
				$stack[] = array( $captures, $i );
				if ( ! $special || $named ) {
					++$captures; }
			} elseif ( ')' === $c && array() !== $stack ) {
				[$before, $start] = array_pop( $stack );
				if ( $captures > $before && in_array( substr( $source, $start + 1, 3 ), array( '?<=', '?<!' ), true ) ) {
					throw new JsError( 'Capturing lookbehind is not supported', 'SyntaxError' );
				}
				$body = substr( $source, $start + 1, $i - $start - 1 );
				// JavaScript clears the captures inside a group each time it repeats, and PCRE keeps them. A group that is
				// the only capture itself is set anew each time in both, unless the expression refers back to it.
				$itself = $captures === $before + 1 && ( ! str_starts_with( $body, '?' ) || str_starts_with( $body, '?<' ) )
					&& 1 !== preg_match( '/\\\\[1-9k]/', $source ) && $this->consuming_group_body( $body );
				if ( $captures > $before && ! $itself && in_array( $source[ $i + 1 ] ?? '', array( '*', '+', '{' ), true ) ) {
					throw new JsError( 'Repeated regex groups containing captures are not supported', 'SyntaxError' );
				}
				if ( $captures > $before && ( $source[ $i + 1 ] ?? '' ) === '?' ) {
					$body = substr( $source, $start + 1, $i - $start - 1 );
					if ( ! $this->consuming_group_body( $body ) ) {
						throw new JsError( 'Optional regex groups containing captures must have a nonempty body', 'SyntaxError' );
					}
				}
				if ( $captures === $before && in_array( $source[ $i + 1 ] ?? '', array( '*', '+', '?', '{' ), true ) ) {
					$body = substr( $source, $start + 1, $i - $start - 1 );
					if ( ! $this->consuming_group_body( $body ) && ! ( in_array( $source[ $i + 1 ], array( '*', '?' ), true ) && self::empty_last( $body ) ) ) {
						throw new JsError( 'Quantified regex groups must have a provably nonempty body', 'SyntaxError' );
					}
				}
			}
		}
		$this->groupCount = $captures; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
	}

	/** Whether a group tries to match nothing only after everything longer (`empty_last` in src/builtins.rs). */
	private static function empty_last( string $body ): bool {
		$bare = (string) preg_replace( '/\\\\.|\[(?:\\\\.|[^\]])*\]/s', ' ', str_starts_with( $body, '?:' ) ? substr( $body, 2 ) : $body );
		return ! str_contains( $bare, '|' ) && 1 !== preg_match( '/[*+?}]\?/', $bare );
	}

	/** Whether every match of a group's text takes a character (`consuming_group_body` in src/builtins.rs). */
	private function consuming_group_body( string $body ): bool {
		if ( str_starts_with( $body, '?<' ) ) {
			$body = substr( $body, strpos( $body, '>' ) + 1 );
		} elseif ( str_starts_with( $body, '?:' ) ) {
			$body = substr( $body, 2 );
		}
		$kept     = '';
		$in_class = false;
		$groups   = array();
		$looking  = 0;
		for ( $i = 0, $length = strlen( $body ); $i < $length; $i++ ) {
			$part   = $body[ $i ];
			$closes = false;
			if ( '\\' === $part ) {
				$next = $body[ ++$i ] ?? '';
				if ( '' === $next || ! $in_class && ( 'k' === $next || $next >= '1' && $next <= '9' ) ) {
					return false; }
				$part = ! $in_class && ( 'b' === $next || 'B' === $next ) ? '' : $part . $next;
			} elseif ( '[' === $part ) {
				$in_class = true;
			} elseif ( ']' === $part ) {
				$in_class = false;
			} elseif ( '(' === $part && ! $in_class ) {
				$looks    = 1 === preg_match( '/\G\?(?:=|!|<=|<!)/', $body, $found, 0, $i + 1 );
				$groups[] = $looks;
				$looking += (int) $looks;
			} elseif ( ')' === $part && ! $in_class ) {
				$closes = array_pop( $groups ) ?? false;
			}
			if ( 0 === $looking ) {
				$kept .= $part; }
			if ( $closes && 0 === --$looking ) {
				$kept .= '(?:)'; }
		}
		$probe      = clone $this;
		$probe->src = $kept;
		$probe->pos = 0;
		set_error_handler( static fn () => true );
		try {
			return 0 === preg_match( '/' . $probe->translate() . '/u', '' );
		} finally {
			restore_error_handler();
		}
	}


	private function translate(): string {
		$out = '';
		$len = strlen( $this->src );
		while ( $this->pos < $len ) {
			$c    = $this->src[ $this->pos++ ];
			$out .= match ( $c ) {
				'\\' => $this->capital( $this->escape( false ) ),
				'(' => $this->group_open(),
				'[' => $this->char_class(),
				'.' => $this->dotAll ? '(?s:.)' : '[^' . self::LINE_TERMINATORS . ']', // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
				'^' => $this->multiline ? '(?<![^' . self::LINE_TERMINATORS . '])' : '^',
				'$' => $this->multiline ? '(?![^' . self::LINE_TERMINATORS . '])' : '\z',
				'/' => '\/',
				'{' => $this->quantifier_open(),
				'}' => $this->unicode ? throw new JsError( 'Unmatched regular expression brace', 'SyntaxError' ) : '\\}',
				']' => $this->unicode ? throw new JsError( 'Unmatched regular expression bracket', 'SyntaxError' ) : '\\]',
				default => $this->folds ? $this->literal( $c ) : $c,
			};
		}

		return $out;
	}

	/** A bracket, with the name of a group as it is written. */
	private function group_open(): string {
		$name       = 1 === preg_match( '/\G\?<[^=!>][^>]*>/A', $this->src, $match, 0, $this->pos ) ? $match[0] : '';
		$this->pos += strlen( $name );
		return '(' . $name;
	}

	private function literal( string $c ): string {
		if ( ord( $c ) >= 0x80 ) {
			$length     = Js::charLenAt( $this->src, $this->pos - 1 );
			$c          = substr( $this->src, $this->pos - 1, $length );
			$this->pos += $length - 1;
		}
		return self::capitals( $c );
	}

	/** One translated character as `i` compares it. Anything longer, such as `\w`, has both cases already. */
	private function capital( string $part ): string {
		if ( ! $this->folds ) {
			return $part;
		}
		if ( 1 === preg_match( '/^\\\\x\{([0-9A-Fa-f]+)\}$/D', $part, $m ) ) {
			return sprintf( '\x{%x}', mb_ord( self::capitals( mb_chr( (int) hexdec( $m[1] ), 'UTF-8' ) ), 'UTF-8' ) );
		}
		return 1 === mb_strlen( $part, 'UTF-8' ) ? self::capitals( $part ) : $part;
	}

	private function quantifier_open(): string {
		if ( preg_match( '/\\G[0-9]+(?:,[0-9]*)?\\}/A', $this->src, $match, 0, $this->pos ) ) {
			$this->pos += strlen( $match[0] );
			return '{' . $match[0];
		}
		if ( $this->unicode ) {
			throw new JsError( 'Invalid regular expression quantifier', 'SyntaxError' );
		}
		return '\\{';
	}

	/** Escape sequence after a backslash. Inside a class, returns a class-body fragment. */
	private function escape( bool $in_class ): string {
		if ( $this->pos >= strlen( $this->src ) ) {
			throw new JsError( 'Trailing regular expression escape', 'SyntaxError' ); }
		$c = $this->src[ $this->pos++ ];

		switch ( $c ) {
			case 'd':
				return $in_class ? '0-9' : '[0-9]';
			case 'D':
				return $in_class ? "\0D" : '[^0-9]';
			case 'w':
				return $in_class ? self::WORD : '[' . self::WORD . ']';
			case 'W':
				return $in_class ? "\0W" : '[^' . self::WORD . ']';
			case 's':
				return $in_class ? Js::WS : '[' . Js::WS . ']';
			case 'S':
				return $in_class ? "\0S" : '[^' . Js::WS . ']';
			case 'b':
				return $in_class ? '\x{8}' : '(?:(?<=[' . self::WORD . '])(?![' . self::WORD . '])|(?<![' . self::WORD . '])(?=[' . self::WORD . ']))';
			case 'B':
				if ( $this->unicode && $in_class ) {
					throw new JsError( 'Invalid Unicode class escape', 'SyntaxError' ); }
				return $in_class ? 'B' : '(?:(?<=[' . self::WORD . '])(?=[' . self::WORD . '])|(?<![' . self::WORD . '])(?![' . self::WORD . ']))';
			case 'n':
			case 'r':
			case 't':
			case 'f':
				return '\\' . $c;
			case 'v':
				return '\x{b}';
			case 'c':
				$l = $this->src[ $this->pos ] ?? '';
				if ( preg_match( '/^[A-Za-z]$/D', $l ) || ( ! $this->unicode && $in_class && ( '_' === $l || preg_match( '/^[0-9]$/D', $l ) ) ) ) {
					++$this->pos;

					return sprintf( '\x{%x}', ord( $l ) % 32 );
				}

				throw new JsError( 'Unsupported regular expression control escape', 'SyntaxError' );
			case 'x':
				if ( preg_match( '/\G[0-9A-Fa-f]{2}/A', $this->src, $m, 0, $this->pos ) ) {
					$this->pos += 2;

					return '\x{' . $m[0] . '}';
				}

				if ( $this->unicode ) {
					throw new JsError( 'Invalid Unicode hex escape', 'SyntaxError' ); }
				return 'x';
			case 'u':
				return $this->unicode_escape( $in_class );
			case 'k':
				if ( ! $this->unicode && ! $this->has_named_capture ) {
					return 'k'; }
				if ( $in_class ) {
					throw new JsError( 'Invalid class escape \k', 'SyntaxError' ); }
				if ( preg_match( '/\G<([^>]+)>/A', $this->src, $m, 0, $this->pos ) ) {
					$this->pos += strlen( $m[0] );

					return "(?:\\k<{$m[1]}>|(?(<{$m[1]}>)(?!)))";
				}

				throw new JsError( 'Invalid named reference', 'SyntaxError' );
			case 'p':
			case 'P':
				if ( $this->unicode ) {
					return $this->unicode_property_escape( $c );
				}
				return $c;
		}
		if ( '0' === $c && ! ctype_digit( $this->src[ $this->pos ] ?? '' ) ) {
			return '\x{0}';
		}
		if ( ctype_digit( $c ) ) {
			preg_match( '/\G\d*/A', $this->src, $m, 0, $this->pos );
			$n = (int) ( $c . $m[0] );
			if ( '0' !== $c && ! $in_class && $n <= $this->groupCount ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
				$this->pos += strlen( $m[0] );

				return "(?:\\g{{$n}}|(?({$n})(?!)))";
			}
			if ( $this->unicode ) {
				throw new JsError( "Invalid escape '\\$c'", 'SyntaxError' );
			}
			if ( $c >= '8' ) {
				return $c; // legacy identity escape
			}
			// Legacy octal escape: up to three octal digits, value <= 0377.
			preg_match( '/\G[0-7]{0,2}/A', $this->src, $o, 0, $this->pos );
			$oct = $c . $o[0];
			if ( octdec( $oct ) > 0377 ) {
				$oct = substr( $oct, 0, 2 );
			}
			$this->pos += strlen( $oct ) - 1;

			return sprintf( '\x{%x}', octdec( $oct ) );
		}
		if ( ctype_alnum( $c ) ) {
			if ( $this->unicode ) {
				throw new JsError( "Invalid escape '\\$c'", 'SyntaxError' );
			}

			return $c; // legacy identity escape
		}

		if ( $this->unicode && ! str_contains( '^$\\.*+?()[]{}|/', $c ) && ! ( $in_class && '-' === $c ) ) {
			throw new JsError( 'Invalid Unicode identity escape', 'SyntaxError' );
		}

		// Punctuation (and any UTF-8 lead byte): keep it literal.
		if ( ord( $c ) >= 0x80 ) {
			--$this->pos;
			$len        = Js::charLenAt( $this->src, $this->pos );
			$ch         = substr( $this->src, $this->pos, $len );
			$this->pos += $len;

			return $ch;
		}

		return '\\' . $c;
	}

	/**
	 * Translate a JS Unicode property escape (\p{...} / \P{...}) to PCRE2 syntax.
	 * Validates ECMA-262 General_Category, Script, Script_Extensions, and Binary
	 * property names so PCRE2-only shorthands (like Xan, L&, or bare scripts) are
	 * rejected with SyntaxError just like V8/Node.
	 */
	private function unicode_property_escape( string $kind ): string {
		if ( ! preg_match( '/\G\{([^}]+)\}/A', $this->src, $m, 0, $this->pos ) ) {
			throw new JsError( 'Invalid Unicode property escape', 'SyntaxError' );
		}
		$this->pos += strlen( $m[0] );
		$spec       = $m[1];
		if ( '' === $spec || ! preg_match( '/^[A-Za-z0-9_=]+$/D', $spec ) ) {
			throw new JsError( "Invalid Unicode property name '$spec'", 'SyntaxError' );
		}

		static $gc_map = array(
			'C'                     => 'C',
			'Other'                 => 'C',
			'Cc'                    => 'Cc',
			'Control'               => 'Cc',
			'cntrl'                 => 'Cc',
			'Cf'                    => 'Cf',
			'Format'                => 'Cf',
			'Cn'                    => 'Cn',
			'Unassigned'            => 'Cn',
			'Co'                    => 'Co',
			'Private_Use'           => 'Co',
			'Cs'                    => 'Cs',
			'Surrogate'             => 'Cs',
			'L'                     => 'L',
			'Letter'                => 'L',
			'LC'                    => 'LC',
			'Cased_Letter'          => 'LC',
			'Ll'                    => 'Ll',
			'Lowercase_Letter'      => 'Ll',
			'Lm'                    => 'Lm',
			'Modifier_Letter'       => 'Lm',
			'Lo'                    => 'Lo',
			'Other_Letter'          => 'Lo',
			'Lt'                    => 'Lt',
			'Titlecase_Letter'      => 'Lt',
			'Lu'                    => 'Lu',
			'Uppercase_Letter'      => 'Lu',
			'M'                     => 'M',
			'Mark'                  => 'M',
			'Combining_Mark'        => 'M',
			'Mc'                    => 'Mc',
			'Spacing_Mark'          => 'Mc',
			'Me'                    => 'Me',
			'Enclosing_Mark'        => 'Me',
			'Mn'                    => 'Mn',
			'Nonspacing_Mark'       => 'Mn',
			'N'                     => 'N',
			'Number'                => 'N',
			'Nd'                    => 'Nd',
			'Decimal_Number'        => 'Nd',
			'digit'                 => 'Nd',
			'Nl'                    => 'Nl',
			'Letter_Number'         => 'Nl',
			'No'                    => 'No',
			'Other_Number'          => 'No',
			'P'                     => 'P',
			'Punctuation'           => 'P',
			'punct'                 => 'P',
			'Pc'                    => 'Pc',
			'Connector_Punctuation' => 'Pc',
			'Pd'                    => 'Pd',
			'Dash_Punctuation'      => 'Pd',
			'Pe'                    => 'Pe',
			'Close_Punctuation'     => 'Pe',
			'Pf'                    => 'Pf',
			'Final_Punctuation'     => 'Pf',
			'Pi'                    => 'Pi',
			'Initial_Punctuation'   => 'Pi',
			'Po'                    => 'Po',
			'Other_Punctuation'     => 'Po',
			'Ps'                    => 'Ps',
			'Open_Punctuation'      => 'Ps',
			'S'                     => 'S',
			'Symbol'                => 'S',
			'Sc'                    => 'Sc',
			'Currency_Symbol'       => 'Sc',
			'Sk'                    => 'Sk',
			'Modifier_Symbol'       => 'Sk',
			'Sm'                    => 'Sm',
			'Math_Symbol'           => 'Sm',
			'So'                    => 'So',
			'Other_Symbol'          => 'So',
			'Z'                     => 'Z',
			'Separator'             => 'Z',
			'Zl'                    => 'Zl',
			'Line_Separator'        => 'Zl',
			'Zp'                    => 'Zp',
			'Paragraph_Separator'   => 'Zp',
			'Zs'                    => 'Zs',
			'Space_Separator'       => 'Zs',
		);

		static $binary_props = array(
			'ASCII'                        => true,
			'ASCII_Hex_Digit'              => true,
			'AHex'                         => true,
			'Alphabetic'                   => true,
			'Alpha'                        => true,
			'Any'                          => true,
			'Bidi_Control'                 => true,
			'Bidi_C'                       => true,
			'Bidi_Mirrored'                => true,
			'Bidi_M'                       => true,
			'Case_Ignorable'               => true,
			'CI'                           => true,
			'Cased'                        => true,
			'Changes_When_Casefolded'      => true,
			'CWCF'                         => true,
			'Changes_When_Casemapped'      => true,
			'CWCM'                         => true,
			'Changes_When_Lowercased'      => true,
			'CWL'                          => true,
			'Changes_When_Titlecased'      => true,
			'CWT'                          => true,
			'Changes_When_Uppercased'      => true,
			'CWU'                          => true,
			'Dash'                         => true,
			'Default_Ignorable_Code_Point' => true,
			'DI'                           => true,
			'Deprecated'                   => true,
			'Dep'                          => true,
			'Diacritic'                    => true,
			'Dia'                          => true,
			'Emoji'                        => true,
			'Emoji_Component'              => true,
			'EComp'                        => true,
			'Emoji_Modifier'               => true,
			'EMod'                         => true,
			'Emoji_Modifier_Base'          => true,
			'EBase'                        => true,
			'Emoji_Presentation'           => true,
			'EPres'                        => true,
			'Extended_Pictographic'        => true,
			'ExtPict'                      => true,
			'Extender'                     => true,
			'Ext'                          => true,
			'Grapheme_Base'                => true,
			'Gr_Base'                      => true,
			'Grapheme_Extend'              => true,
			'Gr_Ext'                       => true,
			'Hex_Digit'                    => true,
			'Hex'                          => true,
			'IDS_Binary_Operator'          => true,
			'IDSB'                         => true,
			'IDS_Trinary_Operator'         => true,
			'IDST'                         => true,
			'ID_Continue'                  => true,
			'IDC'                          => true,
			'ID_Start'                     => true,
			'IDS'                          => true,
			'Ideographic'                  => true,
			'Ideo'                         => true,
			'Join_Control'                 => true,
			'Join_C'                       => true,
			'Logical_Order_Exception'      => true,
			'LOE'                          => true,
			'Lowercase'                    => true,
			'Lower'                        => true,
			'Math'                         => true,
			'Noncharacter_Code_Point'      => true,
			'NChar'                        => true,
			'Pattern_Syntax'               => true,
			'Pat_Syn'                      => true,
			'Pattern_White_Space'          => true,
			'Pat_WS'                       => true,
			'Quotation_Mark'               => true,
			'QMark'                        => true,
			'Radical'                      => true,
			'Regional_Indicator'           => true,
			'RI'                           => true,
			'Sentence_Terminal'            => true,
			'STerm'                        => true,
			'Soft_Dotted'                  => true,
			'SD'                           => true,
			'Terminal_Punctuation'         => true,
			'Term'                         => true,
			'Unified_Ideograph'            => true,
			'UIdeo'                        => true,
			'Uppercase'                    => true,
			'Upper'                        => true,
			'Variation_Selector'           => true,
			'VS'                           => true,
			'White_Space'                  => true,
			'space'                        => true,
			'XID_Continue'                 => true,
			'XIDC'                         => true,
			'XID_Start'                    => true,
			'XIDS'                         => true,
		);

		if ( str_contains( $spec, '=' ) ) {
			[$prop, $val] = explode( '=', $spec, 2 );
			if ( 'General_Category' === $prop || 'gc' === $prop ) {
				if ( ! isset( $gc_map[ $val ] ) ) {
					throw new JsError( "Invalid Unicode property name '$spec'", 'SyntaxError' );
				}
				$spec = $gc_map[ $val ];
			} elseif ( 'Script' === $prop || 'sc' === $prop ) {
				if ( '' === $val || ! preg_match( '/^(?:SignWriting|[A-Z][a-z]+(?:_[A-Z][a-z]*)*)$/D', $val ) ) {
					throw new JsError( "Invalid Unicode property name '$spec'", 'SyntaxError' );
				}
				$spec = 'sc=' . $val;
			} elseif ( 'Script_Extensions' === $prop || 'scx' === $prop ) {
				if ( '' === $val || ! preg_match( '/^(?:SignWriting|[A-Z][a-z]+(?:_[A-Z][a-z]*)*)$/D', $val ) ) {
					throw new JsError( "Invalid Unicode property name '$spec'", 'SyntaxError' );
				}
				$spec = 'scx=' . $val;
			} else {
				throw new JsError( "Invalid Unicode property name '$spec'", 'SyntaxError' );
			}
		} elseif ( 'Assigned' === $spec ) {
			$kind = 'p' === $kind ? 'P' : 'p';
			$spec = 'Cn';
		} elseif ( isset( $gc_map[ $spec ] ) ) {
			$spec = $gc_map[ $spec ];
		} elseif ( 'Changes_When_NFKC_Casefolded' === $spec || 'CWKCF' === $spec ) {
			throw new JsError( "Unicode property '$spec' is not supported by PCRE2", 'RangeError' );
		} elseif ( ! isset( $binary_props[ $spec ] ) ) {
			throw new JsError( "Invalid Unicode property name '$spec'", 'SyntaxError' );
		}

		if ( $this->ignore_case ) {
			throw new JsError( "Unicode property escape '\\{$kind}{{$spec}}' with the i flag is not supported by PCRE2", 'RangeError' );
		}

		return '\\' . $kind . '{' . $spec . '}';
	}

	private function unicode_escape( bool $in_class ): string {
		if ( $this->unicode && preg_match( '/\G\{([0-9A-Fa-f]+)\}/A', $this->src, $m, 0, $this->pos ) ) {
			$this->pos += strlen( $m[0] );
			$cp         = hexdec( $m[1] );
			if ( $cp >= 0xD800 && $cp <= 0xDFFF ) {
				if ( $in_class ) {
					throw new JsError( 'Lone surrogate escapes in regex character classes are not supported', 'SyntaxError' ); }
				return '(?!)';
			}

			return '\x{' . $m[1] . '}';
		}
		if ( ! preg_match( '/\G[0-9A-Fa-f]{4}/A', $this->src, $m, 0, $this->pos ) ) {
			if ( $this->unicode ) {
				throw new JsError( 'Invalid Unicode escape', 'SyntaxError' ); }
			return 'u';
		}
		$this->pos += 4;
		$cp         = hexdec( $m[0] );
		if ( ! $this->unicode && $cp >= 0xD800 && $cp <= 0xDFFF ) {
			return sprintf( '\x{%x}', self::HALF + $cp );
		}
		if ( $cp >= 0xD800 && $cp <= 0xDBFF && preg_match( '/\G\\\\u([dD][c-fC-F][0-9A-Fa-f]{2})/A', $this->src, $lo, 0, $this->pos ) ) {
			$this->pos += 6;
			$cp         = 0x10000 + ( ( $cp - 0xD800 ) << 10 ) + ( hexdec( $lo[1] ) - 0xDC00 );
		} elseif ( $cp >= 0xD800 && $cp <= 0xDFFF ) {
			if ( $in_class ) {
				throw new JsError( 'Lone surrogate escapes in regex character classes are not supported', 'SyntaxError' ); }
			return '(?!)'; // a lone surrogate can never occur in UTF-8 input
		}

		return sprintf( '\x{%x}', $cp );
	}

	/**
	 * A character class. Negated shorthands (\D \W \S) cannot nest in a PCRE
	 * class, so a class containing them becomes an alternation/lookahead.
	 */
	private function char_class(): string {
		$negated = ( $this->src[ $this->pos ] ?? '' ) === '^';
		if ( $negated ) {
			++$this->pos;
		}
		$body        = '';
		$complements = array();
		/** The member a following hyphen would start a range from, or null after a range. */
		$from    = null;
		$is_set  = false;
		$pending = false;
		$len     = strlen( $this->src );
		while ( $this->pos < $len && ']' !== $this->src[ $this->pos ] ) {
			$c      = $this->src[ $this->pos++ ];
			$member = $c;
			$set    = false;
			// Text here is UTF-8, which holds no half of a surrogate pair, so a range of them matches nothing.
			if ( '\\' === $c && $this->unicode && ! $pending
				&& preg_match( '/\Gu(?:\{(d[89a-f][0-9a-f]{2})\}|(d[89a-f][0-9a-f]{2}))-\\\\u(?:\{(d[89a-f][0-9a-f]{2})\}|(d[89a-f][0-9a-f]{2}))/Ai', $this->src, $half, 0, $this->pos )
				&& hexdec( $half[1] . $half[2] ) <= hexdec( ( $half[3] ?? '' ) . ( $half[4] ?? '' ) ) ) {
				$this->pos += strlen( $half[0] );
				$from       = null;
				continue;
			}
			if ( '\\' === $c ) {
				$next   = $this->src[ $this->pos ] ?? '';
				$set    = in_array( $next, array( 'd', 'D', 'w', 'W', 's', 'S' ), true )
					|| ( $this->unicode && ( 'p' === $next || 'P' === $next ) );
				$member = $this->escape( true );
			} elseif ( '-' === $c ) {
				$is_trailing = $this->pos >= $len || ']' === $this->src[ $this->pos ];
				if ( null !== $from && ! $is_trailing && ! $pending ) {
					if ( $is_set ) {
						throw new JsError( 'Character-class escapes adjacent to hyphens are not supported; escape literal hyphens', 'SyntaxError' );
					}
					$pending = true;
					continue;
				}
				$member = '\\-';
			} elseif ( '[' === $c || '/' === $c ) {
				$member = '\\' . $c;
			} elseif ( ord( $c ) >= 0x80 ) {
				--$this->pos;
				$char_len   = Js::charLenAt( $this->src, $this->pos );
				$member     = substr( $this->src, $this->pos, $char_len );
				$this->pos += $char_len;
			}
			if ( $pending ) {
				if ( $set ) {
					throw new JsError( 'Character-class escapes adjacent to hyphens are not supported; escape literal hyphens', 'SyntaxError' );
				}
				$body    = substr( $body, 0, -strlen( $from ) ) . $this->class_range( $from, $member );
				$body   .= $this->folds ? RegExpCase::of_range( $this->unit( $from ), $this->unit( $member ) ) : '';
				$from    = null;
				$pending = false;
				continue;
			}
			$from   = $member;
			$is_set = $set;
			if ( str_starts_with( $member, "\0" ) ) {
				$complements[] = array(
					'D' => '0-9',
					'W' => self::WORD,
					'S' => Js::WS,
				)[ $member[1] ];
				continue;
			}
			// A range that starts here replaces the member at the end, so its capital comes first.
			$body .= $set || ! $this->folds ? $member : $this->capital( $member ) . $member;
		}
		if ( $this->pos >= $len ) {
			throw new JsError( "Invalid regular expression: /{$this->src}/: Unterminated character class", 'SyntaxError' );
		}
		++$this->pos; // ']'

		if ( array() === $complements ) {
			if ( '' === $body ) {
				return $negated ? '(?s:.)' : '(?!)';
			}

			return '[' . ( $negated ? '^' : '' ) . $body . ']';
		}
		if ( ! $negated ) {
			$alts = '' === $body ? array() : array( '[' . $body . ']' );
			foreach ( $complements as $set ) {
				$alts[] = '[^' . $set . ']';
			}

			return '(?:' . implode( '|', $alts ) . ')';
		}
		$out = '' === $body ? '' : '(?![' . $body . '])';
		foreach ( $complements as $set ) {
			$out .= '(?=[' . $set . '])';
		}

		return '(?:' . $out . '(?s:.))';
	}

	/** `a-z` in a class. Without the u flag, one that spans the surrogates takes their stand-ins too. */
	private function class_range( string $from, string $to ): string {
		$first = $this->unit( $from );
		$last  = $this->unit( $to );
		if ( $this->unicode || $last < 0xD800 || $first > 0xDFFF ) {
			return "$from-$to";
		}
		if ( $first > $last ) {
			throw new JsError( "Invalid regular expression: /{$this->original}/: Range out of order in character class", 'SyntaxError' );
		}
		$out = '';
		foreach ( array( array( 0, 0xD7FF, 0 ), array( 0xD800, 0xDFFF, self::HALF ), array( 0xE000, 0xFFFF, 0 ) ) as [$low, $high, $shift] ) {
			$low  = max( $low, $first );
			$high = min( $high, $last );
			if ( $low <= $high ) {
				$out .= sprintf( '\x{%x}-\x{%x}', $low + $shift, $high + $shift );
			}
		}
		return $out;
	}

	/** The code of one translated class member. */
	private function unit( string $member ): int {
		if ( preg_match( '/^\\\\x\{([0-9A-Fa-f]+)\}$/D', $member, $m ) ) {
			$code = (int) hexdec( $m[1] );
		} elseif ( 2 === strlen( $member ) && '\\' === $member[0] ) {
			$code = array(
				'n' => 10,
				'r' => 13,
				't' => 9,
				'f' => 12,
			)[ $member[1] ] ?? ord( $member[1] );
		} else {
			$code = mb_ord( $member, 'UTF-8' );
		}
		return ! $this->unicode && $code >= self::HALF ? $code - self::HALF : $code;
	}
}
