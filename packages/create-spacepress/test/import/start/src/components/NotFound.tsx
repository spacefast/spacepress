import { Link } from "@tanstack/react-router";

export function NotFound({ children }: { children?: any }) {
  return <div id="missing">{children || <p>Nothing here.</p>}<button onClick={() => window.history.back()}>Go back</button><Link to="/">Home</Link></div>;
}
