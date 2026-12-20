import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { cp, mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { applicationAuthorization, command, deleteStudioRegistration, first, freePort, wp as siteWp } from '../starter/local.mjs';

const source = dirname(fileURLToPath(import.meta.url));
const evidence = resolve(process.env.SP_PORTFOLIO_EVIDENCE ?? await mkdtemp(join(tmpdir(), 'spacepress-portfolio-evidence-')));

export async function startStudio() {
  await mkdir(evidence, { recursive: true });
  const root = await mkdtemp(join(tmpdir(), 'spacepress-portfolio-studio-'));
  const project = join(root, 'app');
  const site = join(project, '.sp/dev/wordpress');
  const wp = (...args) => siteWp(project, ...args);
  await mkdir(project);
  await cp(join(source, 'spacepress.config.ts'), join(project, 'spacepress.config.ts'));
  const receipt = { root, project, site, evidence, binary: first, state: 'starting' };
  const save = () => writeFile(join(evidence, 'studio.json'), JSON.stringify(receipt, null, 2) + '\n');
  await save();
  const cleanup = async () => {
    await command(['dev', 'stop', project]);
    const status = JSON.parse(await command(['dev', 'status', project]));
    assert.equal(status.isOnline, false);
    const deleted = await deleteStudioRegistration(site);
    await writeFile(join(evidence, 'cleanup.txt'), `Stopped exact project: ${project}\nOnline: ${status.isOnline}\nDeleted exact Studio registration: ${site}\n${deleted.stdout}${deleted.stderr}`);
    receipt.state = 'deleted';
    await save();
    await rm(root, { recursive: true, force: true });
  };
  try {
    await writeFile(join(evidence, 'start.log'), await command(['dev', project, '--port', String(await freePort()), '--no-watch']));
    const status = JSON.parse(await command(['dev', 'status', project]));
    assert.equal(status.isOnline, true);
    const base = status.siteUrl.replace(/\/$/, '');
    Object.assign(receipt, { base, state: 'running' });
    await save();
    await cp(join(project, '.sp/dev'), join(evidence, 'dev-receipt'), { recursive: true, filter: (path) => !path.includes('/wordpress') });
    await cp(join(source, 'frontend'), join(site, 'wp-content/plugins/spacepress-portfolio-frontend'), { recursive: true });
    await wp('plugin', 'activate', 'spacepress-portfolio-frontend');
    const authorization = await applicationAuthorization(wp, 'admin', 'spacepress-portfolio-acceptance');
    const request = async (path, { method = 'GET', body, headers = {}, authenticated = true } = {}) => {
      const response = await fetch(`${base}${path}`, { method, headers: { ...(authenticated ? { authorization } : {}), ...(body === undefined ? {} : { 'content-type': 'application/json' }), ...headers }, body: body === undefined ? undefined : JSON.stringify(body), signal: AbortSignal.timeout(30000) });
      const result = await response.json();
      assert.ok(response.ok, `${method} ${path}: ${response.status} ${JSON.stringify(result)}`);
      return result.data ?? result;
    };
    const api = (path, options) => request(`/wp-json/spacepress/v1${path}`, options);
    const uploads = [];
    const uploadBytes = async ({ bytes, filename, type = 'image/png', alt = '' }) => {
      const response = await fetch(`${base}/wp-json/wp/v2/media`, { method: 'POST', headers: { authorization, 'content-type': type, 'content-disposition': `attachment; filename="${filename}"` }, body: bytes, signal: AbortSignal.timeout(60000) });
      const row = await response.json();
      assert.equal(response.status, 201, JSON.stringify(row));
      if (alt) await request(`/wp-json/wp/v2/media/${row.id}`, { method: 'POST', body: { alt_text: alt } });
      const served = await fetch(row.source_url, { signal: AbortSignal.timeout(30000) });
      assert.equal(served.status, 200);
      assert.deepEqual(Buffer.from(await served.arrayBuffer()), bytes, `Uploaded bytes changed: ${filename}`);
      uploads.push({ id: row.id, filename, url: row.source_url, type, bytes: bytes.length, sha256: createHash('sha256').update(bytes).digest('hex') });
      await writeFile(join(evidence, 'uploads.json'), JSON.stringify(uploads, null, 2) + '\n');
      return row;
    };
    const downloads = new Map();
    const download = (url) => {
      if (!downloads.has(url)) {
        const pending = fetch(url, { signal: AbortSignal.timeout(60000) }).then(async (response) => {
          assert.equal(response.status, 200, url);
          return { bytes: Buffer.from(await response.arrayBuffer()), type: response.headers.get('content-type').split(';')[0] };
        });
        pending.catch(() => {}); // a failure surfaces where its upload awaits it
        downloads.set(url, pending);
      }
      return downloads.get(url);
    };
    /** Start these remote downloads now; upload() still uploads in the order it is called. */
    const prefetch = (urls) => { for (const url of urls) download(url); };
    const remote = new Map();
    const upload = async ({ url, filename, alt }) => {
      if (remote.has(url)) return remote.get(url);
      const { bytes, type } = await download(url);
      const media = await uploadBytes({ bytes, filename, alt, type });
      remote.set(url, media);
      return media;
    };
    return { root, project, site, evidence, base, command, wp, request, api, upload, uploadBytes, prefetch, cleanup };
  } catch (error) {
    await writeFile(join(evidence, 'failure.txt'), error.stack ?? String(error));
    await cleanup().catch(async (cleanupError) => writeFile(join(evidence, 'cleanup-failure.txt'), String(cleanupError)));
    throw error;
  }
}
