import { Live } from "spacepress/app";
import { Planet } from "../../../components/planet";
export const editable = true;
export default function Page() { return <main><Live id="before"><Planet /></Live><Planet icon /></main>; }
