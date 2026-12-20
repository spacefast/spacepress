import { vote } from "../../server";

// The test sends this form's result to the home page.
export default function Bare() {
  return (
    <main>
      <h1 className="bare-page">Bare</h1>
      <form action={vote} className="bare-vote"><button name="choice" value="bare">Vote</button></form>
    </main>
  );
}
