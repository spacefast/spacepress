// The app behind tests/compiler.rs `the_openapi_document_describes_what_the_api_answers`: one of
// every kind of thing the API serves, so every operation in sp/_generated/openapi.json is called.
import { defineConfig } from "spacepress";

export default defineConfig({
  name: "openapi",
});
