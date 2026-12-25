// Instrument only the editor import of a block, before Vite compiles the JSX.
// The field resolver lives on the mounted React root. Without it (e.g. save's
// renderToString), even mixed text renders with the original element structure.
const context = 'virtual:spacepress/fields';

export function reactFields() {
  return {
    name: 'spacepress:react-fields',
    enforce: 'pre',
    // Filters let Rolldown skip the JavaScript call for every module these hooks ignore.
    resolveId: {
      filter: { id: /^virtual:spacepress\/fields$/ },
      handler(id) {
        if (id === context) return '\0' + id;
      },
    },
    load: {
      filter: { id: /^\0virtual:spacepress\/fields$/ },
      handler(id) {
        if (id === '\0' + context) return `
          import { createContext, createElement, useContext } from 'react';
          export const Fields = createContext(undefined);
          export function useFields(component) {
            const value = useContext(Fields);
            return value?.component === component ? value?.resolve : undefined;
          }
          // Scope each child separately. Repeating the same component with
          // different props must never write through another instance's path.
          export function childFields(parent, bindings, child) {
            if (!parent) return child;
            const resolve = ([key, ...rest], kind) => {
              const prefix = bindings[key];
              return Array.isArray(prefix) ? parent([...prefix, ...rest], kind) : undefined;
            };
            const value = { component: child.type, resolve };
            return createElement(Fields.Provider, { value, key: child.key }, child);
          }
        `;
      },
    },
    transform: {
      filter: { id: /\?sp-editor=[^&]+$/ },
      async handler(source, id) {
        const match = /\?sp-editor=([^&]+)$/.exec(id);
        if (!match) return;
        const name = decodeURIComponent(match[1]);
        const { transformSync } = await import('@babel/core');
        const options = {
          babelrc: false,
          configFile: false,
          parserOpts: { plugins: ['typescript', 'jsx'] },
          plugins: [({ types: t }) => ({
            visitor: {
              ExportDefaultDeclaration(path) {
                if (name === 'default') instrument(t, path.get('declaration'));
              },
              ExportNamedDeclaration(path) {
                const declared = path.get('declaration');
                if (declared.isFunctionDeclaration() && declared.node.id.name === name) instrument(t, declared);
                if (declared.isVariableDeclaration()) {
                  for (const variable of declared.get('declarations')) {
                    if (variable.get('id').isIdentifier({ name })) instrument(t, variable.get('init'));
                  }
                }
              },
            },
          })],
        };
        try {
          return { code: transformSync(source, options).code, map: null };
        } catch (error) {
          if (error.code !== 'BABEL_PARSE_ERROR') throw error;
          this.warn(`Could not infer inline fields for ${name}. Use the component inspector.`);
        }
      },
    },
  };
}

