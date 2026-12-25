import type { LayoutProps } from "spacepress/app";
const NAMES: Record<string, { name: string }> = {};
function Named({ of }: { of: string }) { return <p>{NAMES[of]!.name}</p>; }
export default function Flaky({ children }: LayoutProps) { return <section>{children}<Named of="missing" /></section>; }
