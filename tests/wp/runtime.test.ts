// Lane K1 (runtime gaps) on real WordPress. Pipeline edge cases are proven in tests/php; this file
// proves what Polylang and MySQL add.
import { test } from "node:test";
import assert from "node:assert/strict";
import { api, auth, http, ok, qs, run, sql, wp, wpJson, first } from "./env.ts";

const tree = (rows: any[]) => rows.map((r) => [`${r.locale}:${r.title}`, r.legs.map((l: any) => `${l.locale}:${l.title}`)]);

test("a generated object handler trims, updates and returns its validated input", async () => {
  assert.deepEqual(await ok("POST", "/actions/nativeHandler", { body: { title: "  A native handler  ", count: 1 } }),
    { title: "A native handler", count: 2 });
});

test("with: a localized `many` resolves to each parent row's locale through Polylang, falling back per group", async () => {
  const en = await ok("POST", "/tours", { as: "editor", body: { title: `Legs ${run}` } });
  const fr = await ok("POST", "/tours", { as: "editor", body: { title: `Legs FR ${run}`, locale: "fr", translationOf: en.id } });
  const harbour = await ok("POST", "/legs", { as: "editor", body: { title: "Harbour", tourId: en.id } });
  await ok("POST", "/legs", { as: "editor", body: { title: "Port", locale: "fr", translationOf: harbour.id } });
  await ok("POST", "/legs", { as: "editor", body: { title: "Castle", tourId: en.id } });
  // A leg can name either row of the group; it belongs to the whole group.
  await ok("POST", "/legs", { as: "editor", body: { title: "Garden", tourId: fr.id } });
  const both = await ok("GET", "/tours" + qs({ locale: "*", where: { id: { in: [en.id, fr.id] } }, orderBy: "id", with: { legs: { orderBy: { id: "asc" } } } }));
  assert.deepEqual(tree(both), [
    [`en:Legs ${run}`, ["en:Harbour", "en:Castle", "en:Garden"]],
    [`fr:Legs FR ${run}`, ["fr:Port", "en:Castle", "en:Garden"]],
  ]);
  // limit/offset window over the whole group's legs, in SQL (MariaDB), whichever row of the group asks.
  const paged = await ok("GET", "/tours" + qs({ locale: "*", where: { id: { in: [en.id, fr.id] } }, orderBy: "id", with: { legs: { orderBy: { id: "asc" }, limit: 2, offset: 1 } } }));
  assert.deepEqual(tree(paged), [[`en:Legs ${run}`, ["en:Castle", "en:Garden"]], [`fr:Legs FR ${run}`, ["en:Castle", "en:Garden"]]]);
  // No German tour: the en row stands in, and so do its en legs.
  const de = await ok("GET", "/tours" + qs({ locale: "de", where: { id: { in: [en.id, fr.id] } }, with: "legs" }));
  assert.deepEqual(tree(de), [[`en:Legs ${run}`, ["en:Harbour", "en:Castle", "en:Garden"]]]);
});

test("each update of a row in a translation group syncs the group and runs each row's hooks once", async () => {
  const en = await ok("POST", "/tours", { as: "editor", body: { title: `Bulk ${run}`, price: 1 } });
  const fr = await ok("POST", "/tours", { as: "editor", body: { title: `Bulk FR ${run}`, locale: "fr", translationOf: en.id } });
  const de = await ok("POST", "/tours", { as: "editor", body: { title: `Bulk DE ${run}`, locale: "de", translationOf: en.id } });
  assert.deepEqual(await ok("POST", "/actions/bulkTourPrice", { as: "editor", body: { a: en.id, b: fr.id, price: 7 } }), [7, 8]);
  const log = await ok("GET", "/tour_log" + qs({ where: { tourId: { in: [en.id, fr.id, de.id] } }, orderBy: "id" }));
  assert.deepEqual(log.map((r: any) => `${r.tourId}=${r.entry}`).sort(), [
    `${en.id}=en:7 by Editor`, `${fr.id}=fr:7 by Editor`, `${de.id}=de:7 by Editor`,
    `${en.id}=en:8 by Editor`, `${fr.id}=fr:8 by Editor`, `${de.id}=de:8 by Editor`,
  ].sort());
  const rows = await ok("GET", "/tours" + qs({ locale: "*", where: { id: { in: [en.id, fr.id, de.id] } } }));
  assert.deepEqual(rows.map((r: any) => r.price), [8, 8, 8]);
});

