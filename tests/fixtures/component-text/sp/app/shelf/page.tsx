import { Shelf } from "../../components/shelf";
import { HOURS } from "../../lib/hours";
export const editable = true;
export default function Page() { return <main><h1>{HOURS.open}</h1><Shelf /></main>; }
