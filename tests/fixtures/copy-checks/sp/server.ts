import { mutation, query } from 'spacepress';
import { adminDashboard, adminScreen, adminWidget, item } from 'spacepress/admin';
import { proofs } from './schema';

export const outstanding = query({ access: 'editor' }, async ({ db }) => {
  const rows = await db.proofs.list({
    where: { checked: false },
    columns: { id: true, title: true, path: true },
    orderBy: { title: 'asc' },
  });
  return { rows };
});

export const checkProof = mutation(
  { access: 'editor', input: { id: proofs.id } },
  async ({ db }, { id }) => {
    const row = await db.proofs.update(id, { checked: true });
    return { id: row.id, checked: row.checked };
  },
);

export const copyChecks = adminScreen({
  title: 'Copy Checks',
  description:
    'Check the live copy for each page. Marking a page reviewed leaves its content unchanged.',
  access: 'editor',
  view: {
    action: outstanding,
    items: 'rows',
    fields: { title: { label: 'Page' }, path: { label: 'Path' } },
    layout: { type: 'table', titleField: 'title', fields: ['path'] },
  },
  actions: [
    { id: 'review', label: 'Mark Reviewed', action: checkProof, input: { id: item('id') } },
  ],
});

export const openCopyChecks = adminWidget({
  title: 'Copy Checks',
  access: 'editor',
  action: outstanding,
  display: 'list',
  items: 'rows',
  fields: { title: { label: 'Page' } },
  width: 2,
  height: 2,
  link: { label: 'Review Copy', to: '/screens/copy-checks' },
});

export const copyOverview = adminDashboard({
  title: 'Copy Overview',
  access: 'editor',
  home: true,
  widgets: [
    openCopyChecks,
    { widget: 'sp/content-overview', width: 2, height: 2 },
    { widget: 'sp/recent-activity', width: 2, height: 2 },
  ],
});
