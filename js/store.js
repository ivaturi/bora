// Progress: this browser always, plus your private repository "learning" when a token for it is set (/learning.js, on the launchpad's site), or, on a device
// that hasn't been moved there yet, a private GitHub gist.
// Stored shape: { finished: { "1": "YYYY-MM-DD" }, beaten: { "lesson-1.2": "YYYY-MM-DD" }, taken, perfect, changedAt }, the date each lesson was first finished
// and each quiz first beaten, first taken to the end, and first had every question right (since 0.5.1). Since 0.7 beating a quiz takes every question, so the
// last two of those come together; before, three in four was enough. The notebook follows from it. changedAt is when you last finished a lesson or a quiz, an ISO time (since 0.5.5); the launchpad shows it. Where you left off, in a lesson or a quiz, stays on this device only.
// Before 0.5 there were seven quizzes, beaten under "1" to "7". Those dates are kept, but no longer count for anything.
// The dev site (/dev/) keeps its own record, its own token and its own files, so trying things never touches the real one.
const Store = (() => {
  const DEV = /\/dev\//.test(location.pathname);
  const NS = DEV ? "bora.dev." : "bora.";
  const KEY = NS + "progress.v1", PLACE = NS + "place.v1", QUIZ = NS + "quiz.v1", TOKEN = NS + "gist.token", GIST = NS + "gist.id", SYNCED = NS + "synced";
  const FILE = DEV ? "bora-dev-progress.json" : "bora-progress.json";

  const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch (e) { return fallback; } };
  const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} };
  const KINDS = ["finished", "beaten", "taken", "perfect"];
  const normal = p => ({ ...Object.fromEntries(KINDS.map(kind => [kind, { ...(p && p[kind]) }])), changedAt: (p && p.changedAt) || "" });
  const load = () => normal(read(KEY, null));
  const now = () => new Date().toISOString();
  const today = () => new Date().toLocaleDateString("sv-SE");  // YYYY-MM-DD, local

  // Both devices' lessons and quizzes, each with its earliest date, so neither can wipe the other. The latest changedAt counts.
  function merge(a, b) {
    const all = normal(a), more = normal(b);
    if (more.changedAt > all.changedAt) all.changedAt = more.changedAt;
    for (const kind of KINDS)
      for (const [n, date] of Object.entries(more[kind])) if (!all[kind][n] || date < all[kind][n]) all[kind][n] = date;
    return all;
  }
  const text = p => JSON.stringify(KINDS.map(kind => Object.entries(p[kind]).sort((x, y) => x[0] < y[0] ? -1 : 1)).concat(p.changedAt));

  // ---- Gist ----
  const token = () => localStorage.getItem(TOKEN);
  async function gh(path, method = "GET", body) {
    const fail = (status, message) => Object.assign(new Error(message), { status, method });
    let res;
    try {
      res = await fetch("https://api.github.com" + path, { method, cache: "no-store", body: body && JSON.stringify(body),
        headers: { Authorization: "Bearer " + token(), Accept: "application/vnd.github+json" } });
    } catch (e) { throw fail(0, "offline"); }
    if (!res.ok) throw fail(res.status, "GitHub " + res.status);
    return res.json();
  }
  const files = p => ({ [FILE]: { content: JSON.stringify(p, null, 2) } });

  async function findGist() {
    for (let page = 1; page <= 10; page++) {
      const list = await gh(`/gists?per_page=100&page=${page}`);
      const hit = list.find(g => g.files[FILE]);
      if (hit) return hit.id;
      if (list.length < 100) return null;
    }
    return null;
  }

  async function pullMergePush() {
    let id = localStorage.getItem(GIST) || await findGist();
    if (!id) id = (await gh("/gists", "POST", { description: DEV ? "Bora dev progress" : "Bora progress", public: false, files: files(load()) })).id;
    let gist;
    try { gist = await gh("/gists/" + id); }
    catch (e) { if (e.status === 404) localStorage.removeItem(GIST); throw e; }  // deleted: look again next time
    localStorage.setItem(GIST, id);
    const file = gist.files[FILE];
    const remote = normal(file ? JSON.parse(file.content || "{}") : null);
    const merged = merge(load(), remote);  // read again here: a lesson may have been finished while waiting
    write(KEY, merged);
    if (!file || text(merged) !== text(remote)) await gh("/gists/" + id, "PATCH", { files: files(merged) });
    localStorage.setItem(SYNCED, new Date().toISOString());
  }

  // ---- The learning repository ----
  // Without /learning.js (it couldn't be loaded, or this runs locally) everything stays on this device, and is saved another time.
  const alone = () => {
    const has = name => !!localStorage.getItem(NS + name), offline = async () => { throw Object.assign(new Error("offline"), { status: 0 }); };
    return { sync: async () => {}, later() {}, connect: offline, syncNow: offline, url: () => "https://github.com", newRepoUrl: "https://github.com/new", tokenUrl: "https://github.com/settings/personal-access-tokens",
      savesTo: () => has("repo.token") ? "repo" : has("gist.token") ? "gist" : "", canReuse: () => false, lastSync: () => localStorage.getItem(SYNCED), foundOld: () => true,
      disconnect() { ["repo.token", "repo.name", "repo.moved", "gist.token", "gist.id", "synced"].forEach(name => localStorage.removeItem(NS + name)); } };
  };
  const repo = (typeof Learning === "undefined" ? alone : Learning)({
    app: "bora", name: "Bora", ns: NS, folder: DEV ? "languages/korean/dev/" : "languages/korean/", key: KEY, places: [PLACE, QUIZ], gistFile: FILE,
    load, save: p => write(KEY, p), merge, text, syncGist: pullMergePush,
    notebook: p => Object.keys(p.finished).map(Number).filter(n => Lessons.list[n - 1]).sort((a, b) => b - a).map(n => {
      const letters = [...Hangul.TAUGHT[n - 1] || ""].join(" "), { title, about, words } = Lessons.list[n - 1];
      return `## ${n}. ${letters || title || about}\n\n*${p.finished[n]}*\n\n${words.map(([word, means]) => `- **${word}**: ${means}`).join("\n")}`;
    })
  }), sync = repo.sync;

  return {
    DEV, merge,
    hasToken: () => !!repo.savesTo(),
    finished: () => load().finished,
    // The place was first saved when lessons were called days, so it keeps that name.
    stepIn(n) { const p = read(PLACE, {}); return p.day === n ? p.step : 0; },
    leftAt(n, step) { write(PLACE, { day: n, step }); },
    finish(n) {
      write(KEY, merge(load(), { finished: { [n]: today() }, changedAt: now() }));
      write(PLACE, {});
      sync().catch(() => {});
    },
    beaten: () => load().beaten,
    // Where each quiz was left: the questions being asked in this round, how far along, and which were missed. Null forgets it.
    // The same key as before 0.7, when it held one quiz, because the launchpad's connect.js clears it by that name.
    quizPlace: id => read(QUIZ, {})[id],
    quizLeftAt(id, place) { write(QUIZ, { ...read(QUIZ, {}), [id]: place || undefined }); },
    taken: () => load().taken,
    perfect: () => load().perfect,
    // Every question asked once; `held` when none is left to come back, which opens the next quiz.
    take(id, held) {
      const day = { [id]: today() };
      write(KEY, merge(load(), { taken: day, beaten: held ? day : {}, perfect: held ? day : {}, changedAt: now() }));
      sync().catch(() => {});
    },
    ...repo
  };
})();