// Guest pruning (§6.2): `spacepress.prune-guests`, an Action Scheduler recurring action.
const guest = async () => {
  const res = await http("POST", `${api}/auth/guest`, {});
  assert.equal(res.status, 201, JSON.stringify(res.json));
  return res.json.data;
};
/** Make a guest look inactive since $days ago: registration and every refresh token it was minted. */
const age = (id: number, days: number) => {
  sql(`UPDATE wp_users SET user_registered = UTC_TIMESTAMP() - INTERVAL ${days} DAY WHERE ID = ${id}`);
  sql(`UPDATE wp_sp_identity_tokens SET expires_at = expires_at - ${days * 86400} WHERE wp_user_id = ${id}`);
};
const user = (id: number) => sql(`SELECT ID FROM wp_users WHERE ID = ${id}`).length === 1;
const runPrune = () => {
  const [action] = sql("SELECT a.action_id FROM wp_actionscheduler_actions a JOIN wp_actionscheduler_groups g ON g.group_id = a.group_id WHERE a.hook = 'spacepress.prune-guests' AND a.status = 'pending' AND g.slug = 'spacepress'");
  assert.ok(action, "the recurring action is scheduled in group first");
  wp("action-scheduler", "action", "run", action.action_id);
};

test("first.prune-guests deletes stale guests with what they own, per onDelete, and keeps the rest", async () => {
  const [stale, pinned, fresh, author] = [await guest(), await guest(), await guest(), await guest()];
  const id = (g: any) => g.user.id as number;
  // Members are readable only to themselves; pruning fixtures use trusted setup.
  const cart = first("insert", "guest_carts", JSON.stringify({ memberId: id(stale) }))[0];
  const note = first("insert", "guest_notes", JSON.stringify({ body: "mine", memberId: id(stale) }))[0];
  // guestbook.memberId has no onDelete: the row still requires its guest.
  const entry = first("insert", "guestbook", JSON.stringify({ message: `pinned ${run}`, memberId: id(pinned) }))[0];
  // A post the guest authored stays, without an author.
  const post = Number(wp("post", "create", "--post_type=sp_posts", "--post_status=publish", `--post_title=Guest ${run}`, `--post_author=${id(author)}`, "--porcelain"));
  for (const g of [stale, pinned, author]) age(id(g), 40);
  age(id(fresh), 5);
  runPrune();
  assert.deepEqual([stale, pinned, fresh, author].map((g) => user(id(g))), [false, true, true, false]);
  assert.deepEqual(sql(`SELECT id FROM wp_sp_guest_carts WHERE id = ${cart.id} AND deletedAt IS NOT NULL AND _live IS NULL`),
    [{ id: String(cart.id) }], "cascade soft-deleted the guest's cart");
  assert.deepEqual(sql(`SELECT memberId FROM wp_sp_guest_notes WHERE id = ${note.id}`), [{ memberId: "NULL" }], "set null kept the note, unowned");
  assert.deepEqual(sql(`SELECT memberId FROM wp_sp_guestbook WHERE id = ${entry.id}`), [{ memberId: String(id(pinned)) }], "the required reference kept its guest");
  assert.deepEqual(sql(`SELECT post_author FROM wp_posts WHERE ID = ${post}`), [{ post_author: "0" }]);
  assert.deepEqual(sql(`SELECT COUNT(*) AS n FROM wp_sp_identity_tokens WHERE wp_user_id = ${id(stale)}`), [{ n: "0" }], "identity forgot the pruned guest");
  const me = await fetch(`${api}/me`, { headers: { authorization: `Bearer ${stale.accessToken}` } });
  assert.equal(me.status, 401, "the pruned guest's token no longer signs in");
  // Without an auth collection, a core deletion hook can fail after priming empty metadata.
  // Rollback must restore the guest's roles in the same request, as well as its SQL rows.
  age(id(pinned), -40);
  const rollbackGuest = await guest();
  const laterGuest = await guest();
  age(id(rollbackGuest), 40);
  age(id(laterGuest), 40);
  const restored = wpJson(`
    $original = \\SpacePress\\Wp\\Runtime::plugin()->app()->db;
    \\SpacePress\\Db::setInstance(new \\SpacePress\\Db($original->store(), new \\SpacePress\\Schema([]), $original->media()));
    add_action('deleted_user', static function ($userId): void {
      if ($userId === ${id(rollbackGuest)}) {
        get_user_meta($userId);
        throw new RuntimeException('keep guest');
      }
    });
    $result = \\SpacePress\\Wp\\Guests::prune();
    $user = new WP_User(${id(rollbackGuest)});
    echo wp_json_encode([$result, $user->exists(), $user->roles, get_userdata(${id(laterGuest)}) === false]);
  `);
  assert.deepEqual(restored, [{ pruned: [id(laterGuest)], kept: [{ id: id(rollbackGuest), reason: "keep guest" }] }, true, ["sp_guest"], true]);
});

