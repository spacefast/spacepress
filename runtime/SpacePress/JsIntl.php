<?php

declare(strict_types=1);

namespace SpacePress;

/**
 * ECMAScript Internationalization API (`Intl`) backed by PHP's `ext-intl` (ICU).
 *
 * Implements `Intl.DateTimeFormat`, `Intl.NumberFormat`, `Intl.Collator`, and
 * `Intl.PluralRules`, plus the `toLocaleString` / `localeCompare` entry points.
 */
final class JsIntl {

	public readonly string $kind;
	public readonly string $locale;
	private string $icu_locale;
	/** @var array<string, mixed> */
	private array $resolved;
	private ?\IntlDateFormatter $date_formatter = null;
	private ?\NumberFormatter $number_formatter = null;
	private ?\Collator $collator                = null;
	private ?string $currency                   = null;
	private ?string $unit                       = null;
	private string $unit_display                = 'short';
	private string $sign_display                = 'auto';
	private string $notation                    = 'standard';
	private string $compact_display             = 'short';
	private string $plural_type                 = 'cardinal';
	private ?\Closure $bound_format             = null;
	private ?\Closure $bound_compare            = null;

	/** @param array<string, mixed> $resolved */
	private function __construct( string $kind, string $locale, string $icu_locale, array $resolved ) {
		$this->kind       = $kind;
		$this->locale     = $locale;
		$this->icu_locale = $icu_locale;
		$this->resolved   = $resolved;
	}

	private static function require_intl(): void {
		if ( ! extension_loaded( 'intl' ) ) {
			throw new JsError( 'Intl requires the PHP intl extension', 'RangeError' );
		}
	}

	/** Construct one of the supported `Intl.*` formatters. */
	public static function construct( string $kind, mixed $locales = JsUndefined::Value, mixed $options = JsUndefined::Value ): self {
		self::require_intl();
		return match ( $kind ) {
			'DateTimeFormat' => self::create_date_time_format( $locales, $options, 'default' ),
			'NumberFormat'   => self::create_number_format( $locales, $options ),
			'Collator'       => self::create_collator( $locales, $options ),
			'PluralRules'    => self::create_plural_rules( $locales, $options ),
			default          => throw new JsError( "Intl.$kind is not a constructor", 'TypeError' ),
		};
	}

	/** `Intl.<Kind>.supportedLocalesOf(locales, options?)`. */
	public static function supported_locales_of( string $kind, mixed $locales = JsUndefined::Value, mixed $options = JsUndefined::Value ): JsArray {
		self::require_intl();
		if ( ! in_array( $kind, array( 'DateTimeFormat', 'NumberFormat', 'Collator', 'PluralRules' ), true ) ) {
			throw new JsError( "Intl.$kind is not supported", 'TypeError' );
		}
		if ( JsUndefined::Value !== $options ) {
			$opts = self::read_options( $options );
			if ( array_key_exists( 'localeMatcher', $opts ) && ! in_array( $opts['localeMatcher'], array( 'lookup', 'best fit' ), true ) ) {
				throw new JsError( 'Invalid localeMatcher option', 'RangeError' );
			}
		}
		$tags = self::canonicalize_locale_list( $locales );
		$out  = array();
		foreach ( $tags as $tag ) {
			$out[] = $tag;
		}
		return new JsArray( $out );
	}

	/** `Date.prototype.toLocaleString` / `toLocaleDateString` / `toLocaleTimeString`. */
	public static function format_date_locale( int|float $milliseconds, mixed $locales, mixed $options, string $mode ): string {
		self::require_intl();
		$fmt = self::create_date_time_format( $locales, $options, $mode );
		return $fmt->format( $milliseconds );
	}

	/** `Number.prototype.toLocaleString` / `BigInt.prototype.toLocaleString`. */
	public static function format_number_locale( int|float|JsBigInt $value, mixed $locales, mixed $options ): string {
		self::require_intl();
		$fmt = self::create_number_format( $locales, $options );
		return $fmt->format( $value );
	}

	/** `String.prototype.localeCompare(that, locales?, options?)`. */
	public static function locale_compare( string $a, string $b, mixed $locales = JsUndefined::Value, mixed $options = JsUndefined::Value ): int {
		self::require_intl();
		$col = self::create_collator( $locales, $options );
		return $col->compare( $a, $b );
	}

	// ---------------------------------------------------------------- public JS methods

	public function format( mixed $value = JsUndefined::Value ): string {
		if ( 'DateTimeFormat' === $this->kind ) {
			return $this->format_date( $value );
		}
		if ( 'NumberFormat' === $this->kind ) {
			return $this->format_number( $value );
		}
		throw new JsError( 'format is not a function', 'TypeError' );
	}

	public function formatToParts( mixed $value = JsUndefined::Value ): JsArray { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- JS Intl API name.
		if ( 'DateTimeFormat' === $this->kind ) {
			$formatted = $this->format_date( $value );
			return new JsArray(
				array(
					new JsObject(
						array(
							'type'  => 'literal',
							'value' => $formatted,
						)
					),
				)
			);
		}
		if ( 'NumberFormat' === $this->kind ) {
			return $this->format_number_to_parts( $value );
		}
		throw new JsError( 'formatToParts is not a function', 'TypeError' );
	}

	public function compare( mixed $a = JsUndefined::Value, mixed $b = JsUndefined::Value ): int {
		if ( 'Collator' !== $this->kind || null === $this->collator ) {
			throw new JsError( 'compare is not a function', 'TypeError' );
		}
		$cmp = $this->collator->compare( Js::str( $a ), Js::str( $b ) );
		if ( false === $cmp ) {
			return 0;
		}
		return $cmp < 0 ? -1 : ( $cmp > 0 ? 1 : 0 );
	}

