import { FileList } from "spacepress/app";

export const metadata = { title: "Downloads" };

export default function Downloads() {
  const paths = ["/downloads/résumé & notes.pdf", "/downloads/price#list!(2026).csv"];
  return (
    <>
      <FileList paths={paths.concat(["//example.com/file", "/downloads/../config"])} />
      <FileList paths={["/downloads/README"]} />
      <ul><li><a href="/about/">About</a></li></ul>
    </>
  );
}
