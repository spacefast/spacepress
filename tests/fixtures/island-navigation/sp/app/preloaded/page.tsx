import { Link } from "spacepress/app";

export const metadata = { links: [{ rel: "modulepreload", href: "/module.js" }] };

export default function Page() {
  return <div><h1>Preloaded</h1><Link href="/words">Words</Link></div>;
}
