// Checks the lessons and the alphabet rules. Run: node tools/test.mjs
import { createRequire } from "node:module";
import { readFileSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";
const require = createRequire(import.meta.url);
const Hangul = globalThis.Hangul = require("../js/hangul.js");
const { list } = globalThis.Lessons = require("../js/lessons.js");
const { tray, wordTray, NUDGE } = require("../js/lesson.js");
const file = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");

// Rules
assert.equal(Hangul.letters("바나나"), "ㅂㅏㄴㅏㄴㅏ");
assert.equal(Hangul.letters("커피 하나"), "ㅋㅓㅍㅣㅎㅏㄴㅏ");
assert.deepEqual([1, 2, 3, 6].map(n => Hangul.written("바나나", n)), ["ㅂ", "바", "바ㄴ", "바나나"]);
assert.equal(Hangul.written("커피 하나", 5).trim(), "커피 ㅎ");
assert.equal(Hangul.written("커피 하나", 8), "커피 하나");
assert.deepEqual([2, 3, 5].map(n => Hangul.written("한국", n)), ["하", "한", "한구"]);
assert.equal(Hangul.sound("시소"), "shi-so");
assert.equal(Hangul.sound("서울"), "seo-ul");
assert.equal(Hangul.sound("꽃"), "kkot");
assert.deepEqual(Hangul.split("강"), { start: "ㄱ", vowel: "ㅏ", end: "ㅇ" });
assert.equal(Hangul.sound("아이"), "a-i");
assert.deepEqual(["커피", "우유", "물", "책", "빵", "사과"].map(Hangul.lessonOf), [6, 8, 10, 11, 12, 13]);
assert.equal(new Set(Hangul.TAUGHT.join("")).size, 40);
assert.deepEqual([...Hangul.CHART.map(c => c[1]).join("")].sort(), [...Hangul.TAUGHT.join("")].sort());

// Lessons: only letters already taught, and every new letter introduced in its lesson
list.forEach(({ steps, words, about }, i) => {
  const lesson = i + 1, met = new Set(Hangul.known(i));
  assert.ok(about && words.length, `lesson ${lesson} needs a line and words`);
  const usable = w => [...Hangul.letters(w)].every(l => met.has(l)) && Hangul.lessonOf(w) <= lesson;
  const seen = new Set();
  steps.forEach((s, n) => {
    const at = `lesson ${lesson}, step ${n + 1} (${s.kind})`;
    if (s.kind === "combine") for (const l of s.from) assert.ok(met.has(l), `${at}: ${l} isn't met yet`);
    if (["meet", "combine"].includes(s.kind)) { assert.ok(Hangul.TAUGHT[i].includes(s.ko), `${at}: ${s.ko} isn't taught here`); met.add(s.ko); }
    if (["join", "under", "build", "phrase", "read"].includes(s.kind)) { assert.ok(usable(s.ko), `${at}: ${s.ko} can't be read yet`); assert.ok(s.ask && s.text, at); }
    if (s.kind === "join") assert.equal(Hangul.letters(s.ko).length, 2, at);
    if (s.kind === "under") assert.ok(s.ko.length === 1 && Hangul.split(s.ko).end, at);
    if (s.kind === "build") {
      const t = tray(s.ko, lesson, n);
      assert.ok(t.length <= 8 && new Set(t).size === t.length, at);
      for (const l of Hangul.letters(s.ko)) assert.ok(t.includes(l) && NUDGE[l], `${at}: ${l}`);
      for (const l of t) assert.ok(met.has(l), `${at}: offers ${l} before it is met`);
    }
    if (s.kind === "phrase") {
      for (const w of wordTray(s)) assert.ok(usable(w), `${at}: ${w}`);
      for (const w of s.others) assert.ok(!s.ko.split(" ").includes(w), `${at}: ${w} is part of the answer`);
    }
    if (s.kind === "find") {
      assert.ok(usable(s.right), `${at}: ${s.right}`);
      for (const w of s.others) assert.ok(Hangul.lessonOf(w) > lesson, `${at}: ${w} can already be read`);
    }
    if (s.kind === "menu") for (const [w] of s.items) assert.ok(usable(w), `${at}: ${w}`);
    // The word to look forward to is one the next lesson makes readable; a lesson that only looks back can use any.
    if (s.kind === "end" && s.ko) assert.ok(!Hangul.TAUGHT[lesson] && lesson !== 9 && lesson !== 10 || Hangul.lessonOf(s.ko) === lesson + 1, `${at}: ${s.ko} isn't next`);
    for (const w of [s.ko, s.right, ...(s.items || []).map(x => x[0])]) if (w) seen.add(w);
  });
  for (const l of Hangul.TAUGHT[i]) assert.ok(met.has(l), `lesson ${lesson} never introduces ${l}`);
  assert.equal(steps.at(-1).kind, "end");
  for (const [w, means] of words) assert.ok(seen.has(w) && means, `lesson ${lesson} notebook: ${w} isn't in the lesson`);
});

// The font holds every Korean character the app shows
const chars = file("fonts/chars.txt");
for (const f of readdirSync(new URL("../js", import.meta.url))) for (const c of file("js/" + f).match(/[ㄱ-ㅣ가-힣]/g) || []) assert.ok(chars.includes(c), `font lacks ${c}: run tools/make-font.sh`);

// The version in the app is the newest one in the release log
assert.equal(file("js/app.js").match(/VERSION = "(.+?)"/)[1], file("CHANGELOG.md").match(/^## (\S+)/m)[1]);
console.log(`ok: ${list.length} lessons, ${list.map(l => l.steps.length).join(" ")} steps`);
