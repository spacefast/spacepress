<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Db;

final class KindUrls {

	private array $kinds = array();
	private array $terms           = array();
	private static ?self $instance = null;

	public static function instance(): ?self {
		return self::$instance;
	}

	public static function register( Plugin $plugin ): void {
		$self = self::$instance = new self( $plugin ); // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
		if ( array() !== $self->kinds || array() !== $self->terms ) {
			add_action( 'init', array( $self, 'rewrites' ), 1 );
			// After Polylang's own (20), which prefixes a translation's link with its language
			// (`/tr/drives/x/`): the kind's pattern is the item's one URL in every language, and a
			// translation is told apart by its own slug.
			add_filter( 'post_type_link', array( $self, 'link' ), 100, 2 );
			add_filter( 'post_link', array( $self, 'link' ), 100, 2 );
			add_action( 'template_redirect', array( $self, 'oldSlug' ), 0 );
			add_filter( 'request', array( $self, 'request' ) );
			add_filter( 'term_link', array( $self, 'termLink' ), 10, 3 );
			add_action( 'pre_get_posts', array( $self, 'termArchive' ) );
		}
		$frontend = $plugin->schema->frontend();
		if ( false === $frontend ) {
			add_action( 'template_redirect', array( self::class, 'backendOnly' ), -1 );
		} elseif ( is_string( $frontend ) ) {
			add_action( 'template_redirect', static fn () => self::external( $frontend ), -1 );
			foreach ( array( 'post_link', 'page_link', 'post_type_link', 'term_link', 'attachment_link' ) as $filter ) {
				add_filter( $filter, static fn ( string $url ): string => self::rebase( $url, $frontend ), PHP_INT_MAX );
			}
			add_filter( 'preview_post_link', static fn ( string $url ): string => self::rebase( $url, $frontend ), PHP_INT_MAX );
		}
	}

	private function __construct( private readonly Plugin $plugin ) {
		foreach ( $plugin->schema->collections() as $name => $spec ) {
			if ( ! is_string( $spec['url'] ?? null ) || ! isset( $spec['wp']['postType'] ) ) {
				continue;
			}
			$this->kinds[ $name ] = array(
				'type'     => (string) $spec['wp']['postType'],
				'pattern'  => $spec['url'],
				'segments' => explode( '/', trim( $spec['url'], '/' ) ),
				'slug'     => $spec['slug'] ?? null,
				'reserved' => array_map( 'strtolower', $spec['reserved'] ?? array() ),
			);
		}
		foreach ( $plugin->schema->taxonomies() as $name => $spec ) {
			if ( is_string( $spec['url'] ?? null ) ) {
				$this->terms[ $name ] = array(
					'taxonomy' => (string) $spec['wp']['taxonomy'],
					'pattern'  => $spec['url'],
					'segments' => explode( '/', trim( $spec['url'], '/' ) ),
				);
			}
		}
	}

	public function rewrites(): void {
		foreach ( $this->kinds as $name => $kind ) {
			if ( self::root( $kind ) ) {
				continue;
			}
			$regex = '';
			$query = array();
			$n     = 0;
			foreach ( $kind['segments'] as $segment ) {
				$regex .= ( '' === $regex ? '' : '/' );
				if ( ! str_starts_with( $segment, ':' ) ) {
					$regex .= preg_quote( $segment, '#' );
					continue;
				}
				++$n;
				$field           = substr( $segment, 1 );
				$regex          .= 'path' === $field ? '(.+?)' : '([^/]+)';
				$query[ $field ] = '$matches[' . $n . ']';
			}
			$vars = array( 'post_type=' . $kind['type'], 'sp_kind=' . $name );
			foreach ( $query as $field => $match ) {
				$vars[] = match ( $field ) {
					'slug' => 'name=' . $match,
					// A hierarchical kind's parent chain, in SpacePress's own query var and resolved in
					// request(). Never core's `pagename`: under a permalink structure that starts with
					// `%postname%` (SpacePress's own), WP::parse_request skips a rule that sets it unless
					// a Page is at that path, so the URL was a 404 to the rest of WordPress.
					'path' => 'sp_kind_path=' . $match,
					'id' => 'p=' . $match,
					'year' => 'year=' . $match,
					'month' => 'monthnum=' . $match,
					'day' => 'day=' . $match,
					default => 'sp_url_' . $field . '=' . $match,
				};
			}
			add_rewrite_rule( '^' . $regex . '/?$', 'index.php?' . implode( '&', $vars ), 'top' );
		}
		foreach ( $this->terms as $name => $kind ) {
			$regex = '';
			$n     = 0;
			$vars  = array( 'sp_term=' . $name );
			foreach ( $kind['segments'] as $segment ) {
				$regex .= ( '' === $regex ? '' : '/' );
				if ( ! str_starts_with( $segment, ':' ) ) {
					$regex .= preg_quote( $segment, '#' );
					continue;
				}
				++$n;
				$field  = substr( $segment, 1 );
				$regex .= 'path' === $field ? '(.+?)' : '([^/]+)';
				$vars[] = 'sp_term_' . $field . '=$matches[' . $n . ']';
			}
			add_rewrite_rule( '^' . $regex . '/?$', 'index.php?' . implode( '&', $vars ), 'top' );
		}
		foreach ( array( 'sp_kind', 'sp_kind_path', 'sp_term', 'sp_term_slug', 'sp_term_id', 'sp_term_path' ) as $tag ) {
			add_rewrite_tag( "%$tag%", '([^&]+)' );
		}
		if ( ! Runtime::managed() && ! self::recorded() ) {
			flush_rewrite_rules( false );
			self::record();
		}
	}