	public function select( mixed $value = JsUndefined::Value ): string {
		if ( 'PluralRules' !== $this->kind ) {
			throw new JsError( 'select is not a function', 'TypeError' );
		}
		$n = (float) Js::toNumber( $value );
		if ( ! is_finite( $n ) ) {
			return 'other';
		}
		$n       = abs( $n );
		$keyword = 'ordinal' === $this->plural_type ? 'selectordinal' : 'plural';
		$pattern = '{n, ' . $keyword . ', zero{zero} one{one} two{two} few{few} many{many} other{other}}';
		$result  = \MessageFormatter::formatMessage( $this->icu_locale, $pattern, array( 'n' => $n ) );
		if ( ! is_string( $result ) || ! in_array( $result, array( 'zero', 'one', 'two', 'few', 'many', 'other' ), true ) ) {
			return 'other';
		}
		return $result;
	}

	public function resolvedOptions(): JsObject { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- JS Intl API name.
		$copy = array();
		foreach ( $this->resolved as $k => $v ) {
			$copy[ $k ] = is_array( $v ) ? new JsArray( $v ) : $v;
		}
		return new JsObject( $copy );
	}

	/** Bound getter for `.format` / `.compare` property access (`dates.map(fmt.format)`). */
	public function get_property( string $key ): mixed {
		if ( 'format' === $key && ( 'DateTimeFormat' === $this->kind || 'NumberFormat' === $this->kind ) ) {
			return $this->bound_format ??= fn ( mixed $v = JsUndefined::Value ): string => $this->format( $v );
		}
		if ( 'compare' === $key && 'Collator' === $this->kind ) {
			return $this->bound_compare ??= fn ( mixed $a = JsUndefined::Value, mixed $b = JsUndefined::Value ): int => $this->compare( $a, $b );
		}
		return JsUndefined::Value;
	}

	/** Dynamic method dispatch helper. */
	public function call_method( string $name, array $args ): mixed {
		return match ( $name ) {
			'format'          => $this->format( $args[0] ?? JsUndefined::Value ),
			'formatToParts'   => $this->formatToParts( $args[0] ?? JsUndefined::Value ),
			'compare'         => $this->compare( $args[0] ?? JsUndefined::Value, $args[1] ?? JsUndefined::Value ),
			'select'          => $this->select( $args[0] ?? JsUndefined::Value ),
			'resolvedOptions' => $this->resolvedOptions(),
			default           => throw new JsError( $name . ' is not a function', 'TypeError' ),
		};
	}

	// ---------------------------------------------------------------- DateTimeFormat

	private static function create_date_time_format( mixed $locales, mixed $options, string $mode ): self {
		[$locale, $icu_locale] = self::resolve_locale( $locales );
		$opts                  = self::read_options( $options );

		$tz_name = isset( $opts['timeZone'] ) && JsUndefined::Value !== $opts['timeZone']
			? Js::str( $opts['timeZone'] )
			: date_default_timezone_get();
		try {
			$tz = new \DateTimeZone( $tz_name );
		} catch ( \Throwable ) {
			throw new JsError( "Invalid time zone specified: $tz_name", 'RangeError' );
		}

		$calendar  = isset( $opts['calendar'] ) && JsUndefined::Value !== $opts['calendar']
			? Js::str( $opts['calendar'] )
			: 'gregory';
		$numbering = isset( $opts['numberingSystem'] ) && JsUndefined::Value !== $opts['numberingSystem']
			? Js::str( $opts['numberingSystem'] )
			: 'latn';
		if ( 'latn' !== $numbering ) {
			$icu_locale = self::with_unicode_ext( $icu_locale, 'numbers', $numbering );
		}

		$date_style = isset( $opts['dateStyle'] ) && JsUndefined::Value !== $opts['dateStyle'] ? Js::str( $opts['dateStyle'] ) : null;
		$time_style = isset( $opts['timeStyle'] ) && JsUndefined::Value !== $opts['timeStyle'] ? Js::str( $opts['timeStyle'] ) : null;

		$component_keys = array( 'weekday', 'era', 'year', 'month', 'day', 'dayPeriod', 'hour', 'minute', 'second', 'fractionalSecondDigits', 'timeZoneName' );
		$has_components = false;
		foreach ( $component_keys as $ck ) {
			if ( isset( $opts[ $ck ] ) && JsUndefined::Value !== $opts[ $ck ] ) {
				$has_components = true;
				break;
			}
		}
		if ( ( null !== $date_style || null !== $time_style ) && $has_components ) {
			throw new JsError( 'Invalid option: dateStyle/timeStyle cannot be combined with component options', 'TypeError' );
		}

		$resolved = array(
			'locale'          => $locale,
			'calendar'        => $calendar,
			'numberingSystem' => $numbering,
			'timeZone'        => $tz->getName(),
		);

		if ( null !== $date_style || null !== $time_style ) {
			$date_const = self::date_time_style_const( $date_style );
			$time_const = self::date_time_style_const( $time_style );
			if ( null !== $date_style ) {
				$resolved['dateStyle'] = $date_style;
			}
			if ( null !== $time_style ) {
				$resolved['timeStyle'] = $time_style;
			}
			$formatter = new \IntlDateFormatter( $icu_locale, $date_const, $time_const, $tz, \IntlDateFormatter::GREGORIAN );
		} else {
			$skeleton = self::build_date_skeleton( $opts, $mode, $resolved );
			$pattern  = null;
			if ( class_exists( \IntlDatePatternGenerator::class ) ) {
				$gen     = new \IntlDatePatternGenerator( $icu_locale );
				$pattern = $gen->getBestPattern( $skeleton );
			}
			if ( ! is_string( $pattern ) || '' === $pattern ) {
				$pattern = $skeleton;
			}
			$formatter = new \IntlDateFormatter( $icu_locale, \IntlDateFormatter::NONE, \IntlDateFormatter::NONE, $tz, \IntlDateFormatter::GREGORIAN, $pattern );
		}

		$instance                 = new self( 'DateTimeFormat', $locale, $icu_locale, $resolved );
		$instance->date_formatter = $formatter;
		return $instance;
	}

