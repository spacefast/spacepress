<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Js;
use SpacePress\JsUndefined;
use SpacePress\JsUrl;

/**
 * The `metadata` fields SpacePress shares with Next.js, printed as Next.js prints them, and Next.js's own
 * way to join a page's metadata with its layouts' (`merge: "next"`).
 *
 * Values may come from a function, so nothing here trusts their form: what can't be printed is left out.
 */
final class HeadFields {

	/** Fields that are one `<meta name>` each. */
	private const NAMED        = array(
		'applicationName' => 'application-name',
		'generator'       => 'generator',
		'referrer'        => 'referrer',
		'creator'         => 'creator',
		'publisher'       => 'publisher',
		'abstract'        => 'abstract',
		'category'        => 'category',
		'classification'  => 'classification',
		'colorScheme'     => 'color-scheme',
	);
	private const VERIFICATION = array(
		'google' => 'google-site-verification',
		'yahoo'  => 'y_key',
		'yandex' => 'yandex-verification',
		'me'     => 'me',
	);
	private const VIEWPORT     = array(
		'width'             => 'width',
		'height'            => 'height',
		'initialScale'      => 'initial-scale',
		'minimumScale'      => 'minimum-scale',
		'maximumScale'      => 'maximum-scale',
		'userScalable'      => 'user-scalable',
		'viewportFit'       => 'viewport-fit',
		'interactiveWidget' => 'interactive-widget',
	);
	private const ROBOTS       = array( 'noarchive', 'nosnippet', 'noimageindex', 'nocache', 'notranslate', 'indexifembedded', 'nositelinkssearchbox', 'unavailable_after', 'max-video-preview', 'max-image-preview', 'max-snippet' );
	/** Open Graph fields of one value or a list: `og:<name>`. */
	private const GRAPH = array(
		'determiner'      => 'determiner',
		'title'           => 'title',
		'description'     => 'description',
		'url'             => 'url',
		'siteName'        => 'site_name',
		'locale'          => 'locale',
		'countryName'     => 'country_name',
		'ttl'             => 'ttl',
		'images'          => 'image',
		'videos'          => 'video',
		'audio'           => 'audio',
		'emails'          => 'email',
		'phoneNumbers'    => 'phone_number',
		'faxNumbers'      => 'fax_number',
		'alternateLocale' => 'locale:alternate',
	);
	/** What each `og:type` adds, and the prefix of its properties. */
	private const TYPES = array(
		'article'             => array(
			'article',
			array(
				'publishedTime'  => 'published_time',
				'modifiedTime'   => 'modified_time',
				'expirationTime' => 'expiration_time',
				'authors'        => 'author',
				'section'        => 'section',
				'tags'           => 'tag',
			),
		),
		'book'                => array(
			'book',
			array(
				'isbn'        => 'isbn',
				'releaseDate' => 'release_date',
				'authors'     => 'author',
				'tags'        => 'tag',
			),
		),
		'profile'             => array(
			'profile',
			array(
				'firstName' => 'first_name',
				'lastName'  => 'last_name',
				'username'  => 'username',
				'gender'    => 'gender',
			),
		),
		'music.song'          => array(
			'music',
			array(
				'duration'  => 'duration',
				'albums'    => 'album',
				'musicians' => 'musician',
			),
		),
		'music.album'         => array(
			'music',
			array(
				'songs'       => 'song',
				'musicians'   => 'musician',
				'releaseDate' => 'release_date',
			),
		),
		'music.playlist'      => array(
			'music',
			array(
				'songs'    => 'song',
				'creators' => 'creator',
			),
		),
		'music.radio_station' => array( 'music', array( 'creators' => 'creator' ) ),
		'video.movie'         => array(
			'video',
			array(
				'actors'      => 'actor',
				'directors'   => 'director',
				'writers'     => 'writer',
				'duration'    => 'duration',
				'releaseDate' => 'release_date',
				'tags'        => 'tag',
			),
		),
		'video.episode'       => array(
			'video',
			array(
				'actors'      => 'actor',
				'directors'   => 'director',
				'writers'     => 'writer',
				'duration'    => 'duration',
				'releaseDate' => 'release_date',
				'tags'        => 'tag',
				'series'      => 'series',
			),
		),
	);
	/** What an entry of a list adds after its `url`: `og:image:width`. */
	private const DETAILS = array(
		'secureUrl' => 'secure_url',
		'type'      => 'type',
		'width'     => 'width',
		'height'    => 'height',
		'alt'       => 'alt',
		'disc'      => 'disc',
		'track'     => 'track',
		'role'      => 'role',
	);

