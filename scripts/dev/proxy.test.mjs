import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createServer, request } from 'node:http';
import { resolve } from 'node:path';
import { test } from 'node:test';
import { devProxy } from './studio.mjs';

const compiler = resolve(process.env.SP_BIN ?? 'target/debug/spacepress');

test('the native listener streams Studio, isolates Vite and forwards hot reload sockets', { timeout: 20000 }, async (t) => {
  const start = async (server) => {
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    t.after(() => { server.close(); server.closeAllConnections(); });
    return server.address().port;
  };
  const wp = await start(createServer((req, res) => {
    res.setHeader('X-Target', req.url);
    res.setHeader('Set-Cookie', ['a=1', 'b=2']);
    req.pipe(res);
  }));
  const vite = createServer((req, res) => res.end('Vite ' + req.url));
  vite.on('upgrade', (req, socket, head) => {
    socket.on('error', () => socket.destroy());
    socket.write('HTTP/1.1 101 Switching Protocols\r\nConnection: Upgrade\r\nUpgrade: websocket\r\n\r\n');
    if (head.length) socket.write(head);
    socket.pipe(socket);
  });
  const frontend = await start(vite);
  const studio = `http://127.0.0.1:${wp}`;
  const listener = await devProxy(compiler, { port: 0, studio, frontend, onExit: () => assert.fail('listener exited') });
  t.after(() => listener.close());
  const base = `http://127.0.0.1:${listener.port}`;
  const target = '/__sp/og/posts/hello/image?q=a%2Fb';
  const response = await fetch(base + target);
  assert.equal(response.headers.get('x-target'), target);
  assert.deepEqual(response.headers.getSetCookie(), ['a=1', 'b=2']);
  await response.text();
  const bytes = Buffer.alloc(512 * 1024, 0x9a);
  const echoed = await fetch(base + '/wp-json/uploads', {
    method: 'POST', duplex: 'half', body: (async function* () { yield bytes; yield bytes; })(),
  });
  assert.deepEqual(Buffer.from(await echoed.arrayBuffer()), Buffer.concat([bytes, bytes]));
  assert.equal(await (await fetch(base + '/__sp_vite/client')).text(), 'Vite /__sp_vite/client');

  const get = async (headers) => {
    const req = request(base + '/__sp_vite/', { headers });
    req.end();
    const [res] = await once(req, 'response');
    res.resume();
    return res.statusCode;
  };
  assert.equal(await get({ Host: 'remote.invalid' }), 403);
  assert.equal(await get({ Connection: 'Origin' }), 400);
  const headers = { Connection: 'Upgrade', Upgrade: 'websocket' };
  assert.equal(await get({ ...headers, Origin: 'https://remote.invalid' }), 403);
  const ws = request(base + '/__sp_vite/', { headers: { ...headers, Origin: base } });
  ws.end();
  const [handshake, socket] = await once(ws, 'upgrade');
  assert.equal(handshake.statusCode, 101);
  socket.write('reload');
  const [answer] = await once(socket, 'data');
  assert.equal(answer.toString(), 'reload');
  socket.destroy();
  await listener.close();
  await assert.rejects(get({}), { code: 'ECONNREFUSED' });
});

test('host middleware owns every route and receives the browser origin and authorization', async (t) => {
  const app = createServer((req, res) => {
    res.end(JSON.stringify([req.url, req.headers.host, req.headers.origin, req.headers.authorization]));
  });
  app.listen(0, '127.0.0.1');
  await once(app, 'listening');
  t.after(() => { app.close(); app.closeAllConnections(); });
  const url = 'https://project.example.test';
  const upstream = `http://127.0.0.1:${app.address().port}`;
  const listener = await devProxy(compiler, {
    port: 0, studio: 'http://localhost:1', frontend: 1, middleware: upstream, url,
    onExit: () => assert.fail('listener exited'),
  });
  t.after(() => listener.close());
  for (const path of ['/__sp_vite/client', '/__sp/og/posts/hello/image', '/wp-json/']) {
    const headers = { host: new URL(url).host, origin: url, authorization: 'Bearer fixture' };
    const req = request(`http://127.0.0.1:${listener.port}${path}`, { headers });
    req.end();
    const [res] = await once(req, 'response');
    assert.equal(res.statusCode, 200);
    let response = '';
    for await (const chunk of res) response += chunk;
    assert.deepEqual(JSON.parse(response), [path, headers.host, headers.origin, headers.authorization]);
  }
});
