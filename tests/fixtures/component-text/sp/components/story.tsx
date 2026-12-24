export const editable = true;
const steps = [{ title: "First step" }, { title: "Second step" }];
export function Story({ staff = false }: { staff?: boolean }) {
  return <article><h1>Story words</h1><ul>{steps.map((step) => <li>{step.title}</li>)}</ul>{staff && <p>Story staff note</p>}</article>;
}
