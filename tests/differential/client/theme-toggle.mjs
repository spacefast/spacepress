// What `ThemeToggle` announces on each side of a click: its name, and `aria-pressed` when it has one.
// THEME_TOGGLES holds the server's HTML for each case, as JSON; its bindings are read from the store.
export default async function (fake) {
  globalThis.document = { documentElement: { dataset: {}, classList: { toggle() {} } } };
  const ui = fake.stores.get("spacepress/ui");
  const text = (value) => value.replaceAll("&quot;", '"').replaceAll("&#x27;", "'").replaceAll("&amp;", "&");
  const out = {};
  for (const [name, html] of Object.entries(JSON.parse(process.env.THEME_TOGGLES))) {
    const button = Object.fromEntries([...html.match(/<button ([^>]*)>/)[1].matchAll(/([\w-]+)=(["'])(.*?)\2/g)].map(([, key, , value]) => [key, text(value)]));
    const context = JSON.parse(button["data-wp-context"]);
    const says = () => [button["aria-label"], button["aria-pressed"]].filter((value) => value !== undefined);
    const bind = async () => {
      for (const attribute of ["aria-label", "aria-pressed"]) {
        const path = button[`data-wp-bind--${attribute}`]?.split(".");
        if (path) button[attribute] = await fake.within(context, () => ui[path[0]][path[1]]);
      }
    };
    const server = says();
    await bind();
    const before = says();
    await fake.within(context, () => ui.actions.toggleTheme());
    await bind();
    out[name] = [server, before, says()];
  }
  return out;
}
