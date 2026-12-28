import type { ReactNode } from "spacepress/app";
import { Bar } from "../../../components/Bar";
import { Both } from "../../../components/Both";

export default function Layout({ children, params }: { children: ReactNode; params: { n: string } }) {
  return (
    <div>
      <Bar id="shared" start={1} />
      <Bar id="bar" start={Number(params.n)} />
      <Both id="kept" start={1} />
      {children}
    </div>
  );
}
