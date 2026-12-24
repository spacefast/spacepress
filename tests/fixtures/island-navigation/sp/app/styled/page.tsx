import { Link, useFormState } from "spacepress/app";
import { Styled } from "../../components/Styled";
import { vote } from "../../server";

export default function Page() {
  const voted = useFormState(vote);
  return (
    <div>
      <h1>Styled</h1>
      <Styled />
      <Link id="to-styled" href="/styled">Styled</Link> <Link id="to-words" href="/words">Words</Link>
      {voted.result ? <p id="voted">{voted.result}</p> : null}
      <form action={vote}><button id="vote" name="choice" value="yes">Vote</button></form>
    </div>
  );
}
