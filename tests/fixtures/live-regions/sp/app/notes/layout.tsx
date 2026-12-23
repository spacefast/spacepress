import type { LayoutProps } from "spacepress/app";

// Above the dynamic folder, and answers by the page's params all the same.
export default function Notes({ params, children }: LayoutProps) {
  return Object.values(params).join() === "hidden" ? <p>Not this one.</p> : <>{children}</>;
}
