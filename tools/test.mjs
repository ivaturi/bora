// Checks the lessons and the alphabet rules. Run: node tools/test.mjs
import { createRequire } from "node:module";
import { readFileSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";
const require = createRequire(import.meta.url);
const Hangul = globalThis.Hangul = require("../js/hangul.js");
const { list } = globalThis.Lessons = require("../js/lessons.js");
const { tray, wordTray, NUDGE } = require("../js/lesson.js");
globalThis.Questions = require("../js/questions.js");
const LessonQuizzes = globalThis.LessonQuizzes = require("../js/lesson-quizzes.js");
const TestQuizzes = globalThis.TestQuizzes = require("../js/test-quizzes.js");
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

// Every lesson, unit and level has three quizzes
assert.deepEqual(Levels.list.flatMap(l => l.lessons), list.map((_, i) => i + 1));
assert.equal(LessonQuizzes.length, list.length);
assert.equal(TestQuizzes.units.length, Levels.list.flatMap(l => l.units).length);
const sets = Levels.list.flatMap(Quizzes.setsOf);
assert.equal(sets.length, 14 + 5 + 1);
const SIZE = { lesson: () => 4, unit: n => 4 + 2 * n, final: () => 16 };  // tests grow through the level
for (const { name, units, read, passed } of Levels.list) assert.ok(name && units.length && read.length === 2 && passed);

// Every Korean letter was taught in the lessons a quiz follows, every question can be answered, and none is asked twice
const asked = new Set();
for (const set of sets) {
  const after = set.lessons.at(-1), taught = Hangul.known(after);
  assert.equal(set.steps.length, Quizzes.STEPS.length);
  set.steps.forEach((questions, s) => {
    const id = Quizzes.idOf(set, s + 1);
    assert.equal(Quizzes.get(id).questions, questions);
    assert.equal(questions.length, SIZE[set.kind](set.n), id);
    questions.forEach((q, k) => {
      const at = `${id}, question ${k + 1} (${q.kind})`;
      for (const w of JSON.stringify(q).match(/[ㄱ-ㅣ가-힣]+/g) || []) {
        for (const l of w.match(/[ㄱ-ㅣ]/g) || []) assert.ok(taught.includes(l), `${at}: ${l}`);
        const blocks = w.match(/[가-힣]/g);
        if (blocks) assert.ok(Hangul.lessonOf(blocks.join("")) <= after, `${at}: ${w} needs a later lesson`);
      }
      assert.ok(q.ask && q.text, at);
      const same = [q.ask, q.show, q.ko].join();
      assert.ok(!asked.has(same), `${at}: asked before`);
      asked.add(same);
      if (q.options) {
        assert.equal(q.options.filter(o => typeof o === "string").length, 1, `${at}: one right answer`);
        assert.equal(new Set(q.options.map(o => [].concat(o)[0])).size, q.options.length, `${at}: the same answer twice`);
        for (const o of q.options) if (Array.isArray(o)) assert.ok(o[0] && o[1], at);
        assert.ok(!JSON.stringify(q.options).includes('\\"'), `${at}: quotes would break the button`);
      }
      if (q.kind === "build") {
        assert.ok(q.hint && Quiz.tray(q).length <= 12, at);
        for (const l of q.extra) assert.ok(!Hangul.letters(q.ko).includes(l), `${at}: ${l} is in the word`);
        for (const l of Hangul.letters(q.ko)) assert.ok(Quiz.tray(q).includes(l), at);
      }
      if (q.kind === "lab" || q.kind === "explore") {
        const seen = new Set([q.from]);
        for (const b of seen) for (const l of q.tray) seen.add(Quiz.swap(b, l));
        for (const b of seen) assert.ok(/^[가-힣]$/.test(b) && Hangul.lessonOf(b) <= after, `${at}: can make ${b}`);
        if (q.kind === "explore") assert.ok(q.then && q.least > 2 && seen.size >= q.least, `${at}: only ${seen.size} blocks`);
        else assert.ok(!Quiz.reached(q, q.from) && [...seen].some(b => Quiz.reached(q, b)), `${at}: can't be reached`);
      }
      if (q.kind === "explain") assert.ok(q.again, at);
      if (q.kind === "free") assert.ok(q.least > 0 && q.tray.length <= 24 && q.ends === after >= 10, at);
      if (q.kind === "order") assert.ok(q.menu.length >= q.least && q.least <= 3 && after >= 9, at);
    });
  });
}
// A test covers everything so far: its questions use every letter taught up to there
for (const { kind, key, lessons, steps } of sets) if (kind !== "lesson") {
  const text = steps.flat().map(q => [q.ask, q.ko, q.show, q.from, q.target, q.tray, ...(q.options || []).flat()].join(" ")).join(" ");
  const used = new Set(text.match(/[ㄱ-ㅣ]/g).join("") + Hangul.letters(text));
  for (const l of Hangul.known(lessons.at(-1))) assert.ok(used.has(l), `${key} never uses ${l}`);
}
for (const id of ["1", "7", "lesson-1.4", "lesson-15.1", "unit-6.1", "", undefined]) assert.equal(Quizzes.get(id), undefined);

// What opens when. A pretend level 2 opens with the last final test, and what was saved before 0.5 opens nothing
{
  const real = [...Levels.list], saved = { finished: {}, beaten: {} }, date = "2026-12-22";
  globalThis.Store = { finished: () => saved.finished, beaten: () => saved.beaten, taken: () => saved.taken || {}, perfect: () => saved.perfect || {} };
  const wait = id => Quiz.locked(Quizzes.get(id)), next = () => Quiz.suggest()?.id;
  Levels.list.splice(0, Infinity, ...Levels.lay([{ name: "one", units: [3, 3, 3, 3, 2] }, { name: "two", units: [3] }, { name: "three", units: [2] }]));
  const [one, two, three] = Levels.list;
  assert.deepEqual([two.lessons, two.units[0].n], [[15, 16, 17], 6]);
  assert.deepEqual([Levels.upNext(), next(), wait("lesson-1.1")], [1, undefined, "after lesson 1"]);
  saved.finished[1] = date;
  assert.deepEqual([wait("lesson-1.1"), wait("lesson-1.2"), next()], ["", "beat 1 first", "lesson-1.1"]);
  saved.beaten["lesson-1.1"] = date;
  assert.deepEqual([wait("lesson-1.2"), wait("lesson-1.3"), next()], ["", "beat 2 first", "lesson-1.2"]);
  for (const n of [2, 3]) saved.finished[n] = date;
  assert.deepEqual([wait("unit-1.1"), wait("unit-2.1"), next()], ["", "after lesson 6", "lesson-3.1"]);
  // How the list shows them: beaten before scores were kept is amber, and so is taken but not beaten
  Object.assign(saved, { taken: { "lesson-2.1": date }, perfect: { "lesson-3.1": date } });
  assert.deepEqual(["lesson-1.1", "lesson-2.1", "lesson-3.1", "unit-1.1", "unit-1.2"].map(id => Quiz.stateOf(Quizzes.get(id))), ["some", "some", "all", "open", "locked"]);
  for (const s of [1, 2, 3]) saved.beaten[`lesson-3.${s}`] = date;
  assert.equal(next(), "unit-1.1");
  for (const n of one.lessons) saved.finished[n] = date;
  for (let n = 1; n <= 7; n++) saved.beaten[n] = date;
  assert.deepEqual([Levels.upNext(), Levels.current(), Levels.isOpen(two), wait("final-1.1"), wait("final-1.2")], [0, one, false, "", "beat 1 first"]);
  saved.beaten["final-1.2"] = date;
  assert.equal(Levels.isOpen(two), false);
  saved.beaten["final-1.3"] = date;
  assert.deepEqual([Levels.upNext(), Levels.current(), Levels.isOpen(three)], [15, two, false]);
  for (const n of two.lessons) saved.finished[n] = date;
  assert.equal(Levels.upNext(), 18);  // a level without a final test opens the next one with its last lesson
  Levels.list.splice(0, Infinity, ...real);
  delete globalThis.Store;
}

// The font holds every Korean character the app shows
const chars = file("fonts/chars.txt");
for (const f of readdirSync(new URL("../js", import.meta.url))) for (const c of file("js/" + f).match(/[ㄱ-ㅣ가-힣]/g) || []) assert.ok(chars.includes(c), `font lacks ${c}: run tools/make-font.sh`);

// The version in the app is the newest one in the release log
assert.equal(file("js/app.js").match(/VERSION = "(.+?)"/)[1], file("CHANGELOG.md").match(/^## (\S+)/m)[1]);
for (const [, v] of file("index.html").matchAll(/\?v=([\d.]+)/g)) assert.equal(v, file("js/app.js").match(/VERSION = "(.+?)"/)[1]);
console.log(`ok: ${Levels.list.length} level, ${list.length} lessons, ${list.map(l => l.steps.length).join(" ")} steps; ${sets.flatMap(s => s.steps).length} quizzes, ${asked.size} questions`);
