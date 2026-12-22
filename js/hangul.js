// The rules of the alphabet: which letters each lesson teaches, how they form blocks, and how they sound.
const Hangul = (() => {
  const STARTS = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";
  const VOWELS = "ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ";
  const ENDS = ["", "ㄱ", "ㄲ", "ㄳ", "ㄴ", "ㄵ", "ㄶ", "ㄷ", "ㄹ", "ㄺ", "ㄻ", "ㄼ", "ㄽ", "ㄾ", "ㄿ", "ㅀ", "ㅁ", "ㅂ", "ㅄ", "ㅅ", "ㅆ", "ㅇ", "ㅈ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"];
  const FLAT = "ㅗㅛㅜㅠㅡ";  // these vowels sit under the first letter, not beside it

  // New letters per lesson. Lessons 7 and 14 only look back; 10 and 11 teach letters underneath.
  const TAUGHT = ["ㅏㄴㅂ", "ㅗㅁㅌ", "ㅣㅅㄱ", "ㅇㄹㄷ", "ㅜㅡㅈ", "ㅓㅋㅍㅎ", "", "ㅑㅕㅛㅠ", "ㅐㅔㅒㅖㅊ", "", "", "ㅃㄸㄲㅆㅉ", "ㅘㅝㅟㅢㅙㅞㅚ", ""];
  const ENDS_FIRST = "ㄴㄹㅁㅇ";  // underneath in lesson 10; the rest in lesson 11

  // The whole alphabet, in the order Koreans list it.
  const CHART = [["consonants", "ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ"], ["doubled", "ㄲㄸㅃㅆㅉ"], ["vowels", "ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ"], ["combined vowels", "ㅐㅒㅔㅖㅘㅙㅚㅝㅞㅟㅢ"]];

  const SOUNDS = {
    ㄱ: "g", ㄴ: "n", ㄷ: "d", ㄹ: "r", ㅁ: "m", ㅂ: "b", ㅅ: "s", ㅇ: "", ㅈ: "j", ㅊ: "ch", ㅋ: "k", ㅌ: "t", ㅍ: "p", ㅎ: "h",
    ㄲ: "kk", ㄸ: "tt", ㅃ: "pp", ㅆ: "ss", ㅉ: "jj",
    ㅏ: "a", ㅑ: "ya", ㅓ: "eo", ㅕ: "yeo", ㅗ: "o", ㅛ: "yo", ㅜ: "u", ㅠ: "yu", ㅡ: "eu", ㅣ: "i",
    ㅐ: "ae", ㅒ: "yae", ㅔ: "e", ㅖ: "ye", ㅘ: "wa", ㅙ: "wae", ㅚ: "oe", ㅝ: "wo", ㅞ: "we", ㅟ: "wi", ㅢ: "ui"
  };
  // Underneath, many letters end up alike.
  const END_SOUNDS = { "": "", ㄱ: "k", ㄲ: "k", ㅋ: "k", ㄴ: "n", ㄷ: "t", ㅌ: "t", ㅅ: "t", ㅆ: "t", ㅈ: "t", ㅊ: "t", ㅎ: "t", ㄹ: "l", ㅁ: "m", ㅂ: "p", ㅍ: "p", ㅇ: "ng" };

  const isBlock = c => c >= "가" && c <= "힣";
  const isVowel = l => VOWELS.includes(l);

  // 산 -> { start: "ㅅ", vowel: "ㅏ", end: "ㄴ" }, and back
  function split(block) {
    const n = block.charCodeAt(0) - 0xac00;
    return { start: STARTS[Math.floor(n / 588)], vowel: VOWELS[Math.floor(n % 588 / 28)], end: ENDS[n % 28] };
  }
  const compose = (start, vowel, end = "") => String.fromCharCode(0xac00 + (STARTS.indexOf(start) * 21 + VOWELS.indexOf(vowel)) * 28 + ENDS.indexOf(end));

  // The letters of a word in writing order, each with its place in the block; spaces are dropped
  const parts = word => [...word].filter(isBlock).flatMap(b => Object.entries(split(b)).filter(([, l]) => l).map(([place, letter]) => ({ place, letter })));
  const letters = word => parts(word).map(p => p.letter).join("");

  // The target word as far as it has been written: 산 with 2 letters done is 사
  function written(word, count) {
    let out = "", left = count;
    for (const c of word) {
      if (!left) break;
      if (!isBlock(c)) { out += c; continue; }
      const { start, vowel, end } = split(c), size = end ? 3 : 2;
      out += left >= size ? c : left === 2 ? compose(start, vowel) : start;
      left -= Math.min(left, size);
    }
    return out;
  }

  // Adds one letter to a word being made up, as a Korean keyboard does: 가 and ㄴ is 간, then ㅏ makes it 가나.
  function type(word, letter, ends = true) {
    const last = word.at(-1), rest = word.slice(0, -1);
    if (!last) return isVowel(letter) ? "" : letter;
    if (!isBlock(last)) return rest + (isVowel(letter) ? compose(last, letter) : letter);
    const { start, vowel, end } = split(last);
    if (isVowel(letter)) return rest + (end ? compose(start, vowel) + compose(end, letter) : compose(start, letter));
    return ends && !end && ENDS.includes(letter) ? rest + compose(start, vowel, letter) : word + letter;
  }

  // 시소 -> "shi-so". Block by block: it leaves out the small changes where blocks meet, so lessons avoid words that change a lot.
  const sound = word => word.split(" ").map(w => [...w].map(b => {
    const { start, vowel, end } = split(b);
    return (start === "ㅅ" && vowel === "ㅣ" ? "sh" : SOUNDS[start]) + SOUNDS[vowel] + END_SOUNDS[end];
  }).join("-")).join(" ");

  // The first lesson after which every letter of a word, in its place, has been taught
  const lessonOf = word => Math.max(...parts(word).map(({ place, letter }) =>
    Math.max(TAUGHT.findIndex(t => t.includes(letter)) + 1, place !== "end" ? 0 : ENDS_FIRST.includes(letter) ? 10 : 11)));

  const known = lesson => TAUGHT.slice(0, lesson).join("");

  return { TAUGHT, ENDS_FIRST, CHART, FLAT, SOUNDS, END_SOUNDS, isBlock, isVowel, split, compose, parts, letters, written, type, sound, lessonOf, known };
})();
if (typeof module !== "undefined") module.exports = Hangul;
