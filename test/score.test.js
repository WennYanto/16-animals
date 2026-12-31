import test from "node:test";
import assert from "node:assert/strict";
import { AXES, QUESTIONS, PER_PAGE, SCALE } from "../js/questions.js";
import { FAMILIES, CODES as codes } from "../js/teams.js";
import { LANGS } from "../js/i18n.js";
import { STICKERS, stage, mystery } from "../js/heroes.js";
import { score, codeOf, scoresOf, encode, decode, flip, closeCalls } from "../js/score.js";

const all = (fn) => Object.fromEntries(QUESTIONS.map((q) => [q.id, fn(q)]));

test("statements are balanced across scales, directions and pages", () => {
  assert.equal(QUESTIONS.length, 40);
  for (const a of AXES) for (const dir of [1, -1]) assert.equal(QUESTIONS.filter((q) => q.axis === a.id && q.dir === dir).length, 4);
  for (let i = 0; i < 40; i += PER_PAGE) assert.equal(new Set(QUESTIONS.slice(i, i + PER_PAGE).map((q) => q.axis)).size, 5);
});

test("agreeing with everything lands exactly in the middle", () => {
  assert.deepEqual(score(all(() => 3)), { e: 50, n: 50, t: 50, j: 50, w: 50 });
});

test("all sixteen results are reachable by answering", () => {
  const seen = new Set();
  for (const code of codes) {
    const want = scoresOf(code);
    const s = score(all((q) => 2 * q.dir * (want[q.axis] >= 50 ? 1 : -1)));
    assert.equal(codeOf(s), code);
    seen.add(codeOf(s));
  }
  assert.equal(seen.size, 16);
});

test("result links round trip and bad links are rejected", () => {
  const s = { e: 0, n: 100, t: 7, j: 50, w: 63 };
  assert.deepEqual(decode(encode(s)), s);
  for (const bad of [undefined, "", "1-2-3", "1-2-3-4-101", "1-2-3-4-x", "1-2-3-4-5-6", "<b>-1-1-1-1"]) assert.equal(decode(bad), null);
});

test("neighbors differ by one letter and close calls are sorted", () => {
  assert.equal(flip("INTJ", 0), "ENTJ"); assert.equal(flip("INTJ", 3), "INTP");
  assert.deepEqual(closeCalls({ e: 55, n: 90, t: 48, j: 44, w: 50 }).map((c) => c.axis.id), ["t", "e", "j"]);
});

test("every type has a clean sticker", () => {
  assert.equal(new Set(codes).size, 16);
  assert.deepEqual(Object.keys(STICKERS).sort(), [...codes].sort());
  for (const code of codes) assert.doesNotMatch(stage([340, 310], [[code, 170, 292, 1, "Two Words"]]), /NaN|undefined/);
  for (const energy of [0, 0.5, 1]) assert.doesNotMatch(mystery([480, 760], 240, 600, 1.4, energy), /NaN|undefined/);
});

// Same keys, same list lengths, nothing empty: a missing translation fails here.
const shape = (v) => (typeof v === "function" ? "fn" : Array.isArray(v) ? v.map(shape) : v && typeof v === "object"
  ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, shape(v[k])])) : typeof v === "string" && v.trim() ? "text" : "EMPTY");

test("both languages are complete and match", () => {
  assert.deepEqual(shape(LANGS.id), shape(LANGS.en));
  assert.doesNotMatch(JSON.stringify(shape(LANGS.en)), /EMPTY/);
  for (const l of Object.values(LANGS)) {
    assert.equal(l.questions.length, QUESTIONS.length);
    assert.equal(new Set(l.questions).size, QUESTIONS.length);
    assert.equal(l.scale.length, SCALE.length);
    assert.deepEqual(Object.keys(l.heroes).sort(), [...codes].sort());
    assert.deepEqual(Object.keys(l.axes), AXES.map((a) => a.id));
  }
});
