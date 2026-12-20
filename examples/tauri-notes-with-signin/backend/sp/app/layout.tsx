import type { LayoutProps } from "spacepress/app";

// The route groups supply their own headers and footers.
export default function Root({ children }: LayoutProps) {
  return <div className="sp-root">{children}</div>;
}