	private static function date_time_style_const( ?string $style ): int {
		return match ( $style ) {
			null     => \IntlDateFormatter::NONE,
			'full'   => \IntlDateFormatter::FULL,
			'long'   => \IntlDateFormatter::LONG,
			'medium' => \IntlDateFormatter::MEDIUM,
			'short'  => \IntlDateFormatter::SHORT,
			default  => throw new JsError( "Value $style out of range for dateStyle/timeStyle", 'RangeError' ),
		};
	}

	/**
	 * @param array<string, mixed> $opts
	 * @param array<string, mixed> $resolved
	 */
	private static function build_date_skeleton( array $opts, string $mode, array &$resolved ): string {
		$skeleton = '';
		$str_opt  = static fn ( string $k ): ?string => isset( $opts[ $k ] ) && JsUndefined::Value !== $opts[ $k ] ? Js::str( $opts[ $k ] ) : null;

		$era = $str_opt( 'era' );
		if ( null !== $era ) {
			$skeleton .= match ( $era ) {
				'long'   => 'GGGG',
				'short'  => 'GGG',
				'narrow' => 'GGGGG',
				default  => throw new JsError( "Invalid era option: $era", 'RangeError' ),
			};
			$resolved['era'] = $era;
		}
		$weekday = $str_opt( 'weekday' );
		if ( null !== $weekday ) {
			$skeleton .= match ( $weekday ) {
				'long'   => 'EEEE',
				'short'  => 'EEE',
				'narrow' => 'EEEEE',
				default  => throw new JsError( "Invalid weekday option: $weekday", 'RangeError' ),
			};
			$resolved['weekday'] = $weekday;
		}
		$year = $str_opt( 'year' );
		if ( null !== $year ) {
			$skeleton .= match ( $year ) {
				'numeric' => 'y',
				'2-digit' => 'yy',
				default   => throw new JsError( "Invalid year option: $year", 'RangeError' ),
			};
			$resolved['year'] = $year;
		}
		$month = $str_opt( 'month' );
		if ( null !== $month ) {
			$skeleton .= match ( $month ) {
				'numeric' => 'M',
				'2-digit' => 'MM',
				'long'    => 'MMMM',
				'short'   => 'MMM',
				'narrow'  => 'MMMMM',
				default   => throw new JsError( "Invalid month option: $month", 'RangeError' ),
			};
			$resolved['month'] = $month;
		}
		$day = $str_opt( 'day' );
		if ( null !== $day ) {
			$skeleton .= match ( $day ) {
				'numeric' => 'd',
				'2-digit' => 'dd',
				default   => throw new JsError( "Invalid day option: $day", 'RangeError' ),
			};
			$resolved['day'] = $day;
		}

		$hour12     = isset( $opts['hour12'] ) && JsUndefined::Value !== $opts['hour12'] ? Js::truthy( $opts['hour12'] ) : null;
		$hour_cycle = $str_opt( 'hourCycle' );
		if ( null !== $hour_cycle && ! in_array( $hour_cycle, array( 'h11', 'h12', 'h23', 'h24' ), true ) ) {
			throw new JsError( "Invalid hourCycle option: $hour_cycle", 'RangeError' );
		}
		$hour_char = 'j';
		if ( true === $hour12 ) {
			$hour_char = 'h';
		} elseif ( false === $hour12 ) {
			$hour_char = 'H';
		} elseif ( null !== $hour_cycle ) {
			$hour_char = match ( $hour_cycle ) {
				'h11' => 'K',
				'h12' => 'h',
				'h23' => 'H',
				'h24' => 'k',
			};
		}

		$hour = $str_opt( 'hour' );
		if ( null !== $hour ) {
			$skeleton .= match ( $hour ) {
				'numeric' => $hour_char,
				'2-digit' => $hour_char . $hour_char,
				default   => throw new JsError( "Invalid hour option: $hour", 'RangeError' ),
			};
			$resolved['hour'] = $hour;
			if ( null !== $hour12 ) {
				$resolved['hour12'] = $hour12;
			}
			if ( null !== $hour_cycle ) {
				$resolved['hourCycle'] = $hour_cycle;
			}
		}
		$minute = $str_opt( 'minute' );
		if ( null !== $minute ) {
			$skeleton .= match ( $minute ) {
				'numeric' => 'm',
				'2-digit' => 'mm',
				default   => throw new JsError( "Invalid minute option: $minute", 'RangeError' ),
			};
			$resolved['minute'] = $minute;
		}
		$second = $str_opt( 'second' );
		if ( null !== $second ) {
			$skeleton .= match ( $second ) {
				'numeric' => 's',
				'2-digit' => 'ss',
				default   => throw new JsError( "Invalid second option: $second", 'RangeError' ),
			};
			$resolved['second'] = $second;
		}
		if ( isset( $opts['fractionalSecondDigits'] ) && JsUndefined::Value !== $opts['fractionalSecondDigits'] ) {
			$fd                                 = self::digit_opt( $opts['fractionalSecondDigits'], 1, 3, 'fractionalSecondDigits' );
			$resolved['fractionalSecondDigits'] = $fd;
			if ( null === $second ) {
				$skeleton .= 's';
			}
			$skeleton .= str_repeat( 'S', $fd );
		}
		$tz_opt = $str_opt( 'timeZoneName' );
		if ( null !== $tz_opt ) {
			$skeleton .= match ( $tz_opt ) {
				'short'        => 'z',
				'long'         => 'zzzz',
				'shortOffset'  => 'O',
				'longOffset'   => 'OOOO',
				'shortGeneric' => 'v',
				'longGeneric'  => 'vvvv',
				default        => throw new JsError( "Invalid timeZoneName option: $tz_opt", 'RangeError' ),
			};
			$resolved['timeZoneName'] = $tz_opt;
		}

		if ( '' === $skeleton ) {
			if ( 'time' === $mode ) {
				$skeleton           = $hour_char . 'ms';
				$resolved['hour']   = 'numeric';
				$resolved['minute'] = '2-digit';
				$resolved['second'] = '2-digit';
			} elseif ( 'all' === $mode ) {
				$skeleton           = 'yMd' . $hour_char . 'ms';
				$resolved['year']   = 'numeric';
				$resolved['month']  = 'numeric';
				$resolved['day']    = 'numeric';
				$resolved['hour']   = 'numeric';
				$resolved['minute'] = '2-digit';
				$resolved['second'] = '2-digit';
			} else {
				$skeleton          = 'yMd';
				$resolved['year']  = 'numeric';
				$resolved['month'] = 'numeric';
				$resolved['day']   = 'numeric';
			}
		}

		return $skeleton;
	}

