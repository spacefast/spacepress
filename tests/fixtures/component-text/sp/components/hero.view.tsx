import { WORDS } from "../lib/words";
export const editable = true;

const COPY = {
  en: { title: "Title one", start: "Start one", tone: "tone-one", hidden: "Unread one" },
  es: { title: "Title two", start: "Start two", tone: "tone-two", hidden: "Unread two" },
};

function Start({ t }: { t: { start: string } }) {
  return <button type="button">{t.start}</button>;
}

export function Hero({ lang = "en", staff = false }: { lang?: "en" | "es"; staff?: boolean }) {
  const t = lang === "es" ? COPY.es : COPY.en;
  const words = lang === "es" ? WORDS.es : WORDS.en;
  return (
    <section className={t.tone}>
      <h1>{t.title}</h1>
      <Start t={t} />
      <p>{`${words.opening}!`}</p>
      {lang === "es" ? <div><h2>{"Branch two"}</h2></div> : <div><h2>Branch one</h2></div>}
      {staff && <p>Staff note</p>}
    </section>
  );
}
