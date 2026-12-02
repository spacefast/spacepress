import { frontend } from "../_generated/frontend";
import { CounterView } from "../components/Counter.view";

export const metadata = { title: "Islands", ...frontend.counter };

export default function Home() {
  return (
    <main>
      <h1>Islands</h1>
      <div id="counter" data-props={JSON.stringify({ label: "Visits", count: 1, tags: ["a", "b"], note: "Server note", pressed: false })}>
        <CounterView label="Visits" count={1} tags={["a", "b"]} note="Server note" pressed={false} />
      </div>
    </main>
  );
}
