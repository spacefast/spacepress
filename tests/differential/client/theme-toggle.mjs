// The name `ThemeToggle` has on each side of a click.
export default async function (fake) {
  globalThis.document = { documentElement: { dataset: {}, classList: { toggle() {} } } };
  const ui = fake.stores.get("spacepress/ui");
  const names = async (label) => {
    const context = { theme: "light", lightLabel: "Light", darkLabel: "Dark", label };
    const read = () => fake.within(context, () => ui.state.themeName);
    const before = await read();
    await fake.within(context, () => ui.actions.toggleTheme());
    return [before, await read()];
  };
  return { both: await names("Light / Dark"), plain: await names("Toggle theme"), one: await names("Light theme") };
}
