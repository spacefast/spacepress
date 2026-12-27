import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { stripTypeScriptTypes } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { promisify } from 'node:util';
import { apply } from '../lib/import/apply.mjs';
import { parseModule } from '../lib/import/ast.mjs';
import { plan } from '../lib/import/index.mjs';

async function app(t, page, files = {}) {
  const root = await mkdtemp(join(tmpdir(), 'next-actions-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  for (const [file, text] of Object.entries({
    'package.json': JSON.stringify({ name: 'demo', dependencies: { next: '16', react: '19', 'react-dom': '19' } }),
    'node_modules/@types/react/package.json': '{}',
    'app/layout.tsx': 'export default function Layout({ children }: { children: React.ReactNode }) { return <html><body>{children}</body></html>; }',
    'app/page.tsx': page,
    'app/thanks/page.tsx': 'export default function Thanks() { return <p>Thank you</p>; }',
    ...files,
  })) {
    await mkdir(dirname(join(root, file)), { recursive: true });
    await writeFile(join(root, file), text);
  }
  return plan(root);
}

async function check(state) {
  assert.deepEqual(state.blocks, []);
  if (!process.env.SP_BIN) return;
  await apply(state, state.project.root);
  const { stdout } = await promisify(execFile)(process.env.SP_BIN, ['check', state.project.root, '--json']);
  assert.equal(JSON.parse(stdout).ok, true);
}

const execute = (text) => import('data:text/javascript,' + encodeURIComponent(stripTypeScriptTypes(text)));
const actions = '"use server"; export async function greeting(name: string) { return { title: "Hi " + name }; }';
const page = 'import { greeting as label } from "./actions"; export default async function Page() { const data = await label("Chris"); return <p>{data.title}</p>; }';

test('awaited Next server helpers stay private and preserve their result', async (t) => {
  const state = await app(t, page, { 'app/actions.ts': actions });
  await check(state);
  assert.deepEqual([...state.browser.keys()], []);
  const helper = await execute(state.files.get(state.server.get('app/actions.ts')));
  assert.deepEqual(await helper.greeting('Chris'), { title: 'Hi Chris' });
  await check(await app(t, 'export default async function Page() { async function greeting(name: string) { "use server"; return "Hi " + name; } return <p>{await greeting("Chris")}</p>; }'));
});

const form = (action, attrs = '') => `import { redirect as go } from "next/navigation"; export default function Page() { ${action} return <form ${attrs} action={send}><button>Go</button></form>; }`;
const send = (body) => `async function send() { "use server"; ${body} }`;

test('a fixed Next form redirect posts to the same page, retaining query and fragment in the 303', async (t) => {
  const call = 'go("/thanks?from=front#done");';
  for (const page of [form(send(call)), form('').replace('{send}', `{async () => { "use server"; ${call} }}`)]) {
    const state = await app(t, page);
    await check(state);
    const text = state.files.get('sp/app/page.tsx');
    const { body } = parseModule(text, 'page.tsx');
    const { POST } = await execute(body.filter((item) => item.type === 'ExportNamedDeclaration').map((item) => text.slice(item.start, item.end)).join('\n'));
    const request = (origin) => POST({ headers: { origin, host: 'space.test' } });
    assert.deepEqual(request('https://space.test'), { status: 303, headers: { Location: '/thanks?from=front#done' }, body: '' });
    assert.deepEqual(request('https://elsewhere.test'), { status: 403, body: '' });
  }
});

test('server action writes, guards, escaping references and ambiguous form dispatch are refused', async (t) => {
  const redirect = 'go("/thanks");';
  for (const code of [
    form(send('await write(); ' + redirect)), form(send('if (!session) return; ' + redirect)),
    form(send('go("//elsewhere.test");')), form(send('go("/thanks\\r\\nOther: bad");')), form(send('go(destination);')),
    form(send(redirect), 'method="get"'), form(send(redirect), '{...options}'),
    form(send(redirect)).replace('return <form', 'if (!user) return null; return <form'),
    form(send(redirect)).replace('<button>', '<button formAction="/other">'),
    form(send(redirect)).replace('function Page()', 'function Page({go})'),
    form(send(redirect)).replace('return <form', 'const also = send; return <form'),
    form(send('return "hello";')),
  ]) {
    const state = await app(t, code);
    assert.ok(state.blocks.some(({ reason }) => reason.includes('server action')), JSON.stringify(state.blocks));
  }
  for (const files of [
    { 'app/actions.ts': actions, 'app/thanks/page.tsx': 'import { Button } from "./button"; export default function Thanks() { return <Button/>; }', 'app/thanks/button.tsx': '"use client"; export function Button() { async function save(){ "use server"; return "private"; } return <button onClick={()=>save()}/>; }' },
    { 'app/actions.ts': actions.replace('return {', 'await write(); return {') },
    { 'app/actions.ts': actions, 'app/thanks/page.tsx': 'import { greeting } from "../actions"; export default function Thanks(){ return <form action={greeting}/>; }' },
    { 'app/actions.ts': actions, 'app/thanks/page.tsx': '"use client"; import { greeting } from "../actions"; export default function Thanks(){ return <button onClick={()=>greeting("Sam")}/>; }' },
    { 'app/actions.ts': actions, 'app/thanks/page.tsx': '"use client"; export default function Thanks(){ async function save(){ "use server"; return "private"; } return <button onClick={()=>save()}/>; }' },
  ]) {
    const state = await app(t, page, files);
    assert.ok(state.blocks.some(({ reason }) => /use server|server action/.test(reason)), JSON.stringify(state.blocks));
  }
});
