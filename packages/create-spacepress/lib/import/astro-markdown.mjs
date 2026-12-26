// Markdown routes are native WordPress Pages. Leave the body and YAML text to
// the page.md compiler, which turns a leading heading into the Page title.
import { ImportError } from './ast.mjs';
import { astroPageFile, validatePath } from './astro-paths.mjs';
import { mdxRuns } from './mdx.mjs';

function markdown(text) {
  const lines = text.replace(/^\uFEFF/, '').replaceAll('\r\n', '\n').split('\n');
  const seen = new Set();
  let first = 0;
  if (lines[0].startsWith('---')) {
    const end = lines.indexOf('---', 1);
    if (lines[0] !== '---' || end < 0) throw new ImportError('use separate --- lines around the Markdown front matter');
    for (let i = 1; i < end; i++) {
      const row = lines[i];
      if (/^\s*(#|$)/.test(row)) continue;
      const key = row.split(':', 1)[0];
      if (seen.has(key)) throw new ImportError(`duplicate Markdown front matter key ${key}`);
      seen.add(key);
      if (/^(title|description):\s+\S/.test(row)) continue;
      const draft = /^draft:\s+(true|false)(?:\s+#.*)?\s*$/.exec(row);
      if (!draft) throw new ImportError(`review Markdown front matter key ${key} before importing. Keep only title, description and a boolean draft`);
      lines[i] = draft[1] === 'true' ? 'status: draft' : 'status: published';
    }
    first = end + 1;
  }
  const body = lines.slice(first).join('\n');
  if (mdxRuns(body) || /<[/!a-z]/i.test(body)) throw new ImportError('port inline HTML and components to plain Markdown before importing');
  if (/!\[(?![^\]\n]*\]\((?:\/|https?:\/\/))/.test(body)) throw new ImportError('move Markdown images to public/ and use a root-relative or HTTP(S) URL before importing');
  const hideTitle = seen.has('title');
  while (lines[first] === '') first++;
  if (hideTitle) {
    // Astro front matter is metadata. One space keeps a leading H1 in the
    // CommonMark body even when page.md would fold it into an equal title.
    if (lines[first]?.startsWith('# ')) lines[first] = ' ' + lines[first];
  } else if (!/^# \S/.test(lines[first] ?? '')) {
    throw new ImportError('add a title in the Markdown front matter or start the page with a # heading');
  }
  return { content: lines.join('\n'), hideTitle };
}

export function markdownPage(plan, file) {
  const parts = file.slice('src/pages/'.length, -'.md'.length).split('/');
  if (parts.at(-1) === 'index') parts.pop();
  validatePath(parts);
  const { content, hideTitle } = markdown(plan.project.read(file));
  const output = astroPageFile(plan, file, parts, { hideTitle });
  plan.files.set(output, content);
  plan.origins.set(output, file);
  plan.moved.add(file);
  plan.routes.push({ path: '/' + parts.join('/'), file });
}