	/** Open Graph fields SpacePress names itself, which `AppRouter::social()` prints. */
	private const OWN_GRAPH   = array( 'title', 'description', 'image', 'imageWidth', 'imageHeight', 'imageAlt', 'imageType', 'video', 'videoType', 'videoWidth', 'videoHeight', 'type', 'siteName', 'locale', 'url' );
	private const OWN_TWITTER = array( 'card', 'site', 'title', 'description', 'image', 'imageAlt' );

	/** Whether SpacePress has its own name for this field. */
	public static function names( string $group, string $key ): bool {
		return in_array( $key, 'twitter' === $group ? self::OWN_TWITTER : self::OWN_GRAPH, true );
	}

	/** Whether `openGraph` or `twitter` has such a field. */
	public static function known( string $group, string $key ): bool {
		return 'twitter' === $group
			? in_array( $key, array( ...self::OWN_TWITTER, 'siteId', 'creator', 'creatorId', 'images', 'players', 'app' ), true )
			: in_array( $key, self::OWN_GRAPH, true ) || isset( self::GRAPH[ $key ] ) || array() !== array_filter( self::TYPES, static fn ( array $type ): bool => isset( $type[1][ $key ] ) );
	}

	/** Whether `robots` has only rules a crawler knows. */
	public static function are_robots( mixed $robots ): bool {
		if ( ! is_array( $robots ) ) {
			return is_string( $robots );
		}
		foreach ( $robots as $name => $value ) {
			$ok = match ( true ) {
				'index' === $name, 'follow' === $name => is_bool( $value ),
				'maxImagePreview' === $name, 'max-image-preview' === $name => in_array( $value, array( 'none', 'standard', 'large' ), true ),
				'googleBot' === $name => self::are_robots( $value ),
				default => in_array( $name, self::ROBOTS, true ) && ( is_bool( $value ) || is_int( $value ) || is_string( $value ) ),
			};
			if ( ! $ok ) {
				return false;
			}
		}
		return true;
	}

	/** The tags of a head joined field by field, beyond the ones SpacePress names itself. */
	public static function tags( array $head ): string {
		$graph   = is_array( $head['openGraph'] ?? null ) ? $head['openGraph'] : array();
		$twitter = is_array( $head['twitter'] ?? null ) ? $head['twitter'] : array();
		$base    = self::base( $head['metadataBase'] ?? null );
		$type    = $graph['type'] ?? null;
		$graph   = array_diff_key( $graph, array_flip( self::OWN_GRAPH ) );
		return self::common( $head, $base )
			. self::graph( $graph, $type, $base )
			. self::twitter( array_diff_key( $twitter, array_flip( self::OWN_TWITTER ) ) + array( 'card' => $twitter['card'] ?? null ), $base, true );
	}

