// Each step is built into the same project so the compiler sees the earlier migrations.
const tasks = (title = 'title: f.text()') =>
  `export const tasks = table({ ${title}, note: f.text().optional() }, { existingTable: "wp_external_tasks" });`;
const likes = (fields = "") => `export const likes = table({ post: f.integer()${fields} });`;
const tags = 'export const tags = table({ name: f.text().optional() });';
const notes = (fields = {}, name = "notes", options = "") => {
  const columns = {
    body: "f.text().max(100).optional()",
    state: 'f.text().default("open")',
    category: 'f.text().default("general")',
    flag: "f.text().optional()",
    count: "f.text().optional()",
    ratio: "f.text().optional()",
    total: "f.integer().optional()",
    ...fields,
  };
  const declarations = Object.entries(columns)
    .filter(([, declaration]) => declaration !== null)
    .map(([field, declaration]) => `${field}: ${declaration}`);
  return `export const ${name} = table({ ${declarations.join(", ")} }${options});`;
};

const app = (...parts) => `import { defineConfig, table, f } from "spacepress";
${parts.join("\n")}
export default defineConfig({ name: "schema-check" });
`;

const additiveLikes = likes(", emoji: f.text().optional()");
const aliasedNotes = (retire = false) => notes({
  body: null,
  category: retire ? null : 'f.text().default("general")',
  text: 'f.text().max(100).column("body").alias("body").optional()',
}, "memos", ', { storageName: "notes" }');

const steps = {
  initial: app(tasks(), likes(), notes({ body: "f.text().max(16).optional()", state: "f.text().optional()", category: null })),
  additive: app(tasks(), additiveLikes, notes(), tags),
  renamed: app(tasks('name: f.text().column("title").alias("title")'), additiveLikes, aliasedNotes(), tags),
  retired: app(aliasedNotes(true), tags),

  required: app(tasks(), additiveLikes, notes({ reviewer: "f.text()" }), tags),
  tighten: app(tasks(), additiveLikes, notes({ body: "f.text().max(100)" }), tags),
  narrow: app(tasks(), additiveLikes, notes({ body: "f.text().max(5).optional()" }), tags),
  toBoolean: app(tasks(), additiveLikes, notes({ flag: "f.boolean().optional()" }), tags),
  toInteger: app(tasks(), additiveLikes, notes({ count: "f.integer().optional()" }), tags),
  toReal: app(tasks(), additiveLikes, notes({ ratio: "f.number().optional()" }), tags),
  integerToReal: app(tasks(), additiveLikes, notes({ total: "f.number().optional()" }), tags),
  toRef: app(tasks(), additiveLikes, notes({ count: "f.ref(likes).optional()" }), tags),
  renameColumn: app(tasks(), additiveLikes, notes({ body: 'f.text().max(100).was("oldBody").optional()' }), tags),
  renameTable: app(tasks(), additiveLikes, notes({}, "memos", ', { was: "notes" }'), tags),
};

const step = steps[process.argv[2]];
if (step === undefined) throw new Error(`unknown step ${process.argv[2]}`);
process.stdout.write(step);
