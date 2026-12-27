import { headers, cookies } from "next/headers";

export async function reader() {
  const language = (await headers()).get("x-language") ?? "en";
  const shelf = (await cookies()).get("shelf")?.value ?? "guest";
  return language + "/" + shelf;
}