	/** Everything but Open Graph and Twitter cards. */
	private static function common( array $head, ?JsUrl $base ): string {
		$out = '';
		foreach ( self::items( $head['authors'] ?? null ) as $author ) {
			$author = is_array( $author ) ? $author : array( 'name' => $author );
			$out   .= self::link( 'author', self::text( $author['url'] ?? null ) ) . self::meta( 'name', 'author', $author['name'] ?? null );
		}
		$out .= self::link( 'manifest', self::local( $head['manifest'] ?? null ) );
		$out .= self::meta( 'name', 'keywords', implode( ',', array_filter( array_map( self::text( ... ), self::items( $head['keywords'] ?? null ) ), static fn ( string $word ): bool => '' !== $word ) ) );
		foreach ( self::NAMED as $field => $name ) {
			$out .= self::meta( 'name', $name, $head[ $field ] ?? null );
		}
		foreach ( self::items( $head['themeColor'] ?? null ) as $color ) {
			// SpacePress prints its own form, one color.
			if ( is_array( $color ) ) {
				$out .= self::meta( 'name', 'theme-color', $color['color'] ?? null, $color['media'] ?? null );
			} elseif ( ! is_string( $head['themeColor'] ) ) {
				$out .= self::meta( 'name', 'theme-color', $color );
			}
		}
		$out .= self::meta( 'name', 'googlebot', self::robots( is_array( $head['robots'] ?? null ) ? $head['robots']['googleBot'] ?? null : null ) );
		foreach ( array( 'archives', 'assets', 'bookmarks' ) as $rel ) {
			foreach ( self::items( $head[ $rel ] ?? null ) as $url ) {
				$out .= self::link( $rel, self::text( $url ) );
			}
		}
		$pages = self::fields( $head['pagination'] ?? null );
		$out  .= self::link( 'prev', self::address( $pages['previous'] ?? null, $base ) ) . self::link( 'next', self::address( $pages['next'] ?? null, $base ) );
		foreach ( self::fields( $head['other'] ?? null ) as $name => $values ) {
			foreach ( self::items( $values ) as $value ) {
				$out .= self::meta( 'name', (string) $name, $value );
			}
		}
		$alternates = self::fields( $head['alternates'] ?? null );
		foreach ( array(
			'languages' => 'hreflang',
			'media'     => 'media',
			'types'     => 'type',
		) as $field => $attribute ) {
			foreach ( self::fields( $alternates[ $field ] ?? null ) as $key => $list ) {
				foreach ( self::items( $list ) as $item ) {
					$item = is_array( $item ) ? $item : array( 'url' => $item );
					$out .= self::link(
						'alternate',
						self::address( $item['url'] ?? null, $base ),
						array(
							$attribute => $key,
							'title'    => $item['title'] ?? null,
						)
					);
				}
			}
		}
		$itunes = self::fields( $head['itunes'] ?? null );
		if ( isset( $itunes['appId'] ) ) {
			$argument = self::address( $itunes['appArgument'] ?? null, $base );
			$out     .= self::meta( 'name', 'apple-itunes-app', 'app-id=' . self::text( $itunes['appId'] ) . ( '' === $argument ? '' : ', app-argument=' . $argument ) );
		}
		$facebook = self::fields( $head['facebook'] ?? null );
		$out     .= self::meta( 'property', 'fb:app_id', $facebook['appId'] ?? null );
		foreach ( self::items( $facebook['admins'] ?? null ) as $admin ) {
			$out .= self::meta( 'property', 'fb:admins', $admin );
		}
		$out .= self::meta( 'property', 'pinterest-rich-pin', self::fields( $head['pinterest'] ?? null )['richPin'] ?? null );
		$off  = array_filter( array( 'telephone', 'date', 'address', 'email', 'url' ), static fn ( string $kind ): bool => ( self::fields( $head['formatDetection'] ?? null )[ $kind ] ?? null ) === false );
		$out .= self::meta( 'name', 'format-detection', implode( ', ', array_map( static fn ( string $kind ): string => $kind . '=no', $off ) ) );
		foreach ( self::fields( $head['verification'] ?? null ) as $key => $values ) {
			$named = 'other' === $key ? self::fields( $values ) : ( isset( self::VERIFICATION[ $key ] ) ? array( self::VERIFICATION[ $key ] => $values ) : array() );
			foreach ( $named as $name => $list ) {
				foreach ( self::items( $list ) as $value ) {
					$out .= self::meta( 'name', (string) $name, $value );
				}
			}
		}
		$out .= self::apple( $head['appleWebApp'] ?? null );
		foreach ( self::fields( $head['appLinks'] ?? null ) as $platform => $list ) {
			foreach ( self::items( $list ) as $app ) {
				foreach ( self::fields( $app ) as $name => $value ) {
					$out .= self::meta( 'property', "al:$platform:$name", $value );
				}
			}
		}
		foreach ( self::icons( $head['icons'] ?? null ) as [$rel, $icon] ) {
			$out .= self::link(
				$rel,
				self::local( $icon['url'] ?? null ),
				array(
					'type'          => $icon['type'] ?? null,
					'sizes'         => $icon['sizes'] ?? null,
					'color'         => $icon['color'] ?? null,
					'media'         => $icon['media'] ?? null,
					'fetchpriority' => $icon['fetchPriority'] ?? null,
				)
			);
		}
		return $out;
	}

