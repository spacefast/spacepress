import { notFound, type PageProps } from "spacepress/app";
import { cookingEvents } from "../../../events";
import { getEvent } from "../../../server/reads";

export const canonical = cookingEvents;

export default async function Event({ params }: PageProps<"events/[slug]">) {
  const event = await getEvent({ slug: params.slug });
  if (!event) notFound();
  return <h1>{event.title}</h1>;
}