	private function format_date( mixed $value ): string {
		if ( JsUndefined::Value === $value ) {
			$ms = Js::now();
		} elseif ( $value instanceof JsDate ) {
			$ms = $value->milliseconds;
		} else {
			$ms = JsDate::time_clip( (float) Js::toNumber( $value ) );
		}
		$clipped = JsDate::time_clip( (float) $ms );
		if ( is_float( $clipped ) ) {
			throw new JsError( 'Invalid time value', 'RangeError' );
		}
		$sec    = intdiv( $clipped, 1000 );
		$rem_ms = $clipped % 1000;
		if ( $rem_ms < 0 ) {
			--$sec;
			$rem_ms += 1000;
		}
		$dt = \DateTimeImmutable::createFromFormat( 'U.u', sprintf( '%d.%06d', $sec, $rem_ms * 1000 ) );
		if ( false === $dt ) {
			$dt = new \DateTimeImmutable( '@' . $sec );
		}
		$out = $this->date_formatter->format( $dt );
		if ( false === $out ) {
			throw new JsError( 'Failed to format date', 'RangeError' );
		}
		return $out;
	}

	// ---------------------------------------------------------------- NumberFormat

	private static function create_number_format( mixed $locales, mixed $options ): self {
		[$locale, $icu_locale] = self::resolve_locale( $locales );
		$opts                  = self::read_options( $options );

		$style = isset( $opts['style'] ) && JsUndefined::Value !== $opts['style'] ? Js::str( $opts['style'] ) : 'decimal';
		if ( ! in_array( $style, array( 'decimal', 'percent', 'currency', 'unit' ), true ) ) {
			throw new JsError( "Invalid style option: $style", 'RangeError' );
		}

		$numbering = isset( $opts['numberingSystem'] ) && JsUndefined::Value !== $opts['numberingSystem']
			? Js::str( $opts['numberingSystem'] )
			: 'latn';
		if ( 'latn' !== $numbering ) {
			$icu_locale = self::with_unicode_ext( $icu_locale, 'numbers', $numbering );
		}

		$currency         = null;
		$currency_display = 'symbol';
		$currency_sign    = 'standard';
		$unit             = null;
		$unit_display     = 'short';

		if ( 'currency' === $style ) {
			if ( ! isset( $opts['currency'] ) || JsUndefined::Value === $opts['currency'] ) {
				throw new JsError( 'Currency code is required with currency style', 'TypeError' );
			}
			$currency = strtoupper( Js::str( $opts['currency'] ) );
			if ( preg_match( '/^[A-Z]{3}$/D', $currency ) !== 1 ) {
				throw new JsError( "Invalid currency code: $currency", 'RangeError' );
			}
			if ( isset( $opts['currencyDisplay'] ) && JsUndefined::Value !== $opts['currencyDisplay'] ) {
				$currency_display = Js::str( $opts['currencyDisplay'] );
				if ( ! in_array( $currency_display, array( 'symbol', 'narrowSymbol', 'code', 'name' ), true ) ) {
					throw new JsError( "Invalid currencyDisplay option: $currency_display", 'RangeError' );
				}
			}
			if ( isset( $opts['currencySign'] ) && JsUndefined::Value !== $opts['currencySign'] ) {
				$currency_sign = Js::str( $opts['currencySign'] );
				if ( ! in_array( $currency_sign, array( 'standard', 'accounting' ), true ) ) {
					throw new JsError( "Invalid currencySign option: $currency_sign", 'RangeError' );
				}
			}
		} elseif ( 'unit' === $style ) {
			if ( ! isset( $opts['unit'] ) || JsUndefined::Value === $opts['unit'] ) {
				throw new JsError( 'Unit is required with unit style', 'TypeError' );
			}
			$unit = Js::str( $opts['unit'] );
			if ( isset( $opts['unitDisplay'] ) && JsUndefined::Value !== $opts['unitDisplay'] ) {
				$unit_display = Js::str( $opts['unitDisplay'] );
				if ( ! in_array( $unit_display, array( 'short', 'long', 'narrow' ), true ) ) {
					throw new JsError( "Invalid unitDisplay option: $unit_display", 'RangeError' );
				}
			}
		}

		$notation = isset( $opts['notation'] ) && JsUndefined::Value !== $opts['notation'] ? Js::str( $opts['notation'] ) : 'standard';
		if ( ! in_array( $notation, array( 'standard', 'scientific', 'engineering', 'compact' ), true ) ) {
			throw new JsError( "Invalid notation option: $notation", 'RangeError' );
		}
		$compact_display = isset( $opts['compactDisplay'] ) && JsUndefined::Value !== $opts['compactDisplay'] ? Js::str( $opts['compactDisplay'] ) : 'short';
		if ( ! in_array( $compact_display, array( 'short', 'long' ), true ) ) {
			throw new JsError( "Invalid compactDisplay option: $compact_display", 'RangeError' );
		}

		$sign_display = isset( $opts['signDisplay'] ) && JsUndefined::Value !== $opts['signDisplay'] ? Js::str( $opts['signDisplay'] ) : 'auto';
		if ( ! in_array( $sign_display, array( 'auto', 'always', 'never', 'exceptZero', 'negative' ), true ) ) {
			throw new JsError( "Invalid signDisplay option: $sign_display", 'RangeError' );
		}

		$nf_style = match ( true ) {
			'scientific' === $notation || 'engineering' === $notation => \NumberFormatter::SCIENTIFIC,
			'currency' === $style && 'accounting' === $currency_sign  => \NumberFormatter::CURRENCY_ACCOUNTING,
			'currency' === $style                                     => \NumberFormatter::CURRENCY,
			'percent' === $style                                      => \NumberFormatter::PERCENT,
			default                                                   => \NumberFormatter::DECIMAL,
		};

		$nf = new \NumberFormatter( $icu_locale, $nf_style );
		$nf->setAttribute( \NumberFormatter::ROUNDING_MODE, \NumberFormatter::ROUND_HALFUP );
		if ( 'currency' === $style && null !== $currency ) {
			$nf->setTextAttribute( \NumberFormatter::CURRENCY_CODE, $currency );
			if ( 'code' === $currency_display ) {
				$pat = $nf->getPattern();
				$nf->setPattern( str_replace( '¤', '¤¤', $pat ) );
			} elseif ( 'name' === $currency_display ) {
				$pat = $nf->getPattern();
				$nf->setPattern( str_replace( '¤', '¤¤¤', $pat ) );
			}
		}

		$use_grouping = true;
		if ( array_key_exists( 'useGrouping', $opts ) && JsUndefined::Value !== $opts['useGrouping'] ) {
			$ug = $opts['useGrouping'];
			if ( false === $ug || 'never' === $ug ) {
				$use_grouping = false;
				$nf->setAttribute( \NumberFormatter::GROUPING_USED, 0 );
			}
		}

		$min_int = 1;
		if ( isset( $opts['minimumIntegerDigits'] ) && JsUndefined::Value !== $opts['minimumIntegerDigits'] ) {
			$min_int = self::digit_opt( $opts['minimumIntegerDigits'], 1, 21, 'minimumIntegerDigits' );
			$nf->setAttribute( \NumberFormatter::MIN_INTEGER_DIGITS, $min_int );
		}

		$has_sig = ( isset( $opts['minimumSignificantDigits'] ) && JsUndefined::Value !== $opts['minimumSignificantDigits'] )
			|| ( isset( $opts['maximumSignificantDigits'] ) && JsUndefined::Value !== $opts['maximumSignificantDigits'] );

		$min_frac = null;
		$max_frac = null;
		$min_sig  = null;
		$max_sig  = null;

		if ( $has_sig ) {
			$min_sig = isset( $opts['minimumSignificantDigits'] ) && JsUndefined::Value !== $opts['minimumSignificantDigits']
				? self::digit_opt( $opts['minimumSignificantDigits'], 1, 21, 'minimumSignificantDigits' )
				: 1;
			$max_sig = isset( $opts['maximumSignificantDigits'] ) && JsUndefined::Value !== $opts['maximumSignificantDigits']
				? self::digit_opt( $opts['maximumSignificantDigits'], $min_sig, 21, 'maximumSignificantDigits' )
				: 21;
			$nf->setAttribute( \NumberFormatter::SIGNIFICANT_DIGITS_USED, 1 );
			$nf->setAttribute( \NumberFormatter::MIN_SIGNIFICANT_DIGITS, $min_sig );
			$nf->setAttribute( \NumberFormatter::MAX_SIGNIFICANT_DIGITS, $max_sig );
		} else {
			$has_min = isset( $opts['minimumFractionDigits'] ) && JsUndefined::Value !== $opts['minimumFractionDigits'];
			$has_max = isset( $opts['maximumFractionDigits'] ) && JsUndefined::Value !== $opts['maximumFractionDigits'];
			if ( $has_min ) {
				$min_frac = self::digit_opt( $opts['minimumFractionDigits'], 0, 20, 'minimumFractionDigits' );
			}
			if ( $has_max ) {
				$max_frac = self::digit_opt( $opts['maximumFractionDigits'], 0, 20, 'maximumFractionDigits' );
			}
			if ( null !== $min_frac && null !== $max_frac && $min_frac > $max_frac ) {
				throw new JsError( 'minimumFractionDigits cannot exceed maximumFractionDigits', 'RangeError' );
			}
			if ( null !== $min_frac ) {
				$nf->setAttribute( \NumberFormatter::MIN_FRACTION_DIGITS, $min_frac );
				if ( null === $max_frac && $min_frac > $nf->getAttribute( \NumberFormatter::MAX_FRACTION_DIGITS ) ) {
					$nf->setAttribute( \NumberFormatter::MAX_FRACTION_DIGITS, $min_frac );
				}
			}
			if ( null !== $max_frac ) {
				$nf->setAttribute( \NumberFormatter::MAX_FRACTION_DIGITS, $max_frac );
				if ( null === $min_frac && $max_frac < $nf->getAttribute( \NumberFormatter::MIN_FRACTION_DIGITS ) ) {
					$nf->setAttribute( \NumberFormatter::MIN_FRACTION_DIGITS, $max_frac );
				}
			}
			$min_frac = (int) $nf->getAttribute( \NumberFormatter::MIN_FRACTION_DIGITS );
			$max_frac = (int) $nf->getAttribute( \NumberFormatter::MAX_FRACTION_DIGITS );
		}

		$resolved = array(
			'locale'               => $locale,
			'numberingSystem'      => $numbering,
			'style'                => $style,
			'minimumIntegerDigits' => $min_int,
			'useGrouping'          => $use_grouping,
			'notation'             => $notation,
			'signDisplay'          => $sign_display,
		);
		if ( 'currency' === $style ) {
			$resolved['currency']        = $currency;
			$resolved['currencyDisplay'] = $currency_display;
			$resolved['currencySign']    = $currency_sign;
		}
		if ( 'unit' === $style ) {
			$resolved['unit']        = $unit;
			$resolved['unitDisplay'] = $unit_display;
		}
		if ( 'compact' === $notation ) {
			$resolved['compactDisplay'] = $compact_display;
		}
		if ( $has_sig ) {
			$resolved['minimumSignificantDigits'] = $min_sig;
			$resolved['maximumSignificantDigits'] = $max_sig;
		} else {
			$resolved['minimumFractionDigits'] = $min_frac;
			$resolved['maximumFractionDigits'] = $max_frac;
		}

		$instance                   = new self( 'NumberFormat', $locale, $icu_locale, $resolved );
		$instance->number_formatter = $nf;
		$instance->currency         = $currency;
		$instance->unit             = $unit;
		$instance->unit_display     = $unit_display;
		$instance->sign_display     = $sign_display;
		$instance->notation         = $notation;
		$instance->compact_display  = $compact_display;
		return $instance;
	}