	private static function apple( mixed $app ): string {
		if ( ! is_array( $app ) && true !== $app ) {
			return '';
		}
		$app  = true === $app ? array( 'statusBarStyle' => '' ) : $app;
		$out  = Js::truthy( $app['capable'] ?? true ) ? self::meta( 'name', 'mobile-web-app-capable', 'yes' ) : '';
		$out .= self::meta( 'name', 'apple-mobile-web-app-title', $app['title'] ?? null );
		foreach ( self::items( $app['startupImage'] ?? null ) as $image ) {
			$image = is_array( $image ) ? $image : array( 'url' => $image );
			$out  .= self::link( 'apple-touch-startup-image', self::local( $image['url'] ?? null ), array( 'media' => $image['media'] ?? null ) );
		}
		return $out . self::meta( 'name', 'apple-mobile-web-app-status-bar-style', $app['statusBarStyle'] ?? 'default' );
	}

	/** @return list<array{0: string, 1: array<string, mixed>}> each icon with its `rel` */
	public static function icons( mixed $icons ): array {
		$groups = is_array( $icons ) && ! array_is_list( $icons ) && ! isset( $icons['url'] ) ? $icons : array( 'icon' => $icons );
		$out    = array();
		foreach ( array(
			'shortcut' => 'shortcut icon',
			'icon'     => 'icon',
			'apple'    => 'apple-touch-icon',
			'other'    => 'icon',
		) as $group => $rel ) {
			foreach ( self::items( $groups[ $group ] ?? null ) as $icon ) {
				$icon  = is_array( $icon ) ? $icon : array( 'url' => $icon );
				$own   = self::text( $icon['rel'] ?? null );
				$out[] = array( '' === $own ? $rel : $own, $icon );
			}
		}
		return $out;
	}

	private static function graph( array $graph, mixed $type, ?JsUrl $base ): string {
		$out = '';
		foreach ( self::GRAPH as $field => $name ) {
			$out .= self::listed( "og:$name", $graph[ $field ] ?? null, $base, in_array( $field, array( 'images', 'videos', 'audio' ), true ) );
		}
		if ( isset( $graph['type'] ) ) {
			$out .= self::meta( 'property', 'og:type', $graph['type'] );
		}
		[$prefix, $fields] = is_string( $type ) ? self::TYPES[ $type ] ?? array( '', array() ) : array( '', array() );
		foreach ( $fields as $field => $name ) {
			$out .= self::listed( "$prefix:$name", $graph[ $field ] ?? null, null, false );
		}
		return $out;
	}

	/** One property for each value, and for an object its `url` with the details after it. */
	private static function listed( string $property, mixed $values, ?JsUrl $base, bool $media ): string {
		$out = '';
		foreach ( self::items( $values ) as $value ) {
			$item = is_array( $value ) ? $value : array( 'url' => $value );
			$out .= self::meta( 'property', $property, $media ? self::picture( $item['url'] ?? null, $base ) : $item['url'] ?? null );
			foreach ( self::DETAILS as $field => $name ) {
				$out .= self::meta( 'property', "$property:$name", $item[ $field ] ?? null );
			}
		}
		return $out;
	}