	private static function digest(): string {
		$i     = self::$instance;
		$paths = array_filter( $i?->kinds ?? array(), static fn ( array $kind ): bool => ! self::root( $kind ) && in_array( ':path', $kind['segments'], true ) );

		return md5( (string) json_encode( array( ...array_column( $i?->kinds ?? array(), 'pattern' ), ...array_column( $i?->terms ?? array(), 'pattern' ), ...( array() === $paths ? array() : array( 'sp_kind_path' ) ) ) ) );
	}

	public static function recorded(): bool {
		return null === self::$instance || ( array() === self::$instance->kinds && array() === self::$instance->terms ) || get_option( 'sp_kind_urls' ) === self::digest();
	}

	public static function record(): void {
		if ( null !== self::$instance && ( array() !== self::$instance->kinds || array() !== self::$instance->terms ) ) {
			update_option( 'sp_kind_urls', self::digest(), true );
		}
	}

	public function request( array $vars ): array {
		$term = $vars['sp_term'] ?? null;
		if ( is_string( $term ) && isset( $this->terms[ $term ] ) ) {
			return $this->term_request( $term, $vars );
		}
		$name = $vars['sp_kind'] ?? null;
		if ( ! is_string( $name ) || ! isset( $this->kinds[ $name ] ) ) {
			return $this->root_item( $vars ) ?? $vars;
		}
		unset( $vars['sp_kind'] );
		$vars['post_type'] = $this->kinds[ $name ]['type'];
		$path = $vars['sp_kind_path'] ?? $vars['pagename'] ?? null;
		if ( null !== $path && in_array( ':path', $this->kinds[ $name ]['segments'], true ) ) {
			// Core would resolve a `pagename` as a Page first (WP_Query::parse_query), so a Page at the
			// same path became the queried object and the URL redirected to itself.
			$post = get_page_by_path( (string) $path, OBJECT, $this->kinds[ $name ]['type'] );
			unset( $vars['sp_kind_path'], $vars['pagename'] );
			if ( self::segments() === null ) {
				$post = null;
			}
			if ( $post instanceof \WP_Post && ! self::published( $post ) && ! ( isset( $vars['preview'] ) && current_user_can( 'edit_post', $post->ID ) ) ) {
				$post = null;
			}
			if ( $post instanceof \WP_Post ) {
				$vars['p'] = $post->ID;
			} else {
				$vars['error'] = '404';
			}
		}
		return $vars;
	}

	private static function root( array $kind ): bool {
		return $kind['segments'] === array( ':path' ); // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
	}

