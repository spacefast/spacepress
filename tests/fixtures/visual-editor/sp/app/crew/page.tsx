import { Boat } from "../../components/boat";

export const editable = true;

/** Like things that differ only in their words. */
export default function Crew() {
  return (
    <section className="plain">
      <h1>The crew</h1>
      <p>They live on the island all summer.</p>
      <div>
        <article><img src="/marsh.svg" alt="Ida at the hide" /><h3>Ida Holm</h3><p>Counts the nests</p></article>
        <article><img src="/lantern.svg" alt="Piet with a lantern" /><h3>Piet Vos</h3><p>Runs the ferry</p></article>
        <article><img src="/marsh.svg" alt="Noor on the dyke" /><h3>Noor Bakker</h3><p>Cooks the supper</p></article>
      </div>
      <Boat />
    </section>
  );
}