	/** `$details` prints only what SpacePress has no name of its own for. */
	private static function twitter( array $card, ?JsUrl $base, bool $details = false ): string {
		$out = $details ? '' : self::meta( 'name', 'twitter:card', $card['card'] ?? null );
		foreach ( array(
			'site'        => 'site',
			'siteId'      => 'site:id',
			'creator'     => 'creator',
			'creatorId'   => 'creator:id',
			'title'       => 'title',
			'description' => 'description',
		) as $field => $name ) {
			$out .= self::meta( 'name', "twitter:$name", $card[ $field ] ?? null );
		}
		foreach ( self::items( $card['images'] ?? null ) as $image ) {
			$image = is_array( $image ) ? $image : array( 'url' => $image );
			$out  .= self::meta( 'name', 'twitter:image', self::picture( $image['url'] ?? null, $base ) );
			foreach ( array(
				'alt'       => 'alt',
				'secureUrl' => 'secure_url',
				'type'      => 'type',
				'width'     => 'width',
				'height'    => 'height',
			) as $field => $name ) {
				$out .= self::meta( 'name', "twitter:image:$name", $image[ $field ] ?? null );
			}
		}
		if ( 'player' === ( $card['card'] ?? null ) ) {
			foreach ( self::items( $card['players'] ?? null ) as $player ) {
				foreach ( array(
					'playerUrl' => 'player',
					'streamUrl' => 'player:stream',
					'width'     => 'player:width',
					'height'    => 'player:height',
				) as $field => $name ) {
					$out .= self::meta( 'name', "twitter:$name", self::fields( $player )[ $field ] ?? null );
				}
			}
		}
		$app = 'app' === ( $card['card'] ?? null ) ? self::fields( $card['app'] ?? null ) : array();
		foreach ( array() === $app ? array() : array( 'iphone', 'ipad', 'googleplay' ) as $platform ) {
			$out .= self::meta( 'name', "twitter:app:name:$platform", $app['name'] ?? null );
			$out .= self::meta( 'name', "twitter:app:id:$platform", self::fields( $app['id'] ?? null )[ $platform ] ?? null );
			$out .= self::meta( 'name', "twitter:app:url:$platform", self::fields( $app['url'] ?? null )[ $platform ] ?? null );
		}
		return $out;
	}

	// ------------------------------------------------------------------ Next.js's rules

