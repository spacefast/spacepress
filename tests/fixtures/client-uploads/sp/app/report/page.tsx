import { useFormState } from "spacepress/app";
import { submitReport } from "../../server";
import { Clips } from "../../components/Clips";
import { Report } from "../../components/Report";

export default function ReportPage() {
  const state = useFormState(submitReport);
  return (
    <main>
      <form className="posted" action={submitReport}>
        {state.result && <p role="status">Report {state.result.id} has file {state.result.attachment ?? "none"}</p>}
        {state.error && <p role="alert">{state.error.message}</p>}
        <input name="title" />
        <input name="attachment" type="file" multiple={false} />
        <button>Send</button>
      </form>
      <Report title="From an island" />
      <Clips />
    </main>
  );
}
