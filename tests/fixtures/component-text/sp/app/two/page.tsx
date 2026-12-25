import type { PageProps } from "spacepress/app";
import { Rating } from "../../components/rating";
import { SecretPlan } from "../../components/secret-plan";
export const editable = true;
export default function Page({ user }: PageProps<"two">) {
  const staff = user?.role === "admin";
  return <main><Rating icon staff={staff} />{staff && <SecretPlan />}</main>;
}
