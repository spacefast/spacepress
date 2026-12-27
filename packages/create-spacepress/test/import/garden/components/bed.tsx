'use client';
import { useParams, usePathname } from 'next/navigation';
import { useReducer } from 'react';

const rows = Array.from({ length: 40 }, (_, row) => row + 1);
export function Bed({ note }: { note: string }) {
  const [open, toggle] = useReducer((on: boolean) => !on, false);
  const path = usePathname();
  const { bed } = useParams<{ bed: string }>();
  return <section><button onClick={toggle}>Open</button><p>{`bed ${bed} at ${path} ${note} ${open ? 'open' : 'shut'}`}</p><ul>{rows.map((row) => <li key={row}>{`Row ${row}`}</li>)}</ul></section>;
}
