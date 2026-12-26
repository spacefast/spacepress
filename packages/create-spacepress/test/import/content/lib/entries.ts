import { MarkdownFile, isSlug, listMarkdown, readMarkdown } from './content';

interface Front {
  title: string;
  date: string;
  tags: string[];
}
export interface Entry {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  body: string;
}
const toEntry = (file: MarkdownFile<Front>): Entry => ({ slug: file.slug, title: file.data.title, date: file.data.date, tags: file.data.tags, body: file.body });

export function getEntry(slug: string): Entry | null {
  const file = isSlug(slug) ? readMarkdown<Front>(`entries/${slug}.md`) : null;
  return file ? toEntry(file) : null;
}

export function allEntries(): Entry[] {
  return listMarkdown('entries')
    .map((slug) => readMarkdown<Front>(`entries/${slug}.md`))
    .filter((file) => file !== null)
    .sort((a, b) => Date.parse(b.data.date) - Date.parse(a.data.date))
    .map((file) => toEntry(file));
}
