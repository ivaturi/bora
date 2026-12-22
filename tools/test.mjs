// Checks the lessons and the alphabet rules. Run: node tools/test.mjs
import { createRequire } from "node:module";
import { readFileSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";
const require = createRequire(import.meta.url);
const Hangul = globalThis.Hangul = require("../js/hangul.js");
const { list } = globalThis.Lessons = require("../js/lessons.js");
const { tray, wordTray, NUDGE } = require("../js/lesson.js");
const Quizzes = globalThis.Quizzes = require("../js/quizzes.js");
const Levels = globalThis.Levels = require("../js/levels.js");
const Quiz = require("../js/quiz.js");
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
list.forEach(({ steps, words, about, title }, i) => {
  const lesson = i + 1, teaches = Hangul.TAUGHT[i] || "", met = new Set(Hangul.known(i));
  assert.ok(about && words.length, `lesson ${lesson} needs a line and words`);
  assert.ok(teaches || title, `lesson ${lesson} has no letters to show in the list, so it needs a title`);
  const usable = w => [...Hangul.letters(w)].every(l => met.has(l)) && Hangul.lessonOf(w) <= lesson;
  const seen = new Set();
  steps.forEach((s, n) => {
    const at = `lesson ${lesson}, step ${n + 1} (${s.kind})`;
    if (s.kind === "combine") for (const l of s.from) assert.ok(met.has(l), `${at}: ${l} isn't met yet`);
    if (["meet", "combine"].includes(s.kind)) { assert.ok(teaches.includes(s.ko), `${at}: ${s.ko} isn't taught here`); met.add(s.ko); }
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
  for (const l of teaches) assert.ok(met.has(l), `lesson ${lesson} never introduces ${l}`);
  assert.equal(steps.at(-1).kind, "end");
  for (const [w, means] of words) assert.ok(seen.has(w) && means, `lesson ${lesson} notebook: ${w} isn't in the lesson`);
});

// Making up words, as on a Korean keyboard
const typed = (s, ends) => [...s].reduce((made, l) => Hangul.type(made, l, ends), "");
assert.equal(typed("ㅏ"), "");
assert.equal(typed("ㄱㅏㄴㅏ"), "가나");
assert.equal(typed("ㅎㅏㄴㄱㅜㄱ"), "한국");
assert.equal(typed("ㅂㅏㅃㅏ"), "바빠");
assert.equal(typed("ㄱㅏㄴ", false), "가ㄴ");

// Quizzes: every Korean letter was taught in the lessons a quiz follows, and every question can be answered
Quizzes.list.forEach(({ after, questions, final, about }, i) => {
  assert.ok(about);
  if (final) assert.ok(questions.length >= 10); else assert.equal(questions.length, 10);
  const taught = Hangul.known(after);
  questions.forEach((q, k) => {
    const at = `quiz ${i + 1}, question ${k + 1} (${q.kind})`;
    for (const w of JSON.stringify(q).match(/[ㄱ-ㅣ가-힣]+/g) || []) {
      for (const l of w.match(/[ㄱ-ㅣ]/g) || []) assert.ok(taught.includes(l), `${at}: ${l}`);
      const blocks = w.match(/[가-힣]/g);
      if (blocks) assert.ok(Hangul.lessonOf(blocks.join("")) <= after, `${at}: ${w} needs a later lesson`);
    }
    assert.ok(q.ask && q.text, at);
    if (q.kind === "pick") {
      assert.equal(q.options.filter(o => typeof o === "string").length, 1, `${at}: one right answer`);
      for (const o of q.options) if (Array.isArray(o)) assert.ok(o[0] && o[1], at);
    }
    if (q.kind === "build") {
      assert.ok(q.hint && Quiz.tray(q).length <= 12, at);
      for (const l of q.extra) assert.ok(!Hangul.letters(q.ko).includes(l), `${at}: ${l} is in the word`);
      for (const l of Hangul.letters(q.ko)) assert.ok(Quiz.tray(q).includes(l), at);
    }
    if (q.kind === "lab") {
      const seen = new Set([q.from]);
      for (const b of seen) for (const l of q.tray) seen.add(Quiz.swap(b, l));
      assert.ok(!Quiz.reached(q, q.from) && [...seen].some(b => Quiz.reached(q, b)), `${at}: can't be reached`);
    }
    if (q.kind === "explain") assert.ok(q.again, at);
    if (q.kind === "free") assert.ok(q.least > 0 && q.tray.length <= 24, at);
  });
});
assert.deepEqual([1, 7].map(Quizzes.needed), [8, 12]);

// Levels: every lesson and quiz belongs to one, and each level's last quiz is its only final exam
assert.deepEqual(Levels.list.flatMap(l => l.lessons), list.map((_, i) => i + 1));
assert.deepEqual(Levels.list.flatMap(l => l.quizzes), Quizzes.list.map((_, i) => i + 1));
for (const { name, lessons, quizzes, read, passed } of Levels.list) {
  assert.ok(name && lessons.length && read.length === 2 && passed);
  quizzes.forEach((n, i) => {
    assert.equal(!!Quizzes.list[n - 1].final, i === quizzes.length - 1, `quiz ${n}`);
    assert.ok(lessons.includes(Quizzes.list[n - 1].after), `quiz ${n} follows a lesson of another level`);
  });
}
assert.deepEqual(Quiz.groups(Levels.list[0]).map(g => [g.title, g.quizzes]), [["lessons 1 to 7", [1, 2, 3]], ["lessons 8 to 14", [4, 5, 6]], ["everything", [7]]]);

// A pretend level 2 opens when level 1's final exam is beaten, not before, and what was saved before levels still counts
{
  const real = [...Levels.list], saved = { finished: {}, beaten: {} };
  globalThis.Store = { finished: () => saved.finished, beaten: () => saved.beaten };
  Levels.list.splice(0, Infinity, ...Levels.lay([{ name: "one", lessons: 14, quizzes: 7 }, { name: "two", lessons: 3, quizzes: 0 }, { name: "three", lessons: 2, quizzes: 0 }]));
  const [one, two, three] = Levels.list;
  assert.deepEqual([two.lessons, two.quizzes], [[15, 16, 17], []]);
  assert.equal(Levels.upNext(), 1);
  for (const n of one.lessons) saved.finished[n] = "2026-12-22";
  assert.deepEqual([Levels.upNext(), Levels.current(), Levels.isOpen(two)], [0, one, false]);
  saved.beaten[6] = "2026-12-22";
  assert.equal(Levels.isOpen(two), false);
  saved.beaten[7] = "2026-12-22";
  assert.deepEqual([Levels.upNext(), Levels.current(), Levels.isOpen(three)], [15, two, false]);
  for (const n of two.lessons) saved.finished[n] = "2026-12-22";
  assert.equal(Levels.upNext(), 18);  // a level without quizzes opens the next one with its last lesson
  Levels.list.splice(0, Infinity, ...real);
  delete globalThis.Store;
}

// The font holds every Korean character the app shows
const chars = file("fonts/chars.txt");
for (const f of readdirSync(new URL("../js", import.meta.url))) for (const c of file("js/" + f).match(/[ㄱ-ㅣ가-힣]/g) || []) assert.ok(chars.includes(c), `font lacks ${c}: run tools/make-font.sh`);

// The version in the app is the newest one in the release log
assert.equal(file("js/app.js").match(/VERSION = "(.+?)"/)[1], file("CHANGELOG.md").match(/^## (\S+)/m)[1]);
console.log(`ok: ${Levels.list.length} level, ${list.length} lessons, ${list.map(l => l.steps.length).join(" ")} steps; ${Quizzes.list.length} quizzes`);
