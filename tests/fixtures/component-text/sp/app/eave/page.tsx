import { HOURS } from "../../lib/hours";
function Heading({ open }: { open: string }) { return <h1>{open}</h1>; }
export default function Page() { return <main>{Heading(HOURS)}</main>; }
