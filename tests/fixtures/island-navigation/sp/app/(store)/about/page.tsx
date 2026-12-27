import { f } from "spacepress";
import { Counter } from "../../../components/Counter";
import { Later } from "../../../components/Later";

export const search = { from: f.text().optional() };

export const metadata = { description: 'About "us"' };

export default function About() {
  return (
    <div>
      <Counter label="about" />
      <Later />
    </div>
  );
}