	private function format_number( mixed $value ): string {
		$n = $value instanceof JsBigInt ? (float) (string) $value : (float) Js::toNumber( $value );
		if ( is_nan( $n ) ) {
			return 'NaN';
		}
		$is_neg = $n < 0.0 || ( 0.0 === $n && fdiv( 1.0, $n ) < 0.0 );
		$num    = 'never' === $this->sign_display ? abs( $n ) : $n;
		if ( 'negative' === $this->sign_display && 0.0 === $n ) {
			$num = 0.0;
		}

		if ( 'compact' === $this->notation && is_finite( $num ) ) {
			return $this->format_compact_number( $num, $is_neg );
		}

		if ( null !== $this->currency && 'currency' === ( $this->resolved['style'] ?? '' ) ) {
			$out = $this->number_formatter->formatCurrency( $num, $this->currency );
		} else {
			$out = $this->number_formatter->format( $num );
		}
		if ( false === $out ) {
			throw new JsError( 'Failed to format number', 'RangeError' );
		}
		if ( ( 'always' === $this->sign_display && ! $is_neg )
			|| ( 'exceptZero' === $this->sign_display && $n > 0.0 ) ) {
			$out = '+' . $out;
		}
		if ( null !== $this->unit ) {
			$out .= ( 'narrow' === $this->unit_display ? '' : ' ' ) . $this->unit;
		}
		return $out;
	}

