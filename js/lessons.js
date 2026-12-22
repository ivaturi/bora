// Days 1 to 7. Each lesson hands over one building block, then asks for something made with it.
// Kinds: say (a thought), hook (a word to look forward to), meet (a new letter), join (two letters become
// a block), build (write it from letters), read (say it, then check), find (spot the word you can read),
// menu (read every line), end. `words` is what the notebook gathers once the day is done. Sounds and "you'll read this on day …" are worked out in hangul.js.
const Lessons = (() => {
  const say = (title, text) => ({ kind: "say", title, text });
  const hook = (ko, text) => ({ kind: "hook", ko, text });
  const meet = (ko, text, extra) => ({ kind: "meet", ko, text, ...extra });
  const join = (ko, ask, text) => ({ kind: "join", ko, ask, text });
  const build = (ko, ask, text) => ({ kind: "build", ko, ask, text });
  const read = (ko, text, ask = "What does this say?") => ({ kind: "read", ko, ask, text });
  const find = (ask, right, means, others) => ({ kind: "find", ask, right, means, others });
  const end = (title, text, ko) => ({ kind: "end", title, text, ko });

  const days = [
    { about: "three letters and one whole word",
      words: [["나", "I, me"], ["바나나", "banana"]],
      steps: [
      say("There is nothing to memorise.", "If something slips, that's the lesson's job to fix, not yours. Take your time and think it out."),
      hook("바나나", "You already know this word. In a few minutes you'll write it yourself."),
      meet("ㅏ", "As in father.", { hear: "아" }),
      meet("ㄴ", "Say nnn and hold it. The letter is a drawing of your tongue.", { art: "mouth" }),
      join("나", "Put n and a side by side. What do they say?", "On its own, it means I or me."),
      meet("ㅂ", "Close your lips, then let go softly. It sits between b and p."),
      build("바", "You know na. So how would you write ba?", "Same a, new start."),
      build("나", "And na?", "Your tongue, then a."),
      read("바나", "One more block and it's a word."),
      build("바나나", "Now write banana. You have everything you need.", "Three letters, one whole word."),
      find("A café in Seoul. Tap what you can read.", "바나나", "banana", ["커피", "우유"]),
      end("You wrote a Korean word with three letters.", "Nothing to revise. They come back next time, inside this one:", "토마토")
    ] },

    { about: "a letter that goes underneath",
      words: [["토마토", "tomato"]],
      steps: [
      read("바나나", "Banana.", "You wrote this last time. What does it say?"),
      build("나", "How would you write na?", "I, or me."),
      meet("ㅁ", "Close your lips and hum. The letter is a closed mouth."),
      build("마", "You know na and ba. So how would you write ma?", "Closed mouth, then a."),
      meet("ㅗ", "Round your lips, as in go, but don't let it slide.", { hear: "오" }),
      join("모", "o is flat, so it can't stand beside m. It goes underneath. What does this say?", "The first letter is always on top or on the left."),
      build("노", "So how would you write no?", "Same o, still underneath."),
      build("보", "And bo?", "Lips, then o."),
      meet("ㅌ", "t with a puff of air. Hold a hand to your mouth and feel it."),
      build("타", "How would you write ta?", "a is tall, so it stands beside."),
      build("토", "And to?", "o is flat, so it lies underneath."),
      read("토마", "One more block and it's a word."),
      build("토마토", "Now write tomato. It starts and ends the same way.", "Six letters so far, two whole words."),
      find("A market stall. Tap what you can read.", "토마토", "tomato", ["사과", "딸기"]),
      end("Tall ones stand beside, flat ones lie underneath.", "That holds for every block you'll meet. Next time, something with six strings:", "기타")
    ] },

    { about: "rain, a cow and a guitar",
      words: [["비", "rain"], ["소", "cow"], ["시소", "seesaw"], ["고기", "meat"], ["나비", "butterfly"], ["모기", "mosquito"], ["기타", "guitar"]],
      steps: [
      build("토", "How would you write to?", "Flat, so underneath."),
      build("마", "And ma?", "Tall, so beside."),
      meet("ㅣ", "The ee in see. One straight line.", { hear: "이" }),
      build("비", "It's a tall one. So how would you write bi?", "It means rain."),
      meet("ㅅ", "Air through your teeth. The letter is a drawing of a tooth."),
      build("소", "How would you write so?", "It means cow."),
      join("시", "Now s with i. Say it quickly. What do you hear?", "s turns into sh before i. It happens by itself."),
      read("시소", "A seesaw."),
      meet("ㄱ", "The back of your tongue goes up, and that is the shape. It sits between g and k."),
      build("가", "How would you write ga?", "Tongue up, then a."),
      build("고기", "Two blocks: go-gi.", "It means meat."),
      read("나비", "A butterfly."),
      read("모기", "A mosquito."),
      build("기타", "Now write gi-ta.", "A guitar."),
      find("A music shop. Tap what you can read.", "기타", "guitar", ["피아노", "드럼"]),
      end("Nine letters, and rain, a cow and a guitar.", "Next time you can read the name of this app:", "보라")
    ] },

    { about: "a silent circle and your first phrase",
      words: [["오", "five"], ["이", "two"], ["아이", "child"], ["나도", "me too"], ["나라", "country"], ["라디오", "radio"], ["보라", "purple"]],
      steps: [
      read("고기", "Meat."),
      build("비", "How would you write bi, the word for rain?", "Lips, then i."),
      say("Some words begin with a vowel.", "But a block never does. Something has to hold the first place."),
      meet("ㅇ", "An empty circle. It holds the place and makes no sound.", { silent: true }),
      join("아", "So what does this say?", "Just a. The circle stays quiet."),
      build("오", "How would you write only o?", "It means five."),
      build("이", "And only i?", "It means two."),
      read("아이", "A child."),
      meet("ㄷ", "n with a lid. Your tongue starts in the same place, then lets go. It sits between d and t."),
      build("도", "How would you write do?", "Added to a word, it means too."),
      build("나도", "na is me and do is too. So how would you write me too?", "Your first phrase."),
      meet("ㄹ", "A quick tap of the tongue. It sits between r and l."),
      build("나라", "Two blocks: na-ra.", "It means country."),
      read("라디오", "A radio."),
      build("보라", "Now write bo-ra.", "It means purple. You've seen it on the front page."),
      find("An old shelf. Tap what you can read.", "라디오", "radio", ["시계", "책"]),
      end("Twelve letters, and a phrase of your own.", "Next time, something to drink:", "주스")
    ] },

    { about: "something to drink",
      words: [["무", "white radish"], ["나무", "tree"], ["두부", "tofu"], ["주스", "juice"], ["노트", "notebook"], ["지도", "map"], ["바나나 주스", "banana juice"]],
      steps: [
      build("나도", "How would you write me too?", "Me, then too."),
      read("라디오", "A radio."),
      meet("ㅜ", "The oo in moon. The stroke points down; in o it points up.", { hear: "우" }),
      build("무", "Another flat one. So how would you write mu?", "A white radish."),
      read("나무", "A tree."),
      build("두부", "Two blocks: du-bu. You may have eaten it.", "Tofu."),
      meet("ㅡ", "Say oo, then pull your lips flat. A flat line for a flat mouth.", { hear: "으" }),
      join("스", "s needs a vowel to lean on, so Korean lends it this one. What does it say?", "Say it so lightly that it's almost only s."),
      meet("ㅈ", "s with a lid. It sits between j and ch."),
      build("주", "How would you write ju?", "Flat, so underneath."),
      build("주스", "Now write ju-seu, and say it fast.", "Juice."),
      read("노트", "A notebook, from note."),
      read("지도", "A map."),
      build("바나나 주스", "You know both words. Write banana juice.", "Banana, then juice, just as you'd say it."),
      find("A fridge in a corner shop. Tap what you can read.", "주스", "juice", ["우유", "물"]),
      end("Fifteen letters, and you can ask for juice.", "Next time, what most people order instead:", "커피")
    ] },

    { about: "how to order one coffee",
      words: [["너", "you, to a friend"], ["너도", "you too"], ["코", "nose"], ["커피", "coffee"], ["버스", "bus"], ["하나", "one"], ["피아노", "piano"], ["커피 하나", "one coffee"]],
      steps: [
      build("주스", "How would you write juice?", "The s leans on its flat line."),
      read("나도", "Me too."),
      meet("ㅓ", "Between uh and o, with loose lips. It's a facing the other way.", { hear: "어" }),
      build("너", "How would you write neo?", "It means you, to a friend."),
      read("너도", "You too.", "You know do means too. What does this say?"),
      meet("ㅋ", "g with one more stroke. The extra stroke is extra air."),
      build("코", "How would you write ko?", "It means nose."),
      meet("ㅍ", "p with a puff of air, the same air as in t and k."),
      build("커피", "Two blocks: keo-pi. Say it fast.", "Coffee. Korean has no f, so p steps in."),
      read("버스", "A bus."),
      meet("ㅎ", "The empty circle with a lid. Only breath."),
      build("하나", "Two blocks: ha-na.", "It means one."),
      read("피아노", "A piano."),
      build("커피 하나", "In Korean the thing comes first, then how many. Write one coffee.", "Coffee, one."),
      find("A café window. Tap what you can read.", "커피", "coffee", ["카페", "빵"]),
      end("Nineteen letters, nearly half of them all.", "Next time there is nothing new. Only a menu, and you'll read every line.")
    ] },

    { about: "a whole menu, nothing new",
      words: [["아이스 커피", "iced coffee"], ["코코아", "cocoa"], ["토스트", "toast"], ["피자", "pizza"], ["토스트 하나", "one toast"]],
      steps: [
      say("Nothing new today.", "You already have everything on this menu. A few blocks to warm up first."),
      build("토마토", "How would you write tomato?", "Flat, tall, flat."),
      read("하나", "One."),
      build("커피", "And coffee?", "p steps in for f."),
      read("아이스", "Ice, or iced.", "Three blocks. Say them fast."),
      read("코코아", "Cocoa."),
      { kind: "menu", ask: "A café in Seoul. Say each line, then tap it to check.", items: [
        ["커피", "4,500", "coffee"], ["아이스 커피", "5,000", "iced coffee"], ["코코아", "5,000", "cocoa"],
        ["바나나 주스", "6,000", "banana juice"], ["토스트", "5,500", "toast"], ["피자", "9,000", "pizza"]] },
      build("토스트 하나", "You're hungry. Write one toast.", "The thing, then how many."),
      build("나도", "Your friend wants the same. Write what they say: me too.", "Me, then too."),
      end("You read a Korean menu on your own.", "That was week one: 19 of the 40 letters. Week two starts with milk:", "우유")
    ] }
  ];

  return { days };
})();
if (typeof module !== "undefined") module.exports = Lessons;
