import type { ReactNode } from "spacepress/app";

export const blocks = ["Opening", "Note", "Sessions"];

export function Opening({ title, intro, image, alt, label, href }: { title: string; intro: string; image: string; alt: string; label: string; href: string }) {
  return (
    <section className="opening">
      <div><h2>{title}</h2><p>{intro}</p><a href={href}>{label}</a></div>
      <img src={image} alt={alt} />
    </section>
  );
}

/** A colored section. Its text is ordinary blocks, so it can grow, move or be copied. */
export function Note({ tone = "marsh", children }: { tone?: "marsh" | "reed"; children: ReactNode }) {
  return <section className={"note " + tone}>{children}</section>;
}

export function Sessions({ title, items }: { title: string; items: { time: string; name: string }[] }) {
  return (
    <section className="sessions">
      <h2>{title}</h2>
      <ul>{items.map((item) => <li key={item.time}><b>{item.time}</b><span>{item.name}</span></li>)}</ul>
    </section>
  );
}