	private function format_compact_number( float $num, bool $is_neg ): string {
		$abs    = abs( $num );
		$suffix = '';
		$scaled = $num;
		$long   = 'long' === $this->compact_display;
		if ( $abs >= 1e12 ) {
			$scaled = $num / 1e12;
			$suffix = $long ? ' trillion' : 'T';
		} elseif ( $abs >= 1e9 ) {
			$scaled = $num / 1e9;
			$suffix = $long ? ' billion' : 'B';
		} elseif ( $abs >= 1e6 ) {
			$scaled = $num / 1e6;
			$suffix = $long ? ' million' : 'M';
		} elseif ( $abs >= 1e3 ) {
			$scaled = $num / 1e3;
			$suffix = $long ? ' thousand' : 'K';
		}
		$out = $this->number_formatter->format( $scaled );
		if ( false === $out ) {
			throw new JsError( 'Failed to format number', 'RangeError' );
		}
		if ( ( 'always' === $this->sign_display && ! $is_neg )
			|| ( 'exceptZero' === $this->sign_display && $num > 0.0 ) ) {
			$out = '+' . $out;
		}
		return $out . $suffix;
	}

	private function format_number_to_parts( mixed $value ): JsArray {
		$n = $value instanceof JsBigInt ? (float) (string) $value : (float) Js::toNumber( $value );
		if ( is_nan( $n ) ) {
			return new JsArray(
				array(
					new JsObject(
						array(
							'type'  => 'nan',
							'value' => 'NaN',
						)
					),
				)
			);
		}
		if ( is_infinite( $n ) ) {
			$inf_sym = $this->number_formatter->getSymbol( \NumberFormatter::INFINITY_SYMBOL );
			$parts   = array();
			if ( $n < 0.0 && 'never' !== $this->sign_display ) {
				$parts[] = new JsObject(
					array(
						'type'  => 'minusSign',
						'value' => '-',
					)
				);
			} elseif ( $n > 0.0 && ( 'always' === $this->sign_display || 'exceptZero' === $this->sign_display ) ) {
				$parts[] = new JsObject(
					array(
						'type'  => 'plusSign',
						'value' => '+',
					)
				);
			}
			$parts[] = new JsObject(
				array(
					'type'  => 'infinity',
					'value' => '' !== $inf_sym ? $inf_sym : "\u{221E}",
				)
			);
			return new JsArray( $parts );
		}
		$formatted = $this->format_number( $value );
		$dec_sep   = $this->number_formatter->getSymbol( \NumberFormatter::DECIMAL_SEPARATOR_SYMBOL );
		$grp_sep   = $this->number_formatter->getSymbol( \NumberFormatter::GROUPING_SEPARATOR_SYMBOL );
		$parts     = array();
		if ( '' !== $dec_sep && str_contains( $formatted, $dec_sep ) ) {
			[$head, $tail] = explode( $dec_sep, $formatted, 2 );
			self::push_number_head_parts( $parts, $head, $grp_sep );
			$parts[] = new JsObject(
				array(
					'type'  => 'decimal',
					'value' => $dec_sep,
				)
			);
			$parts[] = new JsObject(
				array(
					'type'  => 'fraction',
					'value' => $tail,
				)
			);
		} else {
			self::push_number_head_parts( $parts, $formatted, $grp_sep );
		}
		return new JsArray( $parts );
	}

