import { notFound, type LayoutProps } from "spacepress/app";

export function metadata({ user }: LayoutProps) {
  if (!user) notFound();
  return { title: "Members" };
}

export default function Meta({ children }: LayoutProps) {
  return <section>{children}</section>;
}
