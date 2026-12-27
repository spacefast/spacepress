import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getEntry } from '@/lib/entries';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = getEntry(slug);
  return { title: entry ? entry.title : 'No such entry' };
}

export default async function EntryPage({ params }: Props) {
  const { slug } = await params;
  const entry = getEntry(slug);
  if (!entry) notFound();
  return (
    <article>
      <h1>{entry.title}</h1>
      <p id="tags">{entry.tags.join(', ')}</p>
      <p id="body">{entry.body}</p>
      <p id="plain">{entry.body.replace(/[^a-z ]/gi, '')}</p>
    </article>
  );
}
