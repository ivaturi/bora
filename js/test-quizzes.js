// The unit tests, after every three lessons, and the final tests at the end of a level. Each comes in the same three
// steps as a lesson quiz: look, try, explain. Every test covers all of the level so far, so it gets longer the further you are:
// 6, 8, 10, 12 and 14 questions a step for the units, 16 for the final tests. Questions on earlier lessons are spread through it.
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

    // After lesson 6: lessons 4 to 6, and everything before
    [[
      pick("ㅏ is a tall line pointing right. Which way does eo point?", ["left", ["up", "That one is o: 오. It lies flat."], ["down", "That one is u: 우. It lies flat."]],
        "a and eo mirror each other, and so do o and u. Four vowels, one idea turned around.", { reveal: "어" }),
      pick("Say all three. Which one starts with sh?", ["시", ["사", "sa. A plain s."], ["수", "su. Round lips, but still a plain s."]], "Only ㅣ pulls s into sh. You met that in lesson 3, and the new vowels don't change it.", big),
      explore("Swap letters, and compare ㅇ with ㅎ.", "아", "ㅇㅎㅏㅓㅗㅜ", 5, "What did the lid on the circle add?",
        ["breath", ["a hum", "Put a hand on your throat, then in front of your mouth. Which one feels it?"], ["nothing", "Say 아, then 하, against your palm."]], "ㅇ is an open throat with no sound. ㅎ lets the air through."),
      pick("ㄴ, ㄷ, ㅌ: one place in your mouth, and one more stroke each time. What grows?", ["the burst of air", ["the roundness of your lips", "Say na, da, ta. Do your lips change?"], ["the length of the vowel", "Say na, da, ta. Clap them. Is one longer?"]], "It hums, it lets go, it puffs. You can see how strong a sound is.", show("ㄴㄷㅌ")),
      pick("버스 and 주스 both end in 스. Why?", ["English ends them in s", ["both are plurals", "One bus, one juice. Is anything plural?"], ["both are drinks", "I wouldn't drink the bus."]], "A last s can't stand alone, so it takes ㅡ along."),
      pick("Which one belongs on a stage?", ["피아노", ["피자", "pi-ja. It belongs in a box."], ["파도", "pa-do, a wave. It belongs in the sea."]], "pi-a-no."),
      pick("ㅜ and ㅡ came after lesson 2. Where do they stand in a block, and how do you know?", ["underneath, they're flat", ["beside, they're new", "New, but look at their shape. Is it tall?"]], "A rule about shapes also covers letters you hadn't met yet.", show("무 스")),
      pick("You sink into it after work. What is it?", ["a sofa", ["soap", "That would need a last block that says almost nothing. Does it?"], ["a soup", "Look at the first vowel. Which way does it point?"]], "so-pa. p stands in for f, as in coffee.", show("소파"))
    ], [
      lab("This says na. Make it say mu. Before each tap, say what you expect.", "나", "무", "ㄴㅁㅂㅏㅗㅜ", "Two changes, and every stop on the way was a real block."),
      lab("This says mo. Make it say bi, and name every stop.", "모", "비", "ㅁㅂㅍㅗㅓㅣ", "bi, rain. Lips the whole way: humming, bursting."),
      pick("Follow your mouth. Tongue up, humming, then ah. Lips closed, humming, then oo. What did you say?", ["나무", ["나비", "A good start. But do your lips hum in the second block?"], ["모자", "There your lips close first. Here your tongue goes first."]], "na-mu, a tree. You read it with your mouth."),
      build("Write Sydney. There's no vowel after the d, but a block needs one. Which says almost nothing?", "시드니", "ㅌㅏㅜ", "Say shi, then a very short d, then ni.", "shi-deu-ni. ㅡ is what Korean reaches for when there's no vowel."),
      pick("A windy city on a lake, with very deep pizza. Which one?", ["Chicago", ["Seattle", "How does it end?"], ["San Diego", "Count the blocks."]], "shi-ka-go. Say it with an American friend and it's nearly the same.", show("시카고")),
      lab("This says heo. Make it say keu.", "허", "크", "ㄱㅋㅎㅓㅜㅡ", "This block stands at the end of cake, fork and mike."),
      build("Up, down, up, down, in the playground. Write seesaw.", "시소", "ㄱㅈㅡ", "Say shi, then so.", "The same ㅅ twice. One says sh, the other doesn't."),
      pick("You wear it in January. What is it?", ["a scarf", ["a skirt", "Is there a t at the end?"], ["skates", "On your feet, perhaps. Does it end in p or t?"]], "seu-ka-peu. One beat in English. The f became p, and both ends took ㅡ.", show("스카프"))
    ], [
      explain("A friend says Korean must have thousands of characters to learn. Explain what a block really is.", "Each block is one beat of speech, spelled with letters. There are 40 letters, and they pack into squares.",
        "Show them 나. Cover ㅏ, then cover ㄴ. Two letters, one square.", "나무"),
      pick("A tiny country with a prince, a casino and very large yachts. Which is it?", ["Monaco", ["Morocco", "Read the middle block. Is there an r?"], ["Mongolia", "Read the last block. And would you sail there?"]], "mo-na-ko. Two blocks from your first lessons and one from lesson 6.", show("모나코")),
      build("Write Nokia. The last a stands alone, so what keeps its seat?", "노키아", "ㄱㅓㅎ", "Say no, ki, a.", "no-ki-a. The silent circle does its job."),
      pick("How many blocks does Korean need for the English word disk?", ["three", ["one", "One block, one vowel. Could it end in s and k?"], ["two", "Neither s nor k can stand alone here. What does each one need?"]], "di-seu-keu. Count the lonely consonants and you know the length.", { reveal: "디스크" }),
      build("Czechs call their capital Praha. Write it.", "프라하", "ㅂㅜㅓ", "Say a very short peu, then ra, ha.", "peu-ra-ha. Koreans use the Czech name, not the English one."),
      pick("The largest country in the world. Can you hear which language Korean borrowed it from?", ["from English: Russia", ["from Russian: Rossiya", "Which would start with ro. What does this start with?"], ["from French: Russie", "Which would end in ee. What does this end in?"]], "reo-shi-a. The first vowel gives it away.", show("러시아")),
      explain("Two families of letters. What is the alphabet telling you by drawing them alike? Explain it out loud.", "Letters made in the same place look related. The first family is made with the lips, the second with the tip of the tongue.", "Say ma, ba, pa, then na, da, ta. Which part of your mouth does the work?", "ㅁㅂㅍ ㄴㄷㅌ"),
      free("Write your own name, as near as you can get. Then read it back as a stranger would.", "ㄴㅂㅁㅌㅅㄱㅇㄹㄷㅈㅋㅍㅎㅏㅗㅣㅜㅡㅓ", 1, "That is how someone in Seoul would say you.")
    ]],

    // After lesson 9: lessons 7 to 9, and everything before
    [[
      pick("ㅗ gets one more stroke and becomes ㅛ. What did the stroke add?", ["a y in front", ["a puff of air", "That's what it does to ㄱ. Vowels follow another rule."], ["a longer o", "Say 오, then 요. Is it only longer?"]], "On a vowel, a stroke says y. On a consonant, it says air."),
      pick("One of these folds up and goes in your pocket. Which?", ["지도", ["지구", "ji-gu, the Earth. You'd need a bigger pocket."], ["바다", "ba-da, the sea."]], "ji-do, a map."),
      explore("Add strokes and take them away, on top and underneath.", "조", "ㅇㅈㅊㅗㅛㅜㅠ", 6, "Which of these has a y in it?",
        ["뉴", ["초", "The extra stroke is on the consonant. What does it add there?"], ["누", "One short stroke. How many does a y need?"]], "Look at where the stroke is, and you know what it does."),
      pick("Someone asks if you're hungry, and you nod politely. Which one do you say?", ["예", ["야", "ya. That's hey, and it isn't polite."], ["요", "yo. It ends many polite sentences, but it can't be one."]], "ye. Yes, politely.", big),
      pick("This has four letters. How many of them do you hear?", ["two", ["four", "Look at the circles. What do they say up there?"], ["three", "There are two circles. Do they do different things?"]], "a-i, a child. The circles only keep the seats.", show("아이")),
      pick("One of these you can pour. Which?", ["우유", ["치즈", "chi-jeu. Only when it's melted."], ["얘기", "yae-gi, a chat. It only flows in a manner of speaking."]], "u-yu, milk."),
      pick("The waiter brings it before anything else. What is it?", ["the menu", ["a minute", "It may take one. How does this end?"], ["the money", "That goes the other way. Look at the last vowel."]], "me-nyu.", show("메뉴")),
      pick("ㄱ has ㅋ, ㄷ has ㅌ and ㅂ has ㅍ. Who does ㅈ have?", ["ㅊ", ["ㅅ", "That's ㅈ without its lid. You need more air, not less lid."], ["ㅎ", "All breath, but it's made in your throat."]], "The fourth pair, built on the same idea.", big),
      pick("You wear one of these on your head. Which?", ["모자", ["바지", "ba-ji, trousers. Only at parties."], ["구두", "gu-du, smart shoes."]], "mo-ja, a hat."),
      pick("Say 게, then 개. Can you hear which is which?", ["no, they sound alike", ["yes, easily", "Then your ears are finer than most. What do they do when two sounds are the same?"]], "gae is a dog, ge is a crab. Most people say them the same way, so here your eyes do the work.")
    ], [
      lab("This says ja. Make it say che.", "자", "체", "ㅅㅈㅊㅏㅓㅐㅔ", "A stroke for the air, a mirror, and ㅣ to lean on. Each did one thing."),
      lab("This says ta. Make it say cho.", "타", "초", "ㅌㅈㅊㅏㅗㅛ", "cho, a candle. Say it to one and it goes out."),
      build("Llamas and mountains. Write Peru.", "페루", "ㅂㅐㅗ", "Say pe, then ru. This e is ㅓ leaning on ㅣ.", "pe-ru."),
      pick("기차 is a train, and 표 is a ticket. So what are you holding?", ["a train ticket", ["a timetable", "Which part would say time?"], ["a toy train", "Which part would say toy?"]], "gi-cha-pyo. Put the bus in front instead, and it still works.", show("기차표")),
      build("Write Cuba the way Cubans say it: kuba.", "쿠바", "ㄱㅠㅗ", "Say ku, then ba.", "No y in it. Korean listened to the Cubans, not to the English."),
      pick("Saxophones, late at night. What are you listening to?", ["jazz", ["cheese", "That's 치즈. Compare both blocks."], ["the news", "That's 뉴스. Compare both blocks."]], "jae-jeu.", show("재즈")),
      pick("You have a drawer full of them. What are they?", ["T-shirts", ["teaspoons", "A good start. What does the second block start with?"], ["tissues", "Those are 휴지. Read the last block."]], "ti-syeo-cheu. The y turns s into sh, as ㅣ does.", show("티셔츠")),
      pick("바다 is the sea, and 사자 is a lion. What is lying on the rocks?", ["a sea lion", ["a shark", "Which part would say shark?"], ["a lion on holiday", "Word for word, nearly. What do people call it?"]], "ba-da-sa-ja. Korean and English had the same idea.", show("바다사자")),
      pick("Two wheels and a lot of noise. What is it?", ["a motorbike", ["a bicycle", "Quieter. Does the first half remind you of an engine?"], ["a car", "Count the wheels."]], "o-to-ba-i: auto and bike, squeezed together.", show("오토바이")),
      order("Back at the café from lesson 7. Order two things in one sentence.", ["커피", "피자", "토스트"], 2, "In lesson 7 you could only read the menu.")
    ], [
      explain("Explain one small stroke: what does it do to ㄱ, and what does it do to ㅏ?", "On a consonant it adds air: ㄱ becomes ㅋ. On a vowel it adds a y in front: ㅏ becomes ㅑ.", "Say 가 and 카 to your palm. Then say 아 and 야, and feel your tongue.", "ㄱ ㅏ"),
      build("Coffee comes from here. Write Ethiopia.", "에티오피아", "ㅐㅎㅓ", "Say e, ti, o, pi, a.", "Five blocks and three silent circles. Every vowel on its own needs one."),
      pick("Someone forgot a stroke on this sign. What should it say?", ["주세요", ["조세요", "That turns a vowel. Only a stroke is missing."], ["주시요", "That takes away one more. Which letter needs another line?"]], "eo with a line beside it is e. You're reading well enough to correct a sign.", show("주서요")),
      build("Write tornado. Four beats, and the third is only ee.", "토네이도", "ㅐㅏㄹ", "Say to, ne, i, do.", "Say -nay- slowly and you'll hear both: e, then i."),
      explain("Korean has no f, no v and no z. What does it do when it borrows a word that has one? Explain it with examples.", "It takes the nearest sound it has. p stands in for f, b for v, and j for z.", "Say the three words here, then the English ones, and listen for what changed.", "커피 비디오 재즈"),
      build("Write sports. How many times will you need ㅡ?", "스포츠", "ㅂㅈㅜ", "Say seu, po, cheu. The ts at the end is one letter with a puff.", "Twice. Korean hears the ts as ㅊ."),
      pick("It's milky, and it comes with a small spoon. What did you order?", ["a caffè latte", ["a cafeteria", "Read the last two blocks."], ["a carrot tea", "The first two blocks are a place you know."]], "ka-pe-ra-te. The 카페 in front is the coffee house itself.", show("카페라테")),
      pick("One of these is your mother, the other your father. You call the one that hums in the middle. Who comes?", ["어머니", ["아버지", "a-beo-ji. Your lips burst there. They don't hum."]], "eo-meo-ni, mother. The hum is ㅁ, as in mama."),
      pick("Someone wants to light a candle. What are they asking for?", ["a lighter", ["a writer", "ㄹ can be r or l, so that's a fair reading. But would a writer help?"], ["a radio", "That's 라디오. Compare the middle."]], "ra-i-teo. It could be either, and the candle decides.", show("라이터")),
      free("Write the title of a song nobody has sung yet. Three blocks at least.", "ㄴㅁㅂㅅㄱㅇㄹㅊㅋㅎㅏㅗㅣㅜㅓㅑㅕㅛㅠㅐㅔ", 3, "Now it only needs a tune.")
    ]],

    // After lesson 12: lessons 10 to 12, and everything before
    [[
      pick("Light, a comb, a debt. Say all three. What do you notice?", ["they sound the same", ["the last is longest", "Try it with your eyes shut. Is it?"], ["one ends in ch", "It's written ch. But can ch stay shut?"]], "All three end in the same held t. Only the spelling tells light from debt.", show("빛 빗 빚")),
      pick("Three of these are drinks. Which one isn't?", ["야구", ["커피", "keo-pi, coffee."], ["우유", "u-yu, milk."], ["주스", "ju-seu, juice."]], "ya-gu, baseball.", grid),
      explore("Change what's underneath, and try to hold each ending.", "발", "ㄴㄹㅁㅇㄱㅂ", 5, "Which of these can you hold for as long as you have breath?",
        ["밤", ["박", "Your tongue shut the air in. Nothing comes out."], ["밥", "Your lips shut the air in. Nothing comes out."]], "ㄴ, ㄹ, ㅁ and ㅇ sing on. The others stop."),
      pick("You're hungry. Which door do you open?", ["빵", ["방", "bang, a room. No smell of baking there."], ["쌀", "ssal, rice before it's cooked. Mind your teeth."]], "ppang. The tight one is bread.", big),
      pick("What does the second block have that the first one doesn't?", ["a quick y", ["a puff of air", "That would be a stroke on the consonant. Which part changed?"], ["another beat", "Clap them. One each?"]], "go, gyo. The stroke was added to the vowel.", show("고 교")),
      pick("Read the whole order. How many drinks will come?", ["one", ["two", "딸기 and 우유 stand together. What sort of milk is it?"]], "Strawberry milk, one, please. The number tells you where a thing ends.", show("딸기 우유 하나 주세요")),
      explore("One place in your mouth, four ways to let go. Try them all.", "나", "ㄴㄷㅌㄸㅏㅗ", 6, "Which one hums?", ["나", ["다", "The air stops, then lets go."], ["따", "The air is held back tightly."]], "n goes out through your nose. The other three stop the air first."),
      pick("Turn your phone upside down. Which one still says the same?", ["응", ["곰", "It becomes a door: 문."], ["강", "Try it. Does the vowel end up on the right side?"]], "eung. It's how you say yes to a friend, from either side of the table.", big),
      pick("One is on the grill, one is on the stove and one is on your arm. Which do you turn over?", ["고기", ["모기", "mo-gi, a mosquito. You'd do something else with that."], ["찌개", "jji-gae, a stew. That one is in a pot."]], "go-gi, meat. One letter apart, so read the first one with care."),
      pick("You close your eyes. Which of these is still there?", ["노래", ["무지개", "mu-ji-gae, a rainbow. You need your eyes for that."], ["모래", "mo-rae, sand. Unless you're lying on it."]], "no-rae, a song."),
      pick("Which block has the most letters in it?", ["빵", ["얘", "Two. However many strokes it has, it's one vowel."], ["아", "Two, and one of them is silent."]], "Three: ㅃ, ㅏ and ㅇ. A double letter counts as one.", big),
      pick("손 is a hand and 발 is a foot. 목 is a neck. So what is this?", ["a wrist", ["a glove", "What was 목?"], ["a handshake", "What was 목?"]], "The neck of the hand. An ankle is 발목, the neck of the foot.", show("손목"))
    ], [
      lab("This says bal, a foot. Make it say bom.", "발", "봄", "ㄴㄹㅁㅏㅗㅜ", "bom is spring. Two taps from a foot."),
      build("There's ice on the lake. Write skate.", "스케이트", "ㅐㄱㅜ", "Say a short seu, then ke, i, teu.", "One beat became four."),
      build("Write computer. The middle beat needs a y.", "컴퓨터", "ㅜㄱㅏ", "Say keom, pyu, teo.", "keom-pyu-teo. Air three times: ㅋ, ㅍ, ㅌ."),
      pick("It's loud, and it's above your head. What is it?", ["a helicopter", ["a hospital", "Listen to the end: is there a p-t in there?"], ["a helmet", "Not that kind of above. Count the blocks."]], "hel-li-kop-teo. Read the parts, and the word arrives.", show("헬리콥터")),
      pick("비 is rain, and 옷 is clothes. What do you put on?", ["a raincoat", ["wet clothes", "Word for word, perhaps. But who would put them on?"], ["an umbrella", "Do you wear an umbrella?"]], "bi-ot. Rain clothes.", show("비옷")),
      build("Write hotel. English leans on the end of it. Does Korean need more than two blocks?", "호텔", "ㄷㅓㄴ", "Say ho, then tel.", "ho-tel. Two beats, two blocks."),
      pick("It's long, and it ends up on your shirt. What is it?", ["spaghetti", ["a scarf", "That's 스카프. Read the second block."], ["a spatula", "Read the last two blocks."]], "seu-pa-ge-ti.", show("스파게티")),
      pick("You bought tickets months ago, and tonight's the night. What is it?", ["a concert", ["a contest", "How does the last block start?"], ["concrete", "Listen for an r. Is there one?"]], "kon-seo-teu.", show("콘서트")),
      lab("This says ba. Make it say kko.", "바", "꼬", "ㅂㅃㄱㄲㅏㅗㅜ", "From the lips to the back of the tongue, and from loose to tight."),
      build("Sun, surf and film stars. Write California.", "캘리포니아", "ㅔㅂ", "Say kael, li, po, ni, a.", "kael-li-po-ni-a. p does the work of f again."),
      pick("반 is half, and 바지 are trousers. What do you wear in summer?", ["shorts", ["one trouser leg", "Half, yes. But cut the other way."], ["a skirt", "That's 치마."]], "Half trousers. ban-ba-ji.", show("반바지")),
      pick("물 is water, and 고기 is meat. What swims past?", ["a fish", ["a water buffalo", "It swims, I suppose. But this is what Koreans call something in every river."], ["a wet steak", "That's word for word. What is it while it's still alive?"]], "Water meat. Put together, the g goes tight: mul-kko-gi.", show("물고기"))
    ], [
      build("Write hamburger. Three beats, and the h-a sounds like ae.", "햄버거", "ㅏㅔㅍ", "Say haem, beo, geo.", "haem-beo-geo. Lunch is served."),
      build("Write Argentina the way Argentines say it, with an h in the middle.", "아르헨티나", "ㅐㅈ", "Say a, a short reu, then hen, ti, na.", "a-reu-hen-ti-na. Korean asked the locals."),
      pick("한국 is Korea. Add 어, language, and say it quickly. Where does the k go?", ["into the next block", ["it disappears", "Say it once more, quickly. Something is still there."], ["it turns into ng", "That happens before m or n. What comes next here?"]],
        "han-gu-geo. The circle's seat was empty, so the k moved in.", show("한국어")),
      pick("It smells of fresh bread, but the sign says something odd. What should it say?", ["빵집", ["방", "That's still a room. Which letter lost its twin?"], ["밤집", "A house of night? Which letter lost its twin?"]], "One ㅂ is a room, two are bread.", show("방집")),
      pick("This can be a pear, a boat or a belly. Your friend ate too much and says it hurts. What does?", ["the belly", ["the pear", "The pear has other worries by now."], ["the boat", "Did your friend eat a boat?"]], "Three words in one block. The sentence does the rest.", show("배")),
      explain("Underneath, ㄷ ㅌ ㅅ ㅈ ㅊ ㅎ all say the same t. Isn't that a badly made alphabet? Defend it.", "The spelling keeps the word recognisable, even when your ears can't. And as soon as a vowel follows, the hidden sound comes back.",
        "Think of 옷. On its own it ends in t, but add 이 and the s returns.", "빛 빗 빚"),
      explain("Why write Korean in blocks, and not all in a row? Explain it, or make a good guess.", "Each block is one beat, so you see the beats of a word at a glance. In a row you'd have to work out where one ends and the next begins.", "Try reading ㅂㅏㄴㅏㄴㅏ, and then read it as it's written here.", "바나나"),
      order("You're very hungry. Order three things, politely.", ["라면", "김치", "우유", "빵"], 3, "The longest thing you've said in Korean so far, and please came only once."),
      pick("Many of the words you know travelled to Korea. Which one travelled the other way?", ["김치", ["커피", "That came in, with the beans."], ["토마토", "That came in, with the plant."]], "gim-chi. Say it anywhere in the world and people know what you mean."),
      build("To be or not to be. Write Shakespeare.", "셰익스피어", "ㅕㅔㅂ", "Say sye, ik, a short seu, pi, eo.", "The k shuts underneath, so it doesn't need a ㅡ of its own. The s does."),
      pick("Something is wrong on this fruit stall. What should the sign say?", ["바나나", ["버나너", "Now two of them are wrong. Which way should they face?"], ["보나노", "Those lie flat. Were they flat in your first lesson?"]], "One vowel was facing the wrong way.", show("바나너")),
      free("Write what you'd want a whole stadium to shout. Then say it, not too quietly.", "ㄴㅁㅂㅅㄱㅇㄹㅎㅃㄲㅏㅗㅣㅜㅕㅐ", 2, "Fifty thousand people could read that off a screen.", true)
    ]],

    // After lesson 14: lessons 13 and 14, and everything before
    [[
      pick("ㅗ teams up with ㅏ to make ㅘ. Who does ㅜ team up with?", ["ㅓ", ["ㅏ", "Korean never writes those two together. Who is the mirror of ㅏ?"], ["ㅡ", "Two flat ones can't share a block. Look for a tall one."]], "o and a play together, u and eo play together. They never swap.", { size: "big", reveal: "ㅝ" }),
      pick("One of these makes you cry while you cook. Which?", ["양파", ["사탕", "sa-tang, a sweet. It makes children stop crying."], ["찌개", "jji-gae, a stew. Only if it's very spicy."]], "yang-pa, an onion."),
      explore("Try the vowels that are made of two, and watch where the parts sit.", "구", "ㄱㅇㅜㅡㅟㅢㅝ", 5, "How are they all built?",
        ["flat first, then tall", ["tall first, then flat", "Say 귀. Which sound comes first, u or i?"], ["two flat ones", "Then nothing would stand at the side. Look at 귀 again."]], "You read them the way you write them: underneath first, then the side."),
      pick("The bear became a door. Now turn this one upside down. What does it say?", ["움", ["몽", "Look at the order. Which letter is on top now?"], ["뭉", "The vowel, yes. But the circle has moved as well."]], "First and last trade places, and ㅗ becomes ㅜ.", { size: "big", show: "몽" }),
      pick("You have a headache. Which sign do you look for?", ["약국", ["은행", "eun-haeng, a bank. That may give you one."], ["회사", "hwe-sa, the office. That may be where you got it."]], "yak-guk, a pharmacy."),
      pick("Say all three. Which one stops dead at the end?", ["집", ["방", "It hums at the back. You can hold it."], ["쌀", "Your tongue stays up, and the l goes on. You can hold it."]], "Your lips shut, and that's the end of it.", big),
      pick("노래 is a song, and 방 is a room. What happens in here?", ["karaoke", ["a choir rehearsal", "Close. But this room is for you and your friends."], ["silence", "With a song on the door?"]], "A song room. Every street has one.", show("노래방")),
      pick("Which two rhyme?", ["달 and 말", ["얘 and 야", "yae, ya. Do they end the same way?"], ["달 and 돌", "dal, dol. Compare the vowels."]], "dal, mal. The moon and a horse."),
      pick("Palm trees, volcanoes and flower garlands. Where are you?", ["Hawaii", ["Havana", "Read the middle block. Two vowels in one breath."], ["Hanoi", "Read the middle block. Two vowels in one breath."]], "ha-wa-i.", show("하와이")),
      pick("One of these purrs when you stroke it. Which?", ["고양이", ["돼지", "dwae-ji, a pig. Wrong sound."], ["토끼", "to-kki, a rabbit. It says very little."]], "go-yang-i, a cat."),
      pick("Look up on a clear night. Which one do you see?", ["별", ["벌", "beol, a bee. Count the short strokes again."], ["볼", "bol, a cheek."]], "byeol, a star. One stroke keeps it from being a bee.", big),
      pick("냉 is cold, and 면 is noodles. What are you having?", ["cold noodles", ["cold milk", "Milk was 우유."], ["cold bread", "Bread was 빵."]], "naeng-myeon. They come with ice in the bowl.", show("냉면")),
      pick("Say each one to a mirror, up close. Which one fogs it up most?", ["하", ["아", "A little warm air. Try the others."], ["까", "Tight. The air stays inside."]], "ㅎ is nothing but breath.", big),
      pick("Read the whole sentence. How many things will arrive?", ["two", ["one", "하나 appears twice. What stands before each?"], ["four", "There are four words before please. Which of them are things?"]], "Coffee, one, bread, one, please.", show("커피 하나 빵 하나 주세요"))
    ], [
      lab("This says no. Make it say mwo.", "노", "뭐", "ㄴㅁㅗㅘㅜㅝ", "mwo? What? Useful in every conversation."),
      build("Write Madrid. What does each d at the end of a beat need?", "마드리드", "ㅌㅜㅂ", "Say ma, a short deu, ri, a short deu.", "ma-deu-ri-deu. ㅡ twice, once for each lonely d."),
      build("White dress, cake, tears. Write wedding.", "웨딩", "ㅐㄴㅌ", "Say we, then ding. This one is ㅜ with ㅔ.", "we-ding. The ear would accept 왜 or 외 as well. The dictionary wouldn't."),
      pick("낮 is daytime, and 잠 is sleep. What are you having?", ["a nap", ["a nightmare", "Which part would say night?"], ["breakfast in bed", "Nice, but which part would say breakfast?"]], "Day sleep. nat-jam.", show("낮잠")),
      pick("You sing in it, and nobody complains. What is it?", ["the shower", ["a chauffeur", "Read the second block. Is there an f?"], ["a show", "One block too many."]], "sya-wo.", show("샤워")),
      pick("콩 is a bean, and 나물 is a dish of greens. What's in the bowl?", ["bean sprouts", ["bean soup", "Soup was 국."], ["bean jam", "Jam was 잼."]], "kong-na-mul. You'll find it beside almost every Korean meal.", show("콩나물")),
      pick("You step into a lift, and one button says this. Which way does it take you?", ["down", ["up", "What was 하 in the subway?"], ["nowhere", "Where was the iron, in the subway?"]], "ji-ha, below the earth. On a lift it often says only B.", show("지하")),
      lab("This says gam, a persimmon. Make it say gong.", "감", "공", "ㄴㅁㅇㅏㅗㅜ", "gong, a ball. Did you pass the bear on the way?"),
      pick("남 is south, 대 is big and 문 is a door. What are you standing in front of?", ["the great south gate", ["a southern hotel", "Which part would say hotel?"], ["the door to a big room", "Which part would say room?"]], "nam-dae-mun, in the middle of Seoul for over six hundred years.", show("남대문")),
      build("Write milkshake.", "밀크셰이크", "ㅔㄱㅑ", "Say mil, a short keu, sye, i, keu.", "Two words in one, and not even a space between them."),
      pick("It carries its child in a pocket. What is it?", ["a kangaroo", ["a camel", "Two humps, no pocket. Read the last block."], ["a canary", "Read the first block. What closes it?"]], "kaeng-geo-ru.", show("캥거루")),
      pick("A fruit and a colour, and hardly anything in English rhymes with it. What is it?", ["an orange", ["a lemon", "That's 레몬. How does this one start?"], ["a plum", "Count the blocks."]], "o-ren-ji. In Korean it rhymes with plenty.", show("오렌지")),
      lab("This says jo. Make it say ttu.", "조", "뚜", "ㅈㅌㄸㅗㅛㅜ", "ttu, ttu, ttu: a phone that nobody answers."),
      build("It comes from Scotland, in a small glass. Write whisky.", "위스키", "ㄱㅢㅜ", "Say wi, a short seu, then ki.", "wi-seu-ki. With or without the e, Korean doesn't care.")
    ], [
      explain("Teach the whole alphabet in one minute. What are the few ideas behind all 40 letters?", "A few shapes drawn from the mouth. A stroke adds air, doubling makes it tight. Vowels mirror each other, take a stroke for y, and stand together.",
        "Start with ㄱ, ㅋ and ㄲ, and let them tell you what changed.", "ㄱ ㅋ ㄲ"),
      build("Write Vietnam.", "베트남", "ㅐㄷㅜ", "Say be, a short teu, then nam.", "b for v, and ㅡ for the lonely t. You could have guessed the spelling."),
      build("Fjords and long winters. Write Norway.", "노르웨이", "ㅐㄷㅜ", "Say no, a short reu, then we, i.", "no-reu-we-i."),
      pick("약 is medicine, as in the pharmacy, and 치 is a tooth. What do you use twice a day?", ["toothpaste", ["a dentist", "Twice a day? And which part would say a person?"], ["a painkiller", "Not twice a day, I hope. Which part would say pain?"]], "chi-yak, tooth medicine.", show("치약")),
      pick("한국 is Korea, 미국 is America and 태국 is Thailand. What does 국 tell you?", ["it's a country", ["it's far away", "Is Korea far away from Korea?"], ["it's soup", "국 can be soup, and in a restaurant it would be. But here?"]], "Look for it at the end of a name.", { show: "국" }),
      explain("English cup ends in p. Why does Korean end it in ㅂ, and not ㅍ? Explain it out loud.", "At the end your lips only shut, so no puff comes out. With nothing to tell the two apart, Korean writes the plain one.", "Say cup and keep your lips closed at the end. Hold your palm in front. Is there any air?", "컵"),
      pick("In autumn, a street in Seoul smells terrible, and people blame the 은행. The banks?", ["it must mean something else too", ["yes, the banks", "Do banks smell more in autumn? What does fall in autumn?"]], "It's also the ginkgo, a tree that lines the streets and drops its fruit. The sentence tells you which."),
      pick("It sounds like cider, but children drink it, and it's clear and full of bubbles. What is it?", ["a fizzy lemon drink", ["apple wine", "Would children drink that?"], ["milk", "With bubbles?"]], "sa-i-da. A borrowed word that took a new job on the way.", show("사이다")),
      pick("What's for pudding?", ["a chocolate waffle", ["a chocolate cake", "That's 케이크. Read the second word again."], ["a chocolate apple", "That's 사과. Read the second word again."]], "cho-kol-lit wa-peul.", show("초콜릿 와플")),
      build("Write Singapore. How many beats does Korean need?", "싱가포르", "ㅂㅓㄴ", "Say sing, ga, po, a short reu.", "Four. The r at the end needed somewhere to stand."),
      pick("A stroke has fallen off the name of the capital. What should it say?", ["서울", ["소울", "so-ul. Which vowel is broken, the first or the second?"], ["서물", "seo-mul. Did a consonant change, or only a stroke?"]], "Seoul. Without that stroke, ㅜ goes flat and becomes ㅡ.", show("서을")),
      explain("One letter does the work of both r and l. How do you know which one to say? Use these.", "Between two vowels it's a quick tap, close to r. Underneath it's an l that you hold. Two of them in a row make one long, clear l.", "Say them slowly. When does your tongue tap, and when does it stay?", "나라 달 멜론"),
      pick("여자 is a woman, and 친구 is a friend. Someone blushes and says this. Who are they talking about?", ["their girlfriend", ["their sister", "Why would they blush?"], ["a queue of women", "Which part would say queue?"]], "yeo-ja chin-gu. Woman, friend.", show("여자 친구")),
      free("Open a shop on that street in Seoul. Write the sign.", ALL, 2, "Somebody walking past could read it, and would know where to find you.", true)
    ]]
  ];

  const finals = [
    // Level 1 · the alphabet
    [[
      build("Go back to the beginning. Write banana, your first word.", "바나나", "ㅁㅗㅓ", "Say ba, na, na.", "Three letters did all of that."),
      pick("Three of these are countries. Which one is a city?", ["서울", ["한국", "han-guk, Korea. What does 국 tell you?"], ["미국", "mi-guk, America. What does 국 tell you?"], ["태국", "tae-guk, Thailand. What does 국 tell you?"]], "seo-ul. You found it by what was missing.", grid),
      pick("토마토 reads the same from both ends. Which of these does too?", ["기러기", ["바나나", "Read it backwards: na-na-ba."], ["어머니", "Read it backwards: ni-meo-eo."]], "gi-reo-gi, a wild goose. It flies the same both ways."),
      pick("Say these to a candle. Which one could blow it out?", ["카", ["까", "Tight, and no air at all. The candle doesn't move."], ["가", "A flicker, perhaps."]], "The stroke is the air.", big),
      pick("Your legs are tired. Which one do you sit on?", ["의자", ["돼지", "dwae-ji, a pig. You could try."], ["귀", "gwi, an ear."]], "ui-ja, a chair."),
      pick("Full of short ㅡ, because English left out the vowels. What is it?", ["Christmas", ["Greece", "Greece is 그리스. This one goes on for longer."], ["crayons", "Read on to the end: there's an m in there."]], "keu-ri-seu-ma-seu. Five beats where English has two.", show("크리스마스")),
      pick("The voice on the train says myeong-dong. Where do you get off?", ["명동", ["잠실", "jam-shil. Listen for the start."], ["신촌", "shin-chon. Listen for the start."]], "Both blocks end in a circle, and both circles say ng."),
      pick("You want to wash your hands. Which sign do you follow?", ["화장실", ["회사", "hwe-sa, an office."], ["출구", "chul-gu, the exit."]], "hwa-jang-shil. The powder room."),
      pick("Two of these belong in a kitchen. Which one is under the street?", ["지하철", ["김치", "gim-chi. Look in the fridge."], ["쌀", "ssal, uncooked rice. Look in the cupboard."]], "ji-ha-cheol, the subway."),
      pick("Ten songs and one cover. What is it?", ["an album", ["an elbow", "Read the end. What closes it?"], ["a lamp", "Read the first vowel. Is there an l before it?"]], "ael-beom.", show("앨범")),
      pick("Which pair sounds the same to most Koreans today?", ["얘 and 예", ["아 and 야", "One has a second stroke. What does it add?"], ["유 and 우", "One of them starts with a y. Say both."]], "Only the spelling keeps them apart."),
      explore("Tap every letter once. Which ones change the sound, and which ones only change the look?", "갓", "ㅅㅈㅊㅌㄴㅇ", 6, "Which of these sounds just like 갓?",
        ["같", ["간", "Your tongue is in the same place, but it hums."], ["강", "That's ng, at the very back."]], "ㅅ, ㅈ, ㅊ and ㅌ stop in one place. Your eyes know more than your ears."),
      pick("어머니 is mother. This person is one generation older. Who is it?", ["grandmother", ["aunt", "Is an aunt a generation older than your mother?"], ["daughter", "That's 딸, and the wrong direction."]], "hal-meo-ni. You could hear the mother in it.", show("할머니")),
      pick("You hear gim-chi-jji-gae. Which line on the menu is it?", ["김치찌개", ["김치", "Only half of it. What came after?"], ["김밥", "gim-bap. The start fits. How did it go on?"]], "Kimchi stew. You followed four beats with your finger."),
      pick("You say this to the 웨이터. What will you get?", ["water", ["a horse", "That's 말. Which way does the vowel go?"], ["a door", "That's 문. What closes the block?"]], "mul. One letter more or less, and you'd have surprised him.", show("물 하나 주세요")),
      pick("How many of the alphabet's 40 letters are in 응?", ["two", ["three", "Three places. Are they three different letters?"], ["one", "What is the flat line in the middle?"]], "One circle, silent on top and sounding underneath, with a line between.")
    ], [
      lab("This says shi. Make it say go, and say each stop before you tap.", "시", "고", "ㅅㄱㄴㅏㅗㅣ", "The sh was only there because of ㅣ. Did it turn back into s, or did you change it first?"),
      lab("This says gang, a river. Make it say gwan.", "강", "관", "ㄴㅁㅇㅏㅗㅘ", "gwan, a hall. Look for it at the end of museums and libraries."),
      build("Write idea. Four beats, and some have no consonant.", "아이디어", "ㄴㅗㅜ", "Say a, i, di, eo.", "Three circles, all silent, all needed."),
      lab("This says don, money. Make it say dal.", "돈", "달", "ㄴㄹㅁㅏㅗㅜ", "From money to the moon in two taps."),
      build("A city on fourteen islands. Write Stockholm.", "스톡홀름", "ㅓㅋㄴ", "Say a short seu, then tok, hol, reum.", "seu-tok-hol-reum. The k shuts underneath, and the last m needed a block."),
      pick("김 is dried seaweed, and 밥 is rice. What's in your lunch box?", ["rice rolled in seaweed", ["seaweed soup", "What would soup be? You've met it."], ["rice cakes", "What was 김?"]], "gim-bap. The name is the recipe.", show("김밥")),
      build("Write Berlin.", "베를린", "ㅐㅏㄷ", "Say be, then reul, then rin.", "be-reul-lin. ㄹ under one block and on top of the next makes a clear l."),
      pick("책 is a book, and 상 is a table. Where are you sitting?", ["at a desk", ["in a library", "Which part would say a building?"], ["at dinner", "With a book on the table?"]], "chaek-sang, a book table.", show("책상")),
      pick("눈 is snow, and 사람 is a person. Who is in the garden?", ["a snowman", ["a skier", "Snow, and a person. But is he made of flesh?"], ["an eye doctor", "눈 can be an eye, so that's clever. But he's in the garden, and he has a carrot."]], "nun-sa-ram, a snow person.", show("눈사람")),
      pick("Strings, a bow and a chin. What is she playing?", ["the violin", ["the viola", "Very close. What closes the last block?"], ["the piano", "Where would the chin go?"]], "ba-i-ol-lin.", show("바이올린")),
      pick("코 is a nose, and 피 is blood. You ask for coffee and get the first vowel wrong. What did you order?", ["a nosebleed", ["a tea", "Tea is 차."], ["a cup", "That's 컵."]], "ko-pi. Loose lips for coffee, round lips for a nosebleed.", show("코피")),
      pick("In English you write in it with a pencil. In Korea, this one needs charging. What is it?", ["a laptop", ["a phone", "Where would the word phone be?"], ["a paper notebook", "How would you charge that?"]], "no-teu-buk. Borrowed words don't always keep their meaning.", show("노트북")),
      build("Write pineapple.", "파인애플", "ㅔㅂㅓ", "Say pa, in, ae, then peul.", "pa-in-ae-peul. The apple is in there: 애플."),
      build("Green outside, sweet inside. Write melon.", "멜론", "ㅐㅓㅇ", "Say mel, then lon.", "mel-lon. English hears one l. Korean gives it both seats."),
      pick("Stairs that do the climbing for you. What is it?", ["an escalator", ["an elevator", "That's 엘리베이터. How does this one go on after e?"], ["a calculator", "It has the middle right. How does it start?"]], "e-seu-keol-le-i-teo. Six beats, and you read them all.", show("에스컬레이터")),
      order("The whole table is looking at you. Order three things in one sentence.", ["커피", "우유", "빵", "라면"], 3, "Everyone gets something, and you said please.")
    ], [
      explain("In 1446 the king's scholars wrote that a wise person could learn this alphabet in a morning. Explain why.", "There aren't 40 things to learn. The shapes show what your mouth does, a stroke changes each sound in the same way, and the vowels are a few lines, turned around.",
        "Pick the one idea that surprised you most, and say what it saved you from learning.", "한글"),
      build("Write Copenhagen.", "코펜하겐", "ㅐㅓㄲ", "Say ko, pen, ha, gen.", "ko-pen-ha-gen. Two blocks with nothing under them, and two with ㄴ."),
      pick("음 is sound, 악 is music. Say 음악 quickly. What do you hear?", ["eu-mak", ["eum, then ak", "That's how it's written. Say it quickly. Where does the m go?"], ["eu-ak", "Something is still humming in there. Where?"]], "An empty seat never stays empty. You worked that out with the k in 한국어.", show("음악")),
      build("Write Amsterdam. English squeezes the s and the t. What does Korean do?", "암스테르담", "ㅐㄴ", "Say am, a short seu, te, a short reu, dam.", "am-seu-te-reu-dam. Two short ㅡ, right where you expected them."),
      explain("One of these is borrowed and one is Korean. How can you tell? Explain it out loud.", "The borrowed one is full of ㅡ, and if I say it quickly, English falls out. The Korean one comes apart into short words that each mean something.", "Take each word to pieces. Which one leaves you with a meaning in each hand?", "스트레스 눈물"),
      pick("화 is fire, and 산 is a mountain. What should you not climb?", ["a volcano", ["a campsite", "A small fire, perhaps. But this is the mountain itself."], ["a forest fire", "Which part would say forest?"]], "hwa-san. You didn't need a dictionary.", show("화산")),
      pick("One sign at the station is broken. What should it say?", ["지하철", ["시하철", "That takes something away. What fell off the last block?"], ["지하절", "That's what it says now. Which consonant lost its hat?"]], "One stroke, and the subway turns into nothing at all.", show("지하절")),
      pick("꽃 on its own ends in a held t. Now put 이 after it and say it quickly. What do you hear?", ["kko-chi", ["kkot-i", "That's one block at a time. Say it quickly. What moves into the empty seat?"], ["kko-shi", "That would be ㅅ. Which letter was waiting underneath?"]], "The ch was there all along. It only needed a vowel to lean on.", show("꽃이")),
      build("Hills, fog and a red bridge. Write San Francisco.", "샌프란시스코", "ㅔㅂ", "Say saen, a short peu, ran, shi, a short seu, ko.", "Six blocks. English needed four beats."),
      explain("What can you do now, and what can't you do yet? Explain it honestly.", "I can say almost any sign aloud. I understand the ones that are borrowed, or built from parts I know. The rest are sounds until I learn the word, and where blocks meet, some sounds still shift.",
        "Look at any Korean text you can find. Point at one word you can read and understand, and one you can only read.", "글"),
      pick("대 is big, 학 is learning and 생 is somebody who studies. Who is this?", ["a university student", ["a giant", "Big, yes. But what's big here, the person or the learning?"], ["a teacher", "Which part would say teaching?"]], "dae-hak-saeng. Big learning is a university, and this is who goes there.", show("대학생")),
      pick("It piles up before a deadline. What does this person have too much of?", ["stress", ["strings", "Read the last two blocks."], ["street food", "Can one have too much? Read the last two blocks."]], "seu-teu-re-seu. One beat in English, four in Korean. Even the word is longer when you have it.", show("스트레스")),
      pick("강 is a river, and 공원 is a park. It's a warm evening in Seoul. Where is everybody?", ["in the park by the river", ["on a boat", "Which part would say boat?"], ["on a bridge", "Which part would say bridge?"]], "The 한 is Seoul's river, so this is the Han River park.", show("한강 공원")),
      pick("비빔 means mixed. You're hungry, and you know the second half. What is it?", ["mixed rice", ["mixed bread", "That would be 빵."], ["mixed soup", "That would be 국."]], "bi-bim-bap. You've probably eaten it without reading it.", show("비빔밥")),
      build("Snow on top, elephants below. Write Kilimanjaro.", "킬리만자로", "ㅓㄱㅎ", "Say kil, li, man, ja, ro.", "The highest mountain in Africa, and you wrote it from its sound."),
      free("Last one. Write any word you like, and read it aloud.", ALL, 2, "You wrote it, you read it, and nobody had to help.", true)
    ]]
  ];

  return { units, finals };
})();
if (typeof module !== "undefined") module.exports = TestQuizzes;
