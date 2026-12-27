// A trusted admin module. The app supplies the query, permissions and command in sp/server.ts.
import { registerView, ViewAction, ViewHeader } from '@spacepress-admin/screens';

const el = window.React.createElement;
function Queue(view) {
  const home = view.rows.find((row) => row.path === '/');
  return el('section', { 'aria-label': 'Review queue ' + view.placement },
    el(ViewHeader, { title: view.rows.length + ' waiting for review' },
      home && el(ViewAction, { view, action: 'review', row: home }, 'Review home')),
    view.children);
}

export function init() {
  return registerView('copy-checks', Queue);
}
