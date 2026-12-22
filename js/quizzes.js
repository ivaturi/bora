// Puts the quizzes together. Every lesson, every unit and every level has a set of three: look, try, explain.
// Finishing the lessons opens the first; beating one opens the next. A quiz is known by its set and step, such as
// "lesson-3.2", "unit-1.1" or "final-1.3", and progress is saved under that name: never renumber.
const Quizzes = (() => {
  const STEPS = ["look", "try", "explain"];
  const { units, finals } = TestQuizzes;

  // A set: its three quizzes, the lessons that have to be finished first, and what it's called.
  const make = (kind, n, lessons, steps, name) => steps && { key: `${kind}-${n}`, kind, n, lessons, steps, name };
  // A level's sets, by unit: the lessons in it, each with its set, then the unit test. The final tests come last.
  function of(level) {
    return {
      units: level.units.map(({ n, lessons }) => ({ n, lessons,
        sets: [...lessons.map(l => make("lesson", l, [l], LessonQuizzes[l - 1], `lesson ${l}`)), make("unit", n, lessons, units[n - 1], "unit test")].filter(Boolean) })),
      final: make("final", level.n, level.lessons, finals[level.n - 1], "final test")
    };
  }
  const setsOf = level => { const { units, final } = of(level); return [...units.flatMap(u => u.sets), final].filter(Boolean); };

  // "unit-1.2" -> the set, the step (1 to 3), its questions and its level; nothing if there's no such quiz
  function get(id) {
    const [key, step] = String(id).split(".");
    for (const level of Levels.list) {
      const set = setsOf(level).find(s => s.key === key);
      if (set && set.steps[step - 1]) return { id: `${key}.${step}`, set, step: Number(step), level, questions: set.steps[step - 1] };
    }
  }
  const idOf = (set, step) => `${set.key}.${step}`;

  // Beating a quiz means three in four right on the first try: 3 of 4, 5 of 6, 8 of 10.
  const needed = questions => Math.ceil(questions.length * .75);
  return { STEPS, of, setsOf, get, idOf, needed };
})();
if (typeof module !== "undefined") module.exports = Quizzes;
