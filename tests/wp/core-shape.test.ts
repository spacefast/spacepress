import { test } from "node:test";
import assert from "node:assert/strict";
import { wp } from "./env.ts";

const shape = (php: string) => JSON.parse(wp("eval", php));

test("Polylang's model and REST detection, as Wp/Polylang.php uses them", () => {
  const seen = shape(`echo wp_json_encode([
    'pll' => function_exists('PLL'),
    'direct' => function_exists('PLL') && method_exists(PLL()->model, 'clean_languages_cache'),
    'forwarded' => function_exists('PLL') && method_exists(PLL()->model, '__call') && is_object(PLL()->model->languages ?? null)
      ? array_values(array_filter(['get', 'add', 'update_default'], fn ($m) => method_exists(PLL()->model->languages, $m))) : [],
    'callable' => function_exists('PLL') ? array_values(array_filter(['get_language', 'add_language', 'update_default_lang'], fn ($m) => is_callable([PLL()->model, $m]))) : [],
    'rest' => class_exists('PLL_REST_Request'),
    // The API is under /wp-json, which Polylang sets itself up for as a REST request by itself.
    'restPrefix' => function_exists('PLL') && method_exists('Polylang', 'is_rest_request'),
  ]);`);
  assert.deepEqual(seen, { pll: true, direct: true, forwarded: ["get", "add", "update_default"], callable: ["get_language", "add_language", "update_default_lang"], rest: true, restPrefix: true });
});

