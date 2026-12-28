import { papers } from "../server";

/** A private file's link, which works for five minutes. */
export async function PaperLink() {
  const paper = await papers.get(1);
  return <p className="paper">{paper ? <a href={paper.url}>{paper.filename}</a> : "none"}</p>;
}
