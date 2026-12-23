import { redirect, type ReactNode } from "spacepress/app";
import { is_user_logged_in } from "spacepress/server/wp";

export default function Members({ children }: { children: ReactNode }) {
  if (!is_user_logged_in()) redirect("/");
  return <>{children}</>;
}
