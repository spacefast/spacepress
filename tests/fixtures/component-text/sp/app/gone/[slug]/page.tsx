import { notFound } from "spacepress/app";
import { Planet } from "../../../components/planet";
export const editable = true;
function End(): null { return notFound(); }
export default function Gone() { return <main><Planet icon /><End /></main>; }
