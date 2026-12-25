import type { PageProps } from "spacepress/app";
import { Moon } from "../../components/moon";
import { Planet } from "../../components/planet";
import { Rating } from "../../components/rating";
import { SecretPlan } from "../../components/secret-plan";
export const editable = true;
export default function Page({ user }: PageProps<"one">) {
  const staff = user?.role === "admin";
  return <main><Rating staff={staff} /><Planet /><Moon />{staff && <SecretPlan />}</main>;
}
