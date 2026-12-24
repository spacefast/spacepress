import type { ReactNode } from "spacepress/app";
import { get_current_user_id } from "spacepress/server/wp";
import { note } from "../../components/load.js";

export default function Mine({ children }: { children: ReactNode }) {
  note(`user ${get_current_user_id()}`);
  return <>{children}</>;
}
