import { Boat } from "../../components/boat";

export const editable = true;

export default function GettingHere() {
  return (
    <section className="plain">
      <h1>Getting here</h1>
      <p>Trains stop at Saltby twice an hour.</p>
      <Boat />
    </section>
  );
}
