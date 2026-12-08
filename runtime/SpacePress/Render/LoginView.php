<?php

declare(strict_types=1);

namespace SpacePress\Render;

use SpacePress\Html;
use SpacePress\JsArray;
use SpacePress\JsObject;

/**
 * wp-login.php's sign-in view as `sp/app/login.tsx` renders it, and `<LoginForm />`
 * (docs/decisions/2026-11-15-one-sign-in-page.md).
 *
 * WordPress still runs the sign-in: the form posts to wp-login.php, so `authenticate`, the
 * loginErrors hardening, Identity's attempt limits and Two Factor's second step all apply as they
 * do to WordPress's own form. Only the markup of the view changes: {@see \SpacePress\Wp\AppRouter::login()}
 * takes the request after wp-login.php has decided what to show (`wp_login_errors`, the last step
 * before it prints its page) and renders the app's page instead.
 */
final class LoginView {

	private static ?array $state = null;

	private static bool $extra = false;

	/**
	 * Whether this render carries per-request markup from `login_form` callbacks (a captcha
	 * challenge, a nonce), which a shared cache must never serve to someone else.
	 */
	public static function private(): bool {
		return self::$extra;
	}

	/**
	 * Reads wp-login.php's answer into the view: its errors and messages as wp-login.php itself
	 * prints them (each through `login_errors` / `login_messages`, the filters the loginErrors
	 * hardening and other plugins use), the login to fill in, and where to go after.
	 *
	 * @return array{errors: string, messages: string, errorList: list<string>, messageList: list<string>, login: string, remember: bool, redirectTo: string}
	 */
	public static function capture( \WP_Error $errors, string $redirectTo, string $login ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$errorList   = array(); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$messageList = array(); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		foreach ( $errors->get_error_codes() as $code ) {
			$severity = $errors->get_error_data( $code );
			foreach ( $errors->get_error_messages( $code ) as $message ) {
				if ( '' === $message ) {
					continue;
				}
				if ( 'message' === $severity ) {
					$messageList[] = (string) $message; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				} else {
					$errorList[] = (string) $message; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				}
			}
		}
		$notice = (string) apply_filters( 'login_message', '' );
		if ( trim( wp_strip_all_tags( $notice ) ) !== '' ) {
			array_unshift( $messageList, $notice ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		}
		$errors_html = '';
		if ( array() !== $errorList ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			$errors_html = count( $errorList ) > 1 // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				? '<ul class="login-error-list">' . implode( '', array_map( static fn ( string $e ): string => "<li>$e</li>", $errorList ) ) . '</ul>' // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				: '<p>' . $errorList[0] . '</p>'; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			$filtered    = (string) apply_filters( 'login_errors', $errors_html );
			if ( $filtered !== $errors_html ) {
				// A filter rewrote them (the loginErrors hardening's one generic message): its text wins.
				$errorList = '' === $filtered ? array() : array( $filtered ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			}
			$errors_html = $filtered;
		}
		$messages_html = '';
		if ( array() !== $messageList ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			$messages_html = implode( '', array_map( static fn ( string $m ): string => "<p>$m</p>", $messageList ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			$filtered      = (string) apply_filters( 'login_messages', $messages_html );
			if ( $filtered !== $messages_html ) {
				$messageList = '' === $filtered ? array() : array( $filtered ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			}
			$messages_html = $filtered;
		}
		return self::$state = array( // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
			'errors'      => $errors_html,
			'messages'    => $messages_html,
			'errorList'   => array_values( array_filter( array_map( self::text( ... ), $errorList ), static fn ( string $t ): bool => '' !== $t ) ), // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			'messageList' => array_values( array_filter( array_map( self::text( ... ), $messageList ), static fn ( string $t ): bool => '' !== $t ) ), // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			'login'       => $login,
			'remember'    => ! empty( $_POST['rememberme'] ),
			'redirectTo'  => $redirectTo, // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		);
	}

	public static function props(): JsObject {
		$state = self::$state ?? self::fresh();
		return new JsObject(
			array(
				'params'          => new JsObject( array() ),
				'errors'          => new JsArray( $state['errorList'] ),
				'messages'        => new JsArray( $state['messageList'] ),
				'login'           => $state['login'],
				'remember'        => $state['remember'],
				'redirectTo'      => $state['redirectTo'],
				'action'          => self::action(),
				'lostPasswordUrl' => wp_lostpassword_url(),
				'registerUrl'     => get_option( 'users_can_register' ) ? wp_registration_url() : null,
			)
		);
	}

	public static function form( mixed $class, mixed $submit, mixed $notices, mixed $links = null ): Html { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.classFound -- Preserve the existing PHP parameter name.
		$state = self::$state ?? self::fresh();
		$out   = '';
		if ( false !== $notices ) {
			if ( '' !== $state['errors'] ) {
				$out .= '<div id="login_error" class="spacepress-login-error" role="alert">' . wp_kses_post( $state['errors'] ) . '</div>';
			}
			if ( '' !== $state['messages'] ) {
				$out .= '<div id="login-message" class="spacepress-login-message" role="status">' . wp_kses_post( $state['messages'] ) . '</div>';
			}
		}
		$described = '' !== $state['errors'] ? ' aria-describedby="login_error"' : '';
		ob_start();
		do_action( 'login_form' );
		$extra = (string) ob_get_clean();
		if ( has_action( 'login_form' ) ) {
			self::$extra = true;
		}
		$class = trim( 'spacepress-login ' . ( is_string( $class ) ? $class : '' ) );
		$label = is_string( $submit ) && '' !== $submit ? $submit : __( 'Log In' );
		$out  .= '<form name="loginform" id="loginform" class="' . esc_attr( $class ) . '" method="post" action="' . esc_url( self::action() ) . '">'
			. '<p><label for="user_login">' . esc_html__( 'Username or Email Address' ) . '</label>'
			. '<input type="text" name="log" id="user_login"' . $described . ' value="' . esc_attr( $state['login'] ) . '" autocapitalize="off" autocomplete="username" required></p>'
			. '<p><label for="user_pass">' . esc_html__( 'Password' ) . '</label>'
			. '<input type="password" name="pwd" id="user_pass"' . $described . ' value="" autocomplete="current-password" spellcheck="false" required></p>'
			. $extra
			. '<p class="forgetmenot"><input name="rememberme" type="checkbox" id="rememberme" value="forever"' . ( $state['remember'] ? ' checked' : '' ) . '> '
			. '<label for="rememberme">' . esc_html__( 'Remember Me' ) . '</label></p>'
			. '<p class="submit"><button type="submit" name="wp-submit" id="wp-submit">' . esc_html( $label ) . '</button>'
			. '<input type="hidden" name="redirect_to" value="' . esc_attr( $state['redirectTo'] ) . '">'
			// wp-login.php refuses a post with `testcookie` and no test cookie, which only wp-login.php
			// sets: the field belongs on its own page, not on a form elsewhere on the site.
			. ( null !== self::$state ? '<input type="hidden" name="testcookie" value="1">' : '' ) . '</p>'
			. '</form>';
		if ( false !== $links ) {
			$nav = array();
			if ( get_option( 'users_can_register' ) ) {
				$nav[] = (string) apply_filters( 'register', '<a class="wp-login-register" href="' . esc_url( wp_registration_url() ) . '">' . esc_html__( 'Register' ) . '</a>' );
			}
			$nav[] = (string) apply_filters( 'lost_password_html_link', '<a class="wp-login-lost-password" href="' . esc_url( wp_lostpassword_url() ) . '">' . esc_html__( 'Lost your password?' ) . '</a>' );
			$out  .= '<p id="nav" class="spacepress-login-links">' . implode( ' | ', array_filter( $nav ) ) . '</p>';
		}
		return Html::raw( $out );
	}

	private static function action(): string {
		return site_url( 'wp-login.php', 'login_post' );
	}

	private static function fresh(): array {
		$uri = (string) ( $_SERVER['REQUEST_URI'] ?? '/' );
		// REQUEST_URI already holds a subdirectory install's path; home_url() would add it again.
		$here = (string) wp_parse_url( home_url( '/' ), PHP_URL_SCHEME ) . '://' . (string) wp_parse_url( home_url( '/' ), PHP_URL_HOST )
			. ( ( $port = wp_parse_url( home_url( '/' ), PHP_URL_PORT ) ) ? ":$port" : '' ) . ( str_starts_with( $uri, '/' ) ? $uri : '/' ); // phpcs:ignore WordPress.CodeAnalysis.AssignmentInTernaryCondition.FoundInTernaryCondition, Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
		return array(
			'errors'      => '',
			'messages'    => '',
			'errorList'   => array(),
			'messageList' => array(),
			'login'       => '',
			'remember'    => false,
			'redirectTo'  => $here,
		);
	}

	private static function text( string $html ): string {
		return trim( html_entity_decode( wp_strip_all_tags( $html ), ENT_QUOTES | ENT_HTML5, 'UTF-8' ) );
	}
}
