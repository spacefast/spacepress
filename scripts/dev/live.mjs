import { randomUUID } from 'node:crypto';

export async function liveUpdates({ publish }) {
  const session = randomUUID();
  let revision = 0;
  let diagnostics = [];
  await publish({ session, revision, diagnostics });
  return {
    async updated(reload) {
      await publish({ session, revision: revision + (reload ? 1 : 0), diagnostics: [] });
      if (reload) revision++;
      diagnostics = [];
    },
    async failed(error) {
      const reported = error.diagnostics?.length ? error.diagnostics : [{ message: error.message }];
      await publish({ session, revision, diagnostics: reported });
      diagnostics = reported;
    },
    close: () => publish(null),
  };
}
