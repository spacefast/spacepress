import { HOURS } from "../../lib/hours";
const headline = function ({ open }: { open: string }) { return open; };
export default function Page() { return <main><h1>{headline(HOURS)}</h1></main>; }
