// Plays one quiz, and lists them. Every wrong tap answers with what it would have been, so guessing is a way to learn.
const Quiz = (() => {
  const MENU = ["커피", "우유", "빵", "라면"];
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

  // Each quiz opens when its lessons are done and the one before it is beaten. The dev copy doesn't wait for lessons.
  function locked(n) {
    const { after } = Quizzes.list[n - 1], done = Store.finished();
    if (!Store.DEV && Lessons.list.slice(0, after).some((_, i) => !done[i + 1])) return `after lesson ${after}`;
    return n > 1 && !Store.beaten()[n - 1] ? `beat ${Levels.quizName(n - 1)} first` : "";
  }

  // A level's quizzes under the lessons they cover: "lessons 1 to 7", "lessons 8 to 14", "everything".
  function groups(level) {
    const found = [];
    let from = level.lessons[0], covered = 0;
    for (const n of level.quizzes) {
      const { after, final } = Quizzes.list[n - 1];
      if (final) { found.push({ title: "everything", quizzes: [n] }); continue; }
      if (after !== covered) {
        if (covered) from = covered + 1;
        found.push({ title: from === after ? `lesson ${from}` : `lessons ${from} to ${after}`, quizzes: [] });
        covered = after;
      }
      found.at(-1).quizzes.push(n);
    }
    return found;
  }

  function menu(app, when) {
    const beaten = Store.beaten();
    const row = (n, level) => {
      const { about, final } = Quizzes.list[n - 1], wait = locked(n);
      const text = `<span class="n">${final ? "" : level.quizzes.indexOf(n) + 1}</span><span>${final ? "final exam" : about}</span><span class="n">${beaten[n] ? when(beaten[n]) : wait || (Store.quizPlace(n).step ? "carry on" : "open")}</span>`;
      return `<li class="${beaten[n] ? "past" : wait ? "" : "now"}">${wait ? `<div>${text}</div>` : `<a href="#/quiz/${n}">${text}</a>`}</li>`;
    };
    app.innerHTML = `<header class="top"><span>quiz</span><a href="#/">close</a></header>
      ${Levels.list.filter(level => level.quizzes.length).map(level => Levels.section("quiz", level, `${level.quizzes.filter(n => beaten[n]).length} of ${level.quizzes.length}`,
        groups(level).map(({ title, quizzes }) => `<section class="entry"><h3><span>${title}</span></h3><ol class="lessons">${quizzes.map(n => row(n, level)).join("")}</ol></section>`).join(""))).join("")}
      <p class="note">Get 8 of 10 right on the first try to open the next one. The final exam has a question from every lesson, and opens the next level.</p>`;
  }

  function open(app, n) {
    const { questions } = Quizzes.list[n - 1], level = Levels.ofQuiz(n), title = `level ${level.n} · ${Levels.quizName(n)}`;
    const $ = q => app.querySelector(q);
    let { step, missed } = Store.quizPlace(n);
    const miss = () => { if (!missed.includes(step)) missed.push(step); save(); };
    const save = () => Store.quizLeftAt(n, step, missed);
    const go = to => { step = to; save(); step < questions.length ? show() : result(); };
    const listen = () => app.querySelectorAll("[data-hear]").forEach(b => b.onclick = () => Speech.say(b.dataset.hear, () => { b.textContent = "no Korean voice on this device"; }));
    const top = `<header class="top"><a href="#/quizzes">bora</a><span>${title}</span></header>`;
    const trayOf = (pieces, cls = "") => `<div class="tray ${cls}">${pieces.map(p => `<button data-piece="${p}" lang="ko">${p}</button>`).join("")}</div>`;

    function body(q) {
      const word = q.show ? `<div class="word shown${wrote(q.show)}" lang="ko">${q.show}</div>` : "";
      switch (q.kind) {
        case "pick": return word + `<div class="word shown reveal" lang="ko"></div>
          <div class="choices ${q.size || ""}">${shuffle(q.options.map(o => [].concat(o))).map(([o, note]) => `<button data-note="${note || ""}" ${isKorean(o) ? 'lang="ko"' : ""}>${o}</button>`).join("")}</div>
          <div class="found" aria-live="polite"></div>`;
        case "lab": return `<div class="glyph" lang="ko">${q.from}</div><p class="sound live" aria-live="polite">${Hangul.sound(q.from)}</p><div class="found">${trayOf([...q.tray])}</div>`;
        case "explain": return word + `<div class="found" aria-live="polite"></div>`;
        case "order": return `<div class="word built phrase" lang="ko" aria-live="polite"></div><div class="found"><p class="say hint" aria-live="polite"></p>${trayOf([...MENU, "하나", "주세요"], "words-tray")}</div>`;
        default: return `<div class="word built" lang="ko" aria-live="polite"></div><p class="sound live"></p>
          <div class="found"><p class="say hint" aria-live="polite"></p>${trayOf(q.kind === "build" ? tray(q) : [...q.tray], q.kind === "free" ? "many" : "")}</div>`;
      }
    }

    function show() {
      const q = questions[step];
      app.innerHTML = `${top}<div class="ticks" role="img" aria-label="Question ${step + 1} of ${questions.length}">${questions.map((_, i) => `<i class="${i <= step ? "on" : ""}"></i>`).join("")}</div>
        <div class="stage quiz"><p class="ask">${q.ask}</p>${body(q)}</div>
        <nav class="bottom"><span></span><button id="next">${q.kind === "explain" ? "I've said it" : "next"}</button></nav>`;
      const next = $("#next");
      const wait = () => { next.style.visibility = "hidden"; };
      const found = (text, word) => { $(".found").innerHTML = `<p class="say">${text}</p>${word ? hear(word) : ""}`; listen(); next.style.visibility = "visible"; };
      const pieces = act => app.querySelectorAll("[data-piece]").forEach(b => b.onclick = () => act(b.dataset.piece));
      const hint = text => { $(".hint").textContent = text; };
      next.onclick = () => go(step + 1);
      if (q.kind !== "explain") wait();
      scrollTo(0, 0);

      if (q.kind === "pick") app.querySelectorAll("[data-note]").forEach(b => b.onclick = () => {
        if (b.dataset.note) { miss(); b.classList.add("out"); $(".found").innerHTML = `<p class="say">${b.dataset.note}</p>`; return; }
        app.querySelectorAll("[data-note]").forEach(x => { x.disabled = true; x.classList.add(x === b ? "right" : "out"); });
        if (q.reveal) $(".reveal").textContent = q.reveal;
        const word = q.reveal || q.show || b.textContent;
        found(q.text, /^[가-힣 ]+$/.test(word) ? word : "");
      });

      if (q.kind === "lab") {
        let now = q.from;
        pieces(letter => {
          now = swap(now, letter);
          $(".glyph").textContent = now;
          $(".live").textContent = Hangul.sound(now);
          if (reached(q, now)) found(q.text, now);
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
          next.onclick = () => { next.textContent = "next"; next.onclick = () => go(step + 1); found(q.text, made); };
        });
      }

      if (q.kind === "order") {
        const said = [];
        pieces(word => {
          const last = said.at(-1), things = said.filter(w => w === "하나").length;
          if (MENU.includes(word)) { if (MENU.includes(last)) return hint("How many of the first one?"); if (things > 2) return hint("Leave some for the others. How do you end it?"); }
          else if (word === "하나" && !MENU.includes(last)) return hint("One of what? Say the thing first.");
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
        next.onclick = () => go(step + 1);
        $(".found").innerHTML = `<p class="say">${q.text}</p><div class="choices"><button id="yes">that's what I said</button><button id="no">not quite</button></div>`;
        $("#yes").onclick = () => go(step + 1);
        $("#no").onclick = () => { miss(); found(q.again); };
      };
    }

    function result() {
      const right = questions.length - missed.length, need = Quizzes.needed(n), won = right >= need, last = n === level.quizzes.at(-1), next = Levels.list[level.n];
      if (won) Store.beat(n);
      Store.quizLeftAt(n, 0, []);
      const text = !won ? `It takes ${need} to ${last ? "pass" : "open the next one"}. The ones you missed told you something, so go again while it's fresh.`
        : last ? level.passed + (next ? ` Level ${next.n} is open.` : "")
        : locked(n + 1) ? `You beat it. The next one opens ${locked(n + 1)}.` : Quizzes.list[n].final ? "You beat it. Only the final exam is left." : `You beat it, and ${Levels.quizName(n + 1)} is open.`;
      const onward = won && !last && !locked(n + 1);
      app.innerHTML = `${top}<div class="stage"><p class="sound">${right} of ${questions.length} on the first try.</p><p class="say">${text}</p></div>
        <nav class="bottom"><button class="back">all quizzes</button><button id="next">${onward ? "next quiz" : won ? "done" : "try again"}</button></nav>`;
      $(".back").onclick = () => { location.hash = "#/quizzes"; };
      $("#next").onclick = () => { if (!won) { step = 0; missed = []; show(); } else location.hash = onward ? `#/quiz/${n + 1}` : "#/"; };
    }
    show();
  }

  return { menu, open, locked, groups, tray, swap, reached };
})();
if (typeof module !== "undefined") module.exports = Quiz;
