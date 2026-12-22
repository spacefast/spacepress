// Which source each written file comes from.
/** An output path only `from` may write. A second source that maps to it gets a name of its own. */
export function claim(plan, wanted, from) {
  const [, stem, ext] = /^(.*?)((?:\.\w+)*)$/.exec(wanted);
  for (let n = 1; ; n++) {
    const out = n === 1 ? wanted : `${stem}-${n}${ext}`;
    // Imports leave script extensions out, and some disks ignore case.
    const key = out.replace(/\.[cm]?[jt]sx?$/, '').toLowerCase();
    if (!plan.claimed.has(key)) plan.claimed.set(key, from);
    if (plan.claimed.get(key) === from) return out;
  }
}
/** Claims a route's file, which can't be renamed. */
export function claimRoute(plan, out, from) {
  if (claim(plan, out, from) !== out) plan.block(from, `another file already becomes ${out}. Keep one of them`);
}
/** Copies an image, font or other file next to the server code that uses it. */
export const asset = (plan, target) => {
  const place = claim(plan, `sp/components/${target.replace(/^src\//, '')}`, target);
  plan.copies.set(place, target);
  return place;
};

