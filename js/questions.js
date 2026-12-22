// The kinds of quiz question. Each is a small experiment, and a wrong tap shows what it would have been.
const Questions = (() => {
  // Tap one. An option is a string for the right one, or [string, what a wrong tap shows].
  const pick = (ask, options, text, more) => ({ kind: "pick", ask, options, text, ...more });
  // Swap letters in a block and watch it change, until it says the target: a block, or a sound that several blocks share.
  const lab = (ask, from, target, tray, text) => ({ kind: "lab", ask, from, target, tray, text });
  // Swap letters freely; after `least` different blocks, `then` asks what you noticed.
  const explore = (ask, from, tray, least, then, options, text) => ({ kind: "explore", ask, from, tray, least, then, options, text });
  // Write it from letters.
  const build = (ask, ko, extra, hint, text) => ({ kind: "build", ask, ko, extra, hint, text });
  // Say it in your own words, then compare; `again` is another way in when it wasn't quite that.
  const explain = (ask, text, again, show) => ({ kind: "explain", ask, text, again, show });
  // Make up a word. `ends` lets letters go underneath, from lesson 10.
  const free = (ask, tray, least, text, ends = false) => ({ kind: "free", ask, tray, least, text, ends });
  // Ask for what you like from a menu, at least `least` things.
  const order = (ask, menu, least, text) => ({ kind: "order", ask, menu, least, text });
  const big = { size: "big" }, grid = { size: "grid" }, show = ko => ({ show: ko });
  return { pick, lab, explore, build, explain, free, order, big, grid, show };
})();
if (typeof module !== "undefined") module.exports = Questions;
