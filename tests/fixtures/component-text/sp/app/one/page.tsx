import type { PageProps } from "spacepress/app";
import { Rating } from "../../components/rating";
import { SecretPlan } from "../../components/secret-plan";
export default function Page({ user }: PageProps<"one">) {
  const staff = user?.role === "admin";
  return <main><Rating staff={staff} />{staff && <SecretPlan />}</main>;
}
