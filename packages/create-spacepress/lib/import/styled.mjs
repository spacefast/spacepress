// `<style jsx>` needs Next.js's own compiler step. This writes out what that step would produce:
// a class on each element of the component, and the same class in each selector.
import { createHash } from 'node:crypto';
import { attribute, isFunction, tagName, unwrap, walk, shadowed } from './ast.mjs';

/** Adds `.name` to every part of a selector, except inside :global(). */
export function scopeSelector(selector, name) {
  const globals = [];
  const kept = [];
  // Set aside whole: :global() goes back as written, and [attributes] and (arguments) can hold spaces and commas.
  let text = selector.replace(/:global\(((?:[^()]|\([^()]*\))*)\)/g, (_, inner) => `\u0001${globals.push(inner) - 1}\u0001`);
  text = text.replace(/\[(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[^\]])*\]|\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\)/g, (all) => `\u0003${kept.push(all) - 1}\u0003`);
  return text.split(',').map((part) => part.trim().split(/(\s*[>+~]\s*|\s+)/).map((piece) => {
    if (!piece.trim() || /^\s*[>+~]\s*$/.test(piece) || piece.includes('\u0001')) return piece;
    const at = piece.search(/(?<!\\):/);
    return at < 0 ? `${piece}.${name}` : `${piece.slice(0, at)}.${name}${piece.slice(at)}`;
  }).join('')).join(', ').replace(/\u0003(\d+)\u0003/g, (_, i) => kept[i]).replace(/\u0001(\d+)\u0001/g, (_, i) => globals[i]);
}

export function scopeCss(css, name) {
  // A component's own animations get its name too, so two components can both have a "fade".
  const own = [...css.matchAll(/@(?:-\w+-)?keyframes\s+([\w-]+)/g)].map(([, key]) => key);
  const animations = (rule) => own.length && /^\s*(-\w+-)?animation(-name)?\s*:/.test(rule) ? rule.replace(/(:)([\s\S]*)$/, (_, colon, value) => colon + value.replace(/[\w-]+/g, (word) => own.includes(word) ? `${word}-${name}` : word)) : rule;
  let out = '';
  let head = '';
  const open = [];
  for (let i = 0; i < css.length; i++) {
    if (css.startsWith('/*', i)) { const end = css.indexOf('*/', i + 2); i = end < 0 ? css.length : end + 1; continue; }
    const char = css[i];
    if (char === '"' || char === "'") { let end = i + 1; while (end < css.length && css[end] !== char) end += css[end] === '\\' ? 2 : 1; head += css.slice(i, end + 1); i = end; continue; }
    if (char === '{') {
      const text = head.trim();
      const plain = text.startsWith('@') || open.includes('keyframes');
      out += `${head.match(/^\s*/)[0]}${/^@(-\w+-)?keyframes/.test(text) ? `${text}-${name}` : plain ? text : scopeSelector(text, name)} {`;
      open.push(/^@(-\w+-)?keyframes/.test(text) ? 'keyframes' : text.startsWith('@') && !/^@(font-face|page)/.test(text) ? 'group' : 'rule');
      head = '';
    } else if (char === '}') { out += `${animations(head)}}`; head = ''; open.pop(); } else if (char === ';') { out += `${animations(head)};`; head = ''; } else head += char;
  }
  return out + head;
}

/** Rewrites every `<style jsx>` in a browser module. */
export function styledJsx(program, edits, block) {
  const scopes = new Map();
  walk(program, (node, ancestors) => {
    if (node.type !== 'JSXElement' || tagName(node) !== 'style' || !attribute(node, 'jsx')) return;
    const flag = attribute(node, 'jsx');
    const global = attribute(node, 'global');
    for (const item of [flag, global]) if (item) edits.replace(item.start, item.end, '');
    const holder = node.children.find((child) => child.type === 'JSXExpressionContainer');
    const inner = unwrap(holder?.expression);
    // As a child, React would escape the CSS's quotes in the HTML, and then not recognise it.
    if (inner && node.closingElement) edits.replace(node.openingElement.end - 1, node.closingElement.end, () => ` dangerouslySetInnerHTML={{ __html: ${edits.render(inner.start, inner.end)} }} />`);
    if (global) return;
    if (inner?.type !== 'TemplateLiteral' && inner?.type !== 'StringLiteral') { block(node, 'write this <style jsx> as a template in the component, or move it to a CSS module'); return; }
    // Every copy of a component shares these rules, so a value that differs between copies can't be in them.
    if (inner.type === 'TemplateLiteral' && inner.expressions.some((item) => !fixed(item, ancestors))) { block(node, 'this <style jsx> uses a value from the component\'s props or state. Set that value with the style attribute, and keep the rest here'); return; }
    // The outermost function that draws this element owns the style.
    const owner = [...ancestors].reverse().find(isFunction) ?? program;
    const css = inner.type === 'StringLiteral' ? inner.value : inner.quasis.map((part, i) => part.value.raw + (i < inner.expressions.length ? `\u0002${i}\u0002` : '')).join('');
    const name = `jsx-${createHash('sha256').update(css).digest('hex').slice(0, 8)}`;
    (scopes.get(owner) ?? scopes.set(owner, new Set()).get(owner)).add(name);
    const text = scopeCss(css, name);
    edits.replace(inner.start, inner.end, () => inner.type === 'StringLiteral' ? JSON.stringify(text) : `\`${text.replace(/\u0002(\d+)\u0002/g, (_, i) => `\${${edits.render(inner.expressions[i].start, inner.expressions[i].end)}}`)}\``);
  });
  for (const [owner, names] of scopes) walk(owner, (node) => {
    if (node.type !== 'JSXElement' || !/^[a-z]/.test(node.openingElement.name.name ?? '') || tagName(node) === 'style') return;
    const classes = [...names].join(' ');
    const { openingElement: element } = node;
    const own = attribute(node, 'className');
    const spread = element.attributes.findLast((item) => item.type === 'JSXSpreadAttribute');
    if (!own && spread) edits.insert(element.attributes.at(-1).end, () => ` className={${JSON.stringify(`${classes} `)} + ((${edits.render(spread.argument.start, spread.argument.end)}).className ?? "")}`);
    else if (!own) edits.insert(element.name.end, ` className=${JSON.stringify(classes)}`);
    else if (own.value?.type === 'StringLiteral') edits.replace(own.value.start, own.value.end, JSON.stringify(`${classes} ${own.value.value}`));
    else if (own.value) edits.replace(own.value.start, own.value.end, () => `{${JSON.stringify(`${classes} `)} + (${edits.render(own.value.expression.start, own.value.expression.end)} || "")}`);
  });
}

/** Whether an expression reads nothing the component made for itself. */
function fixed(node, ancestors) {
  let plain = true;
  walk(node, (item, path) => { if (isFunction(item)) plain = false; if (item.type === 'Identifier' && !(/MemberExpression$/.test(path[0]?.type ?? '') && path[0].property === item && !path[0].computed) && shadowed(item.name, ancestors)) plain = false; });
  return plain;
}