function instrument(t, component, name, seen = new Set()) {
  if (!component.isFunction() || !component.node.params.length || seen.has(component.node)) return;
  seen.add(component.node);
  const program = component.findParent((path) => path.isProgram());
  const childFields = program.scope.generateUidIdentifier('childFields');
  const field = component.scope.generateUidIdentifier('field');
  const paths = new Map();
  const items = new Map();
  let marked = false;

  // Use lexical bindings, not identifier spellings or equality of displayed
  // strings. Rest props, computed values, state and arbitrary calls stop here.
  function bind(pattern, segments, scope) {
    if (t.isIdentifier(pattern)) {
      const binding = scope.getBinding(pattern.name);
      if (binding?.constant) paths.set(binding, segments);
    } else if (t.isAssignmentPattern(pattern)) {
      bind(pattern.left, segments, scope);
    } else if (t.isObjectPattern(pattern)) {
      for (const prop of pattern.properties) {
        if (t.isObjectProperty(prop) && !prop.computed && t.isIdentifier(prop.key)) {
          bind(prop.value, [...segments, prop.key.name], scope);
        }
      }
    }
  }

  function lookup(expr, scope) {
    if (t.isIdentifier(expr)) return paths.get(scope.getBinding(expr.name));
    if (t.isTSAsExpression(expr) || t.isTSNonNullExpression(expr)) return lookup(expr.expression, scope);
    if ((t.isMemberExpression(expr) || t.isOptionalMemberExpression(expr)) && !expr.computed && t.isIdentifier(expr.property)) {
      const base = lookup(expr.object, scope);
      if (base) return [...base, expr.property.name];
    }
  }

  function address(segments) {
    return t.arrayExpression(segments.map((part) => typeof part === 'string' ? t.stringLiteral(part) : part));
  }

  function resolve(segments, kind) {
    return t.optionalCallExpression(field, [address(segments), t.stringLiteral(kind)], true);
  }

  function attribute(key, expression) {
    return t.jsxAttribute(t.jsxIdentifier(key), t.jsxExpressionContainer(expression));
  }

  // Follow explicit prop forwarding through local components, including
  // imported components bundled into the same file by the page converter.
  function child(path, tag) {
    const binding = path.scope.getBinding(tag);
    if (!binding?.constant || !binding.scope.path.isProgram()) return;
    const fn = binding.path.isVariableDeclarator() ? binding.path.get('init') : binding.path;
    if (!fn.isFunction() || fn.node === component.node) return;
    const props = [];
    function forward(key, expr) {
      const segments = lookup(expr, path.scope);
      if (segments?.length) props.push(t.objectProperty(t.stringLiteral(key), address(segments)));
    }
    for (const attr of path.node.openingElement.attributes) {
      if (t.isJSXSpreadAttribute(attr)) return;
      if (t.isJSXIdentifier(attr.name) && t.isJSXExpressionContainer(attr.value)) forward(attr.name.name, attr.value.expression);
    }
    const [only] = path.node.children;
    if (path.node.children.length === 1 && t.isJSXExpressionContainer(only)) forward('children', only.expression);
    if (!props.length) return;
    instrument(t, fn, tag, seen);
    const call = t.callExpression(childFields, [field, t.objectExpression(props), path.node]);
    path.replaceWith(t.isJSXElement(path.parent) || t.isJSXFragment(path.parent) ? t.jsxExpressionContainer(call) : call);
    path.skip();
    marked = true;
  }

  bind(component.node.params[0], [], component.scope);
  component.traverse({
    VariableDeclarator({ node, scope, parent }) {
      if (parent.kind !== 'const') return;
      const segments = lookup(node.init, scope);
      if (segments) bind(node.id, segments, scope);
    },
    Function(path) {
      // Only a direct .map runs over the same list in the same order. In
      // particular, a filter/sort result cannot be addressed by output index.
      const call = path.parent;
      const { params } = path.node;
      if ((!t.isCallExpression(call) && !t.isOptionalCallExpression(call)) || call.arguments[0] !== path.node ||
          (!t.isMemberExpression(call.callee) && !t.isOptionalMemberExpression(call.callee)) || call.callee.computed ||
          !t.isIdentifier(call.callee.property, { name: 'map' }) || !params.length || t.isRestElement(params[0]) ||
          (params[1] && !t.isIdentifier(params[1]))) return path.skip();
      const list = lookup(call.callee.object, path.scope.parent);
      if (!list?.length) return path.skip();
      const index = path.scope.generateUidIdentifier('index');
      if (params[1]) {
        if (!path.scope.getBinding(params[1].name)?.constant) return path.skip();
        path.scope.rename(params[1].name, index.name);
      } else {
        params.push(index);
      }
      const segments = [...list, index];
      bind(params[0], segments, path.scope);
      items.set(path.node, segments);
    },
    JSXElement: {
      exit(path) {
        const { node, scope, parent } = path;
        const { name, attributes } = node.openingElement;
        if (!t.isJSXIdentifier(name)) return;
        let tag = name.name;
        if (/^[A-Z]/.test(tag)) {
          // SpacePress Link passes its anchor attributes through unchanged.
          const imported = scope.getBinding(tag)?.path;
          if (!imported?.isImportSpecifier() || imported.parent.source.value !== 'spacepress/app' ||
              imported.node.imported.name !== 'Link') return child(path, tag);
          tag = 'a';
        }
        if (!/^[a-z]/.test(tag)) return;

        function tabIndex(segments, kind) {
          return attribute('tabIndex', t.conditionalExpression(resolve(segments, kind), t.numericLiteral(0), t.unaryExpression('void', t.numericLiteral(0))));
        }
        function mark(key, segments, kind) {
          if (!segments?.length || attributes.some((a) => t.isJSXAttribute(a) && a.name.name === key)) return;
          marked = true;
          attributes.push(attribute(key, resolve(segments, kind)));
          if ((kind === 'text' || kind === 'media') &&
              !attributes.some((a) => t.isJSXSpreadAttribute(a) || a.name.name === 'tabIndex')) {
            attributes.push(tabIndex(segments, kind));
          }
        }
        if (t.isReturnStatement(parent) || t.isArrowFunctionExpression(parent)) {
          mark('data-sp-edit-item', items.get(path.getFunctionParent()?.node), 'item');
        }
        // A later spread can replace the source. Never attribute that URL to
        // the earlier prop or treat a script, frame or video URL as a picture.
        const media = tag === 'img' ? 'src' : tag === 'video' ? 'poster' : null;
        const url = tag === 'a' ? 'href' : media;
        if (url) {
          const attr = attributes.findLast((a) => t.isJSXSpreadAttribute(a) || a.name.name === url);
          if (attr && t.isJSXAttribute(attr) && t.isJSXExpressionContainer(attr.value)) {
            const segments = lookup(attr.value.expression, scope);
            if (media) mark('data-sp-edit-media', segments, 'media');
            else mark('data-sp-edit-url', segments, 'url');
          }
        }
        if (['script', 'style', 'title', 'textarea', 'option'].includes(tag)) return;
        for (const child of node.children) {
          if (!t.isJSXExpressionContainer(child)) continue;
          const segments = lookup(child.expression, scope);
          if (!segments?.length) continue;
          if (node.children.length === 1) {
            mark('data-sp-edit', segments, 'text');
          } else {
            // Editing a prop in "Hello {name}!" must preserve the surrounding text.
            marked = true;
            const piece = t.jsxIdentifier('sp-text'); // Not a span, which a site's own rules can style.
            const attrs = [attribute('data-sp-edit', resolve(segments, 'text')), tabIndex(segments, 'text')];
            const wrapped = t.jsxElement(t.jsxOpeningElement(piece, attrs), t.jsxClosingElement(piece), [t.jsxExpressionContainer(child.expression)]);
            child.expression = t.conditionalExpression(resolve(segments, 'text'), wrapped, child.expression);
          }
        }
      },
    },
  });
  if (!marked) return;
  const hook = program.scope.generateUidIdentifier('useFields');
  program.unshiftContainer('body', t.importDeclaration([
    t.importSpecifier(hook, t.identifier('useFields')),
    t.importSpecifier(childFields, t.identifier('childFields')),
  ], t.stringLiteral(context)));
  component.ensureBlock();
  const resolver = t.callExpression(hook, name ? [t.identifier(name)] : []);
  component.node.body.body.unshift(t.variableDeclaration('const', [t.variableDeclarator(field, resolver)]));
}