test("compiled arithmetic on stored and input integers past 2^53 matches JS; lookups stay exact", async () => {
  // MariaDB keeps 9007199254740993 exactly; JS can't even write it, so Node computes from the double.
  const exact = "9007199254740993";
  sql(`INSERT INTO wp_sp_big_counts (n) VALUES (${exact})`);
  const [row] = sql(`SELECT id FROM wp_sp_big_counts WHERE n = ${exact}`);
  const n = Number(exact), m = 2 ** 53 + 3; // what JS sees: both rounded to doubles
  const body = `{"id":${row.id},"m":9007199254740995}`;
  const res = await fetch(`${api}/actions/bigMath`, { method: "POST", headers: { ...auth("editor"), "content-type": "application/json" }, body });
  const json = await res.json();
  assert.equal(res.status, 200, JSON.stringify(json));
  assert.deepEqual(json.data, [n - 1, n + 1, n - 1, n * 1, -n, n + 1, m + 1, m - n, n + m, String(n + 0), Number(row.id)]);
});

// MariaDB refuses a write to a row that changed after the transaction read it (innodb_snapshot_isolation).
for (const swallow of [false, true]) {
  test(`concurrent calls that read and then write one row: one is saved, the others get a 409${swallow ? ", also when the action catches the error" : ""}`, async () => {
    const { id } = await ok("POST", "/big_counts", { as: "editor", body: { n: 1 } });
    const { id: other } = await ok("POST", "/big_counts", { as: "editor", body: { n: 1 } });
    const calls = await Promise.all(Array.from({ length: 5 }, () => http("POST", `${api}/actions/slowCount`, { as: "editor", body: { id, other, swallow } })));
    assert.deepEqual(calls.map((r) => `${r.status} ${r.json.code ?? ""}`.trim()).sort(), ["200", ...Array(4).fill("409 conflict")]);
    const n = async (row: number) => (await ok("GET", `/big_counts/${row}`, { as: "editor" })).n;
    assert.deepEqual([await n(id), await n(other)], [2, 1]);
  });
}

test("concurrent writes to different rows never conflict", async () => {
  const rows = await Promise.all(Array.from({ length: 12 }, (_, i) => http("POST", `${api}/guest_notes`, { as: "editor", body: { body: `Parallel ${run} ${i}` } })));
  assert.deepEqual(rows.map((r) => r.status), Array(12).fill(201));
  const edits = await Promise.all(rows.map((r) => http("PATCH", `${api}/guest_notes/${r.json.data.id}`, { as: "editor", body: { body: `Edited ${run}` } })));
  assert.deepEqual(edits.map((r) => r.status), Array(12).fill(200));
});

