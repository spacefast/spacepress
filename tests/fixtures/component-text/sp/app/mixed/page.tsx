import { Accent, Slab, Tiles } from "../../components/slab";
import { SiteFooter } from "../../components/site-footer";
const later = "Fixed in code";
export default function Mixed() {
  return (
    <main>
      <h1>Page words</h1>
      <Slab title={<>{"Slab "}<Accent>{"accent"}</Accent></>} lede="Slab lede" />
      <Tiles steps={[{ title: "Tile one", body: "Body one" }, { title: "Tile two", body: "Body two" }]} />
      <small>{later}</small><em>{`${1 + 1} words`}</em>
      <SiteFooter />
    </main>
  );
}
