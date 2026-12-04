// A pure view: props in, markup out, no hooks and no events. PHP renders it on the server, and
// the browser entry renders it again inside React to hydrate the same markup.
//
// Text next to text is one expression (a template literal): PHP prints `{label}: ` as one text
// node, while React's server renderer puts `<!-- -->` between the two and hydration expects them.
import { Link } from "spacepress/app";

export type CounterViewProps = {
  label: string;
  count: number;
  tags: string[];
  note: string | null;
  pressed: boolean;
};

export function CounterView({ label, count, tags, note, pressed }: CounterViewProps) {
  return (
    <section className="counter" data-count={count} aria-label={label}>
      <h2 className="counter-title">
        {`${label}: `}
        <span className="counter-value">{count}</span>
        {` ${count === 1 ? "click" : "clicks"}`}
      </h2>
      <ul className="tags">
        {tags.map((tag) => (
          <li key={tag} className={`tag tag-${tag}`}>
            {tag}
          </li>
        ))}
      </ul>
      {note !== null && <p className="note">{note}</p>}
      <p className="mix">{`Text and ${count} more & entities <kept>`}</p>
      <input type="checkbox" checked={pressed} readOnly />
      <label htmlFor="name-field">Name</label>
      <input id="name-field" type="text" defaultValue={label} disabled={false} />
      <div style={{ color: "rgb(1, 2, 3)", marginTop: 4, "--accent": "#0f0" }} hidden={!pressed} tabIndex={-1} />
      <button type="button" className="counter-button" aria-pressed={pressed}>
        Add one
      </button>
      <Link href="/oracle/?view=docs#example" reloadDocument>See reference</Link>
    </section>
  );
}