// WordPress has no unique index on a slug, `_sp_uid` or a display name, so SpacePress claims the value first.
test("concurrent creates of different content all succeed, and only one gets a value that must be unique", async () => {
  const many = (route: string, body: (i: number) => object) => Promise.all(Array.from({ length: 12 }, (_, i) => http("POST", `${api}${route}`, { as: "admin", body: body(i) })));
  const statuses = async (route: string, body: (i: number) => object) => (await many(route, body)).map((r) => `${r.status} ${r.json.code ?? ""}${r.json.pointer ?? ""}`.trim()).sort();
  const once = (pointer: string) => ["201", ...Array(11).fill(`409 unique_violation${pointer}`)];
  for (let round = 0; round < 3; round++) {
    const name = `parallel-${run}-${round}`;
    // posts have a slug, guides a slug and a uid, members an email. Each field of text is a search entry.
    assert.deepEqual(await statuses("/posts", (i) => ({ title: `${name} ${i}`, body: `Body ${i}`, excerpt: `Excerpt ${i}` })), Array(12).fill("201"));
    assert.deepEqual(await statuses("/guides", (i) => ({ title: name, slug: `${name}-${i}` })), Array(12).fill("201"));
    assert.deepEqual(await statuses("/members", (i) => ({ name: `${name} ${i}`, email: `${name}-${i}@example.test` })), Array(12).fill("201"));
    assert.deepEqual(await statuses("/guides", () => ({ title: name, slug: name })), once("/slug"));
    assert.deepEqual(await statuses("/members", (i) => ({ name: `${name} same ${i}`, email: `${name}@example.test` })), once("/email"));
  }
  // Again with the same values, once their rows are gone.
  wpJson(`
    $db = \\SpacePress\\Wp\\Plugin::instance()->app()->db;
    foreach (get_users(['search' => 'parallel-${run}-0-*', 'search_columns' => ['user_email'], 'fields' => 'ID']) as $id) $db->delete('members', ['id' => (int) $id]);
    echo 'true';
  `);
  assert.deepEqual(await statuses("/members", (i) => ({ name: `again ${i}`, email: `parallel-${run}-0-${i}@example.test` })), Array(12).fill("201"));
  assert.deepEqual(await statuses("/members", (i) => ({ name: `last ${i}`, email: `parallel-${run}-last@example.test` })), once("/email"));
  assert.deepEqual(sql("SELECT option_value = (SELECT COUNT(*) FROM wp_users) AS counted FROM wp_options WHERE option_name = 'user_count'"), [{ counted: "1" }]);
});

test("creating a member leaves a site's own filter that turns off live user counts in place", () => {
  const result = wpJson(`
    add_filter('enable_live_network_counts', '__return_false', PHP_INT_MAX);
    \\SpacePress\\Wp\\Plugin::instance()->app()->db->insert('members', ['name' => 'Filtered', 'email' => 'filtered-${run}@example.test'], true);
    echo wp_json_encode(apply_filters('enable_live_network_counts', true, 'users'));
  `);
  assert.equal(result, false);
});

test("a member is saved even when WordPress's user count can't be updated after the commit", () => {
  const email = `uncounted-${run}@example.test`;
  const result = wpJson(`
    add_filter('pre_update_option_user_count', function () { throw new RuntimeException('no count'); });
    add_filter('pre_update_site_option_user_count', function () { throw new RuntimeException('no count'); });
    $row = \\SpacePress\\Wp\\Plugin::instance()->app()->db->insert('members', ['name' => 'Uncounted', 'email' => '${email}'], true);
    echo json_encode(['saved' => get_user_by('email', '${email}') !== false, 'email' => $row[0]['email'] ?? null]);
  `);
  assert.deepEqual(result, { saved: true, email });
});

test("a value stays taken when other requests save it, or one like it, after this one started reading", () => {
  // What others save meanwhile, then what this request saves: a tab and a later Unicode letter case are
  // different values to MySQL, accents and sigmas are not.
  const cases = [["x", "x\t", "x"], ["\u10d0", "\u1c90", "\u10d0"], ["cafe", "caf\u00e9"], ["\u03c3", "\u03c2"]].map((values, i) => values.map((v) => `like-${run}-${i}-${v}`));
  const result = wpJson(`
    $db = \\SpacePress\\Wp\\Plugin::instance()->app()->db;
    $n = 0;
    $member = function (string $handle) use (&$n) { return ['name' => 'Like', 'email' => 'like-${run}-' . $n++ . '@example.test', 'handle' => $handle]; };
    $out = [];
    foreach (json_decode(base64_decode('${Buffer.from(JSON.stringify(cases)).toString("base64")}'), true) as $handles) {
      $last = array_pop($handles);
      try {
        $db->transaction(function () use ($db, $member, $handles, $last) {
          $db->findFirst('members', ['where' => ['handle' => $last]]);
          foreach ($handles as $handle) shell_exec('wp spacepress insert members ' . escapeshellarg(wp_json_encode($member($handle))));
          $db->insert('members', $member($last), true);
        });
        $out[] = 'saved';
      } catch (\\SpacePress\\HttpError $e) {
        $out[] = $e->errorCode . $e->pointer;
      }
    }
    echo wp_json_encode($out);
  `);
  assert.deepEqual(result, cases.map(() => "unique_violation/handle"));
  // The same when this request saves the variant itself.
  const own = wpJson(`
    $db = \\SpacePress\\Wp\\Plugin::instance()->app()->db;
    $member = fn(string $email, string $handle) => ['name' => 'Like', 'email' => $email . '-own-${run}@example.test', 'handle' => $handle];
    try {
      $db->transaction(function () use ($db, $member) {
        $db->findFirst('members', ['where' => ['handle' => 'own-${run}']]);
        shell_exec('wp spacepress insert members ' . escapeshellarg(wp_json_encode($member('a', 'own-${run}'))));
        $db->insert('members', $member('b', "own-${run}\\t"), true);
        $db->insert('members', $member('c', 'own-${run}'), true);
      });
      $code = 'saved';
    } catch (\\SpacePress\\HttpError $e) {
      $code = $e->errorCode . $e->pointer;
    }
    echo wp_json_encode($code);
  `);
  assert.equal(own, "unique_violation/handle");
  assert.deepEqual(sql(`SELECT COUNT(*) AS n FROM wp_users WHERE user_email LIKE 'like-${run}-%'`), [{ n: "6" }]);
});

