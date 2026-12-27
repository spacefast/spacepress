import { Label, stamp } from "../../components/labels";

export default function StampPage() {
  return <Label text={stamp("00:00 GMT 2026")} />;
}
