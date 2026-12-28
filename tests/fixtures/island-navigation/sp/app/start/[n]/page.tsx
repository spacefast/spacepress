import { Link } from "spacepress/app";
import type { PageProps } from "spacepress/app";
import { Both } from "../../../components/Both";
import { Frame } from "../../../components/Frame";
import { Start } from "../../../components/Start";

// The build writes the HTML of `own` and `same`, whose props it knows. React draws the others.
export default function Page({ params }: PageProps<"start/[n]">) {
  const n = Number(params.n);
  return (
    <div>
      <h1>{`Start ${n}`}</h1>
      {n === 3 ? <Start id="own" start={3} /> : <Start id="own" start={10} />}
      <Start id="item" start={n} />
      <Start id="same" start={5} />
      <Both id="mine" start={n} />
      <Frame title={`Frame ${n}`}><p id="words">{`Words ${n}`}</p><Start id="inner" start={n} /></Frame>
      <Link id="to-3" href="/start/3">3</Link>
      <Link id="to-10" href="/start/10">10</Link>
    </div>
  );
}