test("a slug another request took after this one started reading is taken, and free again once that row is gone", () => {
  const slug = `claimed-${run}`;
  const result = wpJson(`
    $db = \\SpacePress\\Wp\\Plugin::instance()->app()->db;
    $guide = ['title' => 'Claimed', 'slug' => '${slug}'];
    // Another process: its commit is newer than what the transaction reads.
    $other = fn(string ...$args) => json_decode((string) shell_exec('wp spacepress ' . implode(' ', array_map('escapeshellarg', $args))), true)['data'];
    $try = function (callable $elsewhere) use ($db, $guide) {
      try {
        return $db->transaction(function () use ($db, $guide, $elsewhere) {
          $db->findFirst('guides', ['where' => ['slug' => $guide['slug']]]);
          $elsewhere();
          $db->insert('guides', $guide, true);
          return 'saved';
        });
      } catch (\\SpacePress\\HttpError $e) {
        return $e->errorCode . $e->pointer;
      }
    };
    $id = 0;
    $taken = $try(function () use ($other, $guide, &$id) { $id = $other('insert', 'guides', wp_json_encode($guide))[0]['id']; });
    $free = $try(function () use ($other, $id) { $other('delete', 'guides', wp_json_encode(['id' => $id])); });
    echo wp_json_encode([$taken, $free]);
  `);
  assert.deepEqual(result, ["unique_violation/slug", "saved"]);
  assert.equal(sql(`SELECT ID FROM wp_posts WHERE post_name = '${slug}' AND post_status NOT IN ('trash', 'auto-draft', 'inherit')`).length, 1);
});

test("a conflict inside a nested transaction asks nothing more of the transaction the server ended", () => {
  const result = wpJson(`
    $db = \\SpacePress\\Wp\\Plugin::instance()->app()->db;
    $table = $GLOBALS['wpdb']->prefix . 'sp_guest_notes';
    $other = new mysqli(DB_HOST, DB_USER, DB_PASSWORD, DB_NAME);
    $id = $db->insert('guest_notes', ['body' => 'Nested ${run}'], true)[0]['id'];
    $before = count((array) ($GLOBALS['EZSQL_ERROR'] ?? []));
    try {
      $db->transaction(function () use ($db, $other, $table, $id) {
        $db->findFirst('guest_notes', ['where' => ['id' => $id]]);
        $db->transaction(function () use ($db, $other, $table, $id) {
          $other->query("UPDATE $table SET body = 'theirs' WHERE id = $id");
          $db->update('guest_notes', ['body' => 'mine'], ['id' => $id]);
        });
      });
      $code = 'saved';
    } catch (\\SpacePress\\HttpError $e) {
      $code = $e->errorCode;
    }
    echo wp_json_encode([$code, array_slice((array) ($GLOBALS['EZSQL_ERROR'] ?? []), $before), $db->findFirst('guest_notes', ['where' => ['id' => $id]])['body']]);
  `);
  assert.deepEqual(result, ["conflict", [], "theirs"]);
});

