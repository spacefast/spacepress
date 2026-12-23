import { notFound, type LayoutProps } from "spacepress/app";
import { abilities } from "spacepress/server/wp";

// Asks WordPress, not its props, who is signed in.
export default async function Who({ children }: LayoutProps) {
  let member = false;
  try {
    await abilities.call("core/get-user-info", { fields: ["id"] });
    member = true;
  } catch {
    member = false;
  }
  if (!member) notFound();
  return <section>{children}</section>;
}
