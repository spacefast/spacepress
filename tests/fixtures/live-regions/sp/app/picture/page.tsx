import { Content, Live } from "spacepress/app";

export default function Picture() {
  return <Live id="pictured"><Content value={`<p><img src="/cover.png" alt=""></p>`} /></Live>;
}
