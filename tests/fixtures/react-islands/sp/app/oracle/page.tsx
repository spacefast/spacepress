import { frontend } from "../../_generated/frontend";

// React's own static markup of the view, for the test to compare with what PHP printed.
export const metadata = { title: "Oracle", ...frontend.oracle };

export default function Oracle() {
  return <main id="oracle" />;
}
