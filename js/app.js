// Home, the list of lessons, the notebook, settings, sync and versions. Lessons are in lesson.js, quizzes in quiz.js.
(() => {
  const VERSION = "0.10.0";
  // GitHub's template link for a token named Bora: gists read and write only, never expires.
  const TOKEN_URL = "https://github.com/settings/personal-access-tokens/new?name=Bora&description=Keeps+your+Bora+progress+in+a+private+gist&expires_in=none&gists=write";
  const app = document.getElementById("app");
  const total = Lessons.list.length;
  const $ = q => app.querySelector(q);
  const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const when = date => new Date(date + "T12:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  const close = (to = "#/") => `<a href="${to}">close</a>`;

  const SUN = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M19.2 12.0L21.6 12.0M17.1 17.1L18.8 18.8M12.0 19.2L12.0 21.6M6.9 17.1L5.2 18.8M4.8 12.0L2.4 12.0M6.9 6.9L5.2 5.2M12.0 4.8L12.0 2.4M17.1 6.9L18.8 5.2"/></svg>`;
  function home() {
    const n = Levels.upNext(), level = Levels.current(), next = Levels.list[level.n], started = n && Store.stepIn(n) > 0;
    const where = `<small>level ${level.n} · ${level.name}</small>`;
    const main = n
      ? `<a class="start" href="#/lesson/${n}">${where}<b>lesson ${n}</b><span>${started ? "carry on where you left off" : Lessons.list[n - 1].about}</span></a>`
      : `<a class="start" href="#/quizzes">${where}<b>${level.read[0]}</b><span>${level.read[1]}${next ? ` The final tests open level ${next.n}.` : ""}</span></a>`;
    const quiz = Quiz.suggest(), name = quiz && (quiz.set.kind === "lesson" ? `quiz on lesson ${quiz.set.n}` : quiz.set.name);
    app.innerHTML = `<header class="top"><button id="mode" role="switch" aria-checked="${BoraTheme.dark()}" aria-label="dark mode">${SUN}</button></header>
      <div class="stage home"><h1><span lang="ko">보라</span> bora <small>purple${Store.DEV ? " · dev" : ""}</small></h1><p class="note">learn to read Korean, five minutes at a time</p>
      ${main}${quiz ? `<a class="quiet" href="#/quiz/${quiz.id}">${name}: ${Quizzes.STEPS[quiz.step - 1]}</a>` : ""}<a class="quiet" href="#/lessons">all ${total} lessons</a></div>
      <nav class="bottom quietly"><span><a href="#/notebook">notebook</a><a href="#/quizzes">quiz</a></span><a href="#/settings">settings</a></nav>`;
    $("#mode").onclick = BoraTheme.toggle;
  }

  function lessons() {
    const f = Store.finished(), next = Levels.upNext();
    const row = n => {
      const letters = Hangul.TAUGHT[n - 1], open = f[n] || n === next;
      const text = `<span class="n">${n}</span><span ${letters ? 'lang="ko"' : ""}>${letters ? [...letters].join(" ") : Lessons.list[n - 1].title}</span>
          <span class="n">${f[n] ? when(f[n]) : n === next ? "next" : ""}</span>`;
      return `<li class="${f[n] ? "past" : n === next ? "now" : ""}">${open ? `<a href="#/lesson/${n}">${text}</a>` : `<div>${text}</div>`}</li>`;
    };
    app.innerHTML = `<header class="top"><span>lessons</span>${close()}</header>
      ${Levels.list.map(level => Levels.section("lessons", level, `${level.lessons.filter(n => f[n]).length} of ${level.lessons.length}`,
        `<ol class="lessons">${level.lessons.map(row).join("")}</ol>`)).join("")}<p class="note">Then more words, and reading them with ease.</p>`;
  }

  // All 40 letters: the ones you've met in purple with their sound, the rest muted.
  function chart(met) {
    return Hangul.CHART.map(([name, letters]) => `<section class="entry"><h2><span>${name}</span></h2>
      <ul class="chart">${[...letters].map(l => met.has(l)
        ? `<li><span lang="ko">${l}</span><small>${Hangul.SOUNDS[l] || "silent"}</small></li>`
        : `<li class="ahead"><span lang="ko">${l}</span><small class="vh">not met yet</small></li>`).join("")}</ul></section>`).join("");
  }

  // What you've learned in one level, newest first: all of it by lesson, or a plain list of the words. Letters are a chart
  // of the whole alphabet. As in Fika, the filter row stays at the bottom, in reach of the thumb, and starts on all.
  // It also has the level, starting with the newest one you've learned something in. Locked levels are listed but can't be
  // picked, and so is the level after the last one, which isn't written yet.
  let showing = "all", shelf = 0;
  const teachesLetters = level => level.lessons.some(n => Hangul.TAUGHT[n - 1]);
  function notebook() {
    const f = Store.finished(), done = Object.keys(f).map(Number).filter(n => n <= total).sort((a, b) => b - a);
    const met = new Set(done.map(n => Hangul.TAUGHT[n - 1]).join(""));
    const levels = Levels.list.filter(Levels.isOpen), level = levels.find(l => l.n === shelf) || levels.findLast(l => l.lessons.some(n => f[n])) || levels[0];
    const learned = done.filter(n => level.lessons.includes(n));
    const words = n => Lessons.list[n - 1].words, count = lessons => { const n = lessons.flatMap(words).length; return `${n} ${n === 1 ? "word" : "words"}`; };
    const lead = text => `<p class="lead" role="status">${text}</p>`;
    const listed = words => `<ul class="words">${words.map(([w, means]) => `<li><button data-hear="${w}"><span lang="ko">${w}</span><small>${means}</small></button></li>`).join("")}</ul>`;
    // One line per lesson, as on the lesson list, with its words folded underneath. Only the newest starts open.
    const lesson = n => {
      const letters = Hangul.TAUGHT[n - 1];
      return `<details class="gathered" ${Levels.fold(`lesson${n}`, n === learned[0])}><summary><span class="n">${n}</span>
        ${letters ? `<span class="new" lang="ko">${[...letters].join(" ")}</span>` : `<span>${Lessons.list[n - 1].title}</span>`}<span class="n">${count([n])}</span></summary>${listed(words(n))}</details>`;
    };
    app.innerHTML = `<header class="top"><span>notebook</span>${close()}</header>
      ${showing === "letters" ? lead(`${met.size} of 40 letters`) + chart(met)
        : !learned.length ? lead("Nothing here yet. Letters and words gather here as you finish each lesson.")
        : `<section class="level">${Levels.heading(level, count(learned))}${showing === "all" ? learned.map(lesson).join("") : listed(learned.flatMap(words))}</section><p class="note">tap a word to hear it</p>`}
      <nav class="filter" aria-label="Show in the notebook">
        <label><span class="vh">Level</span><select id="shelf">${[...Levels.list.map(l => l.n), Levels.list.length + 1].map(n => `<option value="${n}" ${n === level.n ? "selected" : ""} ${levels.some(l => l.n === n) ? "" : "disabled"}>level ${n}</option>`).join("")}</select></label>
        <div>${["all", "letters", "words"].map(k => `<button data-show="${k}" aria-pressed="${k === showing}"><span>${k}</span></button>`).join("")}</div></nav>`;
    const change = focus => { notebook(); scrollTo(0, 0); $(focus).focus({ preventScroll: true }); };
    app.querySelectorAll("[data-show]").forEach(b => b.onclick = () => {
      showing = b.dataset.show;
      // The letters belong to the level that teaches them, so asking for them goes there.
      if (showing === "letters" && !teachesLetters(level)) shelf = levels.find(teachesLetters).n;
      change(`[data-show="${showing}"]`);
    });
    $("#shelf").onchange = e => {
      shelf = Number(e.target.value);
      if (showing === "letters" && !teachesLetters(levels.find(l => l.n === shelf))) showing = "all";
      change("#shelf");
    };
    app.querySelectorAll("[data-hear]").forEach(b => b.onclick = () =>
      Speech.say(b.dataset.hear, () => { app.querySelector(".note").textContent = "no Korean voice on this device"; }));
  }

  // What went wrong, in plain words.
  function why(e) {
    if (e.status === 401) return "GitHub didn't accept that token. Check that you copied all of it, and that it hasn't expired.";
    if (e.status === 403 || e.status === 404) return `The token works, but it can't ${e.method === "GET" ? "read" : "write"} your gist. Make a new one with the link: it sets Gists to read and write.`;
    if (e.status === 0) return "Couldn't reach GitHub. Check that you're online and try again.";
    return `That didn't work (${e.message}).`;
  }

  // Settings, laid out as in every app: theme, sync and launchpad; what only Bora has; version and sources. The look is /settings.css, on the launchpad's site.
  const row = (to, text, note = "") => `<a class="s-row" href="${to}"><span>${text}</span><span class="s-note">${note} &nbsp;→</span></a>`;
  // Theme: the launchpad's, or one of Bora's own (js/theme.js). Hidden where the themes can't be loaded.
  const THEME_NOTES = { autumn: "maple in light, bonfire in dark", ocean: "shore in light, deep in dark", slate: "pebble in light, blackboard in dark", simple: "plain paper, in light or dark" };
  const FACE_NOTES = { lora: "a soft serif", space: "a crisp sans" };
  function themeRows() {
    if (!BoraTheme.available) return "";
    const choice = (id, name, note) => `<button class="s-row s-${id}" role="radio" aria-checked="${(id || null) === BoraTheme.own()}" data-theme-pick="${id}"><span><b>${name}</b> <em>in use</em><small>${note}</small></span>${id ? `<i aria-hidden="true"></i>` : ""}</button>`;
    const face = (id, name, note) => `<button class="s-row s-${id}" role="radio" aria-checked="${(id || null) === BoraTheme.ownFont()}" data-font-pick="${id}"><span><b>${name}</b> <em>in use</em><small>${note}</small></span></button>`;
    return `<p class="s-label">theme</p>
      <div role="radiogroup" aria-label="theme">${choice("", "same as launchpad", "follows the theme you pick there")}${BoraTheme.THEMES.map(x => choice(x, x, THEME_NOTES[x])).join("")}</div>
      <p class="s-label">typeface</p>
      <div role="radiogroup" aria-label="typeface">${face("", "same as launchpad", "follows the typeface you pick there")}${BoraTheme.FONTS.map(x => face(x, x, FACE_NOTES[x])).join("")}</div>`;
  }
  function settings() {
    app.innerHTML = `<div class="settings"><header class="top"><span>settings</span>${close()}</header>
      ${themeRows()}
      <div class="s-group">${row("#/sync", "github sync", Store.hasToken() ? "connected" : "not connected")}${row("/", "launchpad", "your other apps")}</div>
      <p class="s-label">sound</p>
      <button class="s-row" id="voice"><span>korean voice<small id="voice-note">no sound? turn off silent mode and turn the volume up</small></span><span class="s-note">try it</span></button>
      <div class="s-group">${row("#/versions", `bora ${VERSION}${Store.DEV ? " dev" : ""}`, "release notes")}${row("#/sources", "sources")}</div></div>`;
    app.querySelectorAll("[data-theme-pick], [data-font-pick]").forEach(b => b.onclick = () => {
      const y = scrollY, kind = "themePick" in b.dataset ? "theme" : "font", id = b.dataset[kind + "Pick"];
      if (kind === "theme") BoraTheme.pick(id || null); else BoraTheme.pickFont(id || null);
      settings();
      scrollTo(0, y);
      $(`[data-${kind}-pick="${id}"]`).focus({ preventScroll: true });
    });
    $("#voice").onclick = () => Speech.say("보라", () => { $("#voice-note").textContent = "there's no korean voice on this device"; });
  }
  function sources() {
    app.innerHTML = `<div class="settings"><header class="top"><span>sources</span>${close("#/settings")}</header>
      <p class="s-print">Lessons and quizzes are written for Bora. The <a href="https://github.com/ivaturi/bora" target="_blank" rel="noopener">code</a> is MIT licensed.</p>
      <p class="s-print">Bora speaks with your phone's own Korean voice.</p>
      <p class="s-print">The typefaces are <a href="/fonts/Lora-OFL.txt">Lora</a>, <a href="/fonts/SpaceGrotesk-OFL.txt">Space Grotesk</a>, <a href="fonts/Inter-OFL.txt">Inter</a> and <a href="fonts/NotoSansKR-OFL.txt">Noto Sans KR</a> (SIL Open Font License).</p>
      <p class="s-print">Nothing you do here is counted, or sent anywhere except to your own gist.</p></div>`;
  }

  function syncScreen(message = "") {
    const on = Store.hasToken(), last = Store.lastSync();
    app.innerHTML = `<header class="top"><span>sync</span>${close("#/settings")}</header>
      <form id="connect" class="page" action="#" method="post" autocomplete="on">
        <h2 class="title">${on ? "Synced with your gist" : "Save in a private gist"}</h2>
        <div class="body">${on ? `<p>Your lessons, quizzes and notebook are saved in a private gist on your GitHub account. Bora syncs when you open it, and after every lesson or quiz you finish.</p>
            <p>${last ? `Last synced ${new Date(last).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}.` : "Not synced yet."}</p>`
          : `<p>Your progress is only on this device. To keep it when you change phones, connect a GitHub token here, once on each device. One you made for Fika or Fairbairn works too.</p>
            <p><a href="${TOKEN_URL}" target="_blank" rel="noopener">Create a token on GitHub</a></p>
            <input class="vh" type="text" name="username" autocomplete="username" value="Bora" readonly tabindex="-1" aria-hidden="true">
            <input id="token" name="password" type="password" autocomplete="current-password" autocapitalize="off" spellcheck="false" placeholder="github_pat_…" aria-label="GitHub token">`}
          <p class="message" role="status">${esc(message)}</p></div>
        <nav class="bottom">${on ? `<button type="button" id="off" class="back">disconnect</button><button type="button" id="now">sync now</button>` : `<span></span><button type="submit">save &nbsp;→</button>`}</nav></form>`;
    const busy = text => { app.querySelectorAll(".bottom button").forEach(b => b.disabled = true); $(".message").textContent = text; };
    const stay = text => { if (location.hash === "#/sync") syncScreen(text); };
    $("#connect").onsubmit = e => {
      e.preventDefault();
      if (on) return;
      const token = $("#token").value.trim();
      if (!token) return $("#token").focus();
      busy("Connecting…");
      const connect = () => Store.connect(token).then(() => stay("Done. Your progress is now in your gist."));
      // connect.js comes from the launchpad's site. Without it (running locally, or on dev), the two are added together.
      const check = typeof Connect === "undefined" || Store.DEV ? Promise.resolve() : Connect.check("bora", token);
      check.then(plan => plan ? location.hash === "#/sync" && keepScreen(plan, connect, stay) : connect()).catch(e => stay(why(e)));
    };
    if (!on) return;
    $("#now").onclick = () => { busy("Syncing…"); Store.sync().then(() => stay("Synced."), e => stay(why(e) + " Everything is still on this device.")); };
    $("#off").onclick = () => { Store.disconnect(); syncScreen("Disconnected. Everything is still on this device."); };
  }

  // This device has something the gist doesn't: one of them stays.
  function keepScreen(plan, connect, stay) {
    const row = (which, text, note) => `<li><button type="button" data-keep="${which}"><span>${text}<small>${note}</small></span><span class="right-note">→</span></button></li>`;
    app.innerHTML = `<header class="top"><span>sync</span>${close("#/settings")}</header><div class="page"><h2 class="title">There's progress on this device</h2>
        <div class="body"><p>Some of it isn't in your gist. Which do you want to keep?</p></div>
        <ul class="rows keep">${row("here", "keep what's here", "replaces what's saved in your gist")}${row("saved", "keep what's saved", "replaces what's on this device")}</ul>
        <p class="message" role="status"></p></div>`;
    app.querySelectorAll("[data-keep]").forEach(b => b.onclick = () => {
      app.querySelectorAll("[data-keep]").forEach(b => b.disabled = true);
      $(".message").textContent = "Connecting…";
      plan.keep(b.dataset.keep).then(connect).catch(e => stay(why(e)));
    });
  }

  // The versions are read straight from CHANGELOG.md, so the history is written once.
  function parseLog(md) {
    return md.split(/^## /m).slice(1).map(part => {
      const [, number, name, date] = part.match(/^(\S+) · (.+?)(?: \((\d{4}-\d\d-\d\d)\))?\s*\n/) || [];
      const news = (part.split(/^\*\*.+\*\*\s*$/m)[1] || "").split("\n").filter(l => l.startsWith("- ")).map(l => l.slice(2));
      return { number, name, date, news };
    });
  }
  function versions() {
    const head = `<header class="top"><span>versions</span>${close("#/settings")}</header>`;
    app.innerHTML = head;
    fetch(`CHANGELOG.md?v=${VERSION}`).then(r => r.ok ? r.text() : Promise.reject()).then(md =>
      head + `<div class="versions">${parseLog(md).map(v => `<section class="version"><h2><span class="v-number">${esc(v.number)}</span><span>${esc(v.name)}</span><span class="v-date">${v.date ? when(v.date) : ""}</span></h2>
        <ul>${v.news.map(n => `<li>${esc(n)}</li>`).join("")}</ul></section>`).join("")}</div>`,
      () => head + `<p class="lead">Couldn't load it. Check that you're online and try again.</p>`
    ).then(html => { if (location.hash === "#/versions") app.innerHTML = html; });
  }

  const screens = { "": home, lessons, notebook, quizzes: () => Quiz.menu(app), "quiz-info": () => Quiz.info(app), settings, sync: () => syncScreen(), versions, sources };
  function route() {
    const [, name = "", arg] = location.hash.split("/"), n = Number(arg);
    scrollTo(0, 0);
    if (name === "lesson" && Lessons.list[n - 1] && (Store.finished()[n] || n === Levels.upNext())) return Lesson.open(app, n);
    const quiz = name === "quiz" && Quizzes.get(arg);
    if (quiz && (Store.beaten()[quiz.id] || !Quiz.locked(quiz))) return Quiz.open(app, quiz);
    if (name === "quiz") return location.replace("#/quizzes");
    (screens[name] || home)();
  }
  addEventListener("hashchange", () => { showing = "all"; shelf = 0; route(); });
  app.addEventListener("click", Levels.remember);
  route();
  // Another device may have moved on: pull quietly, and redraw only a screen that shows progress.
  const refresh = () => Store.sync().then(() => { if (/^#?\/?(lessons|notebook|quizzes)?$/.test(location.hash)) route(); }).catch(() => {});
  if (Store.hasToken()) refresh();
  document.addEventListener("visibilitychange", () => { if (!document.hidden && Store.hasToken()) refresh(); });
})();
