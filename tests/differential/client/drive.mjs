// Usage: node drive.mjs <store module> <script module> [<typed client module>]
// Loads a compiled client store with "@wordpress/interactivity" mapped to the fake (and
// "@spacepress/client" to the app's built client, when given), then runs the script's default
// export, which drives actions and prints observations as JSON.
import { register } from "node:module";
import { pathToFileURL } from "node:url";

const fakeUrl = new URL("./fake-interactivity.mjs", import.meta.url).href;
const [storeFile, scriptFile, clientFile] = process.argv.slice(2);
register("data:text/javascript," + encodeURIComponent(`
export async function resolve(specifier, context, next) {
  if (specifier === "@wordpress/interactivity") return { url: ${JSON.stringify(fakeUrl)}, shortCircuit: true };
  if (specifier === "@spacepress/client" && ${JSON.stringify(clientFile ?? null)}) return { url: ${JSON.stringify(clientFile ? pathToFileURL(clientFile).href : "")}, shortCircuit: true };
  return next(specifier, context);
}`));
const fake = await import(fakeUrl);
const script = await import(pathToFileURL(scriptFile).href);
await import(pathToFileURL(storeFile).href);
const out = await script.default(fake);
process.stdout.write(JSON.stringify(out));
