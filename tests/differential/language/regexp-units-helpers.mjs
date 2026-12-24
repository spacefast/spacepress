// Untyped JavaScript for tests/differential/language/regexp-units.ts.
export function units() {
  const text = "bean🌱 é, 🙂b";
  const out = [];
  const each = /[^a-z]/g;
  for (let match = each.exec(text); match; match = each.exec(text)) out.push(match.index);
  return { letters: text.replace(/[^a-z]/g, ""), at: out, parts: text.split(/, /), whole: /^[^x]+$/.test(text), forms: ["é".normalize("NFD").length, "é".normalize().length] };
}
