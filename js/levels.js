// The levels: which lessons and quizzes belong to each, and which are open. To add a level, add its lessons to lessons.js
// and its quizzes to quizzes.js, then a line here that says how many of each there are.
// Lesson and quiz numbers run on from one level to the next, because progress is saved under them: never renumber.
// Lessons show that number; quizzes are shown counting from 1 in each level.
const Levels = (() => {
  // `read` greets you on the front page once the lessons are done; `passed` is said after the final exam.
  const PLAN = [
    { name: "the alphabet", lessons: 14, quizzes: 7,
      read: ["you can read", "All 40 letters are yours. See what you can do with them."],
      passed: "You passed the final exam. Forty letters, from banana to Wi-Fi, and you worked most of it out yourself." }
  ];

  // Turns the counts into numbers: { lessons: [1 … 14], quizzes: [1 … 7] }
  function lay(plan) {
    let lesson = 0, quiz = 0;
    return plan.map((level, i) => ({ ...level, n: i + 1,
      lessons: Array.from({ length: level.lessons }, () => ++lesson), quizzes: Array.from({ length: level.quizzes }, () => ++quiz) }));
  }
  const list = lay(PLAN);

  const ofLesson = n => list.find(l => l.lessons.includes(n));
  const ofQuiz = n => list.find(l => l.quizzes.includes(n));
  const quizName = n => Quizzes.list[n - 1].final ? "final exam" : `quiz ${ofQuiz(n).quizzes.indexOf(n) + 1}`;

  // A level is passed when its last quiz is beaten, or its lessons are done if it has no quizzes yet. That opens the next.
  const passed = ({ lessons, quizzes }) => quizzes.length ? !!Store.beaten()[quizzes.at(-1)] : lessons.every(n => Store.finished()[n]);
  const isOpen = level => level.n === 1 || passed(list[level.n - 2]);
  const toOpen = level => { const { lessons, quizzes } = list[level.n - 2]; return quizzes.length ? `beat ${quizzes.length > 1 ? "the " : ""}${quizName(quizzes.at(-1))} first` : `after lesson ${lessons.at(-1)}`; };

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

  return { list, lay, ofLesson, ofQuiz, quizName, isOpen, upNext, current, fold, heading, section, remember };
})();
if (typeof module !== "undefined") module.exports = Levels;