	private function root_item( array $vars ): ?array {
		foreach ( $this->kinds as $kind ) {
			if ( ! self::root( $kind ) ) {
				continue;
			}
			$rest = array_diff_key( $vars, array_flip( array( 'name', 'pagename', 'page', 'error', 'attachment', 'preview', 'p', 'post_type', 'cpage' ) ) );
			if ( array() !== $rest ) {
				return null;
			}
			$segments = self::segments();
			if ( null === $segments || array() === $segments ) {
				return null;
			}
			$first = strtolower( $segments[0] );
			if ( in_array( $first, $kind['reserved'], true ) || str_starts_with( $first, 'wp-' ) ) {
				return null;
			}
			$path = implode( '/', $segments );
			$types = array_values( array_diff( get_post_types( array( 'public' => true ) ), array( $kind['type'], 'attachment' ) ) );
			if ( get_page_by_path( $path, OBJECT, $types ) instanceof \WP_Post ) {
				return null;
			}
			$post = get_page_by_path( $path, OBJECT, $kind['type'] );
			if ( ! $post instanceof \WP_Post ) {
				return null;
			}
			$preview = isset( $vars['preview'] ) && current_user_can( 'edit_post', $post->ID );
			if ( ! $preview && ( 'publish' !== $post->post_status || ! self::published( $post ) ) ) {
				return null;
			}
			$kept = array_diff_key( $vars, array_flip( array( 'name', 'pagename', 'attachment', 'error', 'p', 'post_type' ) ) );
			return array(
				'post_type' => $kind['type'],
				'p'         => $post->ID,
			) + $kept;
		}
		return null;
	}

	private static function segments(): ?array {
		$path = (string) wp_parse_url( (string) ( $_SERVER['REQUEST_URI'] ?? '/' ), PHP_URL_PATH );
		$home = rtrim( (string) wp_parse_url( home_url( '/' ), PHP_URL_PATH ), '/' );
		if ( '' !== $home ) {
			if ( $path !== $home && ! str_starts_with( $path, $home . '/' ) ) {
				return null;
			}
			$path = substr( $path, strlen( $home ) );
		}
		$out = array();
		foreach ( explode( '/', trim( $path, '/' ) ) as $raw ) {
			if ( '' === $raw ) {
				continue;
			}
			$segment = rawurldecode( $raw );
			if ( '.' === $segment || '..' === $segment || str_contains( $segment, '/' ) || str_contains( $segment, '\\' ) || str_contains( $segment, "\0" ) ) {
				return null;
			}
			$out[] = $segment;
		}
		return $out;
	}

	public static function published( \WP_Post $post ): bool {
		foreach ( get_post_ancestors( $post ) as $ancestor ) {
			if ( get_post_status( $ancestor ) !== 'publish' ) {
				return false;
			}
		}
		return true;
	}

	private function term_request( string $name, array $vars ): array {
		$kind  = $this->terms[ $name ];
		$given = array();
		foreach ( array( 'slug', 'id', 'path' ) as $field ) {
			if ( isset( $vars[ "sp_term_$field" ] ) ) {
				$given[ $field ] = (string) $vars[ "sp_term_$field" ];
			}
			unset( $vars[ "sp_term_$field" ] );
		}
		unset( $vars['sp_term'] );
		$term = null;
		if ( isset( $given['id'] ) && ctype_digit( $given['id'] ) ) {
			$term = get_term( (int) $given['id'], $kind['taxonomy'] );
		} elseif ( isset( $given['slug'] ) ) {
			$term = get_term_by( 'slug', rawurldecode( $given['slug'] ), $kind['taxonomy'] );
		} elseif ( isset( $given['path'] ) ) {
			$slugs = explode( '/', trim( rawurldecode( $given['path'] ), '/' ) );
			$term  = get_term_by( 'slug', (string) end( $slugs ), $kind['taxonomy'] );
			if ( $term instanceof \WP_Term && $this->term_chain( $term ) !== $slugs ) {
				$term = null;
			}
		}
		if ( ! $term instanceof \WP_Term || ( isset( $given['slug'] ) && isset( $given['id'] ) && $term->slug !== rawurldecode( $given['slug'] ) ) ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
			return array( 'error' => '404' );
		}

		return array(
			'taxonomy' => $kind['taxonomy'],
			'term'     => $term->slug,
		) + array_diff_key(
			$vars,
			array(
				'taxonomy' => 1,
				'term'     => 1,
			)
		);
	}

