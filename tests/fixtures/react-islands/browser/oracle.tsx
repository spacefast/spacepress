import { renderToStaticMarkup } from "react-dom/server";
import { CounterView } from "../sp/components/Counter.view";

const markup = renderToStaticMarkup(<CounterView label="Visits" count={1} tags={["a", "b"]} note="Server note" pressed={false} />);
document.getElementById("oracle")!.dataset.markup = markup;
