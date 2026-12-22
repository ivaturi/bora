// The levels: which lessons belong to each, how they group into units, and which levels are open. To add a level, add its
// lessons to lessons.js and its quizzes to lesson-quizzes.js and test-quizzes.js, then a line here.
// Lesson and unit numbers run on from one level to the next, because progress is saved under them: never renumber.
const Levels = (() => {
  // `units` says how many lessons each unit test covers: three, or the two that are left at the end.
  // `read` greets you on the front page once the lessons are done; `passed` is said after the last final test.
  const PLAN = [
    { name: "the alphabet", units: [3, 3, 3, 3, 2],
      read: ["you can read", "All 40 letters are yours. See what you can do with them."],
      passed: "That was the last test of the level. Forty letters, from banana to Wi-Fi, and you worked most of it out yourself." }
  ];

  // Turns the counts into numbers: { units: [{ n: 1, lessons: [1, 2, 3] }, …], lessons: [1 … 14] }
  function lay(plan) {
    let lesson = 0, unit = 0;
    return plan.map((level, i) => {
      const units = level.units.map(size => ({ n: ++unit, lessons: Array.from({ length: size }, () => ++lesson) }));
      return { ...level, n: i + 1, units, lessons: units.flatMap(u => u.lessons) };
    });
  }
  const list = lay(PLAN);

  const ofLesson = n => list.find(l => l.lessons.includes(n));

  // A level is passed when its last final test is beaten, or its lessons are done if it has no final test yet. That opens the next.
  const lastTest = level => { const { final } = Quizzes.of(level); return final && Quizzes.idOf(final, final.steps.length); };
  const passed = level => lastTest(level) ? !!Store.beaten()[lastTest(level)] : level.lessons.every(n => Store.finished()[n]);
  const isOpen = level => level.n === 1 || passed(list[level.n - 2]);
  const toOpen = level => { const before = list[level.n - 2]; return lastTest(before) ? "beat the final tests first" : `after lesson ${before.lessons.at(-1)}`; };

  // The next lesson, or 0 when every lesson in the open levels is done.
  const upNext = () => { const done = Store.finished(); return list.filter(isOpen).flatMap(l => l.lessons).find(n => !done[n]) || 0; };
  const current = () => ofLesson(upNext()) || list.filter(isOpen).at(-1);

  // One level on the lesson list or among the quizzes. With several levels they fold: the current one starts
  // open, and a fold you change stays that way until you close the app.
  const folds = {};
  const fold = (key, open) => `data-fold="${key}" ${folds[key] ?? open ? "open" : ""}`;
  const title = (level, note) => `<h2>level ${level.n} · ${level.name}</h2><span>${note}</span>`;
  const heading = (level, note) => `<div class="level-top">${title(level, note)}</div>`;
  function section(page, level, note, body) {
    if (!isOpen(level)) return `<section class="level ahead">${heading(level, toOpen(level))}</section>`;
    if (list.length === 1) return `<section class="level">${heading(level, note)}${body}</section>`;
    return `<details class="level" ${fold(page + level.n, level === current())}><summary class="level-top">${title(level, note)}</summary>${body}</details>`;
  }
  function remember(e) {
    const summary = e.target.closest("summary"), changed = summary && summary.parentNode;
    if (changed) folds[changed.dataset.fold] = !changed.open;  // the click comes before the fold changes
  }

  return { list, lay, ofLesson, isOpen, upNext, current, fold, heading, section, remember };
})();
if (typeof module !== "undefined") module.exports = Levels;
