import type { PageProps } from "spacepress/app";

export default function Member({ params }: PageProps<{ slug: string }>) {
  return <h1>Member {params.slug}</h1>;
}