	/**
	 * The head from an app's metadata, root layout first, as Next.js joins it: each field a file sets replaces the
	 * one above it whole, `other` adds up, a layout's title template is for the folders below it, and what Open
	 * Graph has and the Twitter card lacks is copied.
	 *
	 * @param list<array<string, mixed>> $layers `beside`: a layout in the page's own folder
	 * @param array<string, mixed>       $above  what SpacePress's own rules made of everything above these
	 * @param string|null                $image  the app's own `opengraph-image` file
	 * @param string                     $path   the page's address, for `./`
	 * @return array<string, mixed>
	 */
	public static function next( array $layers, array $above, ?string $image, string $path ): array {
		$out      = array_intersect_key( $above, array_flip( array( 'lang', 'links', 'scripts', 'jsonLd', 'meta', 'htmlClass', 'bodyClass' ) ) );
		$titles   = array(
			'title'     => array( '', null ),
			'openGraph' => array( '', null ),
			'twitter'   => array( '', null ),
		);
		$template = array(
			'title'     => null,
			'openGraph' => null,
			'twitter'   => null,
		);
		$viewport = array(
			'width'        => 'device-width',
			'initialScale' => 1,
		);
		foreach ( $layers as $index => $meta ) {
			$beside = $meta['beside'] ?? false;
			$meta   = array_filter( $meta, static fn ( mixed $value ): bool => JsUndefined::Value !== $value );
			if ( array_key_exists( 'title', $meta ) ) {
				$titles['title'] = self::title( $meta['title'], $template['title'] );
			}
			$base = $meta['metadataBase'] ?? $out['metadataBase'] ?? null;
			foreach ( array( 'openGraph', 'twitter' ) as $group ) {
				if ( array_key_exists( $group, $meta ) ) {
					$value            = is_array( $meta[ $group ] ) ? array_filter( $meta[ $group ], static fn ( mixed $field ): bool => JsUndefined::Value !== $field ) : null;
					$titles[ $group ] = self::title( $value['title'] ?? null, $template[ $group ] );
					$out[ $group ]    = null === $value ? null : self::settled( $group, $value, self::base( $base ), $path );
				}
			}
			if ( 0 === $index && null !== $image && ! isset( $meta['openGraph']['images'] ) ) {
				$out['openGraph'] = array( 'images' => $image ) + ( $out['openGraph'] ?? array() );
			}
			foreach ( $meta as $key => $value ) {
				if ( 'other' === $key ) {
					$out['other'] = self::fields( $value ) + ( $out['other'] ?? array() );
				} elseif ( 'viewport' === $key ) {
					foreach ( self::fields( $value ) as $name => $setting ) {
						if ( 'themeColor' === $name || 'colorScheme' === $name ) {
							$out[ $name ] = $setting;
						} else {
							$viewport[ $name ] = $setting;
						}
					}
				} elseif ( 'alternates' === $key ) {
					// An address in it is settled here: a page's own `metadataBase` doesn't reach its layouts'.
					$out['alternates'] = self::alternates( self::fields( $value ), self::base( $base ), $path );
				} elseif ( ! in_array( $key, array( 'title', 'openGraph', 'twitter', 'links', 'scripts', 'jsonLd', 'meta', 'htmlClass', 'bodyClass', 'lang', 'merge', 'beside', 'themeColor', 'colorScheme' ), true ) ) {
					$out[ $key ] = $value;
				}
			}
			if ( ! $beside ) {
				foreach ( $titles as $group => [, $own] ) {
					$template[ $group ] = $own;
				}
			}
		}
		$out['title']    = '' === $titles['title'][0] ? null : $titles['title'][0];
		$out['viewport'] = self::viewport( $viewport );
		// One color as text is a list of one here: `common()` leaves text to SpacePress's own field.
		$out['themeColor'] = self::items( $out['themeColor'] ?? null );
		$rules             = self::robots( $out['robots'] ?? null );
		$out['canonical']  = $out['alternates']['canonical'] ?? null;
		$graph             = $out['openGraph'] ?? null;
		$card              = $out['twitter'] ?? null;
		$tags              = '';
		$base              = self::base( $out['metadataBase'] ?? null );
		if ( null !== $graph ) {
			$graph['title'] = self::first( $titles['openGraph'][0], $out['title'] );
			$card           = array_filter( $card ?? array(), static fn ( mixed $field ): bool => null !== $field );
			// Without a card of its own, the copied image decides which one it is.
			$card['images']     ??= $graph['images'] ?? null;
			$card['card']       ??= array() === self::items( $card['images'] ) ? 'summary' : 'summary_large_image';
			$card['title']        = self::first( $titles['twitter'][0], $graph['title'] );
			$card['description']  = self::first( $card['description'] ?? null, $graph['description'] ?? null, $out['description'] ?? null );
			$graph['description'] = self::first( $graph['description'] ?? null, $out['description'] ?? null );
			$tags                .= self::graph( $graph, $graph['type'] ?? null, $base );
		} elseif ( null !== $card ) {
			$card['title']       = self::first( $titles['twitter'][0], $out['title'] );
			$card['description'] = self::first( $card['description'] ?? null, $out['description'] ?? null );
		}
		$out['tags'] = self::common( $out, $base ) . $tags . ( null === $card ? '' : self::twitter( $card, $base ) );
		// Only what the document reads itself goes on.
		$out['robots'] = '' === $rules ? null : array(
			'rules' => $rules,
			'index' => ! isset( self::directives( $rules )['noindex'] ),
		);
		return array_intersect_key( $out, array_flip( array( 'lang', 'links', 'scripts', 'jsonLd', 'meta', 'htmlClass', 'bodyClass', 'title', 'description', 'canonical', 'viewport', 'robots', 'modified', 'icons', 'tags' ) ) );
	}

	/** @return array{0: string, 1: ?string} a title, and the template it leaves for the folders below */
	private static function title( mixed $title, ?string $template ): array {
		if ( ! is_array( $title ) ) {
			return array( self::templated( $template, self::text( $title ) ), null );
		}
		$own = is_string( $title['template'] ?? null ) ? $title['template'] : null;
		return array( self::first( $title['absolute'] ?? null, self::templated( $template, self::text( $title['default'] ?? null ) ) ), $own );
	}

