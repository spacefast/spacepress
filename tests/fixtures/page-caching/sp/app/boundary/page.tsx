import { Label } from "../../components/labels";

/** The boundary of a form body is random, which only the render can tell. */
export default function BoundaryPage() {
  return <Label text={new Response(new FormData()).headers.get("content-type") ?? "none"} />;
}