/** PHP for wpJson(): `$c` is SpacePress's connection, `$other` a second session, `$t` a scratch table with rows 1 to 3 at v = 0. */
const twoSessions = (body: string) => wpJson(`
  $c = \\SpacePress\\Wp\\Plugin::instance()->connection();
  $w = $GLOBALS['wpdb'];
  $t = $w->prefix . 'sp_two_sessions';
  $w->query("CREATE TABLE $t (id INT PRIMARY KEY, v INT, name VARCHAR(9)) ENGINE=InnoDB");
  $w->query("INSERT INTO $t VALUES (1, 0, 'a'), (2, 0, 'b'), (3, 0, 'c')");
  $other = new mysqli(DB_HOST, DB_USER, DB_PASSWORD, DB_NAME);
  $v = fn(int $id) => (int) $other->query("SELECT v FROM $t WHERE id = $id")->fetch_row()[0];
  // Until the next write to row 2: then the server ends this session's transaction as a deadlock.
  $block = function () use ($c, $other, $t) {
    $c->run("UPDATE $t SET v = 1 WHERE id = 1");
    $other->query('START TRANSACTION');
    $other->query("UPDATE $t SET v = v + 100 WHERE id = 2");
    // The server ends the transaction that changed fewer rows.
    $other->query("INSERT INTO $t VALUES (101, 0, 'x'), (102, 0, 'x'), (103, 0, 'x'), (104, 0, 'x'), (105, 0, 'x')");
    $other->query("UPDATE $t SET v = v + 100 WHERE id = 1", MYSQLI_ASYNC);
    // InnoDB refreshes this table only when nobody has read it for 100 ms.
    for ($i = 0; 0 === (int) $GLOBALS['wpdb']->get_var("SELECT COUNT(*) FROM information_schema.INNODB_TRX WHERE trx_state = 'LOCK WAIT' AND trx_mysql_thread_id = $other->thread_id"); $i++) {
      if ($i > 50) { throw new RuntimeException('the other session never waited'); }
      usleep(150000);
    }
  };
  try {
    ${body}
  } finally {
    $w->query("DROP TABLE $t");
  }
`);

test("after a deadlock the action caught, no later write is saved on its own", () => {
  assert.deepEqual(twoSessions(`
    $caught = 0;
    try {
      $c->transaction(function () use ($c, $block, $t, &$caught) {
        $block();
        try { $c->run("UPDATE $t SET v = 1 WHERE id = 2"); } catch (\\SpacePress\\Wp\\DbError $e) { $caught = $e->getCode(); }
        $c->run("UPDATE $t SET v = 777 WHERE id = 3");
      });
      $end = 'saved';
    } catch (\\SpacePress\\HttpError $e) {
      $end = [$e->status, $e->errorCode];
    }
    $other->reap_async_query();
    $other->query('ROLLBACK');
    echo wp_json_encode([$caught, $end, $v(1), $v(3)]);
  `), [1213, [409, "conflict"], 0, 0]);
});

test("a conflict found while a locking read returns its rows is a conflict, not an empty result", () => {
  assert.deepEqual(twoSessions(`
    try {
      $end = $c->transaction(function () use ($c, $other, $t) {
        $c->run("UPDATE $t SET v = 1 WHERE id = 1");
        $c->run("SELECT * FROM $t");
        $other->query("UPDATE $t SET v = 5 WHERE id = 2");
        return $c->run("SELECT id FROM $t WHERE name = 'b' FOR UPDATE");
      });
    } catch (\\SpacePress\\HttpError $e) {
      $end = $e->errorCode;
    }
    echo wp_json_encode([$end, $v(1)]);
  `), ["conflict", 0]);
});

test("a conflict after the commit is not reported as nothing saved", () => {
  assert.deepEqual(twoSessions(`
    try {
      $c->transaction(function () use ($c, $other, $t) {
        $c->run("UPDATE $t SET v = 1 WHERE id = 1");
        $c->afterCommit(fn() => $c->transaction(function () use ($c, $other, $t) {
          $c->run("SELECT * FROM $t");
          $other->query("UPDATE $t SET v = 5 WHERE id = 2");
          $c->run("UPDATE $t SET v = 6 WHERE id = 2");
        }));
      });
      $status = 200;
    } catch (Throwable $e) {
      $status = \\SpacePress\\App::problem($e)['status'];
    }
    echo wp_json_encode([$status, $v(1), $v(2)]);
  `), [500, 1, 5]);
});

