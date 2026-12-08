<?php

declare(strict_types=1);

namespace SpacePress\Identity;

final class Plugin {

	/**
	 * Identity's authenticator as a Two Factor method ({@see TwoFactorProvider}). A key without
	 * backslashes: Two Factor stores it in user meta and in the WordPress session, and WordPress's
	 * meta writes unslash what they store. Here, not on the provider, so reading it never loads a
	 * class that extends Two Factor's (a site without Two Factor has none).
	 */
	public const TWO_FACTOR_KEY                     = 'SpacePress_Identity_TwoFactorProvider';
	public const VERSION                            = '1.0.1';
	private static ?\WP_Error $authentication_error = null;
	public static DB $db;
	public static Accounts $accounts;
	public static Sessions $sessions;
	public static Security $security;
	public static Api $api;
	private static \WP_User|\WP_Error|null $application_password = null;
	public static function applicationPassword(): \WP_User|\WP_Error|null { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return self::$application_password;
	}
	public static function authenticationError(): ?\WP_Error { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$application = self::$application_password;
		return self::$authentication_error ?? ( is_wp_error( $application ) && $application->get_error_code() === 'storage_unavailable' ? $application : null );
	}
	private static function refusal( Failure $error ): \WP_Error {
		return new \WP_Error( $error->kind, $error->getMessage(), array( 'status' => $error->status ) );
	}
	public static function managed(): bool {
		return class_exists( \SpacePress\Loader\Loader::class, false ) && \SpacePress\Loader\Loader::loaded() !== null;
	}

	public static function install(): void {
		self::install_storage();
		Keys::current();
		Accounts::provisionPasswordHash();
	}

	private static function install_storage(): void {
		if ( ! Schema::ready() && self::storageCurrent() ) {
			Schema::migrate( self::$db );
		}
	}

	// phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Keep the name used by the identity bootstrap.
	public static function storageCurrent(): bool {
		$upgrade = get_option( 'sp_brand_upgrade', 0 );

		return 'started' !== $upgrade && ( (int) $upgrade > 0 || ! Legacy::stored() );
	}

