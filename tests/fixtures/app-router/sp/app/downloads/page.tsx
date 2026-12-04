import { FileList } from "spacepress/app";

export default function Downloads() {
  const paths = ["/downloads/résumé & notes.pdf", "/downloads/price#list.csv"];
  return <FileList paths={paths.concat(["//example.com/file", "/downloads/../config"])}/>;
}
