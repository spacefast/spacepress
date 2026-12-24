import { redirect, useFormState } from "spacepress/app";
import { vote } from "../../server";

// Sends the visitor on once the form's action has succeeded.
export default function Go() {
  if (useFormState(vote).result) redirect("/other");
  return <main><form action={vote} className="go"><button name="choice" value="go">Go</button></form></main>;
}
