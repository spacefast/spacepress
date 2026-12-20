// Uploads on an S3-compatible bucket (Garage) across fresh WordPress replicas: tests/wp/run.sh --s3 runs
// only this file, against the stack it brought up with SP_WP_S3=1. The ordinary media rules are media.test.ts's.
import { execFileSync } from "node:child_process";
import { test } from "node:test";
import assert from "node:assert/strict";
import { createClient, SpacePressError } from "../app/sp/_generated/client/index.ts";
import { api, auth, harness, harnessSh, ok, wp, wpJson } from "../env.ts";
import { SPLIT_PNG } from "../png.ts";

// This lane buys the real provider/replica boundary; local tests above own the ordinary rules.
test("S3 keeps files, originals and editor derivatives durable across fresh replicas", async () => {
  const compose = (...args: string[]) => execFileSync(harnessSh, ["compose", ...args], { encoding: "utf8", maxBuffer: 8 * 1024 * 1024 }).trim();
  const replicaPhp = (code: string) => compose("exec", "-T", "replica", "php", "-r", "require '/var/www/html/wp-load.php'; " + code);
  const editor = createClient({ url: api, headers: auth("editor") });
  const other = createClient({ url: api, headers: auth("subscriber") });
  const bytes = Buffer.from("%PDF-1.4\nstateless replica proof\n%%EOF\n");
  const file = await editor.files.decks.upload(new Blob([new Uint8Array(bytes)], { type: "application/pdf" }), { filename: "replicas.pdf" });
  const image = await editor.media.upload(new Blob([SPLIT_PNG], { type: "image/png" }), { filename: "replicas.png" });
  const post = await editor.talks.create({ title: "Remote files", deck: file.id, image: image.id });
  const record = await editor.uploadRecords.create({ deck: file.id, image: image.id });
  for (const result of [await editor.talks.get(post.id, { with: { deck: true, image: true } }), await editor.uploadRecords.get(record.id, { with: { deck: true, image: true } })]) {
    assert.ok(result.deck !== null && typeof result.deck === "object");
    assert.equal(result.deck.id, file.id);
    assert.equal(result.image?.id, image.id);
  }
  await assert.rejects(other.files.decks.get(file.id), (error: unknown) => error instanceof SpacePressError && error.status === 403);
  const masked = await other.uploadRecords.get(record.id, { with: { deck: true } });
  assert.equal(masked.deck, file.id, "unauthorized relation loads reveal no download grant");
  assert.equal((await fetch(file.url.split("?")[0])).status, 403);
  assert.deepEqual(Buffer.from(await (await fetch(file.url)).arrayBuffer()), bytes);
  assert.deepEqual([image.sizes.card.width, image.sizes.card.height], [120, 120]);
  const original = Buffer.from(await (await fetch(image.url)).arrayBuffer());
  const derivative = Buffer.from(await (await fetch(image.sizes.card.url)).arrayBuffer());
  assert.deepEqual(original, SPLIT_PNG);
  assert.notDeepEqual(derivative, original);
  // Core REST uploads follow the same WP hooks, including the SpacePress sizes used by the editor.
  const coreUpload = await fetch(`${harness.url}/wp-json/wp/v2/media`, { method: "POST", headers: { ...auth("editor"), "Content-Type": "image/png", "Content-Disposition": 'attachment; filename="editor.png"' }, body: SPLIT_PNG });
  assert.equal(coreUpload.status, 201, await coreUpload.clone().text());
  const attachment: { id: number; source_url: string; media_details: { sizes: Record<string, { source_url: string }> } } = await coreUpload.json();
  const coreDerivative = attachment.media_details.sizes.sp_card.source_url;
  assert.equal((await fetch(coreDerivative)).status, 200);
  // Persist a real block URL: it must remain useful without an expiring provider grant.
  await editor.posts.create({ title: "Bucket block", body: `<!-- wp:image {"id":${attachment.id}} --><figure class="wp-block-image"><img src="${attachment.source_url}"/></figure><!-- /wp:image -->` });
  const manifest: Record<string, { key: string }> = wpJson(`echo wp_json_encode(\\SpacePress\\Wp\\Uploads::manifest(${image.id}));`);
  assert.ok(Object.values(manifest).length >= 3);
  assert.ok(Object.values(manifest).every((entry) => /\/media\/[a-f0-9]{48}$/.test(entry.key)));
  const inspect = await ok("GET", "");
  const publicJson = JSON.stringify(inspect);
  assert.equal(publicJson.includes("SP_TEST_UPLOAD_SECRET"), false);
  assert.equal(publicJson.includes("1111111111111111111111111111111111111111111111111111111111111111"), false);
  // Through WordPress, not `mariadb --batch`, which escapes the prefix's backslash in its output.
  const fileKey = wp("eval", `global $wpdb; echo substr((string) $wpdb->get_var("SELECT path FROM {$wpdb->prefix}sp__files WHERE id = ${file.id}"), 3);`);
  assert.ok(fileKey.includes("scope_\\quoted%/") && fileKey.includes("/files/"), fileKey);
  const unsignedObject = "http://garage:3900/spacepress-uploads/" + fileKey.split("/").map(encodeURIComponent).join("/");
  assert.equal(wp("eval", `echo wp_remote_retrieve_response_code(wp_remote_get(${JSON.stringify(unsignedObject)}));`), "403", "the provider denies unsigned private-object reads");
  // Provisioning can run again after uploads without replacing the bucket, key or objects.
  execFileSync(harnessSh, ["s3-setup"], { stdio: "pipe" });
  // New container, independent WP volume, same database and bucket. No A upload bytes survive.
  compose("exec", "-T", "wordpress", "sh", "-c", "rm -rf /var/www/html/wp-content/uploads/* /tmp/spacepress-uploads-*");
  compose("--profile", "replica", "up", "-d", "replica");
  const replicaUrl = `http://127.0.0.1:${process.env.SP_WP_REPLICA_PORT ?? "8791"}`;
  // Poll an actual HTTP signal while the fresh image installs core/config.
  const deadline = Date.now() + 60_000;
  while (true) {
    try { if ((await fetch(`${replicaUrl}/wp-json/spacepress/v1`)).status === 200) break; } catch {}
    assert.ok(Date.now() < deadline, "fresh replica reached the SpacePress route");
    await new Promise<void>((resolve) => setImmediate(resolve));
  }
  assert.equal(replicaPhp("echo count(glob(WP_CONTENT_DIR . '/uploads/*') ?: []);"), "0", "B starts without upload data");
  wp("option", "update", "home", replicaUrl);
  wp("option", "update", "siteurl", replicaUrl);
  compose("stop", "wordpress");
  const replica = createClient({ url: `${replicaUrl}/wp-json/spacepress/v1`, headers: auth("editor") });
  const fresh = await replica.files.decks.get(file.id);
  assert.deepEqual(Buffer.from(await (await fetch(fresh.url)).arrayBuffer()), bytes);
  const freshImage = await replica.media.get(image.id);
  assert.deepEqual(Buffer.from(await (await fetch(freshImage.url)).arrayBuffer()), original);
  assert.deepEqual(Buffer.from(await (await fetch(freshImage.sizes.card.url)).arrayBuffer()), derivative);
  assert.equal((await fetch(coreDerivative.replace(harness.url, replicaUrl))).status, 200);
  const focal = await replica.media.update(image.id, { focal: { x: 0, y: 0.5 } });
  assert.notDeepEqual(Buffer.from(await (await fetch(focal.sizes.card.url)).arrayBuffer()), derivative, "B hydrates original and generates a new crop");
  assert.equal((await fetch(freshImage.sizes.card.url)).status, 404, "superseded crop loses its manifest grant");
  const responsive = replicaPhp(`echo wp_get_attachment_image_srcset(${attachment.id}, 'sp_wide');`);
  assert.ok(responsive.includes('/wp-json/spacepress/v1/media/'), responsive);
  for (const candidate of responsive.split(', ')) {
    assert.equal((await fetch(candidate.split(' ')[0])).status, 200, "core srcset uses durable variants");
  }
  // Core clears its size list before regenerating deterministic thumbnail paths.
  // Immediate deletion, queued commit deletion and rollback compensation own distinct lifecycles.
  for (const mode of ["native", "commit", "rollback"] as const) {
    const regenerated: { missing: string[]; restored: boolean | null; thumbnails: { size: string; url: string; bytes: string }[] } = JSON.parse(replicaPhp(String.raw`
      require_once ABSPATH . 'wp-admin/includes/image.php';
      $id = ${attachment.id}; $mode = ${JSON.stringify(mode)};
      $db = \SpacePress\Wp\Runtime::plugin()->connection();
      $path = get_attached_file($id);
      $before = \SpacePress\Wp\Uploads::manifest($id);
      [$objects] = \SpacePress\Wp\Uploads::store()->page(\SpacePress\Wp\Uploads::prefix(), null);
      $beforeKeys = array_column($objects, 'key');
      $regenerate = static function () use ($id): void {
        foreach ([1, 2] as $pass) {
          $meta = wp_generate_attachment_metadata($id, get_attached_file($id));
          wp_update_attachment_metadata($id, $meta);
        }
      };
      $restored = null;
      if ($mode !== 'native') $db->begin();
      try {
        $regenerate();
        if ($mode === 'commit') $db->commit();
        if ($mode === 'rollback') {
          $db->rollback();
          [$objects] = \SpacePress\Wp\Uploads::store()->page(\SpacePress\Wp\Uploads::prefix(), null);
          $afterKeys = array_column($objects, 'key');
          $restored = \SpacePress\Wp\Uploads::manifest($id) === $before
            && array_diff($beforeKeys, $afterKeys) === [] && array_diff($afterKeys, $beforeKeys) === [];
          // Reusing the same paths after rollback must not republish compensated objects.
          $regenerate();
        }
      } catch (Throwable $e) {
        if ($db->inTransaction()) $db->rollback();
        throw $e;
      }
      [$objects] = \SpacePress\Wp\Uploads::store()->page(\SpacePress\Wp\Uploads::prefix(), null);
      $keys = array_column($objects, 'key');
      $missing = [];
      foreach (\SpacePress\Wp\Uploads::manifest($id) as $rel => $entry) {
        if (!in_array($entry['key'], $keys, true)) $missing[] = $rel;
      }
      $meta = wp_get_attachment_metadata($id);
      $thumbnails = [];
      foreach (['medium', 'thumbnail'] as $size) {
        $src = wp_get_attachment_image_src($id, $size);
        $thumbnails[] = ['size' => $size, 'url' => $src[0], 'bytes' => base64_encode(file_get_contents(dirname($path) . '/' . $meta['sizes'][$size]['file']))];
      }
      echo wp_json_encode(['missing' => $missing, 'restored' => $restored, 'thumbnails' => $thumbnails]);
    `));
    assert.deepEqual(regenerated.missing, [], `${mode}: final manifest contains only durable objects`);
    assert.equal(regenerated.restored, mode === "rollback" ? true : null, "rollback retains committed manifests and bytes");
    assert.deepEqual(regenerated.thumbnails.map((row) => row.size), ["medium", "thumbnail"]);
    for (const thumbnail of regenerated.thumbnails) {
      const response = await fetch(thumbnail.url);
      assert.equal(response.status, 200, `${mode}: core ${thumbnail.size} URL serves the regenerated bytes`);
      assert.deepEqual(Buffer.from(await response.arrayBuffer()), Buffer.from(thumbnail.bytes, "base64"));
    }
  }
  // On a fresh replica, code that reads an attachment's file inside one of the API's GET
  // dispatches that isn't a media item read (here a GET ability run whose callback reads it) gets
  // the bytes, not a scratch path that was never downloaded.
  const viaGet: { inside: string; bytes: number } = JSON.parse(replicaPhp(String.raw`
    wp_set_current_user(1);
    $id = ${attachment.id};
    $seen = null;
    add_filter('rest_pre_dispatch', static function ($result, $server, $request) use ($id, &$seen) {
      if ($request->get_route() === '/spacepress-probe/attached') {
        $path = get_attached_file($id);
        $seen = ['inside' => $request->get_method(), 'bytes' => is_string($path) && is_file($path) ? filesize($path) : 0];
        return new WP_REST_Response(['ok' => true]);
      }
      return $result;
    }, 10, 3);
    \SpacePress\Wp\Runtime::plugin()->app();
    $run = new ReflectionMethod(\SpacePress\Wp\Facade::class, 'run');
    $run->invoke(null, new WP_REST_Request('GET', '/spacepress-probe/attached'));
    echo wp_json_encode($seen);
  `));
  assert.equal(viaGet.inside, "GET");
  assert.ok(viaGet.bytes > 0, "the file was downloaded for the code that reads it");

  // The core image editor scales and restores on B using remote originals and backup sizes.
  const edited: { msg?: string; error?: string } = JSON.parse(replicaPhp(String.raw`
    require_once ABSPATH . 'wp-admin/includes/image.php';
    require_once ABSPATH . 'wp-admin/includes/image-edit.php';
    $_REQUEST = ['do' => 'scale', 'fwidth' => 200, 'fheight' => 100, 'target' => 'all', 'context' => 'edit-attachment'];
    echo wp_json_encode(wp_save_image(${attachment.id}));
  `));
  assert.equal(edited.error, undefined, JSON.stringify(edited));
  const restored: { msg?: string; error?: string } = JSON.parse(replicaPhp(String.raw`
    require_once ABSPATH . 'wp-admin/includes/image.php';
    require_once ABSPATH . 'wp-admin/includes/image-edit.php';
    echo wp_json_encode(wp_restore_image(${attachment.id}));
  `));
  assert.equal(restored.error, undefined, JSON.stringify(restored));
  assert.deepEqual(Buffer.from(await (await fetch((await replica.media.get(attachment.id)).url)).arrayBuffer()), original);
  const credentialFailure: { status: number; code: string; detail: string } = JSON.parse(replicaPhp(String.raw`
    putenv('SP_TEST_UPLOAD_SECRET=invalid-test-credential');
    $tmp = tempnam(sys_get_temp_dir(), 'credential'); file_put_contents($tmp, 'private');
    try { (new \SpacePress\Media\S3(\SpacePress\Wp\Runtime::plugin()->schema->uploads()))->put(\SpacePress\Wp\Uploads::prefix() . 'denied', $tmp, 'text/plain'); }
    catch (\SpacePress\HttpError $e) { echo wp_json_encode(['status' => $e->status, 'code' => $e->errorCode, 'detail' => $e->getMessage()]); }
    finally { unlink($tmp); }
  `));
  assert.deepEqual(credentialFailure, { status: 503, code: 'uploads_unavailable', detail: 'The configured upload storage is unavailable' });
  // Compensation removes a rolled-back private object while keeping committed bytes.
  const rollback: { before: number; after: number; rows: number } = JSON.parse(replicaPhp(String.raw`
    \SpacePress\Wp\Runtime::plugin()->app();
    $db = \SpacePress\Db::instance();
    $store = \SpacePress\Wp\Uploads::store();
    [$before] = $store->page(\SpacePress\Wp\Uploads::prefix(), null);
    $tmp = tempnam(sys_get_temp_dir(), 'rollback'); file_put_contents($tmp, "%PDF-1.4\n%%EOF\n");
    try { $db->transaction(function () use ($tmp) { \SpacePress\Media\Files::upload('decks', $tmp, 'rollback.pdf', null); throw new RuntimeException('rollback'); }); }
    catch (RuntimeException $e) { if ($e->getMessage() !== 'rollback') throw $e; }
    [$after] = $store->page(\SpacePress\Wp\Uploads::prefix(), null);
    global $wpdb;
    echo wp_json_encode(['before' => count($before), 'after' => count($after), 'rows' => (int) $wpdb->get_var("SELECT COUNT(*) FROM {$wpdb->prefix}sp__files WHERE filename = 'rollback.pdf'")]);
  `));
  assert.equal(rollback.after, rollback.before);
  assert.equal(rollback.rows, 0);
  // Upload failure must not succeed onto replica-local disk or leak provider request details.
  compose("stop", "garage");
  await assert.rejects(replica.files.decks.upload(new Blob([bytes]), { filename: "failure.pdf" }), (error: unknown) => error instanceof SpacePressError && error.status === 503 && !error.message.includes("1111111111111111"));
  await assert.rejects(replica.media.upload(new Blob([SPLIT_PNG], { type: "image/png" }), { filename: "failure.png" }), (error: unknown) => error instanceof SpacePressError && error.status === 503);
  // Metadata deletion immediately revokes access even when the provider cannot delete yet.
  await replica.files.decks.delete(file.id);
  assert.equal((await fetch(fresh.url)).status, 404);
  await replica.media.delete(image.id);
  assert.equal((await fetch(focal.url)).status, 404);
  compose("up", "-d", "--wait", "garage");
  assert.equal(replicaPhp("echo as_has_scheduled_action('sp_uploads_maintain', [], 'spacepress') ? 'scheduled' : 'missing';"), "scheduled", "cleanup has durable Action Scheduler delivery");
  // Durable maintenance retries failed deletes; a committed editor attachment remains referenced.
  const recovered: { remaining: string[] } = JSON.parse(replicaPhp(String.raw`
    \SpacePress\Wp\Uploads::reconcile(time() + 1);
    [$objects] = \SpacePress\Wp\Uploads::store()->page(\SpacePress\Wp\Uploads::prefix(), null);
    echo wp_json_encode(['remaining' => array_column($objects, 'key')]);
  `));
  assert.equal(recovered.remaining.includes(fileKey), true, "retired private file bytes survive maintenance for revision restore");
  assert.ok(Object.values(manifest).every((entry) => !recovered.remaining.includes(entry.key)), "deleted media objects are collected");
  assert.equal((await fetch((await replica.media.get(attachment.id)).url)).status, 200, "reconciliation retains referenced objects");
  assert.equal(replicaPhp("echo count(glob(sys_get_temp_dir() . '/spacepress-uploads-*') ?: []);"), "0", "successful requests clean processing scratch data");
  const logs = compose("logs", "--no-color", "replica");
  assert.equal(logs.includes("1111111111111111111111111111111111111111111111111111111111111111"), false, "credentials never enter server logs");
  assert.equal(logs.includes("GK111111111111111111111111"), false, "provider identity never enters server logs");
});
