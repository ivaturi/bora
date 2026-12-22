// Seven quizzes: three on lessons 1 to 7, three on lessons 8 to 14, each harder than the last, and a final exam with
// one question from every lesson. Each question is a small experiment, and a wrong tap shows what it would have been.
// Kinds: pick (tap one), lab (swap letters in a block and watch it change), build (write it from letters),
// explain (say it in your own words, then compare), free (make up a word), order (ask for what you like).
const Quizzes = (() => {
  // An option is a string for the right one, or [string, what a wrong tap shows].
  const pick = (ask, options, text, more) => ({ kind: "pick", ask, options, text, ...more });
  // In a lab the target is a block, or a sound that several blocks share.
  const lab = (ask, from, target, tray, text) => ({ kind: "lab", ask, from, target, tray, text });
  const build = (ask, ko, extra, hint, text) => ({ kind: "build", ask, ko, extra, hint, text });
  const explain = (ask, text, again, show) => ({ kind: "explain", ask, text, again, show });
  const free = (ask, tray, least, text, ends) => ({ kind: "free", ask, tray, least, text, ends });
  const order = (ask, least, text) => ({ kind: "order", ask, least, text });
  const big = { size: "big" }, grid = { size: "grid" };
  const SIMPLE = "ㄴㅁㅂㅅㄱㅇㄹㅋㅎㅏㅗㅣㅜㅓ";

  const list = [
    { about: "look closely", after: 7, questions: [
      pick("Hold your palm in front of your mouth and say both. Which one do you feel?", [["가", "Say it again with your palm close. Almost nothing. Now the other."], "카"],
        "k is g with a puff of air. The extra stroke in ㅋ is that puff.", big),
      pick("So give ㄷ one more stroke. What do you get?", [["ㄹ", "That's r. It winds round; it isn't ㄷ with a line added."], "ㅌ", ["ㅂ", "That's b. Your lips close for it. Do they close for d?"]],
        "d with a puff is t. One idea, and it works for a whole family of letters.", big),
      lab("This says na. Change one letter to make it say no.", "나", "노", "ㄴㅁㅏㅗㅣ", "Did you see the vowel slide underneath? A flat vowel always does."),
      pick("Say all four slowly. Which one doesn't need your lips?", [["마", "ma. Your lips met. Try it again and feel them."], ["바", "ba. Your lips met. Try it again and feel them."], "나", ["파", "pa. Your lips met, then let go."]],
        "For n your tongue does the work. The shape of ㄴ is that tongue, tip up.", grid),
      pick("Say it aloud, then listen to yourself. What is it?", [["a radio", "Say the first block again. Do your lips close?"], "a video", ["a studio", "Read the first block. Does it hiss?"]], "bi-di-o. Korean has no v, so b stands in.", { show: "비디오" }),
      build("Write Lima. Korean has one letter for both r and l.", "리마", "ㄴㅂㅗ", "Say lee, then ma.", "The capital of Peru, in four letters."),
      pick("One of these can't be a Korean block. Which?", [["노", "no. That one is fine: a consonant, then a vowel."], "ㅏㄴ", ["이", "i. Something is in first place here, even if it's silent."]],
        "It starts with a vowel. A block always needs something in first place.", big),
      explain("A friend asks: why write a circle in 아 if it says nothing? Explain it out loud, in your own words.", "Every block needs something in first place. When there's no sound to put there, the circle keeps the seat.",
        "Try it on them this way: cover the circle with your thumb. What's left is only ㅏ, a letter waiting for a block.", "아"),
      pick("Guess before you look. Put ㅅ and ㅗ together: where does ㅗ go?", [["beside ㅅ", "That's where a tall vowel stands, as in 사. Is ㅗ tall?"], "under ㅅ"],
        "A flat vowel lies under, a tall one stands beside.", { reveal: "소" }),
      free("No right answer here. Open a café and name it, then read your sign aloud.", SIMPLE, 2, "You invented a word, and anyone in Korea could read it off the door.")
    ] },

    { about: "guess, then test", after: 7, questions: [
      pick("ㅁ is a closed mouth, saying m. Which letter grew out of it?", [["ㄴ", "Say n. Are your lips doing anything?"], "ㅂ", ["ㅅ", "Say s. The air goes past your teeth, not your lips."]],
        "m, b and p all happen at the lips, so ㅁ, ㅂ and ㅍ share a shape.", big),
      lab("This says na. Make it say mu. Before each tap, say what you expect.", "나", "무", "ㄴㅁㅂㅏㅗㅜ", "Two changes, and every stop on the way was a real block."),
      pick("A word you were never taught, on the breakfast table. What is it?", [["bacon", "Read the second block. Does it start with a k?"], "butter", ["a beetroot", "Look at the first vowel. Is it ee?"]], "beo-teo. Korean writes what it hears.", { show: "버터" }),
      build("Say Paris as the French do, and write what you hear.", "파리", "ㅂㅓㄷ", "Say pa, then ri, with your palm up.", "pa-ri. You worked out the spelling of a city."),
      pick("ㅏ is a tall line pointing right. Which way does eo point?", ["left", ["up", "That one is o: 오. It lies flat."], ["down", "That one is u: 우. It lies flat."]],
        "a and eo mirror each other, and so do o and u. Four vowels, one idea turned around.", { reveal: "어" }),
      pick("Say 버, then 보. What changes in your mouth?", [["my tongue taps", "It taps for r. Try again, and watch a mirror."], "my lips go round", ["nothing at all", "Say them in front of a mirror, slowly."]],
        "eo is loose, o is round. If two vowels ever blur, look at your lips."),
      pick("Korean has no f. Which letter stands in for it in coffee?", [["ㅎ", "Breath, yes, but f needs your lips too."], ["ㅂ", "Lips, yes, but where's the puff of air?"], "ㅍ"], "Lips and air together: the closest thing to f. That gives you 커피.", big),
      explain("A friend asks why ㅏ goes beside ㄴ, but ㅗ goes under it. Explain it out loud.", "Every block fills a square. A tall vowel leaves room at the side, a flat one leaves room above.",
        "Draw ㄴ on your palm, then put ㅗ beside it, and then under it. Which one fits a square?", "나 노"),
      build("Write Nokia. The last a stands alone, so what keeps its seat?", "노키아", "ㄱㅓㅎ", "Say no, ki, a.", "no-ki-a. The silent circle does its job."),
      free("Write your own name, as near as you can get. Then read it back as a stranger would.", "ㄴㅂㅁㅌㅅㄱㅇㄹㄷㅈㅋㅍㅎㅏㅗㅣㅜㅡㅓ", 1, "That is how someone in Seoul would say you.")
    ] },

    { about: "put it to work", after: 7, questions: [
      lab("This says ga. Make it say pu, and say every stop aloud before you tap.", "가", "푸", "ㄱㅋㅂㅍㅏㅗㅜ", "If you guessed each stop, you aren't remembering blocks any more. You're building them."),
      pick("Say s-i, s-i, faster and faster. What does the s turn into?", [["z", "Put a finger on your throat. Does it buzz?"], "sh", ["t", "Does the air stop, or keep flowing?"]], "Your tongue slides there by itself. That's why 시 is shi.", { show: "시" }),
      pick("You have a pair of these at home. What are they?", [["papayas", "Read the second block again. Does it start with p?"], "pyjamas", ["speakers", "Read the first block. Does it hiss?"]], "pa-ja-ma. One pair is enough.", { show: "파자마" }),
      build("Write Sydney. There's no vowel after the d, but a block needs one. Which says almost nothing?", "시드니", "ㅌㅏㅜ", "Say shi, then a very short d, then ni.", "shi-deu-ni. ㅡ is what Korean reaches for when there's no vowel."),
      pick("Then how would Korean write ski?", [["시키", "That's shi-ki. The s has too much vowel."], "스키", ["사키", "That's sa-ki. Which vowel says almost nothing?"]], "seu-ki. Now you can guess how most borrowed words begin."),
      pick("Rain has washed one stroke off this sign. What did it say?", [["고피", "That turns a vowel. Only one stroke is missing."], "커피", ["서피", "That swaps a whole letter. Only one stroke is missing."]], "ㄱ and one stroke is ㅋ. The café is open after all.", { show: "거피" }),
      pick("Follow your mouth. Tongue up, humming, then ah. Lips closed, humming, then oo. What did you say?", [["나비", "A good start. But do your lips hum in the second block?"], "나무", ["모자", "There your lips close first. Here your tongue goes first."]], "na-mu, a tree. You read it with your mouth."),
      explain("A friend says Korean must have thousands of characters to learn. Explain what a block really is.", "Each block is one beat of speech, spelled with letters. There are 40 letters, and they pack into squares.",
        "Show them 나. Cover ㅏ, then cover ㄴ. Two letters, one square.", "나무"),
      build("Write Costa Rica. Five beats. What goes between the s and the t?", "코스타리카", "ㅓㅜ", "Say ko, a short seu, ta, ri, ka.", "ko-seu-ta-ri-ka. ㅡ turned up just where you needed it."),
      free("Invent a word for the last cold sip of coffee. Three blocks at least.", SIMPLE, 3, "Korean didn't have a word for that. Now it could.")
    ] },

    { about: "look closely again", after: 14, questions: [
      pick("ㅗ gets one more stroke and becomes ㅛ. What did the stroke add?", [["a puff of air", "That's what it does to ㄱ. Vowels follow another rule."], "a y in front", ["a longer o", "Say 오, then 요. Is it only longer?"]], "On a vowel, a stroke says y. On a consonant, it says air."),
      lab("This says a. Make it say yeo.", "아", "여", "ㅏㅑㅓㅕㅗㅛ", "Mirror it and add a stroke. The order doesn't matter."),
      lab("This says san, a mountain. Change what's underneath until it says sang.", "산", "상", "ㄴㅁㄹㅇㅂ", "The circle again: silent on top, ng underneath."),
      pick("Hold a strip of paper in front of your lips. Say all three. Which one moves it most?", [["바", "A little, perhaps. Try the others and compare."], "파", ["빠", "Tight lips, and the air stays in."]], "One pair of lips, three ways to let go: soft, with air, tight.", big),
      pick("It's on a freezer in every corner shop. What is it?", [["an ice rink", "A good start. Now read the last two blocks."], "ice cream", ["an island", "Read on. What comes after a-i?"]], "a-i-seu-keu-rim. Two short ㅡ, wherever English has no vowel.", { show: "아이스크림" }),
      build("Write London. Two beats, and both end the same way.", "런던", "ㅏㅁㅇ", "Say leon, then deon.", "leon-deon. Your first city with something underneath."),
      pick("Say 게, then 개. Can you hear which is which?", [["yes, easily", "Then your ears are finer than most. What do they do when two sounds are the same?"], "no, they sound alike"], "gae is a dog, ge is a crab. Most people say them the same way, so here your eyes do the work."),
      explain("A friend can't hear how 빵 differs from 방. Teach them, out loud.", "Close your lips tightly, hold the air back, then let the vowel out with no puff at all.",
        "Ask them to say spy. The p after an s is tight like this, very close to ㅃ.", "빵 방"),
      pick("Put ㅗ and ㅏ after ㄱ, in one breath. Which block is it?", [["거", "That's geo. Only one vowel in there."], "과", ["귀", "That's gwi: u with i."]], "gwa. Both vowels are still there, in the order you say them.", big),
      free("You start a band. Name it, then say it as if you were on stage.", "ㄴㅁㅂㅅㄱㅇㄹㅃㅏㅗㅣㅜㅕㅐ", 2, "You can read that off a poster. So can your fans.", true)
    ] },

    { about: "guess, then test again", after: 14, questions: [
      pick("Light, a comb, a debt. Say all three. What do you notice?", [["the last is longest", "Try it with your eyes shut. Is it?"], "they sound the same", ["one ends in ch", "It's written ch. But can ch stay shut?"]], "All three end in the same held t. Only the spelling tells light from debt.", { show: "빛 빗 빚" }),
      lab("This says bak. Make it say bat. There's more than one way.", "박", "bat", "ㄴㅌㅁㅅㅊㅇ", "ㅌ, ㅅ and ㅊ all land on that same t. If you go back, try another one."),
      pick("A bear, gom. Turn your phone upside down. What does it say now?", [["물", "Look at the letter that was on top. How many corners does it have?"], "문", ["몸", "Are the two letters the same? They weren't in the bear."]], "mun, a door. Flat vowels turn into each other: ㅗ, ㅜ.", { show: "곰" }),
      pick("Something sweet. Watch the ㅅ: where is it sitting?", [["a cocktail", "Read the first block. Does it start with k?"], "chocolate", ["a cherry", "Count the blocks. This one has three."]], "cho-kol-lit. The s is underneath, so it stops like a t.", { show: "초콜릿" }),
      build("Write computer. The middle beat needs a y.", "컴퓨터", "ㅜㄱㅏ", "Say keom, pyu, teo.", "keom-pyu-teo. Air three times: ㅋ, ㅍ, ㅌ."),
      pick("ㅗ teams up with ㅏ to make ㅘ. Who does ㅜ team up with?", [["ㅏ", "Korean never writes those two together. Who is the mirror of ㅏ?"], "ㅓ", ["ㅡ", "Two flat ones can't share a block. Look for a tall one."]], "o and a play together, u and eo play together. They never swap.", { size: "big", reveal: "ㅝ" }),
      pick("You just got off the subway and you're in a hurry. Which sign gets you to the street?", [["화장실", "That's a different kind of hurry."], "출구", ["지하철", "That's the train you just left."]], "chul-gu, the exit."),
      explain("A friend asks: if 옷 is said ot, why is it written with an s? Explain it, or make a good guess.", "The s is only waiting. Put a vowel after it and it comes back, so the spelling remembers what you can't always hear.",
        "Say it with i after it: 옷이. Now it's o-shi. The s was there all along.", "옷"),
      build("Write hotel. English leans on the end of it. Does Korean need more than two blocks?", "호텔", "ㄷㅓㄴ", "Say ho, then tel.", "ho-tel. Two beats, two blocks."),
      order("You're at the counter, and it's your turn. Order whatever you like.", 1, "They'd understand you at any counter in Korea.")
    ] },

    { about: "put it all to work", after: 14, questions: [
      lab("This says dal, the moon. Make it say dong.", "달", "동", "ㅏㅗㅜㄴㄹㅇㄱ", "The dong in 명동. In place names it means a neighbourhood."),
      pick("화장 is make-up, and 실 is a room. So what was 화장실 before it meant toilets?", [["a waiting room", "Which part would say waiting?"], "a powder room", ["a shop", "Which part would say shop?"]], "English did exactly the same. Long words are often two short ones.", { show: "화장실" }),
      pick("빵집 sells bread and 꽃집 sells flowers. 떡 is rice cake. So what is this?", [["a cake tin", "What was 집 in the other two?"], "a rice cake shop", ["a rice field", "What was 집 in the other two?"]], "집 is a house, so it's the house of whatever comes first. One small word, a whole street of shops.", { show: "떡집" }),
      build("Write hamburger. Three beats, and the h-a sounds like ae.", "햄버거", "ㅏㅔㅍ", "Say haem, beo, geo.", "haem-beo-geo. Lunch is served."),
      pick("한국 is Korea. Add 어, language, and say it quickly. Where does the k go?", [["it disappears", "Say it once more, quickly. Something is still there."], "into the next block", ["it turns into ng", "That happens before m or n. What comes next here?"]],
        "han-gu-geo. The circle's seat was empty, so the k moved in. That's the next big idea.", { show: "한국어" }),
      pick("You see this on half the corners in Seoul. What is it?", [["a bus stop", "There's a bus in there, but read the first two blocks."], "Starbucks", ["a star museum", "A good start. What are the last two blocks?"]], "seu-ta-beok-seu. Nine letters, and you needed no help.", { show: "스타벅스" }),
      pick("Someone forgot a stroke on this sign. What should it say?", [["조세요", "That turns a vowel. Only a stroke is missing."], "주세요", ["주시요", "That takes away one more. Which letter needs another line?"]], "eo with a line beside it is e. You're reading well enough to correct a sign.", { show: "주서요" }),
      explain("Teach the whole alphabet in one minute. What are the few ideas behind all 40 letters?", "A few shapes drawn from the mouth. A stroke adds air, doubling makes it tight. Vowels mirror each other, take a stroke for y, and stand together.",
        "Start with ㄱ, ㅋ and ㄲ, and let them tell you what changed.", "ㄱ ㅋ ㄲ"),
      order("You brought a friend. Order two things, all in one go.", 2, "Each thing, then how many, and please only once at the end."),
      free("Write what you'd want a whole stadium to shout. Then say it, not too quietly.", "ㄴㅁㅂㅅㄱㅇㄹㅎㅃㄲㅏㅗㅣㅜㅕㅐ", 2, "Fifty thousand people could read that off a screen.", true)
    ] },

    { about: "one from every lesson", final: true, after: 14, questions: [
      build("Go back to the beginning. Write banana, your first word.", "바나나", "ㅁㅗㅓ", "Say ba, na, na.", "Three letters did all of that."),
      pick("토마토 reads the same from both ends. Which of these does too?", [["바나나", "Read it backwards: na-na-ba."], "기러기", ["어머니", "Read it backwards: ni-meo-eo."]], "gi-reo-gi, a wild goose. It flies the same both ways."),
      lab("This says shi. Make it say go, and say each stop before you tap.", "시", "고", "ㅅㄱㄴㅏㅗㅣ", "The sh was only there because of ㅣ. Did it turn back into s, or did you change it first?"),
      build("Write idea. Four beats, and some have no consonant.", "아이디어", "ㄴㅗㅜ", "Say a, i, di, eo.", "Three circles, all silent, all needed."),
      pick("Full of short ㅡ, because English left out the vowels. What is it?", [["Greece", "Greece is 그리스. This one goes on for longer."], "Christmas", ["crayons", "Read on to the end: there's an m in there."]], "keu-ri-seu-ma-seu. Five beats where English has two.", { show: "크리스마스" }),
      pick("It's loud, and it's above your head. What is it?", [["a hospital", "Listen to the end: is there a p-t in there?"], "a helicopter", ["a helmet", "Not that kind of above. Count the blocks."]], "hel-li-kop-teo. Read the parts, and the word arrives.", { show: "헬리콥터" }),
      order("Back at the café from lesson 7. Order two things in one sentence.", 2, "In lesson 7 you could only read the menu."),
      explain("Explain one small stroke: what does it do to ㄱ, and what does it do to ㅏ?", "On a consonant it adds air: ㄱ becomes ㅋ. On a vowel it adds a y in front: ㅏ becomes ㅑ.", "Say 가 and 카 to your palm. Then say 아 and 야, and feel your tongue.", "ㄱ ㅏ"),
      build("Write cake. Two beats for kay, then a k with almost no vowel.", "케이크", "ㄱㅓㅊ", "Say ke, i, keu.", "ke-i-keu. You've earned one."),
      pick("강 is river, and 남 is south. So where is 강남?", [["on a bridge", "Neither part says bridge."], "south of the river", ["at the seaside", "Which river town has a sea? Read the parts again."]], "And so it is: the part of Seoul south of the Han.", { show: "강남" }),
      pick("Someone says nat. It could be daytime, 낮, or a sickle, 낫. How do you know which?", [["from how it ends", "Say both. Do they end differently?"], "from the sentence", ["you never know", "Would you mix them up in a story about a farmer at noon?"]], "On paper the spelling tells you. Aloud, the rest of the sentence does.", { show: "낮 낫" }),
      pick("Say these to a candle. Which one could blow it out?", [["까", "Tight, and no air at all. The candle doesn't move."], ["가", "A flicker, perhaps."], "카"], "The stroke is the air. You felt it in your very first quiz.", big),
      build("Write Wi-Fi. It starts with two vowels in one breath, and there's still no f.", "와이파이", "ㅂㅟㅓ", "Say wa, i, pa, i.", "The most useful sign in any café."),
      free("Last one. Write any word you like, and read it aloud.", "ㄴㅁㅂㅅㄱㅇㄹㅈㅎㄲㅏㅗㅣㅜㅓㅕㅐㅘ", 2, "You wrote it, you read it, and nobody had to help.", true)
    ] }
  ];

  // Beating a quiz means at least eight in ten right on the first try.
  const needed = n => Math.ceil(list[n - 1].questions.length * .8);
  return { list, needed };
})();
if (typeof module !== "undefined") module.exports = Quizzes;
