export const template = "blank";
// A stylesheet link and a before-paint script: on every document the script comes first.
export const metadata = {
  title: "Bare",
  links: [{ rel: "stylesheet", href: "/bare.css" }],
  scripts: [{ inline: "document.documentElement.dataset.bare = \"1\";" }],
};

export default function Bare() {
  return <h1 className="bare-title">Bare</h1>;
}
