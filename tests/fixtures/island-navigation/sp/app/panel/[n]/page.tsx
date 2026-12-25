import { f } from "spacepress";
import { Link } from "spacepress/app";
import type { PageProps } from "spacepress/app";
import { Both } from "../../../components/Both";
import { Panel, Remark } from "../../../components/Panel";
import { Start } from "../../../components/Start";

export const search = { note: f.text().optional() };

// Page 2 has plain elements where page 1 has the islands `drawn` and `built`. The build writes the HTML of `built`.
export default function Page({ params, search }: PageProps<"panel/[n]">) {
  const n = Number(params.n);
  return (
    <div>
      <h1>{`Panel ${n}`}</h1>
      {n === 1 ? <Start id="drawn" start={n} /> : <div><button>First</button><p>text</p></div>}
      {n === 1 ? <Start id="built" start={1} /> : <div><button>Second</button><p>text</p></div>}
      <Panel><p id="told">{`Told ${n}`}</p><Remark label={`Remark ${n}: `}><b>{`inside ${n}`}</b></Remark></Panel>
      <Both id="stays" start={1} note={search.note ?? ""} />
      <Link id="to-1" href="/panel/1">1</Link>
      <Link id="to-2" href="/panel/2">2</Link>
      <Link id="to-note" href="/panel/2?note=!">Note</Link>
    </div>
  );
}
