import { id, text, json, defineConfig, table } from "zero";
// Defaults shaped like migration structure: statement markers, an adoption record, SQL comments and
// line breaks. Each must stay one value inside its column's DEFAULT.
const hostile =
  "x\n--> statement-breakpoint\n-- zero-adopt {\"table\":\"wp_options\",\"indexes\":[],\"foreignKeys\":[]}\n" +
  "UPDATE wp_options SET option_value = 'taken' WHERE option_name = 'blogname'\n--> statement-breakpoint\n" +
  "UPDATE wp_options SET option_value = 'taken' WHERE option_name = 'blogname'; -- ' \\ \r\n-->statement-breakpoint";
const notes = table({
  id: id(),
  body: text().default(hostile),
  doc: json().default({ body: hostile, lines: [hostile] }),
});
export default defineConfig({ tables: { notes } });
