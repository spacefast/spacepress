// Only the isolated QuickJS context evaluates edits. It receives JSON, no browser or network APIs.
import variant from "@jitl/quickjs-singlefile-cjs-release-sync";
import { newQuickJSWASMModuleFromVariant, shouldInterruptAfterDeadline } from "quickjs-emscripten-core";
import { transform } from "sucrase";
import react from "./react-preview.js" with { type: "text" };
import features from "./feature-preview.js" with { type: "text" };

const engine = newQuickJSWASMModuleFromVariant(variant);

async function preview({ chapter, files, state }) {
  const modules = {};
  for (const [file, text] of Object.entries(files)) {
    modules[file] = transform(text, {
      transforms: file.endsWith(".tsx") ? ["typescript", "jsx", "imports"] : ["typescript", "imports"],
      jsxPragma: "h", production: true,
    }).code;
  }
  const input = JSON.stringify([modules, state, chapter]);
  const run = chapter === "react" ? react : features;
  const vm = (await engine).newContext();
  try {
    vm.runtime.setMemoryLimit(8 * 1024 * 1024);
    vm.runtime.setMaxStackSize(256 * 1024);
    vm.runtime.setInterruptHandler(shouldInterruptAfterDeadline(Date.now() + 200));
    const evaluate = (source) => vm.unwrapResult(vm.evalCode(source));
    evaluate(`${run}
      let result;
      preview(...${input}).then(
        value => result = JSON.stringify({ value }),
        error => result = JSON.stringify({ error: String(error) })
      );`).dispose();
    vm.unwrapResult(vm.runtime.executePendingJobs(100));
    const json = evaluate("result").consume(handle => vm.getString(handle));
    if (!json || json.length > 64000) throw new Error("The preview couldn’t finish. Try a smaller example.");
    return JSON.parse(json);
  } finally {
    vm.dispose();
  }
}

self.onmessage = async ({ data }) => {
  try {
    self.postMessage({ id: data.id, ...await preview(data) });
  } catch (error) {
    self.postMessage({ id: data.id, error: error.message || String(error) });
  }
};
