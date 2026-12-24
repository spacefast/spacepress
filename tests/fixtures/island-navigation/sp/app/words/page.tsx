import { f } from "spacepress";
import { Link } from "spacepress/app";

export const search = { slow: f.text().optional() };

export default function Words() {
  return <div><h1>Words</h1><Link id="to-alone" href="/alone">Alone</Link> <Link id="to-styled" href="/styled">Styled</Link></div>;
}
