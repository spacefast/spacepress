import { f, table } from 'spacepress';

export const proofs = table(
  {
    title: f.text(),
    path: f.text(),
    checked: f.boolean().default(false),
  },
  {
    label: 'Copy Reviews',
    title: 'title',
    seed: 'content/copy-checks/*.json',
    access: { read: 'editor', create: 'admin', update: 'editor', delete: 'admin' },
  },
);