	/**
	 * A SpacePress term's archive (ruling 30) lists the items of its attached kinds that have a `url` of
	 * their own, each kind's under its read rule for this viewer; core would list none of them, since
	 * SpacePress's post types are left out of searches.
	 */
	public function termArchive( \WP_Query $query ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( is_admin() || ! $query->is_main_query() || ! $query->is_tax() ) {
			return;
		}
		$taxonomy = (string) $query->get( 'taxonomy' );
		$kind     = null;
		foreach ( $this->terms as $n => $t ) {
			if ( $t['taxonomy'] === $taxonomy ) {
				$kind = $n;
			}
		}
		if ( null === $kind ) {
			return;
		}
		$viewer = CoreAccess::viewer();
		$types  = $clauses = array(); // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
		foreach ( $this->plugin->schema->collection( $kind )['wp']['on'] ?? array() as $attached ) {
			if ( ! isset( $this->kinds[ $attached ] ) ) {
				continue;
			}
			$scope = null === $viewer ? false : CoreAccess::postClauses( $attached, 'read', $viewer );
			if ( false === $scope ) {
				continue;
			}
			$type    = $this->kinds[ $attached ]['type'];
			$types[] = $type;
			if ( is_array( $scope ) ) {
				$clauses[ $type ] = $scope;
			}
		}
		$query->set( 'post_type', array() === $types ? array( 'sp__none' ) : $types );
		if ( array() !== $clauses ) {
			$conn   = $this->plugin->connection();
			$filter = static function ( array $wp_clauses, \WP_Query $q ) use ( $query, $clauses, $conn, &$filter ): array {
				global $wpdb;
				if ( $q !== $query ) {
					return $wp_clauses;
				}
				remove_filter( 'posts_clauses', $filter, 10 );
				foreach ( $clauses as $type => $sp ) {
					if ( '' === ( $sp['whereJoins'] ?? $sp['joins'] ?? '' ) ) {
						$where                = $conn->inlineParams( $sp['where'], $sp['params'] );
						$wp_clauses['where'] .= $wpdb->prepare( " AND ({$wpdb->posts}.post_type <> %s", $type ) . ' OR (' . $where . '))';
					} else {
						$sub_w                = $conn->inlineParams( $sp['subWhere'], $sp['params'] );
						$wp_clauses['where'] .= $wpdb->prepare( " AND ({$wpdb->posts}.post_type <> %s", $type )
							. " OR EXISTS (SELECT 1 FROM `{$wpdb->posts}` {$sp['subAlias']}{$sp['subJoins']} WHERE {$sp['subAlias']}.ID = {$wpdb->posts}.ID AND ({$sub_w})))";
					}
				}

				return $wp_clauses;
			};
			add_filter( 'posts_clauses', $filter, 10, 2 );
		}
	}

	private function term_chain( \WP_Term $term ): array {
		$slugs = array( $term->slug );
		foreach ( get_ancestors( $term->term_id, $term->taxonomy, 'taxonomy' ) as $ancestor ) {
			$parent = get_term( $ancestor, $term->taxonomy );
			if ( $parent instanceof \WP_Term ) {
				array_unshift( $slugs, $parent->slug );
			}
		}

		return $slugs;
	}

