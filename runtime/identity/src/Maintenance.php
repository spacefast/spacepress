<?php

declare(strict_types=1);

namespace SpacePress\Identity;

final class Maintenance {

	public function __construct( private DB $db, private Security $security ) {}
	public function run(): void {
		$cutoff = time() - 86400;
		foreach ( array( 'limits', 'challenges', 'codes' ) as $table ) {
			$this->prune( $table, 'expires_at<%d', $cutoff );
		}
		// Keep expired refresh tokens as guest-inactivity evidence for SpacePress Guests::prune().
		$this->prune( 'tokens', "kind<>'refresh' AND expires_at<%d", $cutoff );
		$endpoints = array();
		foreach ( get_option( 'sp_identity_webhooks', array() ) as $endpoint ) {
			$endpoints[ $endpoint['id'] ] = $endpoint;
		}
		$pending                        = $this->db->rows(
			"SELECT d.*,e.type,e.detail,e.wp_user_id,e.created_at FROM {$this->db->prefix}deliveries d JOIN {$this->db->prefix}events e ON e.id=d.event_id WHERE delivered_at IS NULL AND attempts<8 AND next_at<=%d LIMIT 30",
			time(),
		);
		$deadline                       = microtime( true ) + 20.0;
		$consecutive_transport_failures = array();
		$secrets                        = array();
		foreach ( $pending as $delivery ) {
			if ( microtime( true ) >= $deadline ) {
				break;
			}
			$endpoint_id = (string) $delivery['endpoint_id'];
			$endpoint    = $endpoints[ $endpoint_id ] ?? null;
			if ( ! $endpoint ) {
				continue;
			}
			if ( ( $consecutive_transport_failures[ $endpoint_id ] ?? 0 ) >= 2 ) {
				continue;
			}
			if (
				$this->db->run(
					"UPDATE {$this->db->prefix}deliveries SET next_at=%d,attempts=attempts+1 WHERE id=%d AND next_at=%d AND delivered_at IS NULL",
					time() + 120,
					$delivery['id'],
					$delivery['next_at'],
				) !== 1
			) {
				continue;
			}
			$body      = wp_json_encode(
				array(
					'id'         => (string) $delivery['event_id'],
					'type'       => $delivery['type'],
					'account_id' => (string) $delivery['wp_user_id'],
					'created_at' => (int) $delivery['created_at'],
					'data'       => json_decode( $delivery['detail'], true ),
				)
			);
			$timestamp = (string) time();
			$signature = hash_hmac(
				'sha256',
				$timestamp . '.' . $body,
				$secrets[ $endpoint_id ] ??= Security::open( $endpoint['secret'] ),
			);
			$response  = wp_safe_remote_post(
				$endpoint['url'],
				array(
					'timeout'     => 5,
					'redirection' => 0,
					'headers'     => array(
						'Content-Type'         => 'application/json',
						'SpacePress-Signature' =>
							't=' . $timestamp . ',v1=' . $signature,
						'SpacePress-Event-Id'  => (string) $delivery['event_id'],
					),
					'body'        => $body,
				)
			);
			if ( is_wp_error( $response ) ) {
				$status = 0;
				$consecutive_transport_failures[ $endpoint_id ] = ( $consecutive_transport_failures[ $endpoint_id ] ?? 0 ) + 1;
			} else {
				$status = wp_remote_retrieve_response_code( $response );
				$consecutive_transport_failures[ $endpoint_id ] = 0;
			}
			if ( $status >= 200 && $status < 300 ) {
				$this->db->run(
					"UPDATE {$this->db->prefix}deliveries SET delivered_at=%d,last_status=%d WHERE id=%d",
					time(),
					$status,
					$delivery['id'],
				);
			} else {
				$this->db->run(
					"UPDATE {$this->db->prefix}deliveries SET last_status=%d,next_at=%d WHERE id=%d",
					$status,
					time() + min( 86400, 60 * 2 ** (int) $delivery['attempts'] ),
					$delivery['id'],
				);
			}
		}
	}
	/** Deletes up to 1000 rows of $table matching $where (one `%d`, $cutoff). SQLite has no DELETE … LIMIT. */
	private function prune( string $table, string $where, int $cutoff ): void {
		$table = $this->db->prefix . $table;
		$this->db->run(
			$this->db->isSqlite()
				? "DELETE FROM {$table} WHERE id IN (SELECT id FROM {$table} WHERE {$where} LIMIT 1000)"
				: "DELETE FROM {$table} WHERE {$where} LIMIT 1000",
			$cutoff,
		);
	}
}
