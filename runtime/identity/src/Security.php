<?php

declare(strict_types=1);

namespace Zero\Identity;

final class Security
{
    public function __construct(private DB $db) {}
    public static function token(int $bytes = 32): string
    {
        return rtrim(
            strtr(base64_encode(random_bytes($bytes)), "+/", "-_"),
            "=",
        );
    }
    public static function hash(string $value): string
    {
        return wp_hash($value, "auth", "sha256");
    }
    /** A challenge stores this digest of its browser-binding cookie, never the cookie itself. */
    public static function binding(string $cookie): string
    {
        return substr(self::hash("binding:" . $cookie), 0, 32);
    }
    public static function seal(string $value): string
    {
        $nonce = random_bytes(SODIUM_CRYPTO_SECRETBOX_NONCEBYTES);
        return base64_encode(
            $nonce .
                sodium_crypto_secretbox(
                    $value,
                    $nonce,
                    hash("sha256", wp_salt("secure_auth"), true),
                ),
        );
    }
    public static function open(string $value): string
    {
        $raw = base64_decode($value, true);
        if ($raw === false || strlen($raw) < 40) {
            throw new Failure("invalid_secret", "Secret unavailable.", 500);
        }
        $plain = sodium_crypto_secretbox_open(
            substr($raw, 24),
            substr($raw, 0, 24),
            hash("sha256", wp_salt("secure_auth"), true),
        );
        if ($plain === false) {
            throw new Failure("invalid_secret", "Secret unavailable.", 500);
        }
        return $plain;
    }
    public function event(int $uid, string $type, array $detail = []): void
    {
        $id = $this->db->insert("events", [
            "wp_user_id" => $uid,
            "type" => $type,
            "detail" => wp_json_encode($detail),
            "created_at" => time(),
        ]);
        foreach (get_option("zero_identity_webhooks", []) as $endpoint) {
            $this->db->insert("deliveries", [
                "event_id" => $id,
                "endpoint_id" => $endpoint["id"],
                "next_at" => time(),
            ]);
        }
        do_action("zero_identity_session_event", $type, $uid, $id);
    }
    /**
     * Counts this attempt in the current fixed window and refuses it past $max. The window is read
     * once, so an attempt that straddles a window edge is counted in the window it is checked in.
     */
    public function limit(
        string $bucket,
        int $max = 10,
        int $window = 300,
    ): void {
        if ($this->hit($bucket, $window) > $max) {
            throw new Failure(
                "rate_limited",
                "Too many attempts. Try again later.",
                429,
            );
        }
    }
    /** Adds one hit to the bucket's current window and returns that window's count, this hit included. */
    private function hit(string $bucket, int $window): int
    {
        $now = time();
        $id = self::hash($bucket . ":" . intdiv($now, $window));
        $this->db->run(
            "INSERT INTO {$this->db->prefix}limits (id,hits,expires_at) VALUES (%s,1,%d) ON DUPLICATE KEY UPDATE hits=hits+1",
            $id,
            $now + $window,
        );
        return (int) $this->db->row(
            "SELECT hits FROM {$this->db->prefix}limits WHERE id=%s",
            $id,
        )["hits"];
    }
    /**
     * A code a person reads from an email can be guessed. Code challenges name a budget: every
     * wrong code counts against it across challenges, and once it is spent no code for that
     * budget is accepted until a full window passes without a wrong one. Delivering a new code voids
     * the earlier ones the same browser or session holds for that budget, never another's.
     */
    public const CODE_FAILURES = 10;
    public const CODE_FAILURE_WINDOW = 86400;
    /**
     * The budget's wrong codes so far. The counter row stays locked until the caller's
     * transaction ends, so concurrent guesses on several challenges are counted one at a time.
     */
    private function codeFailures(string $budget): int
    {
        $id = self::hash("code-failures:" . $budget);
        $this->db->run(
            "INSERT INTO {$this->db->prefix}limits (id,hits,expires_at) VALUES (%s,0,0) ON DUPLICATE KEY UPDATE hits=IF(expires_at<=%d,0,hits)",
            $id,
            time(),
        );
        return (int) $this->db->row(
            "SELECT hits FROM {$this->db->prefix}limits WHERE id=%s FOR UPDATE",
            $id,
        )["hits"];
    }
    public function challenge(
        string $purpose,
        int $uid,
        string $session,
        array $payload,
        string $secret,
        int $ttl = 300,
        ?string $budget = null,
    ): string {
        if ($budget !== null) {
            $payload["budget"] = $budget;
        }
        $id = bin2hex(random_bytes(16));
        $this->db->insert("challenges", [
            "id" => $id,
            "purpose" => $purpose,
            "wp_user_id" => $uid,
            "session_id" => $session,
            "secret_hash" => self::hash($secret),
            "payload" => wp_json_encode($payload),
            "expires_at" => time() + $ttl,
        ]);
        return $id;
    }
    /**
     * Voids the earlier live codes the new code's browser or session holds for its budget. Call it
     * once the new code is delivered: until then the earlier codes stay usable. Of codes issued at
     * once, the first superseded wins: the browser's codes are locked in index order, and a code
     * already voided by another voids nothing.
     */
    public function supersede(string $id): void
    {
        $this->db->transaction(function () use ($id): void {
            $code = $this->db->row(
                "SELECT purpose, session_id FROM {$this->db->prefix}challenges WHERE id=%s",
                $id,
            );
            if (!$code) {
                return;
            }
            $held = $this->db->rows(
                "SELECT id, payload, expires_at, consumed_at FROM {$this->db->prefix}challenges WHERE session_id=%s AND purpose=%s FOR UPDATE",
                $code["session_id"],
                $code["purpose"],
            );
            $own = array_values(array_filter($held, static fn ($row) => $row["id"] === $id))[0] ?? null;
            if (!$own || $own["consumed_at"] !== null || (int) $own["expires_at"] <= time()) {
                return;
            }
            $this->db->run(
                "UPDATE {$this->db->prefix}challenges SET expires_at=0 WHERE session_id=%s AND purpose=%s AND payload=%s AND consumed_at IS NULL AND id<>%s",
                $code["session_id"],
                $code["purpose"],
                $own["payload"],
                $id,
            );
        });
    }
    public function consume(
        string $id,
        string $purpose,
        string $secret,
        ?string $session = null,
    ): array {
        $result = $this->db->transaction(function () use (
            $id,
            $purpose,
            $secret,
            $session,
        ) {
            $row = $this->db->row(
                "SELECT * FROM {$this->db->prefix}challenges WHERE id=%s FOR UPDATE",
                $id,
            );
            if (
                !$row ||
                $row["purpose"] !== $purpose ||
                $row["consumed_at"] !== null ||
                (int) $row["expires_at"] <= time() ||
                (int) $row["attempts"] >= 5 ||
                ($session !== null &&
                    !hash_equals($row["session_id"], $session))
            ) {
                return null;
            }
            $budget = json_decode(
                $row["payload"],
                true,
                32,
                JSON_THROW_ON_ERROR,
            )["budget"] ?? null;
            if (
                is_string($budget) &&
                $this->codeFailures($budget) >= self::CODE_FAILURES
            ) {
                throw new Failure(
                    "rate_limited",
                    "Too many incorrect codes. Try again later.",
                    429,
                );
            }
            $this->db->run(
                "UPDATE {$this->db->prefix}challenges SET attempts=attempts+1 WHERE id=%s",
                $id,
            );
            if (!hash_equals($row["secret_hash"], self::hash($secret))) {
                if (is_string($budget)) {
                    $this->db->run(
                        "UPDATE {$this->db->prefix}limits SET hits=hits+1, expires_at=%d WHERE id=%s",
                        time() + self::CODE_FAILURE_WINDOW,
                        self::hash("code-failures:" . $budget),
                    );
                }
                return null;
            }
            $this->db->run(
                "UPDATE {$this->db->prefix}challenges SET consumed_at=%d WHERE id=%s",
                time(),
                $id,
            );
            $row["payload"] = json_decode(
                $row["payload"],
                true,
                32,
                JSON_THROW_ON_ERROR,
            );
            return $row;
        });
        if (!$result) {
            throw new Failure(
                "invalid_challenge",
                "The code is incorrect, used, or expired.",
            );
        }
        return $result;
    }
    public function mail(
        string $email,
        string $code,
        string $purpose,
        int $uid,
    ): void {
        $ok = wp_mail(
            $email,
            sprintf(__("Your %s code", "zero-identity"), get_bloginfo("name")),
            sprintf(
                "Your code is %s.\n\nIt expires in five minutes. Request: %s.\nIf you did not request it, ignore this message.",
                $code,
                $purpose,
            ),
        );
        $this->event($uid, $ok ? "email.accepted" : "email.failed", [
            "purpose" => $purpose,
        ]);
        if (!$ok) {
            throw new Failure(
                "email_delivery_failed",
                "Email could not be sent. Please try again later.",
                503,
            );
        }
    }
}
