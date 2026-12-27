// Keep only browser settings from a Start build. Do not mount its dev server,
// prerenderer or output plugins in the WordPress frontend.
import { Edits, isFunction, keyOf, property, shake, unwrap } from './ast.mjs';
import { uses } from './scope.mjs';

const only = (node, keys) => node?.type === 'ObjectExpression' &&
  node.properties.every(item => item.type === 'ObjectProperty' && keys.includes(keyOf(item))) &&
  new Set(node.properties.map(keyOf)).size === node.properties.length;
const get = (node, key) => unwrap(property(node, key)?.value);
const publicKey = /^import\.meta\.env\.VITE_[A-Za-z0-9_]+$/;

export function browserSettings(project, file, start, edits) {
  const source = project.module(file);
  const { program } = source;
  const entry = program.body.find(item => item.type === 'ExportDefaultDeclaration');
  if (!entry || source.imports.some(item => !item.node.specifiers.length)) return;
  const moduleCall = call => call?.type === 'CallExpression' && uses(program).found.some(use => use.node === call.callee);
  if (!moduleCall(start)) return;
  const vite = (call, name) => moduleCall(call) && source.imports.some(item =>
    item.source === 'vite' && !item.target && item.node.specifiers.some(spec =>
      spec.imported?.name === name && spec.local.name === call.callee.name));
  const value = unwrap(entry.declaration);
  if (vite(value, 'defineConfig') && value.arguments.length !== 1) return;
  const config = vite(value, 'defineConfig') ? unwrap(value.arguments[0]) : value;
  const block = isFunction(config) && config.body.type === 'BlockStatement' && config.body;
  const last = block && block.body.at(-1);
  if (block && (last?.type !== 'ReturnStatement' || block.body.slice(0, -1).some(item => item.type !== 'VariableDeclaration' || item.kind !== 'const'))) return;
  const result = unwrap(block ? last.argument : isFunction(config) ? config.body : config);
  const merged = block && vite(result, 'mergeConfig') && result.arguments.length === 2;
  const settings = merged ? unwrap(result.arguments[1]) : result;
  if (!only(settings, merged ? ['define', 'envDir'] : ['plugins', 'resolve', 'define', 'envDir', 'envPrefix'])) return;
  const defines = get(settings, 'define');
  if (defines && (defines.type !== 'ObjectExpression' || defines.properties.some(prop => prop.type !== 'ObjectProperty' || !publicKey.test(keyOf(prop))))) return;
  if (property(settings, 'envDir') && get(settings, 'envDir')?.value !== false) return;
  if (property(settings, 'envPrefix') && get(settings, 'envPrefix')?.value !== 'VITE_') return;
  const resolve = get(settings, 'resolve');
  if (property(settings, 'resolve') && !only(resolve, ['alias', 'dedupe'])) return;
  let input = settings;
  if (merged) {
    const base = result.arguments[0];
    if (base.type !== 'Identifier') return;
    const declaration = block.body.flatMap(item => item.declarations ?? []).find(item => item.id.name === base.name);
    const call = declaration?.init;
    if (!moduleCall(call) || call.arguments.length !== 1) return;
    input = unwrap(call.arguments[0]);
    // Only a local helper which forwards exactly these properties is transparent.
    // An imported factory may add middleware or a different development origin.
    if (!only(input, ['plugins', 'alias']) || !get(input, 'alias')) return;
    const helper = program.body.find(item => item.type === 'FunctionDeclaration' && item.id?.name === call.callee.name);
    const param = helper?.params[0];
    const body = helper?.body.body;
    const returned = body?.length === 1 && body[0].type === 'ReturnStatement' && unwrap(body[0].argument);
    if (helper?.params.length !== 1 || helper.async || helper.generator || param?.type !== 'ObjectPattern' ||
        param.properties.length !== 2 || !param.properties.every(part => part.shorthand && ['alias', 'plugins'].includes(keyOf(part))) ||
        !only(returned, ['resolve', 'plugins']) || get(returned, 'plugins')?.name !== 'plugins' ||
        !only(get(returned, 'resolve'), ['alias']) || get(get(returned, 'resolve'), 'alias')?.name !== 'alias') return;
  }
  const plugins = get(input, 'plugins');
  if (plugins?.type !== 'ArrayExpression' || !plugins.elements.includes(start)) return;
  // The host installs plain React and Tailwind. A plugin factory we cannot
  // inspect could install server middleware. Require an explicit port for it.
  for (const plugin of plugins.elements) {
    if (plugin === start) continue;
    if (plugin?.type === 'ObjectExpression' && plugin.properties.every(item =>
      ['name', 'enforce', 'transform', 'resolveId', 'load'].includes(keyOf(item)))) continue;
    if (!moduleCall(plugin) || !source.imports.some(item =>
      ['@vitejs/plugin-react', '@tailwindcss/vite'].includes(item.source) && !item.target &&
      item.node.specifiers.some(spec => spec.type === 'ImportDefaultSpecifier' && spec.local.name === plugin.callee.name))) return;
    if (!plugin.arguments.length) edits.replace(plugin.start, plugin.end, '[]');
  }
  const copy = project.inspect(file, edits.render());
  const output = new Edits(copy.text);
  const root = copy.program.body.find(item => item.type === 'ExportDefaultDeclaration');
  shake(copy, [root], output, new Set());
  return output.render();
}
