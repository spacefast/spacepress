<?php
/*
 * A gateway a host adds from its own runtime, the way Spacefast adds its card gateway: registered
 * with Woo, then made available on `init` by a filter that runs after SpacePress's `payments` filter.
 * It links a payment through Woo's `view_transaction_url` template. Loaded as a must-use plugin.
 */

add_filter(
	'woocommerce_payment_gateways',
	static function ( array $gateways ): array {
		$gateways[] = new class() extends WC_Payment_Gateway {
			public function __construct() {
				$this->id                   = 'host_pay';
				$this->title                = 'Host Pay';
				$this->method_title         = 'Host Pay';
				$this->enabled              = 'yes';
				$this->view_transaction_url = 'https://pay.example.test/payments/%s';
			}
		};
		return $gateways;
	}
);
add_action(
	'init',
	static function (): void {
		add_filter(
			'woocommerce_available_payment_gateways',
			static function ( array $gateways ): array {
				$gateway = WC()->payment_gateways()->payment_gateways()['host_pay'] ?? null;
				return $gateway && $gateway->is_available() ? array( 'host_pay' => $gateway ) + $gateways : $gateways;
			},
			PHP_INT_MAX
		);
	},
	PHP_INT_MAX
);