	public function termLink( string $link, mixed $term, string $taxonomy ): string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		foreach ( $this->terms as $name => $kind ) {
			if ( $kind['taxonomy'] === $taxonomy && $term instanceof \WP_Term ) {
				return user_trailingslashit( home_url( $this->termPath( $name, $term ) ) );
			}
		}
		return $link;
	}

	public function termPath( string $name, \WP_Term $term ): ?string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( ! isset( $this->terms[ $name ] ) ) {
			return null; }
		$parts = array();
		foreach ( $this->terms[ $name ]['segments'] as $segment ) {
			$parts[] = match ( $segment ) {
				':slug' => rawurlencode( $term->slug ),
				':id' => (string) $term->term_id,
				':path' => implode( '/', array_map( 'rawurlencode', $this->term_chain( $term ) ) ),
				default => $segment,
			};
		}
		return '/' . implode( '/', $parts );
	}

	public function link( string $link, \WP_Post $post ): string {
		foreach ( $this->kinds as $name => $kind ) {
			if ( $kind['type'] !== $post->post_type ) {
				continue;
			}
			$url = $this->build( $name, $post );
			return $url ?? $link;
		}
		return $link;
	}

	public function path( string $name, \WP_Post $post ): ?string {
		$parts = array();
		$date  = strtotime( '0000-00-00 00:00:00' !== $post->post_date_gmt ? $post->post_date_gmt . ' UTC' : $post->post_date );
		foreach ( $this->kinds[ $name ]['segments'] as $segment ) {
			if ( ! str_starts_with( $segment, ':' ) ) {
				$parts[] = $segment;
				continue;
			}
			$field = substr( $segment, 1 );
			$value = match ( $field ) {
				'slug', 'path' => $post->post_name,
				'id' => (string) $post->ID,
				'year' => gmdate( 'Y', (int) $date ),
				'month' => gmdate( 'm', (int) $date ),
				'day' => gmdate( 'd', (int) $date ),
				default => self::field( $name, $post, $field ),
			};
			if ( null === $value || '' === $value ) {
				return null;
			}
			$parts[] = 'path' === $field ? implode( '/', array_map( 'rawurlencode', explode( '/', get_page_uri( $post ) ?: $value ) ) ) : rawurlencode( $value ); // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
		}
		if ( self::root( $this->kinds[ $name ] ) ) {
			$first = strtolower( rawurldecode( explode( '/', $parts[0] ?? '', 2 )[0] ) );
			if ( in_array( $first, $this->kinds[ $name ]['reserved'], true ) || str_starts_with( $first, 'wp-' ) ) {
				return null;
			}
		}
		return '/' . implode( '/', $parts );
	}

	public function prime( string $name, array $ids ): void {
		$columns = Plugin::instance()?->schema->collection( $name )['columns'] ?? array();
		$meta    = false;
		foreach ( $this->kinds[ $name ]['segments'] ?? array() as $segment ) {
			if ( ! str_starts_with( $segment, ':' ) || in_array( $segment, array( ':slug', ':path', ':id', ':year', ':month', ':day' ), true ) ) {
				continue;
			}
			[$column, $through] = array_pad( explode( '.', substr( $segment, 1 ), 2 ), 2, null );
			$meta               = $meta || ! ( 'slug' === $through && PostMeta::terms( $columns[ $column ] ?? array() ) );
		}
		_prime_post_caches( $ids, false, $meta );
	}

	private function build( string $name, \WP_Post $post ): ?string {
		$path = $this->path( $name, $post );
		return null === $path ? null : user_trailingslashit( home_url( $path ) );
	}

	public static function patternReadable( array $spec, \SpacePress\Viewer $viewer ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		foreach ( explode( '/', trim( (string) $spec['url'], '/' ) ) as $segment ) {
			if ( ! str_starts_with( $segment, ':' ) ) {
				continue;
			}
			[$field, $through] = array_pad( explode( '.', substr( $segment, 1 ), 2 ), 2, null );
			$column            = match ( $field ) {
				'slug', 'path' => $spec['slug'] ?? null,
				'id', 'year', 'month', 'day' => null,
				default => $field,
			};
			if ( null !== $column && isset( $spec['columns'][ $column ] ) && \SpacePress\FieldAccess::mayHide( $spec['columns'][ $column ], $viewer ) ) {
				return false;
			}
			$target = 'slug' === $through && null !== $column ? ( $spec['columns'][ $column ]['references']['collection'] ?? null ) : null;
			if ( null !== $target ) {
				$schema      = Plugin::instance()?->schema;
				$target_spec = null !== $schema && $schema->hasCollection( $target ) ? $schema->collection( $target ) : null;
				$slug        = $target_spec['slug'] ?? null;
				if ( null === $target_spec || ( null !== $slug && isset( $target_spec['columns'][ $slug ] ) && \SpacePress\FieldAccess::mayHide( $target_spec['columns'][ $slug ], $viewer ) ) ) {
					return false;
				}
			}
		}

		return true;
	}

	private static function field( string $kind, \WP_Post $post, string $field ): ?string {
		[$column, $through] = array_pad( explode( '.', $field, 2 ), 2, null );
		$def                = Plugin::instance()?->schema->collection( $kind )['columns'][ $column ] ?? array();
		if ( 'slug' === $through && PostMeta::terms( $def ) ) {
			$taxonomy = (string) ( Plugin::instance()?->schema->collection( $def['references']['collection'] )['wp']['taxonomy'] ?? '' );
			$terms    = wp_get_object_terms(
				$post->ID,
				$taxonomy,
				array(
					'orderby' => 'term_order',
					'order'   => 'ASC',
				)
			);

			return is_array( $terms ) && ( $terms[0] ?? null ) instanceof \WP_Term ? $terms[0]->slug : null;
		}
		$value = get_post_meta( $post->ID, 'sp_' . $column, true );
		if ( 'slug' === $through && is_numeric( $value ) ) {
			$target = get_post( (int) $value );
			return $target instanceof \WP_Post && 'publish' === $target->post_status ? $target->post_name : null;
		}
		return is_scalar( $value ) ? (string) $value : null;
	}

	public function oldSlug(): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$name = get_query_var( 'name' );
		$type = get_query_var( 'post_type' );
		$kind = null;
		foreach ( $this->kinds as $n => $k ) {
			if ( $k['type'] === $type ) {
				$kind = $n;
			}
		}
		$queried = is_singular() ? get_queried_object() : null;
		if ( null === $kind && $queried instanceof \WP_Post ) {
			foreach ( $this->kinds as $n => $k ) {
				if ( $k['type'] === $queried->post_type ) {
					$kind = $n;
				}
			}
		}
		if ( null === $kind ) {
			return;
		}
		if ( is_404() && is_string( $name ) && '' !== $name ) {
			global $wpdb;
			$type = $this->kinds[ $kind ]['type'];
			$id   = (int) $wpdb->get_var(
				$wpdb->prepare(
					"SELECT ID FROM {$wpdb->posts} WHERE post_type = %s AND post_status = 'publish' AND post_name = %s LIMIT 1",
					$type,
					$name,
				)
			);
			$id   = $id ? $id : (int) $wpdb->get_var(
				$wpdb->prepare(
					"SELECT p.ID FROM {$wpdb->posts} p JOIN {$wpdb->postmeta} m ON m.post_id = p.ID AND m.meta_key = '_wp_old_slug'
                 WHERE p.post_type = %s AND p.post_status = 'publish' AND m.meta_value = %s ORDER BY p.ID DESC LIMIT 1",
					$type,
					$name,
				)
			);
			$post = $id > 0 ? get_post( $id ) : null;
			if ( $post instanceof \WP_Post && ( $url = $this->build( $kind, $post ) ) !== null ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
				$this->move( $kind, $post, $url );
			}
			return;
		}
		$post = get_queried_object();
		if ( ! is_singular() || ! $post instanceof \WP_Post || $post->post_type !== $this->kinds[ $kind ]['type'] ) {
			return;
		}
		$want     = $this->path( $kind, $post );
		$raw_path = strtok( (string) ( $_SERVER['REQUEST_URI'] ?? '/' ), '?' );
		$have     = '/' . trim( is_string( $raw_path ) ? $raw_path : '/', '/' );
		$home     = rtrim( (string) wp_parse_url( home_url( '/' ), PHP_URL_PATH ), '/' );
		if ( '' !== $home && str_starts_with( $have, $home ) ) {
			$have = substr( $have, strlen( $home ) ) ?: '/'; // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
		}
		if ( null !== $want && rawurldecode( $have ) !== rawurldecode( $want ) ) {
			$this->move( $kind, $post, (string) $this->build( $kind, $post ) );
		}
	}

	private function move( string $kind, \WP_Post $post, string $url ): void {
		if ( AppRouter::instance()?->moveTo( $url ) === true ) {
			return;
		}
		$viewer = CoreAccess::viewer();
		if ( null === $viewer || ! self::published( $post ) || ! Db::instance()->permits( $kind, 'read', $post->ID, $viewer ) ) {
			return;
		}
		wp_safe_redirect( $url, 301 );
		exit;
	}

	public static function backendOnly(): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( is_admin() || is_feed() || is_robots() || ( defined( 'REST_REQUEST' ) && REST_REQUEST ) ) {
			return;
		}
		global $wp_query;
		$wp_query->set_404();
		status_header( 404 );
		nocache_headers();
		header( 'Content-Type: text/plain; charset=utf-8' );
		header( 'X-Robots-Tag: noindex' );
		echo "This site has no public pages.\n";
		exit;
	}

	private static function external( string $frontend ): void {
		if ( is_admin() || is_feed() || is_robots() || ( defined( 'REST_REQUEST' ) && REST_REQUEST ) || is_preview() ) {
			return;
		}
		$uri  = (string) ( $_SERVER['REQUEST_URI'] ?? '/' );
		$home = rtrim( (string) wp_parse_url( home_url( '/' ), PHP_URL_PATH ), '/' );
		if ( '' !== $home && str_starts_with( $uri, $home ) ) {
			$uri = substr( $uri, strlen( $home ) ) ?: '/'; // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
		}
		nocache_headers();
		wp_redirect( rtrim( $frontend, '/' ) . '/' . ltrim( $uri, '/' ), 308 );
		exit;
	}

	public static function rebase( string $url, string $frontend ): string {
		$home = untrailingslashit( home_url() );
		if ( ! str_starts_with( $url, $home ) ) {
			return $url;
		}
		return rtrim( $frontend, '/' ) . '/' . ltrim( substr( $url, strlen( $home ) ), '/' );
	}
}
