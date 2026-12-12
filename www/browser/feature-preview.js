// Runs in QuickJS. Bind just the APIs in the examples to local sample data.
async function preview(modules, state, chapter) {
  function field() {
    return {
      access(rules) { this.read = rules.read; return this; },
      optional() { return this; },
      default(value) { this.value = value; return this; },
    };
  }
  const sdk = {
    f: { text: field, boolean: field, richText: field, integer: field, number: field },
    collection: (fields, options) => ({ fields, ...options }),
    table: (fields) => fields,
    store: (options) => options, product: (options) => options, order: () => ({}),
    job: (options) => ({ ...options, enqueue(args, { delay }) { Object.assign(this, { args, delay }); } }),
    mutation: (_, run) => run,
    extend: (_, options) => options,
  };
  const exports = {};
  const code = Object.values(modules)[0];
  new Function("exports", "require", code)(exports, () => sdk);
  if (chapter === "publishing") {
    const { guides } = exports;
    const views = {};
    for (const role of ["visitor", "editor"]) {
      const ctx = { user: role === "visitor" ? null : { role } };
      const resolve = async (rule) => {
        if (typeof rule === "function") return rule(ctx);
        return rule === "anyone" || rule === role || rule === true;
      };
      const read = await resolve(guides.access.read);
      const fields = [];
      for (const [name, field] of Object.entries(guides.fields)) {
        if (field.read === undefined || await resolve(field.read)) fields.push([name, field.value]);
      }
      views[role] = { read, fields };
    }
    return { views, sync: guides.sync, label: guides.label };
  }
  if (chapter === "commerce") return { ...exports.shop, ...exports.prints };
  if (chapter === "jobs") {
    await exports.schedule({}, { id: 42, minutes: state.minutes });
    return exports.open;
  }
  if (chapter === "api") {
    let path;
    const get = async (url) => {
      path = url;
      return { json: async () => state.body ?? { data: [] } };
    };
    const AsyncFunction = (async () => {}).constructor;
    const posts = await new AsyncFunction("fetch", modules["client.js"] + "\nreturn posts;")(get);
    return { path, posts, ...exports.posts };
  }
}