	private static function templated( ?string $template, string $title ): string {
		return null === $template || '' === $template || '' === $title ? $title : str_replace( '%s', $title, $template );
	}

	/** An Open Graph or Twitter group with its addresses in full, by the `metadataBase` where it was written. */
	private static function settled( string $group, array $value, ?JsUrl $base, string $path ): array {
		$images = array();
		foreach ( self::items( $value['images'] ?? null ) as $image ) {
			$image  = is_array( $image ) ? $image : array( 'url' => $image );
			$url    = self::picture( $image['url'] ?? null, $base );
			$images = '' === $url ? $images : array( ...$images, array( 'url' => $url ) + $image );
		}
		$value['images'] = array() === $images ? null : $images;
		if ( 'openGraph' === $group ) {
			$value['url'] = self::address( $value['url'] ?? null, $base, $path );
		} else {
			$value['card'] = self::first( $value['card'] ?? null, null === $value['images'] ? 'summary' : 'summary_large_image' );
		}
		return $value;
	}

	private static function alternates( array $value, ?JsUrl $base, string $path ): array {
		$canonical = $value['canonical'] ?? null;
		$out       = array( 'canonical' => self::address( is_array( $canonical ) ? $canonical['url'] ?? null : $canonical, $base, $path ) );
		foreach ( array( 'languages', 'media', 'types' ) as $field ) {
			foreach ( self::fields( $value[ $field ] ?? null ) as $key => $list ) {
				$out[ $field ][ $key ] = array_map(
					static fn ( mixed $item ): array => is_array( $item ) ? array( 'url' => self::address( $item['url'] ?? null, $base, $path ) ) + $item : array( 'url' => self::address( $item, $base, $path ) ),
					self::items( $list )
				);
			}
		}
		return $out;
	}

	/** The viewport's content from its settings, in Next.js's order. */
	public static function viewport( mixed $viewport ): ?string {
		if ( ! is_array( $viewport ) ) {
			return is_string( $viewport ) ? $viewport : null;
		}
		$parts = array();
		foreach ( self::VIEWPORT as $field => $name ) {
			$value = $viewport[ $field ] ?? null;
			if ( 'userScalable' === $field && null !== $value && JsUndefined::Value !== $value ) {
				$value = Js::truthy( $value ) ? 'yes' : 'no';
			}
			$text  = self::text( $value );
			$parts = '' === $text ? $parts : array( ...$parts, "$name=$text" );
		}
		return implode( ', ', $parts );
	}

	/** Robots rules as text: `noindex, follow, max-snippet:50`. */
	public static function robots( mixed $robots ): string {
		if ( ! is_array( $robots ) ) {
			return is_string( $robots ) ? $robots : '';
		}
		if ( isset( $robots['rules'] ) ) {
			return self::text( $robots['rules'] );
		}
		$rules = array();
		foreach ( array( 'index', 'follow' ) as $name ) {
			$value = $robots[ $name ] ?? null;
			if ( is_bool( $value ) || Js::truthy( $value ) ) {
				$rules[] = Js::truthy( $value ) ? $name : "no$name";
			}
		}
		$robots['max-image-preview'] ??= $robots['maxImagePreview'] ?? JsUndefined::Value;
		foreach ( self::ROBOTS as $name ) {
			$value = $robots[ $name ] ?? JsUndefined::Value;
			if ( JsUndefined::Value !== $value && false !== $value ) {
				$rules[] = is_bool( $value ) ? $name : "$name:" . self::text( $value );
			}
		}
		return implode( ', ', $rules );
	}

	/**
	 * The same rules as WordPress's `wp_robots` filter takes them.
	 *
	 * @return array<string, string|true>
	 */
	public static function directives( mixed $robots ): array {
		$out = array();
		foreach ( explode( ',', strtolower( self::robots( $robots ) ) ) as $rule ) {
			[$name, $value] = array_map( trim( ... ), explode( ':', $rule, 2 ) ) + array( 1 => null );
			if ( 'none' === $name ) {
				$out['noindex']  = true;
				$out['nofollow'] = true;
			} elseif ( '' !== $name ) {
				$out[ $name ] = $value ?? true;
			}
		}
		return $out;
	}

