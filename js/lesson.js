// One lesson: walks through its steps, one screen each.
const Lesson = (() => {
  // Side view of a mouth, facing left. The purple tongue is the letter ㄴ.
  const ART = { mouth: `<svg class="mouth" viewBox="0 0 240 210" role="img" aria-label="Side view of a mouth. The tongue rises behind the teeth, then runs back, in the shape of ㄴ.">
    <g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M66 8 C62 26 48 40 38 54 C34 61 41 66 54 67 C56 74 50 79 45 86 C42 93 52 97 66 97"/>
      <path d="M66 118 C52 118 43 123 47 131 C51 137 57 139 54 147 C48 159 54 174 74 179 C104 186 132 186 146 204"/>
      <path d="M78 96 C82 72 106 58 140 60 C172 62 194 76 200 104 L200 204"/>
      <path d="M68 97 L71 111 L77 97 M68 118 L71 126 L76 118"/>
    </g>
    <path class="tongue" d="M92 88 L92 143 L172 143" fill="none" stroke-width="13"/></svg>` };

  // A wrong tap says which letter that was, then asks a question that leads to the right one. Never a cross.
  const NUDGE = {
    ㅏ: "Which one is tall, with its stroke to the right?", ㄴ: "Which one is your tongue?", ㅂ: "Which one is the open box, for b?",
    ㅗ: "Which one is flat, with its stroke up?", ㅁ: "Which one is a closed mouth?", ㅌ: "Which one is t, with three strokes across?",
    ㅣ: "Which one is a single tall line?", ㅅ: "Which one is a tooth?", ㄱ: "Which one is the back of your tongue, up?",
    ㅇ: "Which one makes no sound?", ㄹ: "Which one winds back and forth, for r?", ㄷ: "Which one is n with a lid?",
    ㅜ: "Which one is flat, with its stroke down?", ㅡ: "Which one is only a flat line?", ㅈ: "Which one is s with a lid?",
    ㅓ: "Which one is tall, with its stroke to the left?", ㅋ: "Which one is g with more air?", ㅍ: "Which one is p, with two posts?", ㅎ: "Which one is only breath?",
    ㅑ: "Which one is a with one more stroke?", ㅕ: "Which one is eo with one more stroke?", ㅛ: "Which one is o with one more stroke?", ㅠ: "Which one is u with one more stroke?",
    ㅐ: "Which one is a, leaning on i?", ㅔ: "Which one is eo, leaning on i?", ㅒ: "Which one is ae with one more stroke?", ㅖ: "Which one is e with one more stroke?",
    ㅊ: "Which one is j with more air?", ㄲ: "Which one is g, twice?", ㄸ: "Which one is d, twice?", ㅃ: "Which one is b, twice?", ㅆ: "Which one is s, twice?", ㅉ: "Which one is j, twice?",
    ㅘ: "Which one is o with a?", ㅝ: "Which one is u with eo?", ㅟ: "Which one is u with i?", ㅢ: "Which one is eu with i?", ㅙ: "Which one is o with ae?", ㅞ: "Which one is u with e?", ㅚ: "Which one is o with i?"
  };
  // Underneath, these two sound different, so the question is different too.
  const NUDGE_END = { ㅇ: "Which one is the circle, saying ng down here?", ㄹ: "Which one winds back and forth, and says l down here?" };

  const later = html => `<div class="later hide" aria-hidden="true">${html}</div>`;
  const hear = text => `<button class="hear" data-hear="${text}">hear it</button>`;
  const ko = (text, cls) => `<div class="${cls}${text.length > 7 ? " phrase" : text.length > 4 ? " long" : ""}" lang="ko">${text}</div>`;
  // Spelled-out sounds such as keo-pi stay on one line.
  const ask = s => `<p class="ask">${s.ask.replace(/\w+(-\w+)+/g, "<span>$&</span>")}</p>`;
  // A vowel on its own is said with the silent circle in front; a consonant can't be said alone.
  const alone = l => Hangul.isVowel(l) ? Hangul.compose("ㅇ", l) : "";
  const name = l => l === "ㅇ" ? "silent" : Hangul.SOUNDS[l];

  // The letters to choose from: those the word needs, plus a few others, all already met, in the order they were taught.
  function tray(word, lesson, at) {
    const today = Lessons.list[lesson - 1].steps.slice(0, at).filter(s => s.kind === "meet" || s.kind === "combine").map(s => s.ko);
    const known = [...Hangul.known(lesson - 1), ...today], need = new Set(Hangul.letters(word));
    const size = Math.min(8, known.length, Math.max(need.size + 2, 4));
    for (const l of [...known].reverse()) if (need.size < size) need.add(l);
    return known.filter(l => need.has(l));
  }
  // The words to choose from for a phrase, in an order that doesn't give it away.
  const wordTray = s => [...new Set([...s.ko.split(" "), ...s.others])].sort();

  const check = s => later(`<p class="sound">${Hangul.sound(s.ko)}</p><p class="say">${s.text}</p>${hear(s.ko)}`);
  const merge = (a, b, cls, s) => ask(s) + `<div class="join${cls}" lang="ko"><span class="a">${a}</span><span class="b">${b}</span><span class="ab">${s.ko}</span></div>` + check(s);

  function body(s, lesson, at) {
    switch (s.kind) {
      case "say": return (s.ends ? `<div class="ends" lang="ko">${[...s.ends].join(" ")}</div>` : "") + `<p class="sound">${s.title}</p><p class="say">${s.text}</p>`;
      case "hook": return ko(s.ko, "word") + `<p class="say">${s.text}</p>`;
      case "meet": return (s.art ? ART[s.art] : "") + ko(s.ko, "glyph new") + `<p class="sound">${name(s.ko)}</p><p class="say">${s.text}</p>`
        + (alone(s.ko) ? hear(alone(s.ko)) : "");
      case "combine": return ask(s) + `<div class="sum" lang="ko">${[...s.from].join("<i>+</i>")}<i>${s.from.length > 1 ? "=" : ""}</i><em>${s.ko}</em></div>`
        + later(`<p class="sound">${name(s.ko)}</p><p class="say">${s.text}</p>${hear(alone(s.ko))}`);
      case "join": {
        const [a, b] = Hangul.letters(s.ko);
        return merge(a, b, Hangul.FLAT.includes(b) ? " under" : "", s);
      }
      case "under": {
        const { start, vowel, end } = Hangul.split(s.ko);
        return merge(Hangul.compose(start, vowel), end, " below", s);
      }
      case "read": return ask(s) + ko(s.ko, "word") + check(s);
      case "build":
      case "phrase": return ask(s) + `<div class="word built${s.ko.length > 7 ? " phrase" : s.ko.length > 4 ? " long" : ""}" lang="ko" aria-live="polite"></div><p class="say hint" aria-live="polite"></p>
        <div class="tray${s.kind === "phrase" ? " words-tray" : ""}">${(s.kind === "phrase" ? wordTray(s) : tray(s.ko, lesson, at)).map(p => `<button data-piece="${p}" lang="ko">${p}</button>`).join("")}</div>`;
      case "find": return ask(s) + `<ul class="menu">${[s.others[0], s.right, ...s.others.slice(1)].map(w =>
        `<li><button data-word="${w}"><span lang="ko">${w}</span><small></small></button></li>`).join("")}</ul>`;
      case "menu": return ask(s) + `<ul class="menu small">${s.items.map(([w, price, means]) =>
        `<li><button data-word="${w}" data-means="${means}"><span lang="ko">${w}</span><small>${price}</small></button></li>`).join("")}</ul>`;
      case "end": return `<p class="sound">${s.title}</p><p class="say">${s.text}</p>` + (s.ko ? ko(s.ko, "word") : "");
    }
  }

  function show(app, lesson, at) {
    const steps = Lessons.list[lesson - 1].steps, s = steps[at];
    const asks = ["join", "under", "combine", "read"].includes(s.kind), waits = ["build", "phrase", "find", "menu"].includes(s.kind);
    let shown = !asks;
    Store.leftAt(lesson, at);
    app.innerHTML = `<header class="top"><a href="#/">bora</a><span>level ${Levels.ofLesson(lesson).n} · lesson ${lesson}</span></header>
      <div class="ticks" role="img" aria-label="Step ${at + 1} of ${steps.length}">${steps.map((_, i) => `<i class="${i <= at ? "on" : ""}"></i>`).join("")}</div>
      <div class="stage">${body(s, lesson, at)}</div>
      <nav class="bottom"><button class="back">back</button><button id="next">${s.kind === "end" ? "done" : asks ? "say it, then check" : "next"}</button></nav>`;
    const $ = q => app.querySelector(q), next = $("#next");
    const ready = () => { next.style.visibility = "visible"; };
    const listen = () => app.querySelectorAll("[data-hear]").forEach(b => b.onclick = () =>
      Speech.say(b.dataset.hear, () => { b.textContent = "no Korean voice on this device"; }));
    if (waits) next.style.visibility = "hidden";
    listen();
    scrollTo(0, 0);

    $(".back").onclick = () => at ? show(app, lesson, at - 1) : location.hash = "#/";
    next.onclick = () => {
      if (!shown) {
        shown = true;
        $(".later").classList.remove("hide");
        $(".later").removeAttribute("aria-hidden");
        if ($(".join")) $(".join").classList.add("done");
        next.textContent = "next";
      } else if (at < steps.length - 1) show(app, lesson, at + 1);
      else { Store.finish(lesson); location.hash = "#/"; }
    };

    if (s.kind === "build" || s.kind === "phrase") {
      const byWord = s.kind === "phrase", want = byWord ? s.ko.split(" ") : Hangul.parts(s.ko);
      const nudge = ({ place, letter }) => place === "end" && NUDGE_END[letter] || NUDGE[letter];
      let count = 0;
      app.querySelectorAll("[data-piece]").forEach(b => b.onclick = () => {
        const p = b.dataset.piece, due = want[count];
        if (p !== (byWord ? due : due.letter)) {
          $(".hint").textContent = byWord ? `That one says ${Hangul.sound(p)}. ${s.hint}` : `That one is ${name(p)}. ${nudge(due)}`;
          return;
        }
        count++;
        // A thing and how many of it stay on one line.
        $(".built").textContent = byWord ? want.slice(0, count).join(" ").replaceAll(" 하나", "\u00a0하나") : Hangul.written(s.ko, count);
        $(".hint").textContent = "";
        if (count === want.length) {
          $(".hint").textContent = s.text;
          $(".tray").innerHTML = hear(s.ko);
          listen();
          ready();
        }
      });
    }
    if (s.kind === "find") app.querySelectorAll("[data-word]").forEach(b => b.onclick = () => {
      const right = b.dataset.word === s.right;
      b.classList.add(right ? "right" : "out");
      b.querySelector("small").textContent = right ? s.means : `you'll read this in lesson ${Hangul.lessonOf(b.dataset.word)}`;
      if (right) ready();
    });
    if (s.kind === "menu") app.querySelectorAll("[data-word]").forEach(b => b.onclick = () => {
      b.classList.add("right");
      b.querySelector("small").textContent = b.dataset.means;
      if (!app.querySelector("[data-word]:not(.right)")) ready();
    });
  }

  return { open: (app, lesson) => show(app, lesson, Math.min(Store.stepIn(lesson), Lessons.list[lesson - 1].steps.length - 1)), tray, wordTray, NUDGE };
})();
if (typeof module !== "undefined") module.exports = Lesson;
