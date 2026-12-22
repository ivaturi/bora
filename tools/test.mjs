// Checks the lessons and the alphabet rules. Run: node tools/test.mjs
import { createRequire } from "node:module";
import { readFileSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";
const require = createRequire(import.meta.url);
const Hangul = globalThis.Hangul = require("../js/hangul.js");
const { days } = globalThis.Lessons = require("../js/lessons.js");
const { tray, NUDGE } = require("../js/lesson.js");
const file = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");

// Rules
assert.equal(Hangul.letters("바나나"), "ㅂㅏㄴㅏㄴㅏ");
assert.equal(Hangul.letters("커피 하나"), "ㅋㅓㅍㅣㅎㅏㄴㅏ");
assert.deepEqual([1, 2, 3, 6].map(n => Hangul.written("바나나", n)), ["ㅂ", "바", "바ㄴ", "바나나"]);
assert.equal(Hangul.written("커피 하나", 5).trim(), "커피 ㅎ");
assert.equal(Hangul.written("커피 하나", 8), "커피 하나");
assert.equal(Hangul.sound("시소"), "shi-so");
assert.equal(Hangul.sound("아이"), "a-i");
assert.deepEqual(["커피", "우유", "물", "책", "빵", "사과"].map(Hangul.dayOf), [6, 8, 10, 11, 12, 13]);
assert.equal(new Set(Hangul.DAYS.join("")).size, 40);
assert.deepEqual([...Hangul.CHART.map(c => c[1]).join("")].sort(), [...Hangul.DAYS.join("")].sort());

// Lessons: only letters already taught, and every new letter introduced on its day
days.forEach(({ steps, words, about }, i) => {
  const day = i + 1, met = new Set(Hangul.known(i));
  assert.ok(about && words.length, `day ${day} needs a line and words`);
  const usable = w => [...Hangul.letters(w)].every(l => met.has(l));
  const seen = new Set();
  steps.forEach((s, n) => {
    const at = `day ${day}, step ${n + 1} (${s.kind})`;
    if (s.kind === "meet") { assert.ok(Hangul.DAYS[i].includes(s.ko), `${at}: ${s.ko} isn't taught today`); met.add(s.ko); }
    if (["join", "build", "read"].includes(s.kind)) { assert.ok(usable(s.ko), `${at}: ${s.ko} uses a letter not met yet`); assert.ok(s.ask && s.text, at); }
    if (s.kind === "join") assert.equal(Hangul.letters(s.ko).length, 2, at);
    if (s.kind === "build") {
      const t = tray(s.ko, day, n);
      assert.ok(t.length <= 8 && new Set(t).size === t.length, at);
      for (const l of Hangul.letters(s.ko)) assert.ok(t.includes(l) && NUDGE[l], `${at}: ${l}`);
      for (const l of t) assert.ok(met.has(l), `${at}: offers ${l} before it is met`);
    }
    if (s.kind === "find") {
      assert.ok(usable(s.right), `${at}: ${s.right}`);
      for (const w of s.others) assert.ok(Hangul.dayOf(w) > day, `${at}: ${w} can already be read`);
    }
    if (s.kind === "menu") for (const [w] of s.items) assert.ok(usable(w), `${at}: ${w}`);
    if (s.kind === "end" && s.ko) assert.equal(Hangul.dayOf(s.ko), day + 1, `${at}: ${s.ko} isn't tomorrow's`);
    for (const w of [s.ko, s.right, ...(s.items || []).map(x => x[0])]) if (w) seen.add(w);
  });
  for (const l of Hangul.DAYS[i]) assert.ok(met.has(l), `day ${day} never introduces ${l}`);
  assert.equal(steps.at(-1).kind, "end");
  for (const [w, means] of words) assert.ok(seen.has(w) && means, `day ${day} notebook: ${w} isn't in the lesson`);
});

// The font holds every Korean character the app shows
const chars = file("fonts/chars.txt");
for (const f of readdirSync(new URL("../js", import.meta.url))) for (const c of file("js/" + f).match(/[ㄱ-ㅣ가-힣]/g) || []) assert.ok(chars.includes(c), `font lacks ${c}: run tools/make-font.sh`);

// The version in the app is the newest one in the release log
assert.equal(file("js/app.js").match(/VERSION = "(.+?)"/)[1], file("CHANGELOG.md").match(/^## (\S+)/m)[1]);
console.log(`ok: ${days.length} days, ${days.map(d => d.steps.length).join(" ")} steps`);
