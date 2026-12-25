import { NEAR } from "../../lib/near";
import { REMOTE } from "../../lib/remote";
export const editable = true;
const PAIR = { ...NEAR, ...REMOTE };
export default function Page() { return <main><h1>Pair</h1><p>{PAIR.near}</p><p>{PAIR.remote}</p></main>; }
