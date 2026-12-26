import { Link } from "spacepress/app";
import { Counter } from "../../components/Counter";

export const metadata = { description: "Home & garden" };

export default function Home() {
  return (
    <div>
      <h1>Home page</h1>
      <Counter label="home" />
      <Link id="to-plain" href="/plain">Plain</Link>
    </div>
  );
}
