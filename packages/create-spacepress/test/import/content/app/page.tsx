import { VisitCount } from '@/components/visits';
import { readYaml } from '@/lib/content';
import { allEntries } from '@/lib/entries';
import origin, { FEED_URL } from '@/lib/origin';
import { alphabetical, byBed, labels } from '@/lib/plants';
import { FIRST_VISIT, Visits } from '@/lib/use-visits';

const visits: Visits = { start: FIRST_VISIT };

export default function Home() {
  const gardeners = readYaml<{ name: string; plot: number }[]>('gardeners.yml');
  return (
    <main className={gardeners.length > 1 ? 'home wide' : 'home'}>
      <ul id="entries">{allEntries().map((entry) => <li key={entry.slug}>{entry.title}</li>)}</ul>
      <p id="gardeners">{gardeners.map((one) => `${one.name} ${one.plot}`).join(', ')}</p>
      <p id="beds">{Object.keys(byBed).map((bed) => `${bed}: ${byBed[bed].join(' ')}`).join('; ')}</p>
      <p id="labels">{labels.join(', ')}</p>
      <p id="sorted">{alphabetical.map((plant) => plant.name).join(' ')}</p>
      <p id="origin">{origin} {FEED_URL}</p>
      <VisitCount visits={visits} />
    </main>
  );
}
