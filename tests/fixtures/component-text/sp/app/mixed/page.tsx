import { Accent, Slab, Tiles } from "../../components/slab";
import { Gate, Pick } from "../../components/gate";
import { SiteFooter } from "../../components/site-footer";
import type { PageProps } from "spacepress/app";
export const editable = true;
export default function Mixed({ user }: PageProps<"mixed">) {
  return (
    <main>
      <h1>Page words</h1>
      <Slab title={<>{"Slab "}<Accent>{"accent"}</Accent></>} lede="Slab lede" />
      <Tiles steps={[{ title: "Tile one", body: "Body one" }, { title: "Tile two", body: "Body two" }]} />
      <Gate staff={user?.role === "admin"} admin={<p>Layoff plan in March</p>} rows={[{ title: "Fired one", body: "Fired why" }]} info={{ summary: "Private summary" }} />
      <Pick choices={[{ label: "Comet" }]} facts={[{ text: "Fact words" }, { text: <i>Fact rich</i>, caption: "Fact caption" }]} />
      <SiteFooter />
    </main>
  );
}
