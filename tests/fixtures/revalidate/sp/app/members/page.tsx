import { load } from "../../components/load.js";

export const access = "authenticated";

export const kept = {
  built: 1,
  until: () => 1000,
  load: async () => String(await load("/members")),
};

export default function Page({ kept }: { kept: string | null }) {
  return <p>{kept ? "kept" : "from the build"}</p>;
}
