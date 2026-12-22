// The rules of the alphabet: which letters each day teaches, how they form blocks, and how they sound.
const Hangul = (() => {
  const STARTS = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";
  const VOWELS = "ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ";
  const ENDS = ["", "ㄱ", "ㄲ", "ㄳ", "ㄴ", "ㄵ", "ㄶ", "ㄷ", "ㄹ", "ㄺ", "ㄻ", "ㄼ", "ㄽ", "ㄾ", "ㄿ", "ㅀ", "ㅁ", "ㅂ", "ㅄ", "ㅅ", "ㅆ", "ㅇ", "ㅈ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"];
  const FLAT = "ㅗㅛㅜㅠㅡ";  // these vowels sit under the first letter, not beside it

  // New letters per day, for the whole alphabet course. Days 10 and 11 teach letters underneath.
  const DAYS = ["ㅏㄴㅂ", "ㅗㅁㅌ", "ㅣㅅㄱ", "ㅇㄹㄷ", "ㅜㅡㅈ", "ㅓㅋㅍㅎ", "", "ㅑㅕㅛㅠ", "ㅐㅔㅒㅖㅊ", "", "", "ㄲㄸㅃㅆㅉ", "ㅘㅝㅚㅟㅙㅞㅢ", ""];
  const ENDS_DAY_10 = "ㄴㄹㅁㅇ";

  // The whole alphabet, in the order Koreans list it.
  const CHART = [["consonants", "ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ"], ["doubled", "ㄲㄸㅃㅆㅉ"], ["vowels", "ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ"], ["combined vowels", "ㅐㅒㅔㅖㅘㅙㅚㅝㅞㅟㅢ"]];

  const SOUNDS = { ㅏ: "a", ㄴ: "n", ㅂ: "b", ㅗ: "o", ㅁ: "m", ㅌ: "t", ㅣ: "i", ㅅ: "s", ㄱ: "g", ㅇ: "", ㄹ: "r", ㄷ: "d", ㅜ: "u", ㅡ: "eu", ㅈ: "j", ㅓ: "eo", ㅋ: "k", ㅍ: "p", ㅎ: "h" };

  const isBlock = c => c >= "가" && c <= "힣";

  // 바 -> { start: "ㅂ", vowel: "ㅏ", end: "" }
  function split(block) {
    const n = block.charCodeAt(0) - 0xac00;
    return { start: STARTS[Math.floor(n / 588)], vowel: VOWELS[Math.floor(n % 588 / 28)], end: ENDS[n % 28] };
  }

  // 바나 -> "ㅂㅏㄴㅏ"; spaces are dropped
  const letters = word => [...word].filter(isBlock).map(b => Object.values(split(b)).join("")).join("");

  // The target word as far as it has been written: 바나 with 3 letters done is 바ㄴ. Blocks without an end only.
  function written(word, count) {
    let out = "", left = count;
    for (const c of word) {
      if (!left) break;
      if (!isBlock(c)) { out += c; continue; }
      out += left >= 2 ? c : split(c).start;
      left -= Math.min(left, 2);
    }
    return out;
  }

  // 시소 -> "shi-so"
  const sound = word => word.split(" ").map(w => [...w].map(b => {
    const { start, vowel } = split(b);
    return (start === "ㅅ" && vowel === "ㅣ" ? "sh" : SOUNDS[start]) + SOUNDS[vowel];
  }).join("-")).join(" ");

  // The first day on which every letter of a word has been taught.
  const dayOf = word => Math.max(...[...word].filter(isBlock).map(b => {
    const { start, vowel, end } = split(b);
    const taught = l => DAYS.findIndex(d => d.includes(l)) + 1;
    return Math.max(taught(start), taught(vowel), !end ? 0 : ENDS_DAY_10.includes(end) ? 10 : 11);
  }));

  const known = day => DAYS.slice(0, day).join("");

  return { DAYS, CHART, FLAT, SOUNDS, split, letters, written, sound, dayOf, known };
})();
if (typeof module !== "undefined") module.exports = Hangul;
