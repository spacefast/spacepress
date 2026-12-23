import { Link } from "spacepress/app";

export default function Plain() {
  return (
    <div>
      <h1>Plain page</h1>
      <Link id="to-about" href="/about">About</Link>
      <Link id="to-bare" href="/bare">Bare</Link>
    </div>
  );
}
