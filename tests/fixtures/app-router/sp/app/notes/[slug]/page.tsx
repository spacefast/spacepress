import { db } from "spacepress/server";
import { notFound, type PageProps, type RouteRequest } from "spacepress/app";

export const metadata = ({ params }: PageProps<"notes/[slug]">) => ({
  title: `Note ${params.slug}`,
  canonical: `/notes/${params.slug}`,
  openGraph: { image: `/og/${params.slug}.png`, video: "https://cdn.example/clip.mp4", videoType: "video/mp4", videoWidth: 1280, videoHeight: 720 },
  // Computed: the layout's card stays, the page adds the rest; an undefined field changes nothing.
  twitter: { title: `Note ${params.slug}`, description: "A note.", image: `/og/${params.slug}.png`, imageAlt: "The note", site: undefined },
  // The layout's link again, its keys in another order: the head still has it once.
  links: [
    { rel: "alternate", href: `/notes/${params.slug}.md`, type: "text/markdown" },
    { type: "text/plain", href: "/llms.txt", rel: "describedby" },
  ],
  // A module, a URL, the layout's inline hint again (it loads once) and a blocking classic script.
  scripts: [
    "/note.js",
    "https://cdn.example/a.js",
    { inline: 'document.documentElement.dataset.hint = localStorage.getItem("hint") || "none";' },
    // `strategy: undefined` is the default, as in a literal.
    { src: "https://cdn.example/blocking.js", strategy: undefined },
    // The layout's blocking script named again, deferred: one tag, still blocking.
    { src: "/first.js", strategy: "defer" },
  ],
  jsonLd: [
    // The layout's graph with its keys in another order: it prints once.
    { "@graph": [{ url: "/", name: "Field Notes", "@type": "WebSite" }], "@context": "https://schema.org" },
    // A value that tries to close the script and open a comment stays inside the JSON.
    { "@context": "https://schema.org", "@type": "Article", headline: `</script><!-- ${params.slug} & more` },
  ],
});

export default async function Note({ params }: PageProps<"notes/[slug]">) {
  const note = await db.notes.get({ slug: params.slug });
  if (!note) notFound();
  return (
    <article>
      <h1>{note.title}</h1>
      {note.secret && <aside className="secret">{note.secret}</aside>}
    </article>
  );
}

// The page's own form handler: POST to the page URL, for signed-in readers.
export const access = { page: undefined, handlers: "subscriber" };

export async function POST(req: RouteRequest) {
  return { status: 303, headers: { location: `/notes/${req.params.slug}?sent=1` }, body: "" };
}
