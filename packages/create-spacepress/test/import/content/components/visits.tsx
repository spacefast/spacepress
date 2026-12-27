'use client';

import useVisits, { Visits } from '@/lib/use-visits';

export function VisitCount({ visits }: { visits: Visits }) {
  return <b id="visits">{useVisits(visits)}</b>;
}
