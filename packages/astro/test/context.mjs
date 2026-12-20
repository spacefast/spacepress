// An in-memory stand-in for the LoaderContext Astro hands a content loader: `state` holds the
// store's entries and the loader's meta, `writes` the ids it set, `logs` what it logged.
export function context(kind, state = { entries: new Map(), meta: new Map() }) {
  const writes = [];
  const logs = [];
  return {
    state,
    writes,
    logs,
    collection: kind,
    store: {
      get: (id) => state.entries.get(id),
      set: (entry) => {
        writes.push(entry.id);
        state.entries.set(entry.id, entry);
        return true;
      },
      has: (id) => state.entries.has(id),
      keys: () => [...state.entries.keys()],
      values: () => [...state.entries.values()],
      entries: () => [...state.entries.entries()],
      delete: (id) => state.entries.delete(id),
      clear: () => state.entries.clear(),
      addModuleImport() {},
    },
    meta: {
      get: (k) => state.meta.get(k),
      set: (k, v) => state.meta.set(k, v),
      has: (k) => state.meta.has(k),
      delete: (k) => state.meta.delete(k),
    },
    logger: { info: (m) => logs.push(m), warn: (m) => logs.push(m), error: (m) => logs.push(m), debug() {} },
    parseData: async ({ data }) => data,
    generateDigest: (data) => JSON.stringify(data),
  };
}
