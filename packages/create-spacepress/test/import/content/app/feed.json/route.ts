import { allEntries } from '@/lib/entries';
import origin from '@/lib/origin';

export async function GET() {
  return Response.json(allEntries().map((entry) => ({ title: entry.title, url: `${origin}/entries/${entry.slug}` })));
}
