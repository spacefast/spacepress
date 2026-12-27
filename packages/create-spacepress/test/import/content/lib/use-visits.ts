import { useEffect, useState } from 'react';

export interface Visits {
  start: number;
}
export const FIRST_VISIT = 41;

export default function useVisits(visits: Visits) {
  const [count, setCount] = useState(visits.start);
  useEffect(() => setCount((now) => now + 1), []);
  return count;
}
