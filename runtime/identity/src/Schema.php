<?php

declare(strict_types=1);

namespace SpacePress\Identity;

final class Schema {

	public const VERSION       = 4;
	public const INDEX_VERSION = 1;
	public static function ready(): bool {
		return self::VERSION === (int) get_option( 'sp_identity_schema_version', 0 );
	}
	public static function indexesReady(): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Match Identity camelCase helper naming.
		return self::INDEX_VERSION === (int) get_option( 'sp_identity_index_version', 0 );
	}

	public static function migrate( DB $db ): void {
		$database = $db->row( 'SELECT DATABASE() AS name' );
		$lock     = hash( 'sha256', ( $database['name'] ?? '' ) . ':' . $db->prefix );
		$acquired = $db->row( 'SELECT GET_LOCK(%s, 10) AS acquired', $lock );
		if ( 1 !== (int) ( $acquired['acquired'] ?? 0 ) ) {
			throw new Failure(
				'storage_unavailable',
				'Identity storage is being initialized. Please retry.',
				503,
			);
		}
		try {
			self::migrate_locked( $db );
		} finally {
			$db->row( 'SELECT RELEASE_LOCK(%s) AS released', $lock );
		}
	}

	private static function migrate_locked( DB $db ): void {
		$installed = $db->row(
			"SELECT option_value FROM {$db->wp->options} WHERE option_name=%s",
			'sp_identity_schema_version',
		);
		if ( null !== $installed && self::VERSION !== (int) $installed['option_value'] ) {
			// There is no upgrade between schema versions: the operator picks one of the two ways out.
			$stored = (int) $installed['option_value'];
			throw new Failure(
				'storage_unavailable',
				"SpacePress Identity storage on this site is schema version $stored and this build reads only version "
					. self::VERSION
					. ". Nothing was changed. Either run the SpacePress build that wrote version $stored, or start identity again: back up and drop this site's sp_identity_* tables, delete the sp_identity_schema_version option, and load the site once. Starting again removes identity's accounts, sessions and sign-in methods; WordPress users stay.",
				503,
			);
		}
		$tables = array(
			'accounts'       =>
				'wp_user_id bigint unsigned NOT NULL, primary_email_id bigint unsigned NULL, status varchar(20) NOT NULL DEFAULT \'active\', created_at bigint NOT NULL, PRIMARY KEY  (wp_user_id)',
			'emails'         =>
				'id bigint unsigned NOT NULL AUTO_INCREMENT, wp_user_id bigint unsigned NOT NULL, normalized varbinary(254) NOT NULL, verified_at bigint NOT NULL, method varchar(32) NOT NULL, PRIMARY KEY  (id), UNIQUE KEY normalized (normalized), KEY account (wp_user_id)',
			'providers'      =>
				'id bigint unsigned NOT NULL AUTO_INCREMENT, wp_user_id bigint unsigned NOT NULL, identity_key binary(64) NOT NULL, issuer varchar(255) NOT NULL, subject varchar(512) NOT NULL, created_at bigint NOT NULL, PRIMARY KEY  (id), UNIQUE KEY identity_key (identity_key), KEY account (wp_user_id)',
			'sessions'       =>
				'id char(32) NOT NULL, wp_user_id bigint unsigned NOT NULL, secret_hash char(64) NOT NULL, csrf char(64) NOT NULL, created_at bigint NOT NULL, expires_at bigint NOT NULL, verified_at bigint NOT NULL, revoked_at bigint NULL, label varchar(200) NOT NULL, wp_token char(64) NULL, previous_secret_hash char(64) NULL, previous_until bigint NULL, PRIMARY KEY  (id), UNIQUE KEY secret_hash (secret_hash), KEY account (wp_user_id), KEY wp_token (wp_token), KEY previous_secret_hash (previous_secret_hash), KEY account_created (wp_user_id, created_at, id)',
			'challenges'     =>
				'id char(32) NOT NULL, purpose varchar(32) NOT NULL, wp_user_id bigint unsigned NOT NULL DEFAULT 0, session_id char(32) NOT NULL DEFAULT \'\', secret_hash char(64) NOT NULL, payload longtext NOT NULL, attempts int NOT NULL DEFAULT 0, expires_at bigint NOT NULL, consumed_at bigint NULL, PRIMARY KEY  (id), KEY expiry (expires_at), KEY account_purpose_expiry (wp_user_id, purpose, expires_at)',
			'applications'   =>
				'id varchar(64) NOT NULL, name varchar(120) NOT NULL, redirects text NOT NULL, origins text NOT NULL, enabled tinyint NOT NULL DEFAULT 1, PRIMARY KEY  (id)',
			'codes'          =>
				'id varchar(100) NOT NULL, wp_user_id bigint unsigned NOT NULL, session_id char(32) NOT NULL, client_id varchar(64) NOT NULL, redirect_uri text NOT NULL, code_challenge char(43) NOT NULL, scope varchar(100) NOT NULL, nonce varchar(255) NOT NULL, auth_time bigint NOT NULL, expires_at bigint NOT NULL, revoked tinyint NOT NULL DEFAULT 0, family char(32) NULL, PRIMARY KEY  (id), KEY account (wp_user_id), KEY expiry (expires_at)',
			'tokens'         =>
				"id varchar(100) NOT NULL, kind enum('access','refresh') NOT NULL DEFAULT 'access', family char(32) NOT NULL DEFAULT '', wp_user_id bigint unsigned NOT NULL, session_id char(32) NOT NULL, client_id varchar(64) NOT NULL, scope varchar(100) NOT NULL DEFAULT '', expires_at bigint NOT NULL, revoked tinyint NOT NULL DEFAULT 0, replaced_by varchar(100) NULL, used_at datetime NULL, PRIMARY KEY  (id), KEY account (wp_user_id), KEY family (family), KEY session (session_id), KEY expiry (expires_at)",
			'events'         =>
				'id bigint unsigned NOT NULL AUTO_INCREMENT, wp_user_id bigint unsigned NOT NULL DEFAULT 0, type varchar(64) NOT NULL, detail text NOT NULL, created_at bigint NOT NULL, PRIMARY KEY  (id), KEY account (wp_user_id)',
			'limits'         =>
				'id char(64) NOT NULL, hits int NOT NULL, expires_at bigint NOT NULL, PRIMARY KEY  (id), KEY expiry (expires_at)',
			'organizations'  =>
				'id char(32) NOT NULL, name varchar(120) NOT NULL, created_at bigint NOT NULL, PRIMARY KEY  (id)',
			'members'        =>
				'organization_id char(32) NOT NULL, wp_user_id bigint unsigned NOT NULL, role varchar(16) NOT NULL, PRIMARY KEY  (organization_id,wp_user_id), KEY account (wp_user_id)',
			'passkeys'       =>
				'id char(64) NOT NULL, wp_user_id bigint unsigned NOT NULL, record longtext NOT NULL, name varchar(120) NOT NULL, created_at bigint NOT NULL, PRIMARY KEY  (id), KEY account (wp_user_id)',
			'mfa'            =>
				'wp_user_id bigint unsigned NOT NULL, secret text NOT NULL, enabled tinyint NOT NULL DEFAULT 0, last_step bigint NOT NULL DEFAULT 0, PRIMARY KEY  (wp_user_id)',
			'recovery_codes' =>
				'id char(64) NOT NULL, wp_user_id bigint unsigned NOT NULL, used_at bigint NULL, PRIMARY KEY  (id), KEY account (wp_user_id)',
			'deliveries'     =>
				'id bigint unsigned NOT NULL AUTO_INCREMENT, event_id bigint unsigned NOT NULL, endpoint_id varchar(64) NOT NULL, attempts int NOT NULL DEFAULT 0, next_at bigint NOT NULL, delivered_at bigint NULL, last_status int NOT NULL DEFAULT 0, PRIMARY KEY  (id), UNIQUE KEY delivery (event_id,endpoint_id), KEY pending (delivered_at, next_at, attempts), KEY endpoint (endpoint_id, id)',
		);
		foreach ( $tables as $name => $columns ) {
			$db->run(
				"CREATE TABLE IF NOT EXISTS {$db->prefix}{$name} ($columns) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",
			);
		}
		self::ensure_indexes( $db );
		$db->run(
			"INSERT INTO {$db->wp->options} (option_name,option_value,autoload) VALUES (%s,%s,%s) ON DUPLICATE KEY UPDATE option_value=VALUES(option_value)",
			'sp_identity_schema_version',
			(string) self::VERSION,
			'off',
		);
		$db->run(
			"INSERT INTO {$db->wp->options} (option_name,option_value,autoload) VALUES (%s,%s,%s) ON DUPLICATE KEY UPDATE option_value=VALUES(option_value)",
			'sp_identity_index_version',
			(string) self::INDEX_VERSION,
			'off',
		);
		wp_cache_delete( 'sp_identity_schema_version', 'options' );
		wp_cache_delete( 'sp_identity_index_version', 'options' );
		wp_cache_delete( 'alloptions', 'options' );
		wp_cache_delete( 'notoptions', 'options' );
	}

	/**
	 * Ensure secondary indexes exist on already-created tables (idempotent upgrade for existing v4 sites).
	 */
	private static function ensure_indexes( DB $db ): void {
		$indexes = array(
			'sessions'   => array(
				'account_created' => 'wp_user_id, created_at, id',
			),
			'challenges' => array(
				'account_purpose_expiry' => 'wp_user_id, purpose, expires_at',
			),
			'codes'      => array(
				'account' => 'wp_user_id',
				'expiry'  => 'expires_at',
			),
			'tokens'     => array(
				'session' => 'session_id',
				'expiry'  => 'expires_at',
			),
			'limits'     => array(
				'expiry' => 'expires_at',
			),
			'members'    => array(
				'account' => 'wp_user_id',
			),
			'deliveries' => array(
				'pending'  => 'delivered_at, next_at, attempts',
				'endpoint' => 'endpoint_id, id',
			),
		);
		foreach ( $indexes as $table => $required ) {
			$existing = array();
			foreach ( $db->rows( "SHOW INDEX FROM {$db->prefix}{$table}" ) as $row ) {
				if ( isset( $row['Key_name'] ) ) {
					$existing[ (string) $row['Key_name'] ] = true;
				}
			}
			foreach ( $required as $index_name => $columns ) {
				if ( ! isset( $existing[ $index_name ] ) ) {
					$db->run( "ALTER TABLE {$db->prefix}{$table} ADD INDEX {$index_name} ({$columns})" );
				}
			}
		}
	}
}
