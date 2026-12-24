import { redirect } from "spacepress/app";
import { Planet } from "../../../components/planet";
export const editable = true;
function To(): null { return redirect("/one/"); }
export default function Go() { return <main><Planet icon /><To /></main>; }