	/** @param list<JsObject> $parts */
	private static function push_number_head_parts( array &$parts, string $head, string $grp_sep ): void {
		if ( str_starts_with( $head, '-' ) ) {
			$parts[] = new JsObject(
				array(
					'type'  => 'minusSign',
					'value' => '-',
				)
			);
			$head    = substr( $head, 1 );
		} elseif ( str_starts_with( $head, '+' ) ) {
			$parts[] = new JsObject(
				array(
					'type'  => 'plusSign',
					'value' => '+',
				)
			);
			$head    = substr( $head, 1 );
		}
		if ( '' !== $grp_sep && str_contains( $head, $grp_sep ) ) {
			$chunks = explode( $grp_sep, $head );
			foreach ( $chunks as $i => $chunk ) {
				if ( $i > 0 ) {
					$parts[] = new JsObject(
						array(
							'type'  => 'group',
							'value' => $grp_sep,
						)
					);
				}
				if ( '' !== $chunk ) {
					$parts[] = new JsObject(
						array(
							'type'  => 'integer',
							'value' => $chunk,
						)
					);
				}
			}
			return;
		}
		if ( '' !== $head ) {
			$parts[] = new JsObject(
				array(
					'type'  => 'integer',
					'value' => $head,
				)
			);
		}
	}

	// ---------------------------------------------------------------- Collator

	private static function create_collator( mixed $locales, mixed $options ): self {
		[$locale, $icu_locale] = self::resolve_locale( $locales );
		$opts                  = self::read_options( $options );

		$usage = isset( $opts['usage'] ) && JsUndefined::Value !== $opts['usage'] ? Js::str( $opts['usage'] ) : 'sort';
		if ( ! in_array( $usage, array( 'sort', 'search' ), true ) ) {
			throw new JsError( "Invalid usage option: $usage", 'RangeError' );
		}
		$sensitivity = isset( $opts['sensitivity'] ) && JsUndefined::Value !== $opts['sensitivity'] ? Js::str( $opts['sensitivity'] ) : 'variant';
		if ( ! in_array( $sensitivity, array( 'base', 'accent', 'case', 'variant' ), true ) ) {
			throw new JsError( "Invalid sensitivity option: $sensitivity", 'RangeError' );
		}
		$ignore_punct = isset( $opts['ignorePunctuation'] ) && JsUndefined::Value !== $opts['ignorePunctuation'] && Js::truthy( $opts['ignorePunctuation'] );
		$numeric      = isset( $opts['numeric'] ) && JsUndefined::Value !== $opts['numeric'] && Js::truthy( $opts['numeric'] );
		$case_first   = isset( $opts['caseFirst'] ) && JsUndefined::Value !== $opts['caseFirst'] ? Js::str( $opts['caseFirst'] ) : 'false';
		if ( ! in_array( $case_first, array( 'upper', 'lower', 'false' ), true ) ) {
			throw new JsError( "Invalid caseFirst option: $case_first", 'RangeError' );
		}
		$collation = isset( $opts['collation'] ) && JsUndefined::Value !== $opts['collation'] ? Js::str( $opts['collation'] ) : 'default';
		if ( 'default' !== $collation ) {
			$icu_locale = self::with_unicode_ext( $icu_locale, 'collation', $collation );
		}

		$col = new \Collator( $icu_locale );
		match ( $sensitivity ) {
			'base'    => $col->setStrength( \Collator::PRIMARY ),
			'accent'  => $col->setStrength( \Collator::SECONDARY ),
			'case'    => ( static function ( \Collator $c ): void {
				$c->setStrength( \Collator::PRIMARY );
				$c->setAttribute( \Collator::CASE_LEVEL, \Collator::ON );
			} )( $col ),
			'variant' => $col->setStrength( \Collator::TERTIARY ),
		};
		if ( $ignore_punct ) {
			$col->setAttribute( \Collator::ALTERNATE_HANDLING, \Collator::SHIFTED );
		}
		if ( $numeric ) {
			$col->setAttribute( \Collator::NUMERIC_COLLATION, \Collator::ON );
		}
		if ( 'upper' === $case_first ) {
			$col->setAttribute( \Collator::CASE_FIRST, \Collator::UPPER_FIRST );
		} elseif ( 'lower' === $case_first ) {
			$col->setAttribute( \Collator::CASE_FIRST, \Collator::LOWER_FIRST );
		}

		$resolved = array(
			'locale'            => $locale,
			'usage'             => $usage,
			'sensitivity'       => $sensitivity,
			'ignorePunctuation' => $ignore_punct,
			'collation'         => $collation,
			'numeric'           => $numeric,
			'caseFirst'         => $case_first,
		);

		$instance           = new self( 'Collator', $locale, $icu_locale, $resolved );
		$instance->collator = $col;
		return $instance;
	}

	// ---------------------------------------------------------------- PluralRules