	public static function boot( string $file ): void {
		global $wpdb;
		self::$db       = new DB( $wpdb );
		self::$security = new Security( self::$db );
		self::$accounts = new Accounts( self::$db, self::$security );
		if ( ! self::managed() ) {
			wp_prime_option_caches( array( 'sp_identity_schema_version', ...Accounts::INSTALL_OPTIONS ) );
			add_action( 'plugins_loaded', array( Accounts::class, 'provisionPasswordHash' ) );
		}
		add_filter(
			'cron_schedules',
			static function ( array $schedules ): array {
				$schedules['sp_identity_minute'] = array(
					'interval' => 60,
					'display'  => 'Every minute',
				);
				return $schedules;
			}
		);
		add_action( 'sp_identity_password_inventory', array( Accounts::class, 'inventoryPasswordHashes' ) );
		self::$sessions = new Sessions( self::$db, self::$security );
		self::$api      = new Api(
			self::$db,
			self::$accounts,
			self::$sessions,
			self::$security,
			new Mfa( self::$db, self::$security ),
		);
		if ( ! self::managed() ) {
			self::install_storage();
			if ( ! Legacy::settled() && ! Legacy::stored() ) {
				Legacy::settle();
			} elseif ( ! Legacy::settled() ) {
				add_action(
					'plugins_loaded',
					static function (): void {
						global $wpdb;
						try {
							Legacy::move( $wpdb );
							self::install_storage();
						} catch ( \Throwable $failure ) {
							error_log( '[spacepress] ' . $failure->getMessage() );
							add_action( 'admin_notices', static fn () => current_user_can( 'manage_options' ) && printf( '<div class="notice notice-error"><p>%s</p></div>', esc_html( 'SpacePress Identity: ' . $failure->getMessage() ) ) );
						}
					},
					2
				);
			}
		}
		add_action( 'rest_api_init', array( self::$api, 'register' ) );
		add_filter(
			'rest_pre_serve_request',
			static function ( $served, $result, $request ) {
				if (
					str_starts_with(
						$request->get_route(),
						'/' . Api::apiNamespace() . '/',
					)
				) {
					header_remove( 'Access-Control-Allow-Origin' );
					header_remove( 'Access-Control-Allow-Credentials' );
					header( 'Vary: Origin', false );
					self::cors( true );
				}
				return $served;
			},
			20,
			3,
		);
		add_action( 'template_redirect', fn() => self::page( $file ), 0 );
		add_filter(
			'admin_body_class',
			static fn( $classes ) => $classes .
				( ( $_GET['page'] ?? '' ) === 'spacepress-identity'
					? ' zi-admin-screen'
					: '' ),
		);
		add_action(
			'admin_menu',
			static function () use ( $file ) {
				add_menu_page(
					'Identity',
					'Identity',
					'manage_options',
					'spacepress-identity',
					fn() => self::admin_page( $file ),
					'dashicons-admin-users',
					3,
				);
			}
		);
		$buckets  = static fn( string $login ): array => array(
			'wp-password:' . Security::clientIp(),
			'wp-password-account:' . strtolower( $login ),
		);
		$ownCodes = array( 'rate_limited', 'storage_unavailable', 'storage_conflict', 'identity_mfa_required', 'account_unavailable' ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve naming style.
		$attempt  = null;
		add_filter(
			'authenticate',
			static function ( $user, $login = '', $password = '' ) use ( $buckets, &$attempt ) {
				$attempt = null;
				if ( ! is_string( $login ) || ! is_string( $password ) || '' === $login || '' === $password ) {
					return $user;
				}
				$reserved = array();
				try {
					foreach ( $buckets( $login ) as $bucket ) {
						$slot = self::$security->reserve( $bucket );
						if ( ! $slot['allowed'] ) {
							foreach ( $reserved as [$b, $created, $prev, $expires] ) {
								self::$security->release( $b, $created, $prev, $expires );
							}
							$attempt = array(
								'reserved' => array(),
								'refusal'  => self::refusal( new Failure( 'rate_limited', 'Too many attempts. Try again later.', 429 ) ),
								'counted'  => true,
							);
							return $user;
						}
						$reserved[] = array( $bucket, $slot['created'], $slot['prev_expires_at'], $slot['expires_at'] );
					}
				} catch ( Failure $e ) {
					foreach ( $reserved as [$b, $created, $prev, $expires] ) {
						try {
							self::$security->release( $b, $created, $prev, $expires );
						} catch ( Failure ) {
						}
					}
					$attempt = array(
						'reserved' => array(),
						'refusal'  => self::refusal( $e ),
						'counted'  => true,
					);
					return $user;
				}
				$attempt = array(
					'reserved' => $reserved,
					'refusal'  => null,
					'counted'  => true,
				);
				return $user;
			},
			5,
			3,
		);
		add_filter(
			'authenticate',
			static function ( $user ) use ( &$attempt ) {
				if ( is_array( $attempt ) && null !== $attempt['refusal'] ) {
					return $attempt['refusal'];
				}
				return $user;
			},
			30,
			1,
		);
		add_filter(
			'authenticate',
			static function ( $user ) use ( $ownCodes, &$attempt ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve naming style.
				if ( ! is_array( $attempt ) ) {
					return $user;
				}
				$release = $user instanceof \WP_User
					|| ( $user instanceof \WP_Error && array_intersect( $user->get_error_codes(), $ownCodes ) !== array() ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve naming style.
				if ( $release && array() !== $attempt['reserved'] ) {
					foreach ( $attempt['reserved'] as [$bucket, $created, $prev, $expires] ) {
						try {
							self::$security->release( $bucket, $created, $prev, $expires );
						} catch ( Failure ) {
						}
					}
					$attempt['reserved'] = array();
				}
				if ( $user instanceof \WP_User ) {
					$attempt = null;
				}
				return $user;
			},
			200,
			1,
		);
		add_action(
			'wp_login_failed',
			static function ( $login, $error = null ) use ( $buckets, $ownCodes, &$attempt ): void { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve naming style.
				$already_counted = is_array( $attempt ) && $attempt['counted'];
				$attempt         = null;
				if ( $already_counted ) {
					return;
				}
				if ( ! is_string( $login ) || '' === $login || ( $error instanceof \WP_Error && array_intersect( $error->get_error_codes(), $ownCodes ) ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve naming style.
					return;
				}
				foreach ( $buckets( $login ) as $bucket ) {
					try {
						self::$security->limit( $bucket, PHP_INT_MAX );
					} catch ( Failure ) {
					}
				}
			},
			10,
			2,
		);
		add_filter(
			'authenticate',
			static function ( $user, $login, $password ) {
				if (
					$user instanceof \WP_User ||
					! is_string( $login ) ||
					! is_email( $login )
				) {
					return $user;
				}
				if (
					is_wp_error( $user ) &&
					array_diff(
						$user->get_error_codes(),
						array(
							'invalid_username',
							'invalid_email',
							'incorrect_password',
						)
					)
				) {
					return $user;
				}
				try {
					$uid = self::$accounts->owner( $login );
				} catch ( Failure $e ) {
					return self::refusal( $e );
				}
				$account = $uid ? get_userdata( $uid ) : false;
				// Core already checked this account's password: checking it again would make a
				// wrong password for a known address slower than for an unknown one.
				if ( $account && is_wp_error( $user ) && $user->get_error_code() === 'incorrect_password'
					&& (int) ( get_user_by( 'email', $login )->ID ?? 0 ) === $uid ) {
					return $user;
				}
				return $account
					? wp_authenticate_username_password(
						null,
						$account->user_login,
						$password,
					)
					: $user;
			},
			21,
			3,
		);
		add_filter(
			'authenticate',
			static function ( $user ) {
				if ( $user instanceof \WP_User ) {
					try {
						$row = self::$db->row(
							'SELECT status FROM ' .
								self::$db->prefix .
								'accounts WHERE wp_user_id=%d',
							$user->ID,
						);
					} catch ( Failure $e ) {
						return self::refusal( $e );
					}
					if ( $row && 'active' !== $row['status'] ) {
						return new \WP_Error(
							'account_unavailable',
							'This account is unavailable.',
						);
					}
				}
				return $user;
			},
			100,
		);
		add_filter(
			'wp_authenticate_user',
			static function ( $user, $password ) {
				try {
					if (
						$user instanceof \WP_User &&
						( new Mfa( self::$db, self::$security ) )->enabled(
							(int) $user->ID,
						)
					) {
						// Core runs this filter before it checks the password: only someone who
						// knows it learns that the account exists and has a second factor.
						if ( ! wp_check_password( (string) $password, $user->user_pass, $user->ID ) ) {
							return new \WP_Error( 'incorrect_password', __( '<strong>Error:</strong> Invalid username, email address or incorrect password.' ) );
						}
						// wp-login.php asks for the factor itself when Two Factor will: it sends no
						// cookie until the code checks out ({@see TwoFactorProvider}). Anywhere else
						// (XML-RPC, a plugin calling wp_authenticate), a password alone is refused.
						if ( self::second_step( $user ) ) {
							return $user;
						}
						return new \WP_Error(
							'identity_mfa_required',
							"This account needs its second factor, which this sign-in can't ask for.",
						);
					}
					return $user;
				} catch ( Failure $e ) {
					return self::refusal( $e );
				}
			},
			100,
			2,
		);
		add_filter( 'two_factor_provider_classname_' . self::TWO_FACTOR_KEY, static fn () => TwoFactorProvider::class );
		add_filter(
			'two_factor_providers',
			static fn ( $providers ) => is_array( $providers )
			// No path: Two Factor finds the class through identity's autoloader.
			? $providers + array( self::TWO_FACTOR_KEY => '' )
			: $providers,
			20
		);
		add_filter(
			'two_factor_enabled_providers_for_user',
			static function ( $enabled, $uid ) {
				try {
					if ( ( new Mfa( self::$db, self::$security ) )->enabled( (int) $uid ) ) {
						return array( self::TWO_FACTOR_KEY );
					}
				} catch ( Failure ) {
					// Storage can't say: Two Factor's own methods decide, and the password check
					// above still refuses an account whose factor can't be asked for.
				}
				return $enabled;
			},
			PHP_INT_MAX,
			2
		);
		$identityCookie = static function ( ?int $keepFor ): void { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			$secret = (string) ( $_COOKIE[ Sessions::cookieName() ] ?? '' );
			if ( '' === $secret ) {
				return;
			}
			try {
				$session = self::$sessions->find( $secret );
				if ( $session && (int) $session['wp_user_id'] === $keepFor ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
					return;
				}
				if ( $session && null === $keepFor ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
					self::$sessions->revoke( (int) $session['wp_user_id'], (string) $session['id'] );
				}
			} catch ( Failure ) {
			}
			if ( ! headers_sent() ) {
				Sessions::cookie( '', time() - 3600 );
			}
			unset( $_COOKIE[ Sessions::cookieName() ] );
		};
		add_action( 'wp_login', static fn ( $login, $user ) => $identityCookie( $user instanceof \WP_User ? (int) $user->ID : 0 ), 10, 2 ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		add_action( 'wp_logout', static fn () => $identityCookie( null ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		add_action(
			'login_form',
			static function (): void {
				$redirect = is_string( $_REQUEST['redirect_to'] ?? null ) ? wp_unslash( $_REQUEST['redirect_to'] ) : '';
				if ( $redirect !== self::url( '' ) && ! str_starts_with( $redirect, self::url( '/' ) ) && ! str_starts_with( $redirect, self::url( '?' ) ) ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
					return;
				}
				$prefix = self::url( '/authorize?' );
				$return = str_starts_with( $redirect, $prefix ) ? Providers::continuation( substr( $redirect, strlen( self::url( '' ) ) ) ) : '';
				$url    = add_query_arg(
					array_filter(
						array(
							'methods'   => '1',
							'return_to' => '' !== $return ? rawurlencode( $return ) : null,
						)
					),
					self::url( '' )
				);
				echo '<p class="spacepress-identity-methods"><a href="' . esc_url( $url ) . '">' . esc_html__( 'Sign in with an email code, a passkey or another account', 'spacepress-identity' ) . '</a></p>';
			}
		);
		$rememberPassword = static function ( $uid ): void { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			$user = get_userdata( (int) $uid );
			if ( $user instanceof \WP_User ) {
				Accounts::rememberPasswordHash( $user->user_pass );
			}
		};
		add_action( 'user_register', $rememberPassword ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		add_action( 'profile_update', $rememberPassword ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		add_action( 'wp_set_password', static fn ( $password, $uid ) => $rememberPassword( $uid ), 10, 2 ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		// Every WordPress user write inside an identity transaction is recorded, so a rollback
		// (identity's own or its host's) clears what the object cache learned from it.
		$touched = static function ( $uid ): void {
			if ( self::$db->inTransaction() && (int) $uid > 0 ) {
				self::$db->touch( (int) $uid );
			}
		};
		foreach ( array( 'profile_update', 'user_register', 'wp_set_password', 'set_user_role', 'added_user_meta', 'updated_user_meta', 'deleted_user_meta' ) as $hook ) {
			add_action(
				$hook,
				static function ( ...$args ) use ( $hook, $touched ): void {
					$touched(
						match ( $hook ) {
							'wp_set_password' => $args[1] ?? 0,
							'added_user_meta', 'updated_user_meta' => $args[1] ?? 0,
							'deleted_user_meta' => $args[1] ?? 0,
							default => $args[0] ?? 0,
						}
					);
				},
				1,
				4
			);
		}
		add_action( 'delete_user', static fn ( $uid ) => self::$accounts->forgetUser( (int) $uid ) );
		$passwordChanged = static function ( $user ): void { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			$uid = $user instanceof \WP_User ? (int) $user->ID : (int) $user;
			if ( $uid > 0 && self::$db->row( 'SELECT wp_user_id FROM ' . self::$db->prefix . 'accounts WHERE wp_user_id=%d', $uid ) ) {
				self::$sessions->revoke( $uid );
			}
		};
		add_action( 'wp_set_password', static fn ( $password, $uid ) => $passwordChanged( (int) $uid ), 10, 2 ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		add_action( 'after_password_reset', static fn ( $user ) => $passwordChanged( $user ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		add_action(
			'profile_update',
			static function ( $uid, $old ) use ( $passwordChanged ): void { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				$now = get_userdata( (int) $uid );
				if ( $now && $old instanceof \WP_User && $now->user_pass !== $old->user_pass ) {
					$passwordChanged( (int) $uid ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				}
			},
			10,
			2
		);
		add_filter( 'wp_is_application_passwords_available_for_user', static fn ( $available, $user ) => $available && ! ( $user instanceof \WP_User && in_array( 'sp_guest', (array) $user->roles, true ) ), 10, 2 );
		// Application passwords skip the `authenticate` filter; refuse inactive accounts here too.
		add_action(
			'wp_authenticate_application_password_errors',
			static function ( $error, $user ) {
				try {
					if ( $user instanceof \WP_User && ! in_array( self::$accounts->status( (int) $user->ID ), array( 'active', 'none' ), true ) ) {
						$error->add( 'account_unavailable', 'This account is unavailable.', array( 'status' => 403 ) );
					}
				} catch ( Failure $e ) {
					$error->add( $e->kind, $e->getMessage(), array( 'status' => $e->status ) );
				}
			},
			10,
			2
		);
		// Core's users controller ignores an error from rest_pre_insert_user on update, so stop
		// the request before its callback runs.
		add_filter(
			'rest_request_before_callbacks',
			static function ( $response, $handler, $request ) {
				if ( ! $request instanceof \WP_REST_Request || $request->get_param( 'password' ) === null
				|| ! preg_match( '#^/wp/v2/users/(me|\d+)$#i', $request->get_route(), $m ) ) {
					return $response;
				}
				$id = strtolower( $m[1] ) === 'me' ? get_current_user_id() : (int) $m[1];
				return $id > 0 && Accounts::isGuest( $id )
				? new \WP_Error( 'guest_account', 'Add your email first to save this account.', array( 'status' => 403 ) )
				: $response;
			},
			10,
			3
		);
		add_action(
			'user_profile_update_errors',
			static function ( $errors, $update, $user ) {
				if ( $update && ! empty( $user->user_pass ) && Accounts::isGuest( (int) $user->ID ) ) {
					$errors->add( 'guest_account', 'Add your email first to save this account.' );
				}
			},
			10,
			3
		);
		add_action(
			'application_password_did_authenticate',
			static function ( $user ): void {
				self::$application_password = $user instanceof \WP_User ? $user : null;
			}
		);
		add_action(
			'application_password_failed_authentication',
			static function ( $error ): void {
				self::$application_password = $error instanceof \WP_Error ? $error : null;
			}
		);
		add_filter( 'determine_current_user', array( Bearer::class, 'resolve' ), 20 );
		add_filter( 'rest_authentication_errors', array( Bearer::class, 'errors' ), 20 );
		add_filter(
			'determine_current_user',
			static function ( $uid ) {
				self::$authentication_error = null;
				if ( ! $uid ) {
					return $uid;
				}
				try {
					if ( ! in_array( self::$accounts->status( (int) $uid ), array( 'active', 'none' ), true ) ) {
						self::$authentication_error = new \WP_Error( 'suspended', 'This account is suspended.', array( 'status' => 403 ) );
						return 0;
					}
				} catch ( Failure $e ) {
					self::$authentication_error = self::refusal( $e );
					return 0;
				}
				return $uid;
			},
			PHP_INT_MAX
		);
		add_filter( 'rest_authentication_errors', static fn ( $error ) => self::authenticationError() ?? $error, 99 );
		add_action(
			'sp_identity_maintenance',
			fn() => ( new Maintenance( self::$db, self::$security ) )->run(),
		);
		add_filter(
			'wp_privacy_personal_data_exporters',
			static function (
				$exporters,
			) {
				$exporters['spacepress-identity'] = array(
					'exporter_friendly_name' => 'Identity',
					'callback'               => static function ( $email ) {
						$uid = self::$accounts->owner( $email );
						return array(
							'data' => $uid
								? array(
									array(
										'group_id'    => 'identity',
										'group_label' => 'Identity account',
										'item_id'     => 'identity-' . $uid,
										'data'        => array(
											array(
												'name'  => 'Account',
												'value' => wp_json_encode(
													( new Privacy(
														self::$db,
														self::$security,
													) )->export( $uid ),
												),
											),
										),
									),
								)
								: array(),
							'done' => true,
						);
					},
				);
				return $exporters;
			}
		);
		add_filter(
			'wp_privacy_personal_data_erasers',
			static function (
				$erasers,
			) {
				$erasers['spacepress-identity'] = array(
					'eraser_friendly_name' => 'Identity',
					'callback'             => static function ( $email ) {
						$uid = self::$accounts->owner( $email );
						if ( ! $uid ) {
							return array(
								'items_removed'  => false,
								'items_retained' => false,
								'messages'       => array(),
								'done'           => true,
							);
						}
						try {
							( new Privacy( self::$db, self::$security ) )->erase( $uid );
							return array(
								'items_removed'  => true,
								'items_retained' => false,
								'messages'       => array(
									'Identity data erased; authored content retains an anonymous WordPress author.',
								),
								'done'           => true,
							);
						} catch ( Failure $e ) {
							return array(
								'items_removed'  => false,
								'items_retained' => true,
								'messages'       => array( $e->getMessage() ),
								'done'           => true,
							);
						}
					},
				);
				return $erasers;
			}
		);
		add_action(
			'wp_abilities_api_init',
			static function () {
				if ( function_exists( 'wp_register_ability' ) ) {
					wp_register_ability(
						'spacepress-identity/account',
						array(
							'label'               => 'Get identity account',
							'description'         => 'Read a WordPress identity account.',
							'input_schema'        => array(
								'type'       => 'object',
								'properties' => array( 'id' => array( 'type' => 'integer' ) ),
								'required'   => array( 'id' ),
							),
							'permission_callback' => fn() => current_user_can(
								'list_users',
							),
							'execute_callback'    => fn(
							$input,
							) => self::$accounts->profile( (int) $input['id'] ),
						)
					);
				}
			}
		);
		if ( defined( 'WP_CLI' ) && WP_CLI ) {
			$register = static fn() => \SpacePress\Wp\Runtime::command(
				'identity',
				Cli::run( ... ),
			);
			did_action( 'sp_runtime_loaded' )
				? $register()
				: add_action( 'sp_runtime_loaded', $register );
			add_action(
				'plugins_loaded',
				static function () {
					if ( did_action( 'sp_runtime_loaded' ) ) {
						return;
					}
					\WP_CLI::add_command(
						'spacepress',
						static function ( array $args, array $flags ) {
							if ( ( $args[0] ?? '' ) !== 'identity' ) {
								\WP_CLI::error(
									'Only wp spacepress identity is available without the spacepress-runtime plugin.',
								);
							}
							$code = Cli::run( array_slice( $args, 1 ), $flags );
							0 === $code || \WP_CLI::halt( $code );
						}
					);
				}
			);
		}
	}
	private static function second_step( \WP_User $user ): bool {
		if ( ( $GLOBALS['pagenow'] ?? '' ) !== 'wp-login.php' || ! class_exists( \Two_Factor_Core::class, false )
			|| ( defined( 'XMLRPC_REQUEST' ) && XMLRPC_REQUEST ) || ( defined( 'REST_REQUEST' ) && REST_REQUEST ) ) {
			return false;
		}
		$available = \Two_Factor_Core::get_available_providers_for_user( $user );
		return ! is_wp_error( $available ) && isset( $available[ self::TWO_FACTOR_KEY ] )
			&& \Two_Factor_Core::is_user_using_two_factor( $user );
	}
	public static function basePath(): string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$prefix =
			defined( 'SP_AUTH_PREFIX' ) &&
			is_string( SP_AUTH_PREFIX ) &&
			SP_AUTH_PREFIX !== ''
				? SP_AUTH_PREFIX
				: '/identity';
		if ( function_exists( 'apply_filters' ) ) {
			$filtered = apply_filters( 'sp_auth_prefix', $prefix );
			if ( is_string( $filtered ) && '' !== $filtered ) {
				$prefix = $filtered;
			}
		}
		$normalized = '/' . trim( $prefix, '/' );
		return '/' === $normalized ? '/identity' : $normalized;
	}
	private static function url( string $below ): string {
		return home_url( self::basePath() . $below );
	}
	public static function browserSession( bool $bridge = true ): ?array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$session = self::$sessions->find( (string) ( $_COOKIE[ Sessions::cookieName() ] ?? '' ) );
		$uid     = (int) wp_validate_auth_cookie( '', 'logged_in' );
		if ( $session && ( 0 === $uid || (int) $session['wp_user_id'] === $uid ) ) {
			return $session;
		}
		if ( $session ) {
			Sessions::cookie( '', time() - 3600 );
			unset( $_COOKIE[ Sessions::cookieName() ] );
		}
		if ( ! $bridge || ! Schema::ready() ) {
			return null;
		}
		$token = wp_get_session_token();
		$wp    = $uid > 0 && '' !== $token ? \WP_Session_Tokens::get_instance( $uid )->get( $token ) : null;
		if ( ! is_array( $wp ) || in_array( self::$accounts->status( $uid ), array( 'suspended', 'deletion_requested', 'deleted' ), true ) ) {
			return null;
		}
		// WordPress also creates sessions for sign-ins that bypass Two Factor. Two Factor records its
		// provider on the WordPress session, so only a session with Identity's provider can open
		// an Identity session for an account that has Identity MFA.
		if ( ( new Mfa( self::$db, self::$security ) )->enabled( $uid )
			&& ( ! in_array( $wp['two-factor-provider'] ?? null, array( self::TWO_FACTOR_KEY, Legacy::TWO_FACTOR_KEY ), true ) || empty( $wp['two-factor-login'] ) ) ) {
			return null;
		}
		self::$accounts->ensure( $uid );
		$verifier = WordPressSessions::verifier( $token );
		$created  = self::$sessions->reopen( $uid, $verifier )
			?? self::$sessions->create( $uid, (int) ( $wp['login'] ?? 0 ), (int) ( $wp['expiration'] ?? 0 ), $verifier );
		Sessions::cookie( $created['secret'], (int) $created['session']['expires_at'] );
		$_COOKIE[ Sessions::cookieName() ] = $created['secret'];
		return self::$sessions->find( $created['secret'] );
	}
	/**
	 * This request's URL, absolute: REQUEST_URI already holds a subdirectory install's path, so
	 * `home_url()` would add it twice.
	 */
	private static function here(): string {
		$home = wp_parse_url( home_url( '/' ) );
		$uri  = (string) ( $_SERVER['REQUEST_URI'] ?? self::basePath() );
		return $home['scheme'] . '://' . $home['host'] . ( isset( $home['port'] ) ? ':' . $home['port'] : '' )
			. ( str_starts_with( $uri, '/' ) ? $uri : '/' );
	}
	private static function logout(): never {
		$post  = 'POST' === $_SERVER['REQUEST_METHOD'];
		$query = $post ? $_POST : $_GET;
		$oauth = new OAuth( self::$db, self::$accounts );
		$request   = $oauth->logoutRequest( $query );
		$target    = $request['target'];
		$uid       = (int) wp_validate_auth_cookie( '', 'logged_in' );
		$session   = self::$sessions->find( (string) ( $_COOKIE[ Sessions::cookieName() ] ?? '' ) );
		$hint      = is_string( $query['id_token_hint'] ?? null ) ? Keys::verify( $query['id_token_hint'] ) : null;
		$named     = is_array( $hint ) && $uid > 0 && (string) ( $hint['sub'] ?? '' ) === (string) $uid;
		$confirmed = false;
		if ( $post && isset( $_POST['confirm'] ) ) {
			Api::checkOrigin( (string) ( $_SERVER['HTTP_ORIGIN'] ?? '' ), true, true );
			$confirmed = $uid > 0 && $uid === get_current_user_id() // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
				&& wp_verify_nonce( is_string( $_POST['csrf'] ?? null ) ? $_POST['csrf'] : '', 'spacepress-identity-logout' ) !== false;
			if ( ! $confirmed ) {
				throw new Failure( 'invalid_csrf', 'Refresh the page and try again.', 403 );
			}
		}
		if ( $uid > 0 && ! $named && ! $confirmed ) {
			status_header( 200 );
			echo '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Sign out</title></head><body><main class="consent"><h1>'
				/* translators: %s: Site name. */
				. esc_html( sprintf( __( 'Sign out of %s?', 'spacepress-identity' ), get_bloginfo( 'name' ) ) )
				. '</h1><form method="post">';
			foreach ( $query as $key => $value ) {
				if ( is_string( $value ) && 'csrf' !== $key && 'confirm' !== $key ) {
					echo '<input type="hidden" name="' . esc_attr( $key ) . '" value="' . esc_attr( $value ) . '">';
				}
			}
			echo '<input type="hidden" name="csrf" value="' . esc_attr( wp_create_nonce( 'spacepress-identity-logout' ) ) . '"><button name="confirm" value="1">'
				. esc_html__( 'Sign out', 'spacepress-identity' ) . '</button></form><a href="' . esc_url( home_url( '/' ) ) . '">'
				. esc_html__( 'Stay signed in', 'spacepress-identity' ) . '</a></main></body></html>';
			exit();
		}
		if ( $named || $confirmed ) {
			$oauth->endLogout( $request['claims'] );
		} elseif ( is_array( $hint ) ) {
			$oauth->endLogout( $hint, false );
		}
		if ( $session ) {
			self::$sessions->revoke( (int) $session['wp_user_id'], (string) $session['id'] );
		}
		Sessions::cookie( '', time() - 3600 );
		if ( $uid > 0 ) {
			\WP_Session_Tokens::get_instance( $uid )->destroy( wp_get_session_token() );
			wp_clear_auth_cookie();
		}
		wp_redirect( $target, 303 );
		exit();
	}
	private static function to_login( string $back ): never {
		if ( ! Schema::ready() && (int) wp_validate_auth_cookie( '', 'logged_in' ) > 0 ) {
			status_header( 503 );
			header( 'Retry-After: 30' );
			header( 'Content-Type: text/html; charset=utf-8' );
			echo '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'
				. esc_html__( 'Try again shortly', 'spacepress-identity' ) . '</title></head><body><main class="consent"><h1>'
				. esc_html__( 'Your account is being updated', 'spacepress-identity' ) . '</h1><p>'
				. esc_html__( 'This takes a moment. Try again shortly.', 'spacepress-identity' ) . '</p></main></body></html>';
			exit();
		}
		wp_redirect( wp_login_url( $back ) );
		exit();
	}
	public static function path(): string {
		return untrailingslashit( (string) wp_parse_url( home_url( self::basePath() ), PHP_URL_PATH ) );
	}
	private static function cors( bool $credentials ): void {
		$origin = (string) ( $_SERVER['HTTP_ORIGIN'] ?? '' );
		header( 'Vary: Origin', false );
		if ( ! OAuth::allowedOrigin( self::$db, $origin ) ) {
			return;
		}
		header( 'Access-Control-Allow-Origin: ' . $origin );
		header( 'Access-Control-Allow-Methods: GET, POST, PATCH, DELETE, OPTIONS' );
		header( 'Access-Control-Allow-Headers: content-type, authorization, x-identity-csrf' );
		header( 'Access-Control-Max-Age: 600' );
		if ( $credentials ) {
			header( 'Access-Control-Allow-Credentials: true' );
		}
	}
	/**
	 * Keep this response out of Batcache. It stores what a request without a WordPress cookie printed
	 * whatever its `Cache-Control` says, and the hosted screens and the API answer for the session
	 * in the identity cookie, which it doesn't know.
	 */
	public static function uncached(): void {
		if ( function_exists( 'batcache_cancel' ) ) {
			batcache_cancel();
		}
	}
	private static function json( array $data, int $status = 200 ): never {
		status_header( $status );
		header( 'Content-Type: application/json' );
		header( 'Cache-Control: no-store' );
		echo wp_json_encode( $data );
		exit();
	}
	private static function page( string $file ): void {
		$path = wp_parse_url( $_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH );
		$base = wp_parse_url( home_url( self::basePath() ), PHP_URL_PATH );
		if (
			'/.well-known/openid-configuration' !== $path &&
			! str_starts_with( $path, $base )
		) {
			return;
		}
		$canonical     = wp_parse_url( home_url() );
		$canonicalHost = // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			$canonical['host'] .
			( isset( $canonical['port'] ) ? ':' . $canonical['port'] : '' );
		if ( ( $_SERVER['HTTP_HOST'] ?? '' ) !== $canonicalHost ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			wp_safe_redirect(
				$canonical['scheme'] .
					'://' .
					$canonicalHost . // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
					( $_SERVER['REQUEST_URI'] ?? self::basePath() ),
				303,
			);
			exit();
		}
		if (
			! is_ssl() &&
			! (
				defined( 'SP_IDENTITY_DEV_HTTP' ) &&
				SP_IDENTITY_DEV_HTTP &&
				wp_get_environment_type() === 'local'
			)
		) {
			self::json( array( 'error' => 'https_required' ), 400 );
		}
		nocache_headers();
		header( 'Referrer-Policy: same-origin' );
		header( 'X-Content-Type-Options: nosniff' );
		header( 'X-Frame-Options: DENY' );
		try {
			$route = substr( $path, strlen( $base ) );
			if (
				'/.well-known/openid-configuration' === $path ||
				'/.well-known/openid-configuration' === $route
			) {
				self::json( OAuth::discovery() );
			}
			if ( '/jwks' === $route ) {
				self::json( Keys::jwks() );
			}
			self::uncached();
			if ( in_array( $route, array( '/token', '/revoke', '/handoff' ), true ) ) {
				self::cors( false );
				if ( 'OPTIONS' === $_SERVER['REQUEST_METHOD'] ) {
					status_header( 204 );
					exit();
				}
				if ( 'POST' !== $_SERVER['REQUEST_METHOD'] ) {
					self::json( array( 'error' => 'invalid_request' ), 405 );
				}
				self::$security->limit(
					'token:' . Security::clientIp(),
					60,
				);
				$oauth = new OAuth( self::$db, self::$accounts );
				if ( '/handoff' === $route ) {
					$authorization = (string) ( $_SERVER['HTTP_AUTHORIZATION'] ?? '' );
					self::json( array( 'handoff' => $oauth->handoff( str_starts_with( $authorization, 'Bearer ' ) ? substr( $authorization, 7 ) : '' ) ) );
				}
				if ( '/revoke' === $route ) {
					$oauth->revoke(
						is_string( $_POST['token'] ?? null ) ? $_POST['token'] : '',
						is_string( $_POST['client_id'] ?? null ) ? $_POST['client_id'] : '',
					);
					self::json( array() );
				}
				header( 'Pragma: no-cache' );
				self::json( $oauth->token( $_POST ) );
			}
			if ( '/userinfo' === $route ) {
				$authorization = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
				if ( ! str_starts_with( $authorization, 'Bearer ' ) ) {
					self::json( array( 'error' => 'invalid_token' ), 401 );
				}
				self::json(
					( new OAuth( self::$db, self::$accounts ) )->userinfo(
						substr( $authorization, 7 ),
					),
				);
			}
			if ( '/logout' === $route ) {
				self::logout();
			}
			if ( '/provider/start' === $route ) {
				$name = sanitize_key( $_GET['provider'] ?? '' );
				$url  = ( new Providers(
					self::$security,
					self::$accounts,
					self::$sessions,
				) )->start( $name, null, array(), (string) ( $_GET['return_to'] ?? '' ) );
				wp_redirect( $url );
				exit();
			}
			$provider = Providers::callbackProvider( $route, $_GET );
			if ( null !== $provider ) {
				$signedIn = ( new Providers( // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
					self::$security,
					self::$accounts,
					self::$sessions,
				) )->callback( $provider );
				$result   = self::$api->providerLogin( $signedIn['uid'] ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				$params = array_filter(
					array(
						'factor'    => 'mfa_required' === $result['kind'] ? $result['challenge_id'] : null,
						'return_to' => $signedIn['return_to'] ?: null, // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase, Universal.Operators.DisallowShortTernary.Found -- Preserve the existing PHP variable name. Keep the existing falsey fallback.
						'reauth'    => '/authorize?resume=1' === $signedIn['return_to'] ? '1' : null, // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
					)
				);
				if ( 'signed_in' === $result['kind'] && '' !== $signedIn['return_to'] ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
					wp_safe_redirect( home_url( self::basePath() . $signedIn['return_to'] ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
					exit();
				}
				wp_safe_redirect( home_url( self::basePath() ) . ( $params ? '?' . http_build_query( $params ) : '' ) );
				exit();
			}
			if ( '/authorize' === $route ) {
				$query = 'POST' === $_SERVER['REQUEST_METHOD'] ? $_POST : $_GET;
				if ( isset( $query['resume'] ) ) {
					[$resumeId, $resumeSecret] = array_pad( // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
						explode(
							'.',
							(string) ( $_COOKIE[ Sessions::cookieName( 'zi_reauth' ) ] ?? '' ),
							2,
						),
						2,
						'',
					);
					$resume                    = self::$security->consume(
						$resumeId, // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
						'authorize_reauth',
						$resumeSecret, // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
					);
					$freshSession              = self::browserSession(); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
					if (
						null === $freshSession || // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
						$freshSession['id'] === // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
							$resume['payload']['prior_session'] ||
						(int) $freshSession['created_at'] < // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
							$resume['payload']['requested_at'] ||
						(int) $freshSession['verified_at'] < // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
							$resume['payload']['requested_at']
					) {
						throw new Failure(
							'login_required',
							'A fresh sign-in is required.',
							401,
						);
					}
					$query           = $resume['payload']['query'];
					$query['prompt'] = 'consent';
					unset( $query['max_age'] );
				}
				$oauth   = new OAuth( self::$db, self::$accounts );
				$handoff = is_string( $query['handoff'] ?? null ) ? $query['handoff'] : null;
				unset( $query['handoff'] );
				$auth = $oauth->authorization( $query );
				if ( null !== $handoff && 'GET' === $_SERVER['REQUEST_METHOD'] ) {
					$created = $oauth->redeemHandoff( $handoff );
					Sessions::cookie( $created['secret'], $created['session']['expires_at'] );
					wp_safe_redirect(
						home_url(
							self::basePath() .
								'?upgrade=1&return_to=' .
								rawurlencode( '/authorize?' . http_build_query( $query ) ),
						),
					);
					exit();
				}
				$session = self::browserSession();
				if (
					'GET' === $_SERVER['REQUEST_METHOD'] &&
					( ( $query['prompt'] ?? '' ) === 'login' ||
						( isset( $query['max_age'] ) &&
							( ! $session ||
								(int) $session['verified_at'] <
									time() - (int) $query['max_age'] ) ) )
				) {
					$binding  = Security::token();
					$resumeId = self::$security->challenge( // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
						'authorize_reauth',
						0,
						'',
						array(
							'query'         => $query,
							'prior_session' => $session['id'] ?? '',
							'requested_at'  => time(),
						),
						$binding,
					);
					setcookie(
						Sessions::cookieName( 'zi_reauth' ),
						$resumeId . '.' . $binding, // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
						array(
							'expires'  => time() + 300,
							'path'     => '/',
							'secure'   => is_ssl(),
							'httponly' => true,
							'samesite' => 'Lax',
						)
					);
					// WordPress clears its sign-in cookies when reauth is requested.
					Sessions::cookie( '', time() - 3600 );
					wp_redirect( wp_login_url( self::url( '/authorize?resume=1' ), true ) );
					exit();
				}
				if ( ! $session ) {
					self::to_login( self::url( '/authorize?' . http_build_query( $query ) ) );
				}
				if ( 'POST' === $_SERVER['REQUEST_METHOD'] ) {
					Api::checkOrigin(
						(string) ( $_SERVER['HTTP_ORIGIN'] ?? '' ),
						true,
					);
					self::$sessions->require(
						is_string( $_POST['csrf'] ?? null ) ? $_POST['csrf'] : '',
					);
					if (
						isset( $query['max_age'] ) &&
						( ! ctype_digit( (string) $query['max_age'] ) ||
							(int) $session['verified_at'] <
								time() - (int) $query['max_age'] )
					) {
						throw new Failure(
							'login_required',
							'Confirm your identity in Account, then retry.',
							401,
						);
					}
					$url = $oauth->authorize( $query, $session );
					wp_redirect( $url );
					exit();
				}
				status_header( 200 );
				echo '<!doctype html><html><head><meta name="viewport" content="width=device-width, initial-scale=1"><title>Authorize application</title><link rel="stylesheet" href="' .
					esc_url( plugins_url( 'build/hosted.css', $file ) ) .
					'"></head><body><main class="consent"><div class="brand">' .
					esc_html( get_bloginfo( 'name' ) ) .
					'</div><h1>Continue to ' .
					esc_html( $auth['client']['name'] ) .
					'</h1><p>This application will receive your identity and the profile fields you approve.</p><p>Requested: ' .
					esc_html( implode( ', ', $auth['scopes'] ) ) .
					'</p><form method="post">';
				foreach ( $query as $key => $value ) {
					if ( is_string( $value ) ) {
						echo '<input type="hidden" name="' .
							esc_attr( $key ) .
							'" value="' .
							esc_attr( $value ) .
							'">';
					}
				}
				echo '<input type="hidden" name="csrf" value="' .
					esc_attr( $session['csrf'] ) .
					'"><button>Allow and continue</button></form><a href="' .
					esc_url( home_url( self::basePath() ) ) .
					'">Cancel</a></main></body></html>';
				exit();
			}
			if ( ! in_array( $route, array( '', '/', '/account' ), true ) ) {
				self::json( array( 'error' => 'not_found' ), 404 );
			}
			if ( ! isset( $_GET['factor'] ) && ! isset( $_GET['methods'] ) && self::browserSession() === null ) {
				$continue = Providers::continuation( $_GET['return_to'] ?? '' );
				self::to_login( '' !== $continue ? self::url( $continue ) : self::here() );
			}
			status_header( 200 );
			echo '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>' .
				esc_html( get_bloginfo( 'name' ) ) .
				'</title><link rel="stylesheet" href="' .
				esc_url( plugins_url( 'build/hosted.css', $file ) ) .
				'"></head><body><div id="identity-root" data-api="' .
				esc_url( rest_url( Api::apiNamespace() . '/' ) ) .
				'" data-issuer="' .
				esc_url( OAuth::issuer() ) .
				'" data-login="' .
				esc_url( wp_login_url( self::here() ) ) .
				'" data-site="' .
				esc_attr( get_bloginfo( 'name' ) ) .
				'"></div><script type="module" src="' .
				esc_url( plugins_url( 'build/hosted.js', $file ) ) .
				'"></script></body></html>';
			exit();
		} catch ( Protocol\OAuthError $e ) {
			self::json( $e->body(), $e->status );
		} catch ( Failure $e ) {
			self::json(
				array(
					'error'             => $e->kind,
					'error_description' => $e->getMessage(),
				),
				$e->status,
			);
		} catch ( \Throwable $e ) {
			error_log(
				'Identity protocol: ' . get_class( $e ) . ' ' . $e->getMessage(),
			);
			self::json( array( 'error' => 'server_error' ), 500 );
		}
	}
	private static function admin_page( string $file ): void {
		echo '<div id="identity-admin" data-api="' .
			esc_url( rest_url( Api::apiNamespace() . '/admin/' ) ) .
			'" data-nonce="' .
			esc_attr( wp_create_nonce( 'wp_rest' ) ) .
			'" data-site="' .
			esc_attr( get_bloginfo( 'name' ) ) .
			'"></div>';
		wp_enqueue_style(
			'spacepress-identity-admin',
			plugins_url( 'build/admin.css', $file ),
			array(),
			self::VERSION,
		);
		wp_enqueue_script(
			'spacepress-identity-admin',
			plugins_url( 'build/admin.js', $file ),
			array(),
			self::VERSION,
			true,
		);
	}
}
