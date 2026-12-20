const test = require("node:test");
const assert = require("node:assert");
const { generate, toText, SHOOTS, EXTRAS } = require("../checklist.js");

test("all shoot types generate with sections and total", () => {
  for (const type of Object.keys(SHOOTS)) {
    const c = generate(type);
    assert.ok(c.total > 10, type);
    assert.ok(Object.keys(c.sections).length >= 3, type);
    const sum = Object.values(c.sections).reduce((n, a) => n + a.length, 0);
    assert.strictEqual(c.total, sum);
  }
});

test("extras add sections", () => {
  const base = generate("wedding");
  const withRain = generate("wedding", ["rain", "night"]);
  assert.ok(withRain.total > base.total);
  assert.ok(withRain.sections["Extra: Rain / monsoon"].length > 0);
});

test("unknown type and extra throw", () => {
  assert.throws(() => generate("underwater"));
  assert.throws(() => generate("wedding", ["snow"]));
});

test("toText includes client, date, checkboxes, total", () => {
  const text = toText(generate("portrait", ["solo"]), "Anu", "2026-12-25");
  assert.match(text, /Portrait Photoshoot Checklist — Anu \(2026-12-25\)/);
  assert.match(text, /\[ \] Camera body/);
  assert.match(text, /Total items: \d+/);
});

test("generate does not mutate source data", () => {
  const a = generate("reel");
  a.sections["Before leaving"].push("HACK");
  const b = generate("reel");
  assert.ok(!b.sections["Before leaving"].includes("HACK"));
});

test("every extra has items", () => {
  for (const [key, extra] of Object.entries(EXTRAS)) {
    assert.ok(extra.items.length >= 4, key);
  }
});