	private static function create_plural_rules( mixed $locales, mixed $options ): self {
		[$locale, $icu_locale] = self::resolve_locale( $locales );
		$opts                  = self::read_options( $options );

		$type = isset( $opts['type'] ) && JsUndefined::Value !== $opts['type'] ? Js::str( $opts['type'] ) : 'cardinal';
		if ( ! in_array( $type, array( 'cardinal', 'ordinal' ), true ) ) {
			throw new JsError( "Invalid type option: $type", 'RangeError' );
		}

		$min_int  = isset( $opts['minimumIntegerDigits'] ) && JsUndefined::Value !== $opts['minimumIntegerDigits']
			? self::digit_opt( $opts['minimumIntegerDigits'], 1, 21, 'minimumIntegerDigits' )
			: 1;
		$min_frac = isset( $opts['minimumFractionDigits'] ) && JsUndefined::Value !== $opts['minimumFractionDigits']
			? self::digit_opt( $opts['minimumFractionDigits'], 0, 20, 'minimumFractionDigits' )
			: 0;
		$max_frac = isset( $opts['maximumFractionDigits'] ) && JsUndefined::Value !== $opts['maximumFractionDigits']
			? self::digit_opt( $opts['maximumFractionDigits'], $min_frac, 20, 'maximumFractionDigits' )
			: max( $min_frac, 3 );

		$instance              = new self(
			'PluralRules',
			$locale,
			$icu_locale,
			array(
				'locale'                => $locale,
				'type'                  => $type,
				'minimumIntegerDigits'  => $min_int,
				'minimumFractionDigits' => $min_frac,
				'maximumFractionDigits' => $max_frac,
			)
		);
		$instance->plural_type = $type;

		// Probe representative sample numbers to discover active CLDR categories for this locale.
		$seen = array();
		foreach ( array( 0, 1, 2, 3, 4, 5, 6, 10, 11, 12, 20, 21, 22, 23, 100, 1000000 ) as $sample ) {
			$seen[ $instance->select( $sample ) ] = true;
		}
		$order = array( 'zero', 'one', 'two', 'few', 'many', 'other' );
		$cats  = array();
		foreach ( $order as $cat ) {
			if ( isset( $seen[ $cat ] ) ) {
				$cats[] = $cat;
			}
		}
		$instance->resolved['pluralCategories'] = $cats;
		return $instance;
	}

	// ---------------------------------------------------------------- locale & options helpers

	/** @return array{string, string} [BCP47 locale, ICU locale] */
	private static function resolve_locale( mixed $locales ): array {
		$tags = self::canonicalize_locale_list( $locales );
		if ( array() === $tags ) {
			$default = \Locale::getDefault();
			$bcp     = '' !== $default ? str_replace( '_', '-', $default ) : 'en-US';
			return array( $bcp, '' !== $default ? $default : 'en_US' );
		}
		$bcp = $tags[0];
		$icu = \Locale::canonicalize( $bcp );
		if ( null === $icu || '' === $icu ) {
			$icu = str_replace( '-', '_', $bcp );
		}
		return array( $bcp, $icu );
	}

	/** @return list<string> */
	private static function canonicalize_locale_list( mixed $locales ): array {
		if ( JsUndefined::Value === $locales ) {
			return array();
		}
		if ( is_string( $locales ) ) {
			return array( self::validate_locale_tag( $locales ) );
		}
		if ( $locales instanceof JsArray ) {
			$out = array();
			foreach ( $locales->a as $item ) {
				if ( ! is_string( $item ) ) {
					throw new JsError( 'Language ID should be string', 'TypeError' );
				}
				$tag = self::validate_locale_tag( $item );
				if ( ! in_array( $tag, $out, true ) ) {
					$out[] = $tag;
				}
			}
			return $out;
		}
		if ( $locales instanceof JsObject ) {
			return array();
		}
		throw new JsError( 'Incorrect locale information provided', 'TypeError' );
	}

	private static function validate_locale_tag( string $tag ): string {
		// Validate BCP 47 structure (language[-script][-region][-variant]*[-(singleton(-subtag)+)]*[-x(-subtag)+]).
		if ( preg_match( '/^[A-Za-z]{2,3}(?:-[A-Za-z0-9]{1,8})*$/D', $tag ) !== 1 ) {
			throw new JsError( "Invalid language tag: $tag", 'RangeError' );
		}
		$parts        = explode( '-', $tag );
		$parts[0]     = strtolower( $parts[0] );
		$count        = count( $parts );
		$in_extension = false;
		$in_private   = false;
		$singletons   = array();
		for ( $i = 1; $i < $count; $i++ ) {
			$sub = $parts[ $i ];
			$len = strlen( $sub );
			if ( ! $in_private && 1 === $len ) {
				$s_low = strtolower( $sub );
				if ( $i + 1 >= $count || ( 'x' !== $s_low && strlen( $parts[ $i + 1 ] ) < 2 ) ) {
					throw new JsError( "Invalid language tag: $tag", 'RangeError' );
				}
				if ( 'x' === $s_low ) {
					$in_private = true;
				} else {
					if ( isset( $singletons[ $s_low ] ) ) {
						throw new JsError( "Invalid language tag: $tag", 'RangeError' );
					}
					$singletons[ $s_low ] = true;
				}
				$in_extension = true;
				$parts[ $i ]  = $s_low;
				continue;
			}
			if ( $in_extension ) {
				if ( ! $in_private && $len < 2 ) {
					throw new JsError( "Invalid language tag: $tag", 'RangeError' );
				}
				$parts[ $i ] = strtolower( $sub );
			} elseif ( 4 === $len && ctype_alpha( $sub ) ) {
				$parts[ $i ] = ucfirst( strtolower( $sub ) );
			} elseif ( 2 === $len && ctype_alpha( $sub ) ) {
				$parts[ $i ] = strtoupper( $sub );
			} else {
				$parts[ $i ] = strtolower( $sub );
			}
		}
		return implode( '-', $parts );
	}

	private static function with_unicode_ext( string $icu_locale, string $key, string $value ): string {
		$sep = str_contains( $icu_locale, '@' ) ? ';' : '@';
		return $icu_locale . $sep . $key . '=' . $value;
	}

	/** @return array<string, mixed> */
	private static function read_options( mixed $options ): array {
		if ( JsUndefined::Value === $options ) {
			return array();
		}
		if ( null === $options ) {
			throw new JsError( 'Cannot convert undefined or null to object', 'TypeError' );
		}
		if ( $options instanceof JsObject ) {
			return $options->p;
		}
		if ( is_array( $options ) ) {
			return $options;
		}
		return array();
	}

	private static function digit_opt( mixed $value, int $min, int $max, string $name ): int {
		$n = (float) Js::toNumber( $value );
		if ( is_nan( $n ) || $n < $min || $n > $max ) {
			throw new JsError( "$name value is out of range", 'RangeError' );
		}
		return (int) floor( $n );
	}
}
