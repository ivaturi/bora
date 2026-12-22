// Lessons 1 to 14. Each hands over one building block, then asks for something made with it.
// Kinds: say (a thought), hook (a word to look forward to), meet (a new letter), combine (a new letter worked out
// from ones you know), join (two letters become a block), under (a letter goes underneath a block), build (write it
// from letters), phrase (write it from words), read (say it, then check), find (spot the word you can read),
// menu (read every line), end. Sounds and "you'll read this in lesson …" are worked out in hangul.js.
// `title` names a lesson in the list when it has no new letters to show. `words` is what the notebook gathers once the lesson is done.
const Lessons = (() => {
  const say = (title, text) => ({ kind: "say", title, text });
  const hook = (ko, text) => ({ kind: "hook", ko, text });
  const meet = (ko, text, extra) => ({ kind: "meet", ko, text, ...extra });
  const join = (ko, ask, text) => ({ kind: "join", ko, ask, text });
  const combine = (from, ko, ask, text) => ({ kind: "combine", from, ko, ask, text });
  const under = (ko, ask, text) => ({ kind: "under", ko, ask, text });
  const phrase = (ko, ask, text, others, hint = "The thing first, then how many, then please.") => ({ kind: "phrase", ko, ask, text, others, hint });
  const build = (ko, ask, text) => ({ kind: "build", ko, ask, text });
  const read = (ko, text, ask = "What does this say?") => ({ kind: "read", ko, ask, text });
  const find = (ask, right, means, others) => ({ kind: "find", ask, right, means, others });
  const end = (title, text, ko) => ({ kind: "end", title, text, ko });

  const list = [
    { about: "three letters and one whole word",
      words: [["나", "I, me"], ["바나나", "banana"]],
      steps: [
      say("There is nothing to memorise.", "If something slips, that's the lesson's job to fix, not yours. Take your time and think it out."),
      hook("바나나", "You already know this word. In a few minutes you'll write it yourself."),
      meet("ㅏ", "As in father."),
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
      meet("ㅗ", "Round your lips, as in go, but don't let it slide."),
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
      meet("ㅣ", "The ee in see. One straight line."),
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
      meet("ㅇ", "An empty circle. It holds the place and makes no sound."),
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
      meet("ㅜ", "The oo in moon. The stroke points down; in o it points up."),
      build("무", "Another flat one. So how would you write mu?", "A white radish."),
      read("나무", "A tree."),
      build("두부", "Two blocks: du-bu. You may have eaten it.", "Tofu."),
      meet("ㅡ", "Say oo, then pull your lips flat. A flat line for a flat mouth."),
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
      meet("ㅓ", "Between uh and o, with loose lips. It's a facing the other way."),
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

    { about: "a whole menu, nothing new", title: "a café menu",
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
      end("You read a Korean menu on your own.", "19 of the 40 letters so far. The next four come from one idea, and start with milk:", "우유")
    ] },

    { about: "one more stroke says y",
      words: [["야구", "baseball"], ["여우", "fox"], ["요리", "cooking"], ["휴지", "tissues"], ["뉴스", "the news"], ["우유", "milk"], ["우유 하나", "one milk"]],
      steps: [
      build("주스", "How would you write juice?", "The s leans on its flat line."),
      build("아", "And only a?", "The circle stays quiet."),
      meet("ㅑ", "You know a. A second stroke puts a y in front."),
      build("야구", "Two blocks: ya-gu.", "Baseball."),
      combine("ㅓ", "ㅕ", "You know the first one. So what is the second?", "The same move: one more stroke, and y steps in."),
      build("여우", "Two blocks: yeo-u.", "A fox."),
      combine("ㅗ", "ㅛ", "And here?", "Still flat, so it still goes underneath."),
      read("요리", "Cooking."),
      combine("ㅜ", "ㅠ", "And the last one?", "Four letters from one idea. You worked out three of them."),
      read("휴지", "Tissues, or toilet paper."),
      read("뉴스", "The news."),
      build("우유", "Now write u-yu.", "Milk."),
      build("우유 하나", "The thing, then how many. Write one milk.", "Milk, one."),
      find("A fridge in a corner shop. Tap what you can read.", "우유", "milk", ["라면", "빵"]),
      end("Twenty-three letters.", "Next time you'll ask for something in a whole sentence. It ends with this:", "주세요")
    ] },

    { about: "your first whole sentence",
      words: [["배", "pear"], ["노래", "song"], ["가게", "shop"], ["카페", "café"], ["예", "yes"], ["치즈", "cheese"], ["주세요", "please give me"], ["커피 하나 주세요", "one coffee, please"]],
      steps: [
      read("여우", "A fox."),
      build("요리", "How would you write yo-ri?", "Cooking."),
      combine("ㅏㅣ", "ㅐ", "Say a, then i, faster and faster. Where do you land?", "Close to the e in bed."),
      build("배", "How would you write bae?", "A pear. Also a boat, and a belly."),
      read("노래", "A song."),
      combine("ㅓㅣ", "ㅔ", "Now eo, then i. Where does that one land?", "Almost the same place. Most people say the two alike, so only the spelling differs."),
      read("가게", "A shop."),
      read("카페", "A café."),
      combine("ㅐ", "ㅒ", "You know what one more stroke does. So what is the second one?", "This one is rare."),
      combine("ㅔ", "ㅖ", "And here?", "On its own, with the quiet circle, it means yes."),
      meet("ㅊ", "j with one more stroke. The extra stroke is extra air."),
      build("치즈", "Two blocks: chi-jeu.", "Cheese."),
      read("예", "Yes, politely."),
      read("주세요", "Please give me.", "Three blocks. What do they say?"),
      phrase("커피 하나 주세요", "You know one coffee. Now ask for it, politely.", "Coffee, one, please give me.", ["우유"]),
      find("A café counter. Tap what you can read.", "치즈", "cheese", ["빵", "사과"]),
      end("A sentence that works in any café.", "28 letters so far. Next time, blocks grow a third place:", "서울")
    ] },

    { about: "a letter tucked underneath", title: "letters underneath",
      words: [["산", "mountain"], ["눈", "snow, or an eye"], ["물", "water"], ["달", "moon"], ["김", "dried seaweed"], ["사람", "person"], ["김치", "kimchi"], ["강", "river"], ["안녕", "hi, to a friend"], ["라면", "instant noodles"], ["서울", "Seoul"], ["라면 하나 주세요", "one ramyeon, please"]],
      steps: [
      phrase("우유 하나 주세요", "Ask for one milk.", "Milk, one, please give me.", ["커피"]),
      say("Some blocks have a third letter.", "It goes underneath, and you say it last."),
      under("산", "You know sa. Now close it with n. What does it say?", "It means mountain."),
      build("눈", "So how would you write nun?", "Snow. Also an eye."),
      under("물", "Underneath, r sounds like l. So what does this say?", "It means water."),
      build("달", "How would you write dal?", "The moon."),
      under("김", "Close gi with m.", "The dried seaweed around rice rolls."),
      read("사람", "A person."),
      build("김치", "Two blocks: gim-chi.", "Kimchi. You've known this one for years."),
      under("강", "On top, the circle is silent. Underneath, it says ng, as in sing. So what is this?", "It means river."),
      build("안녕", "Two blocks: an-nyeong.", "Hi, to a friend."),
      read("라면", "Ramyeon, instant noodles."),
      build("서울", "Now write the city: seo-ul.", "Seoul."),
      phrase("라면 하나 주세요", "You're hungry. Ask for one ramyeon.", "Ramyeon, one, please give me.", ["물", "김치"]),
      find("A corner shop. Tap what you can read.", "라면", "ramyeon", ["떡", "과자"]),
      end("No new letters, only a new place to put them.", "Next time, the other letters go there too:", "한국")
    ] },

    { about: "stop, and don't let go", title: "more underneath",
      words: [["밥", "rice, or a meal"], ["집", "house, home"], ["책", "book"], ["한국", "Korea"], ["옷", "clothes"], ["맛", "taste"], ["빛", "light"], ["낮", "daytime"], ["앞", "in front"], ["한글", "Hangul"], ["밥 하나 주세요", "one rice, please"]],
      steps: [
      build("안녕", "How would you say hi to a friend?", "The circle works twice here: silent on top, ng underneath."),
      read("사람", "A person."),
      under("밥", "Close your lips for the last b, and keep them closed.", "Rice, or any meal."),
      build("집", "How would you write jip? The last sound is a b that stays shut.", "A house, or home."),
      under("책", "g stops short too. Your tongue goes up and stays there.", "It means book."),
      build("한국", "Now write the country: han-guk. It ends on a g that stays shut.", "Korea."),
      under("옷", "Underneath, s can't hiss. It stops, like a t you never let go.", "It means clothes."),
      build("맛", "How would you write mat, with that same s?", "Taste."),
      { ...say("Underneath, many letters end up alike.", "d, t, s, j, ch and h all become that same held t. Only the spelling tells them apart."), ends: "ㄷㅌㅅㅈㅊㅎ" },
      read("빛", "Light."),
      read("낮", "Daytime."),
      read("앞", "In front.", "p closes your lips, just as b did. What does this say?"),
      build("한글", "Now write the name of this alphabet: han-geul.", "Hangul."),
      phrase("밥 하나 주세요", "Ask for one rice.", "Rice, one, please give me.", ["물", "책"]),
      find("A restaurant window. Tap what you can read.", "밥", "rice", ["떡", "찌개"]),
      end("You know every place a letter can go.", "Next time, letters that come in pairs:", "빵")
    ] },

    { about: "letters in pairs",
      words: [["빵", "bread"], ["딸기", "strawberry"], ["토끼", "rabbit"], ["꽃", "flower"], ["쌀", "uncooked rice"], ["찌개", "stew"], ["김치찌개", "kimchi stew"], ["딸기 우유 하나 주세요", "one strawberry milk, please"]],
      steps: [
      read("한국", "Korea."),
      build("밥", "How would you write rice?", "Lips closed at both ends."),
      meet("ㅃ", "b, twice. Tighten your lips and let no air out."),
      read("바 파 빠", "Soft, with air, then tight.", "Same lips, three ways. Say them in a row."),
      build("빵", "How would you write ppang?", "Bread."),
      meet("ㄸ", "d, twice. Tight, with no air."),
      build("딸기", "Two blocks: ttal-gi.", "A strawberry."),
      meet("ㄲ", "You know the idea by now. g, twice."),
      build("토끼", "Two blocks: to-kki.", "A rabbit."),
      read("꽃", "A flower."),
      meet("ㅆ", "s, twice. Sharper than s."),
      read("쌀", "Rice, before it's cooked."),
      meet("ㅉ", "j, twice. The last pair."),
      read("찌개", "A stew."),
      build("김치찌개", "Now write kimchi stew: gim-chi-jji-gae.", "Four blocks, and dinner is ordered."),
      phrase("딸기 우유 하나 주세요", "Ask for one strawberry milk.", "Strawberry, milk, one, please give me.", ["커피"]),
      find("A bakery window. Tap what you can read.", "빵", "bread", ["과자", "사과"]),
      end("Thirty-three letters.", "Only seven to go, and nobody has to tell you how they sound. Next time:", "사과")
    ] },

    { about: "two vowels in one breath",
      words: [["과자", "snack"], ["뭐", "what"], ["병원", "hospital"], ["귀", "ear"], ["의자", "chair"], ["돼지", "pig"], ["웨이터", "waiter"], ["회사", "company, office"], ["사과", "apple"], ["사과 주스 하나 주세요", "one apple juice, please"]],
      steps: [
      read("토끼", "A rabbit."),
      build("빵", "How would you write bread?", "p, twice, and ng underneath."),
      combine("ㅗㅏ", "ㅘ", "Say o, then a, in one breath.", "The two letters simply stand together."),
      build("과자", "Two blocks: gwa-ja.", "A snack: crisps, biscuits, anything that crunches."),
      combine("ㅜㅓ", "ㅝ", "So what is this one?", "u, then eo, in one breath."),
      read("뭐", "What, as in what's that?"),
      read("병원", "A hospital."),
      combine("ㅜㅣ", "ㅟ", "And u with i?", "Like the English word we."),
      read("귀", "An ear."),
      combine("ㅡㅣ", "ㅢ", "eu with i, quickly.", "Start with flat lips and finish in a smile."),
      build("의자", "Two blocks: ui-ja.", "A chair."),
      combine("ㅗㅐ", "ㅙ", "o with ae. Say it fast.", "Like the start of wedding."),
      read("돼지", "A pig."),
      combine("ㅜㅔ", "ㅞ", "u with e. Does it remind you of something?", "It sounds like the last one."),
      read("웨이터", "A waiter."),
      combine("ㅗㅣ", "ㅚ", "The odd one out: o with i has drifted, and joined the last two. So how do you say it?", "Three spellings, one sound: the start of wedding."),
      read("회사", "A company, or the office. Say hwe-sa."),
      build("사과", "Now write sa-gwa.", "An apple."),
      phrase("사과 주스 하나 주세요", "Ask for one apple juice.", "Apple, juice, one, please give me.", ["우유"]),
      { kind: "menu", ask: "A fruit stall. Nothing is out of reach now. Say each, then tap it to check.", items: [
        ["사과", "5,000", "apples"], ["딸기", "8,000", "strawberries"], ["배", "6,000", "pears"], ["토마토", "4,000", "tomatoes"]] },
      end("That's all 40 letters.", "Next time there is nothing new. Only a street in Seoul, starting underground:", "지하철")
    ] },

    { about: "a street in Seoul, nothing new", title: "a street in Seoul",
      words: [["지하철", "subway"], ["출구", "exit"], ["화장실", "toilets"], ["은행", "bank"], ["약국", "pharmacy"], ["빵집", "bakery"], ["꽃집", "flower shop"], ["커피 하나 빵 하나 주세요", "one coffee, one bread, please"]],
      steps: [
      say("Nothing new today.", "Only a morning in Seoul. Every sign is made of things you already know, so take your time."),
      read("지하철", "The subway."),
      { kind: "menu", ask: "On the train. Read each stop, then tap it to check.", items: [
        ["신촌", "", "shin-chon"], ["시청", "", "shi-cheong"], ["명동", "", "myeong-dong"], ["강남", "", "gang-nam"], ["잠실", "", "jam-shil"]] },
      read("출구", "The way out.", "You get off. Which sign do you follow?"),
      read("화장실", "The toilets. Worth knowing in any language."),
      { kind: "menu", ask: "Up on the street. Say each sign, then tap it.", items: [
        ["은행", "", "bank"], ["약국", "", "pharmacy"], ["병원", "", "hospital"], ["꽃집", "", "flower shop"], ["카페", "", "café"], ["빵집", "", "bakery"]] },
      build("안녕", "A friend waves from across the street. Write hi.", "You found each other."),
      phrase("커피 하나 빵 하나 주세요", "At the bakery. Ask for one coffee and one bread.", "Coffee, one, bread, one, please give me.", ["물"], "Each thing first, then how many. Please comes last."),
      read("보라", "Purple. It has been on the front page all along.", "And one last word, to finish."),
      end("You can read Korean.", "Slowly, and not every word means something yet. But no sign is closed to you now.")
    ] }
  ];

  return { list };
})();
if (typeof module !== "undefined") module.exports = Lessons;
