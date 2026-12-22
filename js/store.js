// Progress: this browser always, plus a private GitHub gist when a token is set (as in Fika and Fairbairn).
// Stored shape: { finished: { "1": "YYYY-MM-DD" }, beaten: { "lesson-1.2": "YYYY-MM-DD" }, taken, perfect }, the date each lesson was first finished
// each quiz was first beaten, first taken to the end, and first had every question right.
// Since 0.6 beating a quiz takes every question, so the last two of those come together; before, three in four was enough. The notebook follows from it. Where you left off, in a lesson or a quiz, stays on this device only.
// Before 0.5 there were seven quizzes, beaten under "1" to "7". Those dates are kept, but no longer count for anything.
// The dev site (/dev/) keeps its own record, its own token and its own gist file, so trying things never touches the real one.
const Store = (() => {
  const DEV = /\/dev\//.test(location.pathname);
  const NS = DEV ? "bora.dev." : "bora.";
  const KEY = NS + "progress.v1", PLACE = NS + "place.v1", QUIZ = NS + "quiz.v2", TOKEN = NS + "gist.token", GIST = NS + "gist.id", SYNCED = NS + "synced";
  const FILE = DEV ? "bora-dev-progress.json" : "bora-progress.json";

  const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch (e) { return fallback; } };
  const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} };
  const KINDS = ["finished", "beaten", "taken", "perfect"];
  const normal = p => Object.fromEntries(KINDS.map(kind => [kind, { ...(p && p[kind]) }]));
  const load = () => normal(read(KEY, null));
  const today = () => new Date().toLocaleDateString("sv-SE");  // YYYY-MM-DD, local

  // Both devices' lessons and quizzes, each with its earliest date, so neither can wipe the other.
  function merge(a, b) {
    const all = normal(a);
    for (const [kind, dates] of Object.entries(normal(b)))
      for (const [n, date] of Object.entries(dates)) if (!all[kind][n] || date < all[kind][n]) all[kind][n] = date;
    return all;
  }
  const text = p => JSON.stringify(KINDS.map(kind => Object.entries(p[kind]).sort((x, y) => x[0] < y[0] ? -1 : 1)));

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

  // One sync at a time, so two can't each create a gist.
  let last = Promise.resolve();
  const sync = () => last = last.catch(() => {}).then(() => token() ? pullMergePush() : undefined);

  return {
    DEV, merge, sync,
    hasToken: () => !!token(),
    lastSync: () => localStorage.getItem(SYNCED),
    finished: () => load().finished,
    // The place was first saved when lessons were called days, so it keeps that name.
    stepIn(n) { const p = read(PLACE, {}); return p.day === n ? p.step : 0; },
    leftAt(n, step) { write(PLACE, { day: n, step }); },
    finish(n) {
      write(KEY, merge(load(), { finished: { [n]: today() } }));
      write(PLACE, {});
      sync().catch(() => {});
    },
    beaten: () => load().beaten,
    // Where each quiz was left: the questions being asked in this round, how far along, and which were missed. Null forgets it.
    quizPlace: id => read(QUIZ, {})[id],
    quizLeftAt(id, place) { write(QUIZ, { ...read(QUIZ, {}), [id]: place || undefined }); },
    taken: () => load().taken,
    perfect: () => load().perfect,
    // Every question asked once; `held` when none is left to come back, which opens the next quiz.
    take(id, held) {
      const now = { [id]: today() };
      write(KEY, merge(load(), held ? { taken: now, beaten: now, perfect: now } : { taken: now }));
      sync().catch(() => {});
    },
    async connect(value) {
      localStorage.setItem(TOKEN, value.trim());
      localStorage.removeItem(GIST);
      try { await sync(); }
      catch (e) { localStorage.removeItem(TOKEN); throw e; }
    },
    disconnect() { [TOKEN, GIST, SYNCED].forEach(k => localStorage.removeItem(k)); }
  };
})();