test("a long transaction loses its lease once another worker has taken the row", () => {
  assert.deepEqual(twoSessions(`
    $locks = $c->prefix() . 'sp__locks';
    $held = new ReflectionProperty($c, 'heldLeases');
    $run = function (bool $stolen) use ($c, $other, $locks, $held, $t) {
      try {
        return $c->locked('test:lease', 0, function () use ($c, $other, $locks, $held, $t, $stolen) {
          $at = time() + 5;
          $c->run("UPDATE $locks SET expires_at = ? WHERE name = 'test:lease'", [$at]);
          $leases = $held->getValue($c);
          $leases['test:lease']['expires'] = $at;
          $c->transaction(function () use ($c, $other, $locks, $held, $leases, $t, $stolen) {
            $c->run("SELECT * FROM $t");
            if ($stolen) { $other->query("UPDATE $locks SET owner = REPEAT('b', 32), expires_at = expires_at + 60 WHERE name = 'test:lease'"); }
            $held->setValue($c, $leases);
            $c->run("UPDATE $t SET v = v + 1 WHERE id = 1");
            $held->setValue($c, array_map(fn($l) => ['expires' => time()] + $l, $held->getValue($c)));
            $c->run("UPDATE $t SET v = v + 1 WHERE id = 1");
          });
          return 'kept';
        });
      } catch (\\SpacePress\\Wp\\LockBusy) {
        return 'lost';
      } finally {
        $other->query("DELETE FROM $locks WHERE name = 'test:lease'");
      }
    };
    echo wp_json_encode([$run(false), $v(1), $run(true), $v(1)]);
  `), ["kept", 2, "lost", 2]);
});

test("a core REST save that meets a conflict answers 409", () => {
  const [status, code] = wpJson(`
    wp_set_current_user(get_user_by('login', 'admin')->ID);
    $w = $GLOBALS['wpdb'];
    $id = wp_insert_post(['post_type' => 'sp_posts', 'post_status' => 'draft', 'post_title' => 'Clash ${run}']);
    $other = new mysqli(DB_HOST, DB_USER, DB_PASSWORD, DB_NAME);
    add_action('pre_post_update', function ($post) use ($w, $other, $id) {
      if ($post === $id) {
        $w->get_results("SELECT * FROM $w->posts WHERE ID = $id");
        $other->query("UPDATE $w->posts SET menu_order = menu_order + 1 WHERE ID = $id");
      }
    }, 99);
    $request = new WP_REST_Request('POST', "/wp/v2/sp_posts/$id");
    $request->set_param('title', 'mine');
    $w->suppress_errors();
    $response = rest_do_request($request);
    echo wp_json_encode([$response->get_status(), $response->get_data()['code'] ?? null]);
  `);
  assert.deepEqual([status, code], [409, "conflict"]);
});

test("once() replays a result that another request stored after this one began", () => {
  assert.deepEqual(twoSessions(`
    $receipts = $w->prefix . 'sp__receipts';
    $c->transaction(function () use ($c, $other, $t, $receipts) {
      $c->run("SELECT * FROM $t");
      $c->run("SELECT COUNT(*) FROM $receipts");
      $stored = $other->real_escape_string(serialize(['data' => 'theirs']));
      $other->query("INSERT INTO $receipts (scope, \`key\`, userId, inputHash, state, result, createdAt) VALUES ('fn', 'raced-${run}', 0, SHA2('', 256), 'done', '$stored', '2026-01-01T00:00:00.000Z')");
      echo wp_json_encode([\\SpacePress\\Jobs\\Receipts::once('fn', 'raced-${run}', fn() => 'mine'), $other->error]);
    });
  `), ["theirs", ""]);
});

