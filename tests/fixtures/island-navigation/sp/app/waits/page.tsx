import { f } from "spacepress";
import { Waits } from "../../components/Waits";

export const search = { stay: f.text().optional(), now: f.text().optional(), wrong: f.text().optional() };

export default function Page() {
  return <Waits />;
}
