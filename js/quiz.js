// Plays one quiz, and lists them. Every wrong tap answers with what it would have been, so guessing is a way to learn.
const Quiz = (() => {
  const hear = word => `<button class="hear" data-hear="${word}">hear it</button>`;
  const isKorean = t => /^[ㄱ-ㅣ가-힣 ]+$/.test(t);
  const wrote = t => t.length > 4 ? " long" : "";
  const name = (letter, place) => place === "end" ? Hangul.END_SOUNDS[letter] : Hangul.SOUNDS[letter] || "silent";

  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  // The letters to choose from: the word's own and the extras, in the order they were taught.
  const tray = q => [...Hangul.TAUGHT.join("")].filter(l => (Hangul.letters(q.ko) + q.extra).includes(l));

  // What to say about a letter that doesn't come next.
  function nudge(q, count, letter) {
    const parts = Hangul.parts(q.ko), due = parts[count], vowel = Hangul.isVowel(letter);
    if (due.place === "vowel") return vowel ? `That would make it ${Hangul.sound(Hangul.compose(parts[count - 1].letter, letter))}. ${q.hint}` : "That's a consonant. This block still needs its vowel.";
    if (vowel) return due.place === "start" ? "That's a vowel. What does the block start with?" : "This block has its vowel. What closes it?";
    return `That one is ${name(letter, due.place)}${due.place === "end" ? " down here" : ""}. ${q.hint}`;
  }

  // One tap in a lab: a vowel replaces the vowel; a consonant replaces the last letter, or the first if nothing is underneath.
  function swap(block, letter) {
    const { start, vowel, end } = Hangul.split(block);
    return Hangul.isVowel(letter) ? Hangul.compose(start, letter, end) : end ? Hangul.compose(start, vowel, letter) : Hangul.compose(letter, vowel);
  }
  const reached = (q, block) => block === q.target || Hangul.sound(block) === q.target;

  // The first of a set opens when its lessons are done, the others when the one before is beaten. The dev copy doesn't wait for lessons.
  function locked({ set, step }) {
    const done = Store.finished();
    if (!Store.DEV && set.lessons.some(n => !done[n])) return `after lesson ${set.lessons.at(-1)}`;
    return step > 1 && !Store.beaten()[Quizzes.idOf(set, step - 1)] ? `beat ${step - 1} first` : "";
  }
  const steps = set => set.steps.map((_, i) => ({ id: Quizzes.idOf(set, i + 1), set, step: i + 1 }));
  // The next quiz to take in a set, if one is open.
  const nextIn = set => steps(set).find(q => !Store.beaten()[q.id] && !locked(q));

  // What to try next, for the front page: the lesson you finished last, then its unit, then the end of the level.
  function suggest() {
    const done = Store.finished(), last = Math.max(0, ...Object.keys(done).map(Number)), level = last && Levels.ofLesson(last);
    if (!level) return;
    const { units, final } = Quizzes.of(level), unit = units.find(u => u.lessons.includes(last));
    return [unit.sets.find(s => s.key === `lesson-${last}`), unit.sets.find(s => s.kind === "unit"), final].filter(Boolean).map(nextIn).find(Boolean);
  }

  // How a quiz looks in the list, as in Fika: locked, open, every question asked with some still to come back, or all right.
  const STATES = { locked: "locked", open: "open, not done", some: "done, some left", all: "100% right" };
  function stateOf(q) {
    if (Store.perfect()[q.id]) return "all";
    if (Store.taken()[q.id] || Store.beaten()[q.id]) return "some";
    return locked(q) ? "locked" : "open";
  }

  const INFO = `<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="8.5"/><path d="M10 9v5M10 6v.1" stroke-width="1.4"/></svg>`;

  // Behind the information icon: how the quizzes work, so the list itself can stay bare.
  function info(app) {
    const terms = rows => `<dl class="terms">${rows.map(([name, text]) => `<div><dt>${name}</dt><dd>${text}</dd></div>`).join("")}</dl>`;
    app.innerHTML = `<header class="top"><span>about the quizzes</span><a href="#/quizzes">close</a></header>
      <p class="section">three steps, each harder than the last</p>
      ${terms([["1 · look", "Notice something, in the letters or in your own mouth."], ["2 · try", "Change it, and predict what happens."], ["3 · explain", "Use it on something new, and say why."]])}
      <p class="section">three kinds</p>
      ${terms([["lesson quiz", "4 questions on one lesson."], ["unit test", "Everything so far in the level. The first has 6 questions, and each one after it is longer."], ["final test", "The whole level, in 16 questions. The last one opens the next level."]])}
      <p class="section">what opens when</p>
      <p class="small-print">Finish the lessons, and step 1 opens. What you miss comes back at the end. When every question is right, the next step opens.</p>
      <p class="section">colours</p>
      <ul class="key">${Object.entries(STATES).map(([state, label]) => `<li class="${state}"><i aria-hidden="true">${state === "locked" ? 1 : ""}</i>${label}</li>`).join("")}</ul>`;
  }

  // The list: one line per lesson with its three quizzes, folded by unit, and the final tests at the end.
  function menu(app) {
    const beaten = Store.beaten();
    const mark = q => {
      const state = stateOf(q), label = `aria-label="${q.set.name}, ${Quizzes.STEPS[q.step - 1]}: ${state === "locked" ? locked(q) : STATES[state]}"`;
      return state === "locked" ? `<span role="img" ${label}><i>${q.step}</i></span>` : `<a class="${state}" href="#/quiz/${q.id}" ${label}><i>${q.step}</i></a>`;
    };
    const row = set => {
      const all = steps(set), wait = !all.some(q => beaten[q.id]) && locked(all[0]), letters = set.kind === "lesson" && Hangul.TAUGHT[set.n - 1];
      const name = letters ? `<span class="name" lang="ko">${[...letters].join(" ")}</span>` : `<span class="name">${set.kind === "lesson" ? Lessons.list[set.n - 1].title : set.name}</span>`;
      return `<li class="${wait ? "" : "now"}"><span class="n">${set.kind === "lesson" ? set.n : ""}</span>${name}${wait ? `<span class="n">${wait}</span>` : `<span class="steps">${all.map(mark).join("")}</span>`}</li>`;
    };
    const count = sets => { const all = sets.flatMap(steps); return `${all.filter(q => beaten[q.id]).length} of ${all.length}`; };
    app.innerHTML = `<header class="top"><span class="with-info">quiz<a href="#/quiz-info" aria-label="About the quizzes">${INFO}</a></span><a href="#/">close</a></header>
      ${Levels.list.map(level => {
        const { units, final } = Quizzes.of(level), withSets = units.filter(u => u.sets.length);
        if (!withSets.length && !final) return "";
        const now = withSets.find(u => u.sets.some(nextIn)) || withSets[0];
        return Levels.section("quiz", level, count(Quizzes.setsOf(level)), withSets.map(u => `<details class="unit" ${Levels.fold(`unit${u.n}`, u === now)}>
          <summary><span>lessons ${u.lessons[0]} ${u.lessons.length > 2 ? "to" : "and"} ${u.lessons.at(-1)}</span><span class="n">${count(u.sets)}</span></summary><ul class="sets">${u.sets.map(row).join("")}</ul></details>`).join("")
          + (final ? `<ul class="sets final">${row(final)}</ul>` : ""));
      }).join("")}`;
  }

  function open(app, { id, set, step: part, level, questions }) {
    const title = `${set.kind === "lesson" ? set.name : set.kind === "unit" ? `unit test ${set.n}` : `level ${level.n} · final test`} · ${Quizzes.STEPS[part - 1]}`;
    const $ = q => app.querySelector(q);
    // Round 0 asks every question. What was missed comes back, round after round, until each one is right.
    const start = () => ({ round: 0, step: 0, asked: questions.map((_, i) => i), missed: [] });
    let at = Store.quizPlace(id) || start();
    const save = () => Store.quizLeftAt(id, at);
    const miss = () => { const i = at.asked[at.step]; if (!at.missed.includes(i)) at.missed.push(i); save(); };
    const forward = () => { at.step++; save(); at.step < at.asked.length ? show() : roundEnd(); };
    const listen = () => app.querySelectorAll("[data-hear]").forEach(b => b.onclick = () => Speech.say(b.dataset.hear, () => { b.textContent = "no Korean voice on this device"; }));
    const top = `<header class="top"><a href="#/quizzes">bora</a><span>${title}</span></header>`;
    const trayOf = (pieces, cls = "") => `<div class="tray ${cls}">${pieces.map(p => `<button data-piece="${p}" lang="ko">${p}</button>`).join("")}</div>`;

    const choices = q => `<div class="choices ${q.size || ""}">${shuffle(q.options.map(o => [].concat(o))).map(([o, note]) => `<button data-note="${note || ""}" ${isKorean(o) ? 'lang="ko"' : ""}>${o}</button>`).join("")}</div>`;

    function body(q) {
      const word = q.show ? `<div class="word shown${wrote(q.show)}" lang="ko">${q.show}</div>` : "";
      switch (q.kind) {
        case "pick": return word + `<div class="word shown reveal" lang="ko"></div>
          ${choices(q)}
          <div class="found" aria-live="polite"></div>`;
        case "lab":
        case "explore": return `<div class="glyph" lang="ko">${q.from}</div><p class="sound live" aria-live="polite">${Hangul.sound(q.from)}</p><div class="found">${trayOf([...q.tray])}</div>`;
        case "explain": return word + `<div class="found" aria-live="polite"></div>`;
        case "order": return `<div class="word built phrase" lang="ko" aria-live="polite"></div><div class="found"><p class="say hint" aria-live="polite"></p>${trayOf([...q.menu, "하나", "주세요"], "words-tray")}</div>`;
        default: return `<div class="word built${wrote(q.ko || "")}" lang="ko" aria-live="polite"></div><p class="sound live"></p>
          <div class="found"><p class="say hint" aria-live="polite"></p>${trayOf(q.kind === "build" ? tray(q) : [...q.tray], q.kind === "free" ? "many" : "")}</div>`;
      }
    }

    function show() {
      const q = questions[at.asked[at.step]];
      app.innerHTML = `${top}<div class="ticks" role="img" aria-label="Question ${at.step + 1} of ${at.asked.length}">${at.asked.map((_, i) => `<i class="${i <= at.step ? "on" : ""}"></i>`).join("")}</div>
        <div class="stage quiz"><p class="ask">${q.ask}</p>${body(q)}</div>
        <nav class="bottom"><span></span><button id="next">${q.kind === "explain" ? "I've said it" : "next"}</button></nav>`;
      const next = $("#next");
      const wait = () => { next.style.visibility = "hidden"; };
      const found = (text, word) => { $(".found").innerHTML = `<p class="say">${text}</p>${word ? hear(word) : ""}`; listen(); next.style.visibility = "visible"; };
      const pieces = act => app.querySelectorAll("[data-piece]").forEach(b => b.onclick = () => act(b.dataset.piece));
      const hint = text => { $(".hint").textContent = text; };
      next.onclick = () => forward();
      if (q.kind !== "explain") wait();
      scrollTo(0, 0);

      const choose = () => app.querySelectorAll("[data-note]").forEach(b => b.onclick = () => {
        if (b.dataset.note) { miss(); b.classList.add("out"); $(".found").innerHTML = `<p class="say">${b.dataset.note}</p>`; return; }
        app.querySelectorAll("[data-note]").forEach(x => { x.disabled = true; x.classList.add(x === b ? "right" : "out"); });
        if (q.reveal) $(".reveal").textContent = q.reveal;
        const word = q.reveal || q.show || b.textContent;
        found(q.text, /^[가-힣 ]+$/.test(word) ? word : "");
      });
      if (q.kind === "pick") choose();

      if (q.kind === "lab") {
        let now = q.from;
        pieces(letter => {
          now = swap(now, letter);
          $(".glyph").textContent = now;
          $(".live").textContent = Hangul.sound(now);
          if (reached(q, now)) found(q.text, now);
        });
      }

      // Try things first; the question about what you saw comes when you've seen enough.
      if (q.kind === "explore") {
        const seen = new Set([q.from]);
        let now = q.from;
        pieces(letter => {
          now = swap(now, letter);
          seen.add(now);
          $(".glyph").textContent = now;
          $(".live").textContent = Hangul.sound(now);
          if (seen.size < q.least) return;
          next.textContent = "I've seen enough";
          next.style.visibility = "visible";
          next.onclick = () => {
            next.textContent = "next";
            next.onclick = () => forward();
            wait();
            $(".ask").textContent = q.then;
            $(".live").remove();
            $(".glyph").remove();
            $(".found").insertAdjacentHTML("beforebegin", choices({ options: q.options, size: q.options.every(o => isKorean([].concat(o)[0])) ? "big" : "" }));
            $(".found").innerHTML = "";
            choose();
          };
        });
      }

      if (q.kind === "build") {
        const want = Hangul.letters(q.ko);
        let count = 0;
        pieces(letter => {
          if (letter !== want[count]) { miss(); return hint(nudge(q, count, letter)); }
          hint("");
          $(".built").textContent = Hangul.written(q.ko, ++count);
          if (count === want.length) found(q.text, q.ko);
        });
      }

      if (q.kind === "free") {
        let made = "";
        pieces(letter => {
          const longer = Hangul.type(made, letter, q.ends);
          hint(longer.length > 5 ? "Five blocks is a long word already." : longer ? "" : "A vowel can't go first. What could keep the seat?");
          if (longer.length <= 5) made = longer;
          const whole = [...made].every(Hangul.isBlock);
          $(".built").textContent = made;
          $(".built").classList.toggle("long", made.length > 3);
          $(".live").textContent = Hangul.sound([...made].filter(Hangul.isBlock).join(""));
          if (!whole || made.length < q.least) return wait();
          next.textContent = "that's it";
          next.style.visibility = "visible";
          next.onclick = () => { next.textContent = "next"; next.onclick = () => forward(); found(q.text, made); };
        });
      }

      if (q.kind === "order") {
        const said = [];
        pieces(word => {
          const last = said.at(-1), things = said.filter(w => w === "하나").length;
          if (q.menu.includes(word)) { if (q.menu.includes(last)) return hint("How many of the first one?"); if (things > 2) return hint("Leave some for the others. How do you end it?"); }
          else if (word === "하나" && !q.menu.includes(last)) return hint("One of what? Say the thing first.");
          else if (word === "주세요" && last !== "하나") return hint(last ? "How many would you like?" : "Please give me comes last. What would you like?");
          else if (word === "주세요" && things < q.least) return hint("And what else?");
          said.push(word);
          hint("");
          $(".built").textContent = said.join(" ").replaceAll(" 하나", "\u00a0하나");
          if (word === "주세요") found(q.text, said.join(" "));
        });
      }

      if (q.kind === "explain") next.onclick = () => {
        wait();
        next.textContent = "next";
        next.onclick = () => forward();
        $(".found").innerHTML = `<p class="say">${q.text}</p><div class="choices"><button id="yes">that's what I said</button><button id="no">not quite</button></div>`;
        $("#yes").onclick = () => forward();
        $("#no").onclick = () => { miss(); found(q.again); };
      };
    }

    // The end of a round: say what comes back, or, when every question is right, what opens.
    function roundEnd() {
      const left = at.missed.length, last = part === set.steps.length, n = questions.length, nextLevel = Levels.list[level.n];
      Store.take(id, !left);
      const title = at.round || !left ? left ? `${left} still to go.` : "Every question is right." : `${n - left} of ${n} on the first try.`;
      const text = left ? `${left === 1 ? "The one you missed comes" : `The ${left} you missed come`} back now. ${last ? "Get every question right to finish." : `Get every question right, and ${Quizzes.STEPS[part]} opens.`}`
        : !last ? `Next, ${Quizzes.STEPS[part]}: ${["", "the same ideas, but now you change things", "something new, and you say why"][part]}.`
        : set.kind === "final" ? level.passed + (nextLevel ? ` Level ${nextLevel.n} is open.` : "")
        : set.kind === "unit" ? "That's all three. Everything so far holds together." : "That's all three. This lesson is yours.";
      if (!left) Store.quizLeftAt(id, null);
      app.innerHTML = `${top}<div class="stage"><p class="sound">${title}</p><p class="say">${text}</p></div>
        <nav class="bottom"><button class="back">${left ? "later" : "all quizzes"}</button><button id="next">${left ? "carry on" : last ? "done" : `next: ${Quizzes.STEPS[part]}`}</button></nav>`;
      $(".back").onclick = () => { location.hash = "#/quizzes"; };
      $("#next").onclick = () => {
        if (!left) { location.hash = last ? "#/" : `#/quiz/${Quizzes.idOf(set, part + 1)}`; return; }
        at = { round: at.round + 1, step: 0, asked: [...at.missed].sort((a, b) => a - b), missed: [] };
        save();
        show();
      };
    }
    // Left at the end of a round: say again what comes back.
    at.step < at.asked.length ? show() : roundEnd();
  }

  return { menu, info, open, locked, suggest, stateOf, tray, swap, reached };
})();
if (typeof module !== "undefined") module.exports = Quiz;