test("a lease that expired in the row is over, also after a transaction that renewed it twice", () => {
  assert.deepEqual(twoSessions(`
    eval('namespace SpacePress\\\\Wp; function time(): int { return $GLOBALS["clock"]; }');
    $second = new wpdb(DB_USER, DB_PASSWORD, DB_NAME, DB_HOST);
    $second->set_prefix($w->prefix);
    $contender = new \\SpacePress\\Wp\\Connection($second);
    $add = fn(int $n) => $c->run("UPDATE $t SET v = v + $n WHERE id = 1");
    // The worker's connection is replaced between two transactions, which gives its named lock up.
    $run = function (bool $renew, callable $then) use ($c, $w, $other, $add) {
      $GLOBALS['clock'] = \\time();
      try {
        $c->locked('test:renewed', 0, function () use ($c, $w, $other, $add, $renew, $then) {
          $c->transaction(function () use ($add) {
            foreach ([0, 61, 61] as $passed) { $GLOBALS['clock'] += $passed; $add(1); }
          });
          if ($renew) { $c->reading(fn() => $c->run('SELECT 1')); }
          $other->query("KILL {$w->dbh->thread_id}");
          $then();
        });
        return 'saved';
      } catch (\\SpacePress\\Wp\\LockBusy) {
        return 'refused';
      }
    };
    $entered = false;
    $results = [
      $run(false, function () use ($c, $contender, $add, &$entered) {
        $contender->locked('test:renewed', 0, function () use ($c, $add, &$entered) {
          $entered = true;
          $c->transaction(fn() => $add(100));
        });
      }),
      $run(true, fn() => $c->transaction(function () use ($add) { $add(1000); $GLOBALS['clock'] += 3600; })),
    ];
    echo wp_json_encode([$entered, $results, $v(1)]);
  `), [true, ["refused", "refused"], 6]);
});

test("a named lock taken inside a transaction the server ended is free again at once", () => {
  assert.deepEqual(twoSessions(`
    try {
      $c->transaction(fn() => $c->locked('test:freed', 0, function () use ($c, $block, $t) {
        $block();
        $c->run("UPDATE $t SET v = 1 WHERE id = 2");
      }));
      $end = 'saved';
    } catch (\\SpacePress\\HttpError $e) {
      $end = $e->errorCode;
    }
    $other->reap_async_query();
    $other->query('ROLLBACK');
    $second = new wpdb(DB_USER, DB_PASSWORD, DB_NAME, DB_HOST);
    $second->set_prefix($w->prefix);
    try {
      $next = (new \\SpacePress\\Wp\\Connection($second))->locked('test:freed', 0, fn() => 'entered');
    } catch (\\SpacePress\\Wp\\LockBusy) {
      $next = 'busy';
    }
    echo wp_json_encode([$end, $next]);
  `), ["conflict", "entered"]);
});

for (const how of ["SpacePress", "$wpdb", "throw"]) {
  test(`nothing is saved after the transaction ended by a slow-query hook that ${how === "throw" ? "throws" : `writes through ${how}`}`, () => {
    const [checked, ends, saved] = twoSessions(`
      add_filter('spacepress_slow_query_ms', '__return_zero');
      add_action('spacepress_slow_query', function ($sql) use ($c, $w, $t) {
        if (!str_contains($sql, "SET v = 5 WHERE id = 2")) { return; }
        if ('${how}' === 'throw') { throw new RuntimeException('a hook failed'); }
        '${how}' === 'SpacePress' ? $c->run("UPDATE $t SET v = 88 WHERE id = 3") : $w->query("UPDATE $t SET v = 88 WHERE id = 3");
      });
      $w->suppress_errors();
      $checked = 1 === (int) $w->get_var("SELECT /*M!110402 @@innodb_snapshot_isolation + */ 0");
      $clash = function () use ($c, $other, $t) {
        $c->run("UPDATE $t SET v = 1 WHERE id = 1");
        $c->run("SELECT * FROM $t");
        $other->query("UPDATE $t SET v = 3 WHERE id = 2");
      };
      foreach ($checked ? [$clash, $block] : [$block] as $end) {
        try {
          $c->transaction(function () use ($c, $w, $t, $end) {
            $end();
            try { $c->run("UPDATE $t SET v = 5 WHERE id = 2"); } catch (Throwable) {}
            try { $c->run("UPDATE $t SET v = 77 WHERE id = 3"); } catch (Throwable) {}
            $w->query("UPDATE $t SET v = 99 WHERE id = 3");
          });
          $ends[] = 'saved';
        } catch (Throwable $e) {
          $ends[] = $e instanceof \\SpacePress\\HttpError ? $e->errorCode : $e->getCode();
        }
      }
      $other->reap_async_query();
      $other->query('ROLLBACK');
      echo wp_json_encode([$checked, $ends, [$v(1), $v(3)]]);
    `);
    assert.deepEqual([ends, saved], [checked ? ["conflict", "conflict"] : ["conflict"], [0, 0]]);
  });
}
