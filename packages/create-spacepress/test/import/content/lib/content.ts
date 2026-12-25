import fs from 'fs';
import path from 'path';
import YAML from 'yaml';

export const CONTENT_DIR = path.join(process.cwd(), 'content');
const cache = new Map<string, unknown>();

function cached<T>(key: string, load: () => T): T {
  if (process.env.NODE_ENV === 'development') return load();
  if (!cache.has(key)) cache.set(key, load());
  return cache.get(key) as T;
}

export function readYaml<T>(file: string): T {
  return cached(file, () => YAML.parse(fs.readFileSync(path.join(CONTENT_DIR, file), 'utf8')));
}

export interface MarkdownFile<T> {
  slug: string;
  data: T;
  body: string;
}

export function readMarkdown<T>(file: string): MarkdownFile<T> | null {
  const full = path.join(CONTENT_DIR, file);
  if (!fs.existsSync(full)) return null;
  return cached(file, () => {
    const [, front = '', body = ''] = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(fs.readFileSync(full, 'utf8')) ?? [];
    return { slug: path.basename(full, '.md'), data: YAML.parse(front) as T, body: body.trim() };
  });
}

export function listMarkdown(folder: string): string[] {
  return cached(`list:${folder}`, () => fs.readdirSync(path.join(CONTENT_DIR, folder)).filter((name) => name.endsWith('.md')).map((name) => name.slice(0, -3)).sort());
}

export const isSlug = (slug: string) => /^[a-z-]+$/.test(slug);
