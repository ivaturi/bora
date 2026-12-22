// The unit tests, after every three lessons, and the final tests at the end of a level. Each comes in the same three
// steps as a lesson quiz: look, try, explain. Unit tests have six questions a step, final tests ten.
const TestQuizzes = (() => {
  const { pick, lab, explore, build, explain, free, order, big, grid, show } = Questions;
  const ALL = "ㄴㅁㅂㅅㄱㅇㄹㅈㅎㄲㅏㅗㅣㅜㅓㅕㅐㅘ";

  const units = [
    // Lessons 1 to 3
    [[
      pick("Say all four slowly. Which one doesn't need your lips?", ["나", ["마", "ma. Your lips met. Try it again and feel them."], ["바", "ba. Your lips met. Try it again and feel them."], ["모", "mo. Your lips met, and then went round."]],
        "For n your tongue does the work. The shape of ㄴ is that tongue, tip up.", grid),
      pick("ㅁ is a closed mouth, saying m. Which letter grew out of it?", ["ㅂ", ["ㄴ", "Say n. Are your lips doing anything?"], ["ㅅ", "Say s. The air goes past your teeth, not your lips."]],
        "m and b both happen at the lips, so ㅁ and ㅂ share a shape.", big),
      explore("Swap letters, and feel which part of your mouth starts each block.", "나", "ㄱㄴㅅㅁㅏㅣ", 5, "ㄱ and ㄴ are two drawings of the same thing. What is it?",
        ["the tongue", ["the lips", "Say 가 and 나. Do your lips move first?"], ["a tooth", "That one is ㅅ."]], "Up at the back for ㄱ, up at the front for ㄴ."),
      pick("Three of these stand up straight. Which one lies down?", ["고", ["기", "ㅣ is as tall as they come."], ["가", "ㅏ is tall."], ["나", "ㅏ is tall."]], "The vowel decides the shape of the block.", grid),
      pick("Something in your room is about to bite you. Which one?", ["모기", ["나비", "na-bi. It only flutters."], ["고기", "go-gi. You'd bite that, not the other way round."]], "mo-gi, a mosquito."),
      pick("Your chocolate may come from this country in West Africa. Which is it?", ["Ghana", ["Guinea", "Not far away. But is the first vowel ee?"], ["Gabon", "A good start. How does it go on?"]], "ga-na.", show("가나"))
    ], [
      lab("This says na. Change one letter to make it say no.", "나", "노", "ㄴㅁㅏㅗㅣ", "Did you see the vowel slide underneath? A flat vowel always does."),
      pick("Guess before you look. Put ㅅ and ㅗ together: where does ㅗ go?", ["under ㅅ", ["beside ㅅ", "That's where a tall vowel stands, as in 사. Is ㅗ tall?"]],
        "A flat vowel lies under, a tall one stands beside.", { reveal: "소" }),
      lab("This says to. Make it say shi, and say every stop before you tap.", "토", "시", "ㅌㅅㅁㅗㅣㅏ", "Whichever way you went, sh only appeared once ㅅ met ㅣ."),
      build("Raw fish, thinly sliced. Write sashimi.", "사시미", "ㄱㅗㄴ", "Say sa, shi, mi.", "The same ㅅ twice, and it changed its sound by itself."),
      pick("An Italian crowd is shouting. What do they want somebody to do?", ["live long: viva", ["have a beaver", "How does the word end?"], ["feed the baby", "How does the word end?"]], "bi-ba. No v in Korean, so b does both.", show("비바")),
      pick("Ancient Romans wore one to a party. What is it?", ["a toga", ["a tiger", "Look at the first vowel. Is it flat?"], ["a tie", "Count the blocks."]], "to-ga.", show("토가"))
    ], [
      explain("A friend asks why ㅏ goes beside ㄴ, but ㅗ goes under it. Explain it out loud.", "Every block fills a square. A tall vowel leaves room at the side, a flat one leaves room above.",
        "Draw ㄴ on your palm, then put ㅗ beside it, and then under it. Which one fits a square?", "나 노"),
      pick("Follow your mouth. Lips closed and humming, then ee. Air past your teeth, then oh. What did you say?", ["미소", ["비소", "bi-so. Did your lips hum, or burst?"], ["미고", "mi-go. Did the second one hiss?"]], "mi-so, a smile. Your mouth ended up nearly there."),
      pick("Roses have these, and they hurt. How do you say the word?", ["ga-shi", ["ga-si", "Say the end quickly. What does s do before ee?"], ["na-shi", "Where is your tongue: front, or back?"]], "A thorn. You read a word before you knew it.", show("가시")),
      pick("Six consonants and three vowels so far. How many blocks can you make with them?", ["eighteen", ["nine", "That's how many letters. ㄴ alone makes three blocks: 나, 노, 니."], ["six", "ㄴ alone makes three blocks: 나, 노, 니. And the other five?"]], "Six times three. Every new letter from here multiplies."),
      build("An island next to Trinidad. Write Tobago.", "토바고", "ㅁㅣㄴ", "Say to, ba, go.", "The other island is harder. Wait until you've met r."),
      free("Invent a magic word, at least three blocks. Say it as if you meant it.", "ㄴㅂㅁㅌㅅㄱㅏㅗㅣ", 3, "If nothing happened, check the vowels.")
    ]],

    // Lessons 4 to 6
    [[
      pick("ㅏ is a tall line pointing right. Which way does eo point?", ["left", ["up", "That one is o: 오. It lies flat."], ["down", "That one is u: 우. It lies flat."]],
        "a and eo mirror each other, and so do o and u. Four vowels, one idea turned around.", { reveal: "어" }),
      explore("Swap letters, and compare ㅇ with ㅎ.", "아", "ㅇㅎㅏㅓㅗㅜ", 5, "What did the lid on the circle add?",
        ["breath", ["a hum", "Put a hand on your throat, then in front of your mouth. Which one feels it?"], ["nothing", "Say 아, then 하, against your palm."]], "ㅇ is an open throat with no sound. ㅎ lets the air through."),
      pick("ㄴ, ㄷ, ㅌ: one place in your mouth, and one more stroke each time. What grows?", ["the burst of air", ["the roundness of your lips", "Say na, da, ta. Do your lips change?"], ["the length of the vowel", "Say na, da, ta. Clap them. Is one longer?"]], "It hums, it lets go, it puffs. You can see how strong a sound is.", show("ㄴㄷㅌ")),
      pick("버스 and 주스 both end in 스. Why?", ["English ends them in s", ["both are plurals", "One bus, one juice. Is anything plural?"], ["both are drinks", "I wouldn't drink the bus."]], "A last s can't stand alone, so it takes ㅡ along."),
      pick("Which one belongs on a stage?", ["피아노", ["피자", "pi-ja. It belongs in a box."], ["파도", "pa-do, a wave. It belongs in the sea."]], "pi-a-no."),
      pick("You sink into it after work. What is it?", ["a sofa", ["soap", "That would need a last block that says almost nothing. Does it?"], ["a soup", "Look at the first vowel. Which way does it point?"]], "so-pa. p stands in for f, as in coffee.", show("소파"))
    ], [
      lab("This says na. Make it say mu. Before each tap, say what you expect.", "나", "무", "ㄴㅁㅂㅏㅗㅜ", "Two changes, and every stop on the way was a real block."),
      pick("Follow your mouth. Tongue up, humming, then ah. Lips closed, humming, then oo. What did you say?", ["나무", ["나비", "A good start. But do your lips hum in the second block?"], ["모자", "There your lips close first. Here your tongue goes first."]], "na-mu, a tree. You read it with your mouth."),
      build("Write Sydney. There's no vowel after the d, but a block needs one. Which says almost nothing?", "시드니", "ㅌㅏㅜ", "Say shi, then a very short d, then ni.", "shi-deu-ni. ㅡ is what Korean reaches for when there's no vowel."),
      pick("A windy city on a lake, with very deep pizza. Which one?", ["Chicago", ["Seattle", "How does it end?"], ["San Diego", "Count the blocks."]], "shi-ka-go. Say it with an American friend and it's nearly the same.", show("시카고")),
      lab("This says heo. Make it say keu.", "허", "크", "ㄱㅋㅎㅓㅜㅡ", "This block stands at the end of cake, fork and mike."),
      pick("You wear it in January. What is it?", ["a scarf", ["a skirt", "Is there a t at the end?"], ["skates", "On your feet, perhaps. Does it end in p or t?"]], "seu-ka-peu. One beat in English. The f became p, and both ends took ㅡ.", show("스카프"))
    ], [
      explain("A friend says Korean must have thousands of characters to learn. Explain what a block really is.", "Each block is one beat of speech, spelled with letters. There are 40 letters, and they pack into squares.",
        "Show them 나. Cover ㅏ, then cover ㄴ. Two letters, one square.", "나무"),
      build("Write Nokia. The last a stands alone, so what keeps its seat?", "노키아", "ㄱㅓㅎ", "Say no, ki, a.", "no-ki-a. The silent circle does its job."),
      pick("How many blocks does Korean need for the English word disk?", ["three", ["one", "One block, one vowel. Could it end in s and k?"], ["two", "Neither s nor k can stand alone here. What does each one need?"]], "di-seu-keu. Count the lonely consonants and you know the length.", { reveal: "디스크" }),
      build("Czechs call their capital Praha. Write it.", "프라하", "ㅂㅜㅓ", "Say a very short peu, then ra, ha.", "peu-ra-ha. Koreans use the Czech name, not the English one."),
      pick("The largest country in the world. Can you hear which language Korean borrowed it from?", ["from English: Russia", ["from Russian: Rossiya", "Which would start with ro. What does this start with?"], ["from French: Russie", "Which would end in ee. What does this end in?"]], "reo-shi-a. The first vowel gives it away.", show("러시아")),
      free("Write your own name, as near as you can get. Then read it back as a stranger would.", "ㄴㅂㅁㅌㅅㄱㅇㄹㄷㅈㅋㅍㅎㅏㅗㅣㅜㅡㅓ", 1, "That is how someone in Seoul would say you.")
    ]],

    // Lessons 7 to 9
    [[
      pick("ㅗ gets one more stroke and becomes ㅛ. What did the stroke add?", ["a y in front", ["a puff of air", "That's what it does to ㄱ. Vowels follow another rule."], ["a longer o", "Say 오, then 요. Is it only longer?"]], "On a vowel, a stroke says y. On a consonant, it says air."),
      explore("Add strokes and take them away, on top and underneath.", "조", "ㅇㅈㅊㅗㅛㅜㅠ", 6, "Which of these has a y in it?",
        ["뉴", ["초", "The extra stroke is on the consonant. What does it add there?"], ["누", "One short stroke. How many does a y need?"]], "Look at where the stroke is, and you know what it does."),
      pick("Someone asks if you're hungry, and you nod politely. Which one do you say?", ["예", ["야", "ya. That's hey, and it isn't polite."], ["요", "yo. It ends many polite sentences, but it can't be one."]], "ye. Yes, politely.", big),
      pick("One of these you can pour. Which?", ["우유", ["치즈", "chi-jeu. Only when it's melted."], ["노래", "no-rae, a song."]], "u-yu, milk."),
      pick("The waiter brings it before anything else. What is it?", ["the menu", ["a minute", "It may take one. How does this end?"], ["the money", "That goes the other way. Look at the last vowel."]], "me-nyu.", show("메뉴")),
      pick("Say 게, then 개. Can you hear which is which?", ["no, they sound alike", ["yes, easily", "Then your ears are finer than most. What do they do when two sounds are the same?"]], "gae is a dog, ge is a crab. Most people say them the same way, so here your eyes do the work.")
    ], [
      lab("This says ja. Make it say che.", "자", "체", "ㅅㅈㅊㅏㅓㅐㅔ", "A stroke for the air, a mirror, and ㅣ to lean on. Each did one thing."),
      build("Llamas and mountains. Write Peru.", "페루", "ㅂㅐㅗ", "Say pe, then ru. This e is ㅓ leaning on ㅣ.", "pe-ru."),
      pick("기차 is a train, and 표 is a ticket. So what are you holding?", ["a train ticket", ["a timetable", "Which part would say time?"], ["a toy train", "Which part would say toy?"]], "gi-cha-pyo. Put the bus in front instead, and it still works.", show("기차표")),
      pick("Saxophones, late at night. What are you listening to?", ["jazz", ["cheese", "That's 치즈. Compare both blocks."], ["the news", "That's 뉴스. Compare both blocks."]], "jae-jeu.", show("재즈")),
      pick("You have a drawer full of them. What are they?", ["T-shirts", ["teaspoons", "A good start. What does the second block start with?"], ["tissues", "Those are 휴지. Read the last block."]], "ti-syeo-cheu. The y turns s into sh, as ㅣ does.", show("티셔츠")),
      order("Back at the café from lesson 7. Order two things in one sentence.", ["커피", "피자", "토스트"], 2, "In lesson 7 you could only read the menu.")
    ], [
      explain("Explain one small stroke: what does it do to ㄱ, and what does it do to ㅏ?", "On a consonant it adds air: ㄱ becomes ㅋ. On a vowel it adds a y in front: ㅏ becomes ㅑ.", "Say 가 and 카 to your palm. Then say 아 and 야, and feel your tongue.", "ㄱ ㅏ"),
      pick("Someone forgot a stroke on this sign. What should it say?", ["주세요", ["조세요", "That turns a vowel. Only a stroke is missing."], ["주시요", "That takes away one more. Which letter needs another line?"]], "eo with a line beside it is e. You're reading well enough to correct a sign.", show("주서요")),
      build("Write tornado. Four beats, and the third is only ee.", "토네이도", "ㅐㅏㄹ", "Say to, ne, i, do.", "Say -nay- slowly and you'll hear both: e, then i."),
      build("Write sports. How many times will you need ㅡ?", "스포츠", "ㅂㅈㅜ", "Say seu, po, cheu. The ts at the end is one letter with a puff.", "Twice. Korean hears the ts as ㅊ."),
      pick("It's milky, and it comes with a small spoon. What did you order?", ["a caffè latte", ["a cafeteria", "Read the last two blocks."], ["a carrot tea", "The first two blocks are a place you know."]], "ka-pe-ra-te. The 카페 in front is the coffee house itself.", show("카페라테")),
      free("Write the title of a song nobody has sung yet. Three blocks at least.", "ㄴㅁㅂㅅㄱㅇㄹㅊㅋㅎㅏㅗㅣㅜㅓㅑㅕㅛㅠㅐㅔ", 3, "Now it only needs a tune.")
    ]],

    // Lessons 10 to 12
    [[
      pick("Light, a comb, a debt. Say all three. What do you notice?", ["they sound the same", ["the last is longest", "Try it with your eyes shut. Is it?"], ["one ends in ch", "It's written ch. But can ch stay shut?"]], "All three end in the same held t. Only the spelling tells light from debt.", show("빛 빗 빚")),
      explore("Change what's underneath, and try to hold each ending.", "발", "ㄴㄹㅁㅇㄱㅂ", 5, "Which of these can you hold for as long as you have breath?",
        ["밤", ["박", "Your tongue shut the air in. Nothing comes out."], ["밥", "Your lips shut the air in. Nothing comes out."]], "ㄴ, ㄹ, ㅁ and ㅇ sing on. The others stop."),
      pick("You're hungry. Which door do you open?", ["빵", ["방", "bang, a room. No smell of baking there."], ["강", "gang, a river."]], "ppang. The tight one is bread.", big),
      pick("Read the whole order. How many drinks will come?", ["one", ["two", "딸기 and 우유 stand together. What sort of milk is it?"]], "Strawberry milk, one, please. The number tells you where a thing ends.", show("딸기 우유 하나 주세요")),
      pick("Turn your phone upside down. Which one still says the same?", ["응", ["곰", "It becomes a door: 문."], ["강", "Try it. Does the vowel end up on the right side?"]], "eung. It's how you say yes to a friend, from either side of the table.", big),
      pick("손 is a hand and 발 is a foot. 목 is a neck. So what is this?", ["a wrist", ["a glove", "What was 목?"], ["a handshake", "What was 목?"]], "The neck of the hand. An ankle is 발목, the neck of the foot.", show("손목"))
    ], [
      lab("This says bal, a foot. Make it say bom.", "발", "봄", "ㄴㄹㅁㅏㅗㅜ", "bom is spring. Two taps from a foot."),
      build("Write computer. The middle beat needs a y.", "컴퓨터", "ㅜㄱㅏ", "Say keom, pyu, teo.", "keom-pyu-teo. Air three times: ㅋ, ㅍ, ㅌ."),
      pick("It's loud, and it's above your head. What is it?", ["a helicopter", ["a hospital", "Listen to the end: is there a p-t in there?"], ["a helmet", "Not that kind of above. Count the blocks."]], "hel-li-kop-teo. Read the parts, and the word arrives.", show("헬리콥터")),
      build("Write hotel. English leans on the end of it. Does Korean need more than two blocks?", "호텔", "ㄷㅓㄴ", "Say ho, then tel.", "ho-tel. Two beats, two blocks."),
      pick("You bought tickets months ago, and tonight's the night. What is it?", ["a concert", ["a contest", "How does the last block start?"], ["concrete", "Listen for an r. Is there one?"]], "kon-seo-teu.", show("콘서트")),
      pick("물 is water, and 고기 is meat. What swims past?", ["a fish", ["a water buffalo", "It swims, I suppose. But this is what Koreans call something in every river."], ["a wet steak", "That's word for word. What is it while it's still alive?"]], "Water meat. Put together, the g goes tight: mul-kko-gi.", show("물고기"))
    ], [
      build("Write hamburger. Three beats, and the h-a sounds like ae.", "햄버거", "ㅏㅔㅍ", "Say haem, beo, geo.", "haem-beo-geo. Lunch is served."),
      pick("한국 is Korea. Add 어, language, and say it quickly. Where does the k go?", ["into the next block", ["it disappears", "Say it once more, quickly. Something is still there."], ["it turns into ng", "That happens before m or n. What comes next here?"]],
        "han-gu-geo. The circle's seat was empty, so the k moved in.", show("한국어")),
      pick("It smells of fresh bread, but the sign says something odd. What should it say?", ["빵집", ["방", "That's still a room. Which letter lost its twin?"], ["밤집", "A house of night? Which letter lost its twin?"]], "One ㅂ is a room, two are bread.", show("방집")),
      explain("Underneath, ㄷ ㅌ ㅅ ㅈ ㅊ ㅎ all say the same t. Isn't that a badly made alphabet? Defend it.", "The spelling keeps the word recognisable, even when your ears can't. And as soon as a vowel follows, the hidden sound comes back.",
        "Think of 옷. On its own it ends in t, but add 이 and the s returns.", "빛 빗 빚"),
      order("You're very hungry. Order three things, politely.", ["라면", "김치", "우유", "빵"], 3, "The longest thing you've said in Korean so far, and please came only once."),
      free("Write what you'd want a whole stadium to shout. Then say it, not too quietly.", "ㄴㅁㅂㅅㄱㅇㄹㅎㅃㄲㅏㅗㅣㅜㅕㅐ", 2, "Fifty thousand people could read that off a screen.", true)
    ]],

    // Lessons 13 and 14
    [[
      pick("ㅗ teams up with ㅏ to make ㅘ. Who does ㅜ team up with?", ["ㅓ", ["ㅏ", "Korean never writes those two together. Who is the mirror of ㅏ?"], ["ㅡ", "Two flat ones can't share a block. Look for a tall one."]], "o and a play together, u and eo play together. They never swap.", { size: "big", reveal: "ㅝ" }),
      explore("Try the vowels that are made of two, and watch where the parts sit.", "구", "ㄱㅇㅜㅡㅟㅢㅝ", 5, "How are they all built?",
        ["flat first, then tall", ["tall first, then flat", "Say 귀. Which sound comes first, u or i?"], ["two flat ones", "Then nothing would stand at the side. Look at 귀 again."]], "You read them the way you write them: underneath first, then the side."),
      pick("You have a headache. Which sign do you look for?", ["약국", ["은행", "eun-haeng, a bank. That may give you one."], ["꽃집", "kkot-jip, a flower shop. Kind, but no help."]], "yak-guk, a pharmacy."),
      pick("노래 is a song, and 방 is a room. What happens in here?", ["karaoke", ["a choir rehearsal", "Close. But this room is for you and your friends."], ["silence", "With a song on the door?"]], "A song room. Every street has one.", show("노래방")),
      pick("Palm trees, volcanoes and flower garlands. Where are you?", ["Hawaii", ["Havana", "Read the middle block. Two vowels in one breath."], ["Hanoi", "Read the middle block. Two vowels in one breath."]], "ha-wa-i.", show("하와이")),
      pick("Read the whole sentence. How many things will arrive?", ["two", ["one", "하나 appears twice. What stands before each?"], ["four", "There are four words before please. Which of them are things?"]], "Coffee, one, bread, one, please.", show("커피 하나 빵 하나 주세요"))
    ], [
      lab("This says no. Make it say mwo.", "노", "뭐", "ㄴㅁㅗㅘㅜㅝ", "mwo? What? Useful in every conversation."),
      build("White dress, cake, tears. Write wedding.", "웨딩", "ㅐㄴㅌ", "Say we, then ding. This one is ㅜ with ㅔ.", "we-ding. The ear would accept 왜 or 외 as well. The dictionary wouldn't."),
      pick("You sing in it, and nobody complains. What is it?", ["the shower", ["a chauffeur", "Read the second block. Is there an f?"], ["a show", "One block too many."]], "sya-wo.", show("샤워")),
      pick("You step into a lift, and one button says this. Which way does it take you?", ["down", ["up", "What was 하 in the subway?"], ["nowhere", "Where was the iron, in the subway?"]], "ji-ha, below the earth. On a lift it often says only B.", show("지하")),
      pick("남 is south, 대 is big and 문 is a door. What are you standing in front of?", ["the great south gate", ["a southern hotel", "Which part would say hotel?"], ["the door to a big room", "Which part would say room?"]], "nam-dae-mun, in the middle of Seoul for over six hundred years.", show("남대문")),
      build("It comes from Scotland, in a small glass. Write whisky.", "위스키", "ㄱㅢㅜ", "Say wi, a short seu, then ki.", "wi-seu-ki. With or without the e, Korean doesn't care.")
    ], [
      explain("Teach the whole alphabet in one minute. What are the few ideas behind all 40 letters?", "A few shapes drawn from the mouth. A stroke adds air, doubling makes it tight. Vowels mirror each other, take a stroke for y, and stand together.",
        "Start with ㄱ, ㅋ and ㄲ, and let them tell you what changed.", "ㄱ ㅋ ㄲ"),
      build("Fjords and long winters. Write Norway.", "노르웨이", "ㅐㄷㅜ", "Say no, a short reu, then we, i.", "no-reu-we-i."),
      pick("한국 is Korea, 미국 is America and 태국 is Thailand. What does 국 tell you?", ["it's a country", ["it's far away", "Is Korea far away from Korea?"], ["it's soup", "국 can be soup, and in a restaurant it would be. But here?"]], "Look for it at the end of a name.", { show: "국" }),
      pick("In autumn, a street in Seoul smells terrible, and people blame the 은행. The banks?", ["it must mean something else too", ["yes, the banks", "Do banks smell more in autumn? What does fall in autumn?"]], "It's also the ginkgo, a tree that lines the streets and drops its fruit. The sentence tells you which."),
      pick("What's for pudding?", ["a chocolate waffle", ["a chocolate cake", "That's 케이크. Read the second word again."], ["a chocolate apple", "That's 사과. Read the second word again."]], "cho-kol-lit wa-peul.", show("초콜릿 와플")),
      free("Open a shop on that street in Seoul. Write the sign.", ALL, 2, "Somebody walking past could read it, and would know where to find you.", true)
    ]]
  ];

  const finals = [
    // Level 1 · the alphabet
    [[
      build("Go back to the beginning. Write banana, your first word.", "바나나", "ㅁㅗㅓ", "Say ba, na, na.", "Three letters did all of that."),
      pick("토마토 reads the same from both ends. Which of these does too?", ["기러기", ["바나나", "Read it backwards: na-na-ba."], ["어머니", "Read it backwards: ni-meo-eo."]], "gi-reo-gi, a wild goose. It flies the same both ways."),
      pick("Say these to a candle. Which one could blow it out?", ["카", ["까", "Tight, and no air at all. The candle doesn't move."], ["가", "A flicker, perhaps."]], "The stroke is the air.", big),
      pick("Full of short ㅡ, because English left out the vowels. What is it?", ["Christmas", ["Greece", "Greece is 그리스. This one goes on for longer."], ["crayons", "Read on to the end: there's an m in there."]], "keu-ri-seu-ma-seu. Five beats where English has two.", show("크리스마스")),
      pick("The voice on the train says myeong-dong. Where do you get off?", ["명동", ["잠실", "jam-shil. Listen for the start."], ["신촌", "shin-chon. Listen for the start."]], "Both blocks end in a circle, and both circles say ng."),
      pick("Two of these are on the table. Which one is under the street?", ["지하철", ["김치", "gim-chi. Always on the table."], ["밥", "bap, rice."]], "ji-ha-cheol, the subway."),
      pick("Ten songs and one cover. What is it?", ["an album", ["an elbow", "Read the end. What closes it?"], ["a lamp", "Read the first vowel. Is there an l before it?"]], "ael-beom.", show("앨범")),
      explore("Tap every letter once. Which ones change the sound, and which ones only change the look?", "갓", "ㅅㅈㅊㅌㄴㅇ", 6, "Which of these sounds just like 갓?",
        ["같", ["간", "Your tongue is in the same place, but it hums."], ["강", "That's ng, at the very back."]], "ㅅ, ㅈ, ㅊ and ㅌ stop in one place. Your eyes know more than your ears."),
      pick("You hear gim-chi-jji-gae. Which line on the menu is it?", ["김치찌개", ["김치", "Only half of it. What came after?"], ["김밥", "gim-bap. The start fits. How did it go on?"]], "Kimchi stew. You followed four beats with your finger."),
      pick("How many of the alphabet's 40 letters are in 응?", ["two", ["three", "Three places. Are they three different letters?"], ["one", "What is the flat line in the middle?"]], "One circle, silent on top and sounding underneath, with a line between.")
    ], [
      lab("This says shi. Make it say go, and say each stop before you tap.", "시", "고", "ㅅㄱㄴㅏㅗㅣ", "The sh was only there because of ㅣ. Did it turn back into s, or did you change it first?"),
      build("Write idea. Four beats, and some have no consonant.", "아이디어", "ㄴㅗㅜ", "Say a, i, di, eo.", "Three circles, all silent, all needed."),
      lab("This says don, money. Make it say dal.", "돈", "달", "ㄴㄹㅁㅏㅗㅜ", "From money to the moon in two taps."),
      pick("김 is dried seaweed, and 밥 is rice. What's in your lunch box?", ["rice rolled in seaweed", ["seaweed soup", "What would soup be? You've met it."], ["rice cakes", "What was 김?"]], "gim-bap. The name is the recipe.", show("김밥")),
      build("Write Berlin.", "베를린", "ㅐㅏㄷ", "Say be, then reul, then rin.", "be-reul-lin. ㄹ under one block and on top of the next makes a clear l."),
      pick("눈 is snow, and 사람 is a person. Who is in the garden?", ["a snowman", ["a skier", "Snow, and a person. But is he made of flesh?"], ["an eye doctor", "눈 can be an eye, so that's clever. But he's in the garden, and he has a carrot."]], "nun-sa-ram, a snow person.", show("눈사람")),
      pick("Strings, a bow and a chin. What is she playing?", ["the violin", ["the viola", "Very close. What closes the last block?"], ["the piano", "Where would the chin go?"]], "ba-i-ol-lin.", show("바이올린")),
      pick("In English you write in it with a pencil. In Korea, this one needs charging. What is it?", ["a laptop", ["a phone", "Where would the word phone be?"], ["a paper notebook", "How would you charge that?"]], "no-teu-buk. Borrowed words don't always keep their meaning.", show("노트북")),
      build("Green outside, sweet inside. Write melon.", "멜론", "ㅐㅓㅇ", "Say mel, then lon.", "mel-lon. English hears one l. Korean gives it both seats."),
      order("The whole table is looking at you. Order three things in one sentence.", ["커피", "우유", "빵", "라면"], 3, "Everyone gets something, and you said please.")
    ], [
      explain("In 1446 the king's scholars wrote that a wise person could learn this alphabet in a morning. Explain why.", "There aren't 40 things to learn. The shapes show what your mouth does, a stroke changes each sound in the same way, and the vowels are a few lines, turned around.",
        "Pick the one idea that surprised you most, and say what it saved you from learning.", "한글"),
      pick("음 is sound, 악 is music. Say 음악 quickly. What do you hear?", ["eu-mak", ["eum, then ak", "That's how it's written. Say it quickly. Where does the m go?"], ["eu-ak", "Something is still humming in there. Where?"]], "An empty seat never stays empty. You worked that out with the k in 한국어.", show("음악")),
      build("Write Amsterdam. English squeezes the s and the t. What does Korean do?", "암스테르담", "ㅐㄴ", "Say am, a short seu, te, a short reu, dam.", "am-seu-te-reu-dam. Two short ㅡ, right where you expected them."),
      pick("화 is fire, and 산 is a mountain. What should you not climb?", ["a volcano", ["a campsite", "A small fire, perhaps. But this is the mountain itself."], ["a forest fire", "Which part would say forest?"]], "hwa-san. You didn't need a dictionary.", show("화산")),
      pick("One sign at the station is broken. What should it say?", ["지하철", ["시하철", "That takes something away. What fell off the last block?"], ["지하절", "That's what it says now. Which consonant lost its hat?"]], "One stroke, and the subway turns into nothing at all.", show("지하절")),
      build("Hills, fog and a red bridge. Write San Francisco.", "샌프란시스코", "ㅔㅂ", "Say saen, a short peu, ran, shi, a short seu, ko.", "Six blocks. English needed four beats."),
      explain("What can you do now, and what can't you do yet? Explain it honestly.", "I can say almost any sign aloud. I understand the ones that are borrowed, or built from parts I know. The rest are sounds until I learn the word, and where blocks meet, some sounds still shift.",
        "Look at any Korean text you can find. Point at one word you can read and understand, and one you can only read.", "글"),
      pick("It piles up before a deadline. What does this person have too much of?", ["stress", ["strings", "Read the last two blocks."], ["street food", "Can one have too much? Read the last two blocks."]], "seu-teu-re-seu. One beat in English, four in Korean. Even the word is longer when you have it.", show("스트레스")),
      pick("비빔 means mixed. You're hungry, and you know the second half. What is it?", ["mixed rice", ["mixed bread", "That would be 빵."], ["mixed soup", "That would be 국."]], "bi-bim-bap. You've probably eaten it without reading it.", show("비빔밥")),
      free("Last one. Write any word you like, and read it aloud.", ALL, 2, "You wrote it, you read it, and nobody had to help.", true)
    ]]
  ];

  return { units, finals };
})();
if (typeof module !== "undefined") module.exports = TestQuizzes;
