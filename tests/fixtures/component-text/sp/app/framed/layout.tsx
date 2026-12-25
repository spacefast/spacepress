import type { LayoutProps } from "spacepress/app";
import { Planet } from "../../components/planet";
export default function Framed({ children }: LayoutProps) { return <section>{children}<Planet icon /></section>; }
