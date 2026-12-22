// Home, the list of days, the notebook, settings and the release log. Lessons are in lesson.js.
(() => {
  const VERSION = "0.1.3";
  // GitHub's template link for a token named Bora: gists read and write only, never expires.
  const TOKEN_URL = "https://github.com/settings/personal-access-tokens/new?name=Bora&description=Keeps+your+Bora+progress+in+a+private+gist&expires_in=none&gists=write";
  const app = document.getElementById("app");
  const ready = Lessons.days.length, total = Hangul.DAYS.length;
  const $ = q => app.querySelector(q);
  const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const when = date => new Date(date + "T12:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  const close = (to = "#/") => `<a href="${to}">close</a>`;

  // The first day not finished yet; past the last one there is, there's none.
  const nextDay = () => { const f = Store.finished(); for (let d = 1; d <= ready; d++) if (!f[d]) return d; return 0; };

  function home() {
    const day = nextDay(), started = day && Store.stepIn(day) > 0;
    const main = day
      ? `<a class="start" href="#/day/${day}"><b>day ${day}</b><span>${started ? "carry on where you left off" : Lessons.days[day - 1].about}</span></a>
         ${Store.doneToday() && !started ? `<p class="note">That's today done. This one can wait until tomorrow, or not.</p>` : ""}`
      : `<div class="start"><b>week one, done</b><span>day ${ready + 1} is on its way. Any day is there to read again.</span></div>`;
    app.innerHTML = `<div class="stage home"><h1><span lang="ko">보라</span> bora <small>purple${Store.DEV ? " · dev" : ""}</small></h1><p class="note">learn to read Korean, five minutes a day</p>
      ${main}<a class="quiet" href="#/days">all ${total} days</a></div>
      <nav class="bottom quietly"><a href="#/notebook">notebook</a><a href="#/settings">settings</a></nav>`;
  }

  function days() {
    const f = Store.finished(), next = nextDay();
    const titles = { 7: "a café menu", 10: "letters underneath", 11: "more underneath", 14: "a street in Seoul" };
    app.innerHTML = `<header class="top"><span>the alphabet</span>${close()}</header>
      <ol class="days">${Hangul.DAYS.map((letters, i) => {
        const d = i + 1, open = f[d] || d === next;
        const row = `<span class="n">${d}</span><span ${letters ? 'lang="ko"' : ""}>${letters ? [...letters].join(" ") : titles[d]}</span>
          <span class="n">${f[d] ? when(f[d]) : d === next ? "next" : d > ready ? "being written" : ""}</span>`;
        return `<li class="${f[d] ? "past" : d === next ? "now" : ""}">${open ? `<a href="#/day/${d}">${row}</a>` : `<div>${row}</div>`}</li>`;
      }).join("")}</ol><p class="note">Then words, then sentences.</p>`;
  }

  // All 40 letters: the ones you've met in purple with their sound, the rest muted.
  function chart(met) {
    return Hangul.CHART.map(([name, letters]) => `<section class="entry"><h2><span>${name}</span></h2>
      <ul class="chart">${[...letters].map(l => met.has(l)
        ? `<li><span lang="ko">${l}</span><small>${Hangul.SOUNDS[l] || "silent"}</small></li>`
        : `<li class="ahead"><span lang="ko">${l}</span><small class="vh">not met yet</small></li>`).join("")}</ul></section>`).join("");
  }

  // What you've learned, newest day first: everything, or only the words. Letters are a chart of the whole alphabet.
  let showing = "all";
  function notebook() {
    const f = Store.finished(), done = Object.keys(f).map(Number).filter(d => d <= ready).sort((a, b) => b - a);
    const met = new Set(done.map(d => Hangul.DAYS[d - 1]).join(""));
    const words = done.reduce((n, d) => n + Lessons.days[d - 1].words.length, 0);
    const lead = text => `<p class="lead" role="status">${text}</p>`;
    const byDay = () => done.map(d => `<section class="entry"><h2><span>day ${d}</span><span>${when(f[d])}</span></h2>
      ${showing === "all" && Hangul.DAYS[d - 1] ? `<ul class="letters">${[...Hangul.DAYS[d - 1]].map(l => `<li><span lang="ko">${l}</span><small>${Hangul.SOUNDS[l] || "silent"}</small></li>`).join("")}</ul>` : ""}
      <ul class="words">${Lessons.days[d - 1].words.map(([w, means]) => `<li><button data-hear="${w}"><span lang="ko">${w}</span><small>${means}</small></button></li>`).join("")}</ul>
      </section>`).join("") + `<p class="note">tap a word to hear it</p>`;
    app.innerHTML = `<header class="top"><span>notebook</span>${close()}</header>
      <div class="filter" role="group" aria-label="Show">${["all", "letters", "words"].map(k => `<button data-show="${k}" aria-pressed="${k === showing}">${k}</button>`).join("")}</div>
      ${showing === "letters" ? lead(`${met.size} of 40 letters`) + chart(met)
        : !done.length ? lead("Nothing here yet. Letters and words gather here as you finish each day.")
        : lead(`${showing === "all" ? `${met.size} letters, ` : ""}${words} words and phrases`) + byDay()}`;
    app.querySelectorAll("[data-show]").forEach(b => b.onclick = () => { showing = b.dataset.show; notebook(); $(`[data-show="${showing}"]`).focus({ preventScroll: true }); });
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

  function settings(message = "") {
    const on = Store.hasToken(), last = Store.lastSync();
    app.innerHTML = `<header class="top"><span>settings</span>${close()}</header>
      <section class="entry"><h2><span>sync</span></h2>
      ${on ? `<p>Kept in your private GitHub gist. It syncs when you open Bora and after every lesson.</p>
          <p class="note">${last ? `last synced ${new Date(last).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}` : "not synced yet"}</p>
          <div class="actions"><button id="now">sync now</button><button id="off" class="quiet">disconnect</button></div>`
        : `<p>Your progress is only on this device. To keep it when you change phones, store it in a private GitHub gist.</p>
          <p><a href="${TOKEN_URL}" target="_blank" rel="noopener">Make a token</a> (the link sets it up: gists only, no expiry), copy it, and paste it here once on each device. A token you made for Fika or Fairbairn works too.</p>
          <form id="connect" action="#" method="post" autocomplete="on">
            <input class="vh" type="text" name="username" autocomplete="username" value="Bora" readonly tabindex="-1" aria-hidden="true">
            <input id="token" name="password" type="password" autocomplete="current-password" autocapitalize="off" spellcheck="false" placeholder="github_pat_…" aria-label="GitHub token">
            <div class="actions"><button type="submit">connect</button></div></form>`}
      <p class="message" role="status">${esc(message)}</p></section>
      <section class="entry"><h2><span>sound</span></h2><p>Bora speaks with your phone's own Korean voice. If you hear nothing, turn off silent mode and turn the volume up.</p>
        <div class="actions"><button id="voice">try it</button></div></section>
      <section class="entry"><h2><span>about</span></h2>
        <a class="line" href="#/releases"><span>bora ${VERSION}${Store.DEV ? " dev" : ""}</span><span>release log</span></a>
        <p class="note">Nothing you do here is counted or sent anywhere except to your own gist. The <a href="https://github.com/ivaturi/bora" target="_blank" rel="noopener">code</a> is MIT licensed.
          Typefaces: <a href="fonts/Inter-OFL.txt">Inter</a> and <a href="fonts/NotoSansKR-OFL.txt">Noto Sans KR</a>, under the SIL Open Font License.</p></section>`;
    const busy = text => { app.querySelectorAll("button").forEach(b => b.disabled = true); $(".message").textContent = text; };
    const stay = text => { if (location.hash === "#/settings") settings(text); };
    if (on) {
      $("#now").onclick = () => { busy("Syncing…"); Store.sync().then(() => stay("Synced."), e => stay(why(e) + " Everything is still on this device.")); };
      $("#off").onclick = () => { Store.disconnect(); settings("Disconnected. Your progress stays on this device."); };
    } else $("#connect").onsubmit = e => {
      e.preventDefault();
      const token = $("#token").value.trim();
      if (!token) return $("#token").focus();
      busy("Connecting…");
      Store.connect(token).then(() => stay("Connected. Your progress is now in your gist."), e => stay(why(e)));
    };
    $("#voice").onclick = () => Speech.say("보라", () => { $("#voice").textContent = "no Korean voice on this device"; });
  }

  // The release log is read straight from CHANGELOG.md, so the history is written once.
  function parseLog(md) {
    return md.split(/^## /m).slice(1).map(part => {
      const [, number, name, date] = part.match(/^(\S+) · (.+?)(?: \((\d{4}-\d\d-\d\d)\))?\s*\n/) || [];
      const news = (part.split(/^\*\*.+\*\*\s*$/m)[1] || "").split("\n").filter(l => l.startsWith("- ")).map(l => l.slice(2));
      return { number, name, date, news };
    });
  }
  function releases() {
    const head = `<header class="top"><span>release log</span>${close("#/settings")}</header>`;
    app.innerHTML = head;
    fetch(`CHANGELOG.md?v=${VERSION}`).then(r => r.ok ? r.text() : Promise.reject()).then(md =>
      head + parseLog(md).map(v => `<section class="entry"><h2><span>${esc(v.number)} · ${esc(v.name)}</span><span>${v.date ? when(v.date) : ""}</span></h2>
        <ul class="news">${v.news.map(n => `<li>${esc(n)}</li>`).join("")}</ul></section>`).join(""),
      () => head + `<p class="lead">Couldn't load it. Check that you're online and try again.</p>`
    ).then(html => { if (location.hash === "#/releases") app.innerHTML = html; });
  }

  const screens = { "": home, days, notebook, settings: () => settings(), releases };
  function route() {
    const [, name = "", arg] = location.hash.split("/"), day = Number(arg);
    scrollTo(0, 0);
    if (name === "day" && Lessons.days[day - 1] && (Store.finished()[day] || day === nextDay())) return Lesson.open(app, day);
    (screens[name] || home)();
  }
  addEventListener("hashchange", route);
  route();
  // Another device may have moved on: pull quietly, and redraw only a screen that shows progress.
  const refresh = () => Store.sync().then(() => { if (/^#?\/?(days|notebook)?$/.test(location.hash)) route(); }).catch(() => {});
  if (Store.hasToken()) refresh();
  document.addEventListener("visibilitychange", () => { if (!document.hidden && Store.hasToken()) refresh(); });
})();