	// ------------------------------------------------------------------ values and tags

	/** One value or a list of them, as a list. */
	private static function items( mixed $value ): array {
		return null === $value || JsUndefined::Value === $value ? array() : ( is_array( $value ) && array_is_list( $value ) ? $value : array( $value ) );
	}

	/** An object's fields. */
	private static function fields( mixed $value ): array {
		return is_array( $value ) ? $value : array();
	}

	private static function text( mixed $value ): string {
		return is_string( $value ) ? $value : ( is_int( $value ) || is_float( $value ) || is_bool( $value ) || $value instanceof \Stringable ? Js::str( $value ) : '' );
	}

	private static function first( mixed ...$values ): ?string {
		foreach ( $values as $value ) {
			if ( '' !== self::text( $value ) ) {
				return self::text( $value );
			}
		}
		return null;
	}

	private static function base( mixed $base ): ?JsUrl {
		return $base instanceof JsUrl ? $base : ( is_string( $base ) && JsUrl::canParse( $base ) ? JsUrl::construct( $base ) : null );
	}

	private static function root( JsUrl $base ): string {
		return $base->get( 'origin' ) . rtrim( (string) $base->get( 'pathname' ), '/' );
	}

	/** An address in full: `./` is below the page, and a path is on `metadataBase`, or on this site. */
	private static function address( mixed $value, ?JsUrl $base, string $path = '/' ): string {
		$url = self::text( $value );
		if ( str_starts_with( $url, './' ) ) {
			$url = '/' . trim( rtrim( $path, '/' ) . substr( $url, 1 ), '/' );
		}
		if ( '' === $url || JsUrl::canParse( $url ) ) {
			// A bare host is written without its slash.
			return '' !== $url && 1 === preg_match( '#^https?://[^/?\#]+/?$#i', $url ) ? rtrim( $url, '/' ) : $url;
		}
		$url = AppRouter::href( str_starts_with( $url, '/' ) ? $url : "/$url" );
		if ( null === $base ) {
			return home_url( $url );
		}
		return self::root( $base ) . ( '/' === $url ? '' : $url );
	}

	/** A picture's address. A path with a file name keeps it as it is. */
	private static function picture( mixed $value, ?JsUrl $base ): string {
		$url = self::text( $value );
		if ( '' === $url || JsUrl::canParse( $url ) ) {
			return $url;
		}
		$url = '/' . ltrim( preg_replace( '#^\./#', '', $url ), '/' );
		return null === $base ? home_url( $url ) : self::root( $base ) . $url;
	}

	/** A file of this site keeps the address it was given. */
	private static function local( mixed $value ): string {
		$url = self::text( $value );
		return str_starts_with( $url, '/' ) && ! str_starts_with( $url, '//' ) ? set_url_scheme( home_url( $url ), 'relative' ) : $url;
	}

	public static function meta( string $attribute, string $name, mixed $content, mixed $media = null ): string {
		$content = self::text( $content );
		$media   = self::text( $media );
		return '' === $content ? '' : '<meta ' . $attribute . '="' . esc_attr( $name ) . '" content="' . esc_attr( $content ) . '"' . ( '' === $media ? '' : ' media="' . esc_attr( $media ) . '"' ) . ">\n";
	}

	/** @param array<string, mixed> $attributes */
	private static function link( string $rel, string $href, array $attributes = array() ): string {
		if ( '' === $href || 1 === preg_match( '#^\s*(javascript|data|vbscript):#i', $href ) ) {
			return '';
		}
		$out = '<link rel="' . esc_attr( $rel ) . '" href="' . esc_attr( $href ) . '"';
		foreach ( $attributes as $name => $value ) {
			$value = self::text( $value );
			$out  .= '' === $value ? '' : ' ' . $name . '="' . esc_attr( $value ) . '"';
		}
		return $out . ">\n";
	}
}
