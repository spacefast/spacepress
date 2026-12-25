import { f } from "spacepress";
import { Live } from "spacepress/app";
import { cookies } from "spacepress/server";

export const search = { team: f.text().optional() };
// The proxy refuses one team by the address's query, and checks the cookie the page shows.
export default function Page({ search }: { search: { team: string | null } }) {
  return <main><p>{`who=${cookies().get("who")?.value}`}</p><Live id="team"><b>{`plans of ${search.team ?? "no"} team`}</b></Live></main>;
}
