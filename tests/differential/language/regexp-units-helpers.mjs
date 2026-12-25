// Untyped JavaScript for tests/differential/language/regexp-units.ts.
export function units() {
  const text = "bean🌱 é, 🙂b";
  const out = [];
  const each = /[^a-z]/g;
  for (let match = each.exec(text); match; match = each.exec(text)) out.push(match.index);
  // Letters outside ASCII that fold to one inside it, and a loop over a long text.
  const cases = ["ſ", "\u212A", "K", "é", "É", "\u212Aey"].map((c) => [/[a-z]/i.test(c), /k/i.test(c), /^\w+$/i.test(c), /é/i.test(c), /[a-z]/iu.test(c), /k/iu.test(c), c.replace(/[^\w]/gi, "_"), c.replace(/[^a-z]/gi, "_")]);
  const long = "word 🌱 ".repeat(3000);
  const word = /\w+/g;
  let words = 0, last = 0;
  for (let match = word.exec(long); match; match = word.exec(long)) { words += 1; last = match.index; }
  // Two loops over two texts in turn, and one that goes back.
  const [a, b] = [/./g, /\p{L}/gu];
  const turns = [];
  for (let i = 0; i < 6; i++) turns.push(a.exec(text)?.index, a.lastIndex, b.exec("é🌱éa")?.index ?? -1, b.lastIndex);
  a.lastIndex = 1;
  turns.push(a.exec(text)?.index, a.exec("🌱🌱")?.index);
  return { cases, words, last, turns, letters: text.replace(/[^a-z]/g, ""), at: out, parts: text.split(/, /), whole: /^[^x]+$/.test(text), forms: ["é".normalize("NFD").length, "é".normalize().length] };
}
