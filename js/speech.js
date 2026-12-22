// Says Korean aloud with the phone's own Korean voice. Some devices don't have one.
const Speech = (() => {
  const synth = window.speechSynthesis;
  if (synth) synth.getVoices();  // the first call only starts loading them

  function say(text, onFail) {
    const voices = synth ? synth.getVoices() : [];
    const korean = voices.find(v => /^ko/i.test(v.lang));
    if (!synth || (voices.length && !korean)) return onFail();
    synth.cancel();
    const line = new SpeechSynthesisUtterance(text);
    line.lang = "ko-KR";
    line.rate = .7;
    if (korean) line.voice = korean;
    line.onerror = e => { if (!/interrupted|canceled/.test(e.error)) onFail(); };
    synth.speak(line);
  }
  return { say };
})();
