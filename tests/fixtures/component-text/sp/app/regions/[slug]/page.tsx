import { Live } from "spacepress/app";
import { Planet } from "../../../components/planet";
export const editable = true;
export default function Page() { return <main><Live id="first"><Planet /></Live><Live id="second"><Planet icon /></Live></main>; }
