import { Sign } from "../../components/sign";
import { Slab } from "../../components/slab";
import { Tags } from "../../components/tags";
export const editable = true;
export default function Tagged() { return <main><h1>Tags page</h1><Sign label="Comet" /><Tags /><Slab title={<b>Tags title</b>} lede="Tags lede" /></main>; }
