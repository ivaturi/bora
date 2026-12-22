// Three quizzes for each lesson, four questions each: look (notice something), try (change it and predict),
// explain (use it on something new, and say why). They only use letters taught up to that lesson.
const LessonQuizzes = (() => {
  const { pick, lab, explore, build, explain, free, order, big, grid, show } = Questions;

  return [
    // 1 · ㅏ ㄴ ㅂ
    [[
      pick("Cover the left half with your thumb. What sound is left?", ["a", ["n", "That half is under your thumb."], ["na", "That takes both halves."]],
        "Each half keeps its own sound. A block is letters standing close together.", show("나")),
      pick("Say both, slowly. What do they share?", ["how they end", ["how they start", "Watch your lips. Do they close both times?"], ["nothing at all", "Say both again and hold the end. Where do you land?"]],
        "Both end in ah. Only the start is different.", show("나 바")),
      pick("Say nnn and hold it. Now pinch your nose. What happens?", ["the sound stops", ["nothing changes", "Hold it longer, and pinch until no air gets out."]],
        "n comes out through your nose, because your tongue has shut the way through your mouth. ㄴ is a drawing of that tongue."),
      pick("How many different letters are in this word?", ["three", ["six", "That's every letter, each time it appears. How many different ones?"], ["two", "Two in each block. Does the first block use the same two?"]],
        "Six places, three letters. That's how far a few letters go.", show("바나나"))
    ], [
      lab("This says na. Change one letter to make it say ba.", "나", "바", "ㄴㅂㅏ", "The vowel stayed where it was. Only the start changed."),
      pick("Get ready to say b, but keep your lips shut. What do you hear?", ["next to nothing", ["a clear b", "Then your lips opened. Try again and keep them shut."]],
        "A consonant needs something after it to open your mouth. Here that's ㅏ."),
      build("Write ba-na, one block at a time.", "바나", "", "Lips first, then your tongue.", "One more na and it's a banana."),
      pick("Swap the two halves, so ㅏ comes first and ㄴ second. Is it still na?", ["no, the order is the sound", ["yes, same letters", "Say them in the order you see them. What comes out first?"]],
        "In a block the consonant always goes first.")
    ], [
      build("Some children call their grandmother Nana. Write it.", "나나", "ㅂ", "Say na, twice.", "Nobody taught you that word. You had the parts."),
      pick("Baa, baa, says the sheep. Which one is it saying?", ["바바", ["나나", "That sheep says na-na. Do its lips close?"], ["바나", "A good start. Is the second one the same?"]], "Now you can write down a sheep."),
      explain("A friend sees this and says: what a complicated character. Tell them what's really there.", "Two letters side by side. The left one is b, the right one is a. Read from left to right, and it says ba.",
        "Cover one half, then the other, and ask what each one says.", "바"),
      free("Make up a word from everything you have, and decide what it means.", "ㄴㅂㅏ", 2, "What it means is up to you. How to read it isn't: anyone who knows three letters can.")
    ]],

    // 2 · ㅗ ㅁ ㅌ
    [[
      explore("Swap letters, and watch where the vowel goes.", "마", "ㄴㅁㅌㅏㅗ", 4, "What decides where the vowel goes?",
        ["the shape of the vowel", ["the letter before it", "마 and 모 begin with the same letter. Did the vowel stay in one place?"]], "ㅏ is tall, so it stands beside. ㅗ is flat, so it lies underneath."),
      pick("Hum mmm, then nnn. What changes?", ["my lips", ["my voice", "Put a hand on your throat. It buzzes for both."], ["nothing", "Try it in front of a mirror."]],
        "Lips closed for ㅁ, tongue up for ㄴ. Each letter draws what your mouth does."),
      pick("Hold a hand to your mouth and say both. Which one do you feel?", ["타", ["나", "n goes out through your nose. Your hand misses it."]], "ㅌ lets go with a puff of air.", big),
      pick("Read it forwards, then block by block from the end. What do you notice?", ["it's the same both ways", ["it means something else", "Go slowly from the right: to, then?"], ["it can't be read", "Any block can be read. Start with the last one."]],
        "to-ma-to. It works in Korean, and not in English.", show("토마토"))
    ], [
      lab("This says na. Make it say mo, and guess each stop before you tap.", "나", "모", "ㄴㅁㅌㅏㅗ", "There are two ways to get there: past 마, or past 노."),
      build("She has been smiling in Paris for a long time. Write Mona.", "모나", "ㅂㅌ", "Say mo, then na.", "One flat vowel, one tall one."),
      pick("Say all three to a mirror. When are your lips round?", ["노", ["나", "Look again. Your mouth is wide open."], ["마", "They close, then open wide. Are they ever round?"]], "ㅗ rounds them, whatever comes before it.", big),
      pick("ㅁ and ㅂ both need closed lips. What does ㅂ do that ㅁ doesn't?", ["burst open", ["hum through the nose", "That one is ㅁ. Say ba, and feel what your lips do."], ["touch the teeth", "Say ma and ba. Do your teeth matter?"]],
        "ㅁ hums on, ㅂ bursts. Same lips, so the shapes are alike too.")
    ], [
      pick("From the news, about armies and allies. What is it?", ["NATO", ["a tomato", "Where did the m go?"], ["a note", "Look at the first vowel. Is it tall or flat?"]], "na-to. A headline word, and nobody had to teach it to you.", show("나토")),
      build("Write mano, which is Spanish for hand.", "마노", "ㅂㅌ", "Say ma, then no.", "Your letters don't mind which language they write."),
      explain("How would you teach someone to read a block they've never seen? Use this one.", "Find the first letter, on the top or on the left, and say it. Then slide into the vowel, beside it or underneath.",
        "Put a finger on the first letter, and move it to the vowel while you say both.", "토"),
      free("Name a mountain nobody has climbed yet. Then read it aloud.", "ㄴㅂㅁㅌㅏㅗ", 2, "It's on the map now.")
    ]],

    // 3 · ㅣ ㅅ ㄱ
    [[
      explore("Swap letters, and listen to what happens to s.", "사", "ㅅㄱㄴㅏㅗㅣ", 5, "When does s turn into sh?",
        ["before ㅣ", ["before ㅗ", "Say 소 again. Is it show, or so?"], ["every time", "Say 사 again. Is it sha, or sa?"]], "Your tongue is already on its way to ee, and s bends with it."),
      pick("Say ga, and stop just before the g lets go. Where is your tongue?", ["up at the back", ["behind my teeth", "That's where it goes for n. Try g again."], ["lying flat", "Then nothing would stop the air. Feel further back."]],
        "ㄱ is that tongue, seen from the side."),
      pick("Six strings and a wooden body. Which one is it?", ["기타", ["기사", "gi-sa. Where's the t?"], ["고기", "go-gi, meat. Nobody plays that."]], "gi-ta. All you needed was the t."),
      pick("ㅅ is a drawing of a tooth. Say sss. Why a tooth?", ["the air hisses past it", ["you bite on it", "Say it again. Do your teeth close on anything?"], ["it hurts", "Only at the dentist. Where does the air go?"]], "The letter shows where the sound is made.")
    ], [
      lab("This says bi, rain. Make it say go.", "비", "고", "ㅂㅅㄱㅏㅗㅣ", "A tall vowel out, a flat one in, and the block rearranged itself."),
      pick("You hear one in a concert hall. What is it?", ["a sonata", ["a guitar", "That one is 기타. How does this one start?"], ["a soprano", "A good start. What does the last block say?"]], "so-na-ta. Say it quickly and it's nearly Italian.", show("소나타")),
      build("Write samosa.", "사모사", "ㄱㅣㅌ", "Say sa, mo, sa.", "Another word that reads the same from both ends."),
      pick("소 is a cow and 고기 is meat. So what is this?", ["beef", ["milk", "Which part would say milk?"], ["a butcher", "Close. Is there anything in it that says person?"]], "Cow meat. Korean likes to build words out of words.", show("소고기"))
    ], [
      pick("It sends rockets into space. What is it?", ["NASA", ["Nassau", "Sunny, but no rockets."], ["a sauna", "Read the first block. Does it hiss?"]], "na-sa. As a Korean word, the same two blocks mean a screw.", show("나사")),
      build("Write bossa nova. Korean has no v, so b steps in.", "보사노바", "ㅁㅣㄱ", "Say bo, sa, no, ba.", "Four blocks you never practised, straight from Brazil."),
      explain("A friend insists this says si. Convince them without calling it a rule.", "Say s, then ee, faster and faster. Your tongue slides back a little and s comes out as sh. Nobody decided that. Mouths do it.",
        "Try sea and she in front of a mirror. How far does your tongue really move between them?", "시"),
      free("Invent an animal, halfway between a cow and a butterfly.", "ㄴㅂㅁㅌㅅㄱㅏㅗㅣ", 2, "It has a name, so somebody will go looking for it.")
    ]],

    // 4 · ㅇ ㄹ ㄷ
    [[
      explore("Swap letters, and listen for the circle.", "나", "ㄴㅇㄹㄷㅏㅗㅣ", 5, "What does the circle sound like up there?",
        ["like nothing", ["like o", "It looks like one. Say 아. Is there an o in it?"]], "It only keeps the seat for the vowel."),
      pick("Say na, then da. Where does your tongue start?", ["in the same place", ["further back for da", "Say them without the vowel: n, d. Does it move?"]], "Same place, but for ㄷ the air is held and let go. That's the lid."),
      pick("Say butter as an American would, quickly. Which letter is in the middle?", ["ㄹ", ["ㅌ", "That's how it's written. Listen again. Is there a puff?"], ["ㄴ", "Pinch your nose. Does it change?"]], "One quick tap of the tongue. That is all ㄹ is.", big),
      pick("One of these can't be a Korean block. Which?", ["ㅏㄴ", ["노", "no. That one is fine: a consonant, then a vowel."], ["이", "i. Something is in first place here, even if it's silent."]],
        "It starts with a vowel. A block always needs something in first place.", big)
    ], [
      lab("This says na. Make it say ri.", "나", "리", "ㄴㄹㄷㅏㅗㅣ", "Your tongue taps where it used to hum."),
      pick("Say it aloud, then listen to yourself. What is it?", ["a video", ["a radio", "Say the first block again. Do your lips close?"], ["a studio", "Read the first block. Does it hiss?"]], "bi-di-o. Korean has no v, so b stands in.", show("비디오")),
      build("Write Lima. Korean has one letter for both r and l.", "리마", "ㄴㅂㅗ", "Say lee, then ma.", "The capital of Peru, in four letters."),
      pick("나 is me, and 나도 is me too. 오리 is a duck. So what is this?", ["the duck too", ["two ducks", "도 isn't a number. What did it add to me?"], ["a duckling", "Is there anything small in me too?"]], "도 leans on whatever it follows. You can put it after anything.", show("오리도"))
    ], [
      pick("People travel far north to see it, on a dark night. What is it?", ["the aurora", ["a reindeer", "Read the first block. Is there an r yet?"], ["an igloo", "Look at the first vowel. Is it tall?"]], "o-ro-ra. Two vowels, and lights in the sky.", show("오로라")),
      build("Write Mario. How does the last beat start?", "마리오", "ㄴㄷㅂ", "Say ma, ri, o. The o has nothing in front of it.", "The circle holds the last seat."),
      pick("One falls, and all the others follow. What are they?", ["dominoes", ["demons", "Look at the first vowel. Is it flat?"], ["a dynamo", "Same letters, nearly. In which order?"]], "do-mi-no.", show("도미노")),
      explain("A friend asks: why write a circle in 아 if it says nothing? Explain it out loud, in your own words.", "Every block needs something in first place. When there's no sound to put there, the circle keeps the seat.",
        "Try it on them this way: cover the circle with your thumb. What's left is only ㅏ, a letter waiting for a block.", "아")
    ]],

    // 5 · ㅜ ㅡ ㅈ
    [[
      explore("Swap letters, and watch the short stroke.", "고", "ㄱㄴㅈㅗㅜㅡ", 5, "What separates ㅗ from ㅜ?",
        ["which way the stroke points", ["how long the line is", "Look at 고 and 구 again. Does the long line change?"]], "Up for o, down for u. Take the stroke away and you have ㅡ."),
      pick("Say oo and hold it. Now pull your lips flat, and leave your tongue where it is. What do you get?", ["ㅡ", ["ㅜ", "Are your lips still round? Pull them into a line."], ["ㅣ", "Your tongue slid forward. Keep it back."]], "A flat line for a flat mouth.", big),
      pick("Try to hold each one for five seconds. Which one works?", ["s", ["j", "Listen: j, then what? It turns into something else."]], "j stops the air before it lets go. That's the lid on ㅈ."),
      pick("Clap the beats: juice in English, then this. What do you count?", ["one, then two", ["one, then one", "Clap once for each block."], ["two, then two", "Say the English one again. Is it joo-iss?"]], "s can't live alone in Korean, so ㅡ gives it a beat of its own.", show("주스"))
    ], [
      lab("This says nu. Make it say jeu.", "누", "즈", "ㄴㅅㅈㅗㅜㅡ", "You'll hear it at the end of borrowed words that finish in z."),
      pick("White houses, blue sea and olives. Which country is it?", ["Greece", ["Crete", "Say the first block. Is there a puff of air in it?"], ["Israel", "Look at the first block. Is it a circle?"]], "geu-ri-seu. Two short ㅡ, wherever English has no vowel.", show("그리스")),
      build("Write drama. What goes between the d and the r?", "드라마", "ㅌㅗㅜ", "Say a very short deu, then ra, ma.", "ㅡ steps in, and hardly makes a sound."),
      pick("지도 is a map. 지구 is the planet we live on. Which block do you think means earth?", ["지", ["도", "Is it in both words?"], ["구", "Is it in both words?"]], "The one they share. It comes back in lesson 14, under the ground.", big)
    ], [
      build("Write list. One beat in English. How many here?", "리스트", "ㄷㅏㅜ", "Say ri, then a short seu, a short teu.", "Three. Every consonant wanted a vowel to stand on."),
      pick("The tallest tower in the world stands here. Where is it?", ["Dubai", ["Mumbai", "How does it start: with your lips, or your tongue?"], ["Bali", "Count the blocks."]], "du-ba-i. The circle gives the i its own block.", show("두바이")),
      explain("Nobody says juice-uh. So why does Korean put ㅡ at the end? Explain it out loud.", "s needs a block to live in, and a block needs a vowel. ㅡ is the quietest vowel there is, so it does the job and hardly shows.",
        "Try the others in its place: ju-sa, ju-so, ju-si. Which one would you notice least?", "주스"),
      free("Take a word that English squeezes together, like stop or fast. Write it the way Korean might.", "ㄴㅂㅁㅌㅅㄱㅇㄹㄷㅈㅏㅗㅣㅜㅡ", 2, "Read it back quickly. If you can still hear the English word, it works.")
    ]],

    // 6 · ㅓ ㅋ ㅍ ㅎ
    [[
      pick("Hold your palm in front of your mouth and say both. Which one do you feel?", ["카", ["가", "Say it again with your palm close. Almost nothing. Now the other."]], "k is g with a puff of air. The extra stroke in ㅋ is that puff.", big),
      pick("So give ㄷ one more stroke. What do you get?", ["ㅌ", ["ㄹ", "That's r. It winds round; it isn't ㄷ with a line added."], ["ㅂ", "That's b. Your lips close for it. Do they close for d?"]],
        "d with a puff is t. One idea, and it works for a whole family of letters.", big),
      explore("Swap letters, and compare the two tall vowels.", "가", "ㄱㅋㅍㅏㅓㅗ", 5, "Turn ㅏ around to face the other way. What does it say?",
        ["eo", ["o", "That one is ㅗ, and it lies flat."], ["a", "Try 가 and 거 again. Do they sound the same?"]], "a faces right, eo faces left."),
      pick("Say 버, then 보. What changes in your mouth?", ["my lips go round", ["my tongue taps", "It taps for r. Try again, and watch a mirror."], ["nothing at all", "Say them in front of a mirror, slowly."]], "eo is loose, o is round. If two vowels ever blur, look at your lips.")
    ], [
      pick("Korean has no f. Which letter stands in for it in coffee?", ["ㅍ", ["ㅎ", "Breath, yes, but f needs your lips too."], ["ㅂ", "Lips, yes, but where's the puff of air?"]], "Lips and air together: the closest thing to f. That gives you 커피.", big),
      lab("This says ha. Make it say keo.", "하", "커", "ㄱㅋㅎㅏㅓㅗ", "The first half of a coffee."),
      pick("A word you were never taught, on the breakfast table. What is it?", ["butter", ["bacon", "Read the second block. Does it start with a k?"], ["a beetroot", "Look at the first vowel. Is it ee?"]], "beo-teo. Korean writes what it hears.", show("버터")),
      pick("How would Korean write ski?", ["스키", ["시키", "That's shi-ki. The s has too much vowel."], ["사키", "That's sa-ki. Which vowel says almost nothing?"]], "seu-ki. Now you can guess how most borrowed words begin.")
    ], [
      build("Say Paris as the French do, and write what you hear.", "파리", "ㅂㅓㄷ", "Say pa, then ri, with your palm up.", "pa-ri. You worked out the spelling of a city."),
      pick("You have a pair of these at home. What are they?", ["pyjamas", ["papayas", "Read the second block again. Does it start with p?"], ["speakers", "Read the first block. Does it hiss?"]], "pa-ja-ma. One pair is enough.", show("파자마")),
      pick("This is a hippo. 마 is an old word for horse. Where does a hippo spend its day? Then what is 하?", ["a river", ["fat", "The ancients were politer than that. Where does it live?"], ["grey", "Perhaps. But what did they see it standing in?"]], "River horse. The Greek word hippopotamus says exactly the same.", show("하마")),
      explain("Here are three pairs. Explain what they have in common.", "Each pair is made in the same place in the mouth. The second one comes out with a puff of air, and it's drawn with more ink.",
        "Say all six to your palm and count how many you feel.", "ㄱㅋ ㄷㅌ ㅂㅍ")
    ]],

    // 7 · a café menu
    [[
      pick("Which part tells you this coffee is cold?", ["the first word", ["the second word", "Read it aloud. That's the coffee itself."]], "a-i-seu, ice. Whatever describes a thing comes before it.", show("아이스 커피")),
      pick("One of these comes on a plate. Which?", ["피자", ["주스", "ju-seu. You'd need a glass."], ["코코아", "ko-ko-a. You'd need a cup."]], "pi-ja. The others you can drink."),
      pick("Rain has washed one stroke off this sign. What did it say?", ["커피", ["고피", "That turns a vowel. Only one stroke is missing."], ["서피", "That swaps a whole letter. Only one stroke is missing."]], "ㄱ and one stroke is ㅋ. The café is open after all.", show("거피")),
      pick("What does the second word tell the waiter?", ["how many", ["how hot", "Think of one coffee. What was 하나?"], ["for whom", "Think of one coffee. What was 하나?"]], "Toast, one. The thing first, then the number.", show("토스트 하나"))
    ], [
      build("The café starts serving pasta. Write it on the menu.", "파스타", "ㅂㅗㅎ", "Say pa, then a short seu, then ta.", "The menu is one line longer, in your handwriting."),
      pick("There's a new stall outside. What does it sell?", ["tacos", ["cocoa", "Same letters, nearly. What comes first?"], ["tobacco", "Count the blocks."]], "ta-ko.", show("타코")),
      lab("This says ga. Make it say pu, and say every stop aloud before you tap.", "가", "푸", "ㄱㅋㅂㅍㅏㅗㅜ", "If you guessed each stop, you aren't remembering blocks any more. You're building them."),
      pick("What did your friend just say?", ["coffee for me too", ["one coffee", "Where would you hear a number?"], ["no coffee for me", "What did 도 add to me?"]], "Me too, coffee. Two words you know, in a sentence nobody taught you.", show("나도 커피"))
    ], [
      build("Write Costa Rica. Five beats. What goes between the s and the t?", "코스타리카", "ㅓㅜ", "Say ko, a short seu, ta, ri, ka.", "ko-seu-ta-ri-ka. ㅡ turned up just where you needed it."),
      pick("Tents, clowns and a trapeze. What has come to town?", ["the circus", ["a cursor", "That's on your screen. How does this end?"], ["the scouts", "They have tents too. Read the second block."]], "seo-keo-seu. Three blocks for two beats, because of that last s.", show("서커스")),
      explain("You know fewer than half the letters, and you read a whole menu. Explain to a friend how that can be.", "Most lines were words I already knew, only spelled the Korean way. And 13 consonants with 6 vowels already make 78 blocks, without learning a single block by heart.",
        "Pick any line from the menu and show them how it comes apart.", "코코아"),
      free("No right answer here. Open a café and name it, then read your sign aloud.", "ㄴㅁㅂㅅㄱㅇㄹㅋㅎㅏㅗㅣㅜㅓ", 2, "You invented a word, and anyone in Korea could read it off the door.")
    ]],

    // 8 · ㅑ ㅕ ㅛ ㅠ
    [[
      explore("Swap vowels, and count their short strokes.", "아", "ㄴㄱㅇㅏㅑㅓㅕ", 5, "What does the second stroke add?",
        ["a y in front", ["a longer sound", "Say 아, then 야. Is it longer, or does it start differently?"]], "One stroke, one y. It works wherever there's a stroke to double."),
      pick("Say 이, then 아, faster and faster. Where do you end up?", ["야", ["여", "Your second sound was ah. Which of these ends in ah?"], ["요", "Your second sound was ah. Which of these ends in ah?"]], "y is only a very quick i.", big),
      pick("Three of these start with a y. Which one doesn't?", ["우", ["유", "yu. Count the strokes."], ["여", "yeo. Count the strokes."], ["야", "ya. Count the strokes."]], "One stroke, no y.", grid),
      pick("ㅏ, ㅓ, ㅗ and ㅜ each take a second stroke. Why can't ㅡ?", ["it has no stroke to double", ["it's too quiet", "True, but look at how it's drawn."], ["it already has a y", "Say it. Is there a y in there?"]], "The idea is in the drawing. No short stroke, so nothing to repeat.")
    ], [
      lab("This says a. Make it say yeo.", "아", "여", "ㅏㅑㅓㅕㅗㅛ", "Mirror it and add a stroke. The order doesn't matter."),
      pick("You bring your own mat. What is it?", ["yoga", ["yogurt", "Read to the end. Is there a t?"], ["a yacht", "That one is 요트. What's the second block here?"]], "yo-ga.", show("요가")),
      build("Write tube, as the British say it: tyube.", "튜브", "ㄷㅗㅜ", "Say tyu, then a very short beu.", "The y is hiding in ㅠ."),
      pick("두부 is tofu: its first block is the bean. 우유 is milk. So what is 두유?", ["soy milk", ["two milks", "두 can mean two as well. But here it comes from tofu."], ["bean soup", "What was 유 in milk?"]], "Bean milk. You split two words and made a third.")
    ], [
      build("Write studio. Which beat has the y?", "스튜디오", "ㄴㅏㅜ", "Say seu, tyu, di, o.", "Four beats from an old Latin word."),
      pick("Without it, nobody laughs. What is it?", ["humour", ["a rumour", "Would that start with r?"], ["a mummy", "Read the first block. Is there an m?"]], "yu-meo. Korean dropped the h, as many English speakers once did.", show("유머")),
      pick("You can pay with it in Rome, but not in London. What is it?", ["the euro", ["the pound", "Read it aloud. Does it start with your lips?"], ["a yo-yo", "Does it have the same vowel twice?"]], "yu-ro.", show("유로")),
      explain("A friend knows ㅏ, ㅓ, ㅗ and ㅜ. Teach them four more vowels in one sentence.", "Draw the short stroke twice, and say a quick y in front.",
        "Show them this pair, then let them work out the other three. That's what you did.", "ㅏ ㅑ")
    ]],

    // 9 · ㅐ ㅔ ㅒ ㅖ ㅊ
    [[
      explore("Swap letters, and compare ㅐ with ㅔ.", "가", "ㄱㅈㅊㅏㅐㅓㅔ", 5, "Say 개, then 게. What do you hear?",
        ["the same thing", ["two clear sounds", "They were, once. Ask someone from Seoul to say both today."]], "Close to the e in bed, both of them. Your eyes tell them apart."),
      pick("Look inside ㅐ. Which two letters is it made of?", ["ㅏ and ㅣ", ["ㅓ and ㅣ", "That makes ㅔ. Which way does the short stroke point?"], ["ㅣ and ㅣ", "There's a short stroke in the middle. Whose is it?"]], "a and i, said so fast that they melt together."),
      pick("Your palm again. Which one moves the air?", ["차", ["자", "Hardly. Try the other."], ["사", "A thin hiss, no puff."]], "One more stroke, one more puff: ㅈ becomes ㅊ.", big),
      pick("Which word makes this polite?", ["the last", ["the first", "That's only the coffee."], ["the middle one", "That's how many."]], "ju-se-yo, please give me. Without it you're only naming things.", show("커피 하나 주세요"))
    ], [
      lab("This says jeo. Make it say chae.", "저", "채", "ㅅㅈㅊㅏㅓㅐㅔ", "Did you stop at 체 on the way? Your ears wouldn't have told you."),
      pick("Say cheese. What is looking at you?", ["a camera", ["a caramel", "Read the second block. Does it start with r?"], ["a chimera", "Say the first block. Is it ch?"]], "ka-me-ra.", show("카메라")),
      build("Write cake. Two beats for kay, then a k with almost no vowel.", "케이크", "ㄱㅓㅊ", "Say ke, i, keu.", "ke-i-keu. You've earned one."),
      order("You're at the counter, and it's your turn. Order whatever you like.", ["커피", "우유", "치즈"], 1, "The thing, how many, please. The sentence stays the same whatever you want.")
    ], [
      pick("Few people have stood on top of it. What is it?", ["Everest", ["a forest", "Read the first two blocks. Is there an f?"], ["a terrace", "Start from the first block, not the third."]], "e-be-re-seu-teu. b stands in for v, and the end needed two short ㅡ.", show("에베레스트")),
      pick("시계 is a clock or a watch. So where are you?", ["a watch shop", ["a late shop", "Only the first word is about time. What was 가게?"], ["at a clock tower", "What was 가게?"]], "Watch, shop. Two nouns side by side, as in English.", show("시계 가게")),
      build("Write tennis.", "테니스", "ㄷㅐㅜ", "Say te, ni, a short seu. This e is ㅓ leaning on ㅣ.", "te-ni-seu. If you wanted ㅐ, your ears weren't wrong. Only the spelling is."),
      explain("If ㅐ and ㅔ sound alike, why keep both? Explain it, or make a good guess.", "They used to sound different, and the spelling stayed. It still helps: 개 is a dog and 게 is a crab, and on a menu you'd like to know.",
        "English does it too. Think of sea and see, and what would happen if you spelled them the same.", "개 게")
    ]],

    // 10 · letters underneath
    [[
      explore("Change what's underneath, and feel where your mouth closes.", "간", "ㄴㄹㅁㅇㅏㅗ", 5, "Which one hums while your mouth stays open?",
        ["강", ["감", "Your lips are shut for that one."], ["간", "Your tongue is up behind your teeth."]], "ng is made at the very back, so your lips have nothing to do."),
      pick("There are two circles in here. Which one do you hear?", ["the lower one", ["the upper one", "Up there it only keeps a seat."], ["both", "Say it slowly. How does it start?"]], "yeong. Silent on top, ng underneath.", show("영")),
      pick("A bear, gom. Turn your phone upside down. What does it say now?", ["문", ["물", "Look at the letter that was on top. How many corners does it have?"], ["몸", "Are the two letters the same? They weren't in the bear."]], "mun, a door. Flat vowels turn into each other: ㅗ, ㅜ.", show("곰")),
      pick("사 has two letters and 산 has three. Clap both. What do you count?", ["one beat each", ["one, then two", "Say san, not sa-n."]], "One block, one beat, however many letters are in it.")
    ], [
      lab("This says san, a mountain. Change what's underneath until it says sang.", "산", "상", "ㄴㅁㄹㅇ", "The circle again: silent on top, ng underneath."),
      pick("It's yellow, and it makes you pull a face. What is it?", ["a lemon", ["a melon", "That's 멜론. Which sound comes first here?"], ["ramyeon", "That one is 라면. Compare the vowels."]], "le-mon. ㄹ does r and l, so you decide from the word.", show("레몬")),
      build("Write London. Two beats, and both end the same way.", "런던", "ㅏㅁㅇ", "Say leon, then deon.", "leon-deon. Your first city with something underneath."),
      pick("물 is water, and 눈 is snow. But 눈 is something else as well. So what could this be?", ["tears", ["melted snow", "A good thought. What was the other 눈?"], ["ice", "What was the other 눈?"]], "Eye water. Snow and eye are spelled alike, and the second word tells you which.", show("눈물"))
    ], [
      pick("It's on a freezer in every corner shop. What is it?", ["ice cream", ["an ice rink", "A good start. Now read the last two blocks."], ["an island", "Read on. What comes after a-i?"]], "a-i-seu-keu-rim. Two short ㅡ, wherever English has no vowel.", show("아이스크림")),
      pick("반 is half. When you see this in the sky, what is it?", ["a half moon", ["a full moon", "What was 반?"], ["midday", "Half a day, perhaps. But what was 달?"]], "ban-dal. Two short words, one evening.", show("반달")),
      build("Write Hong Kong.", "홍콩", "ㄱㄴㅁ", "Say hong, then kong, with a puff.", "Two blocks that differ by one letter."),
      explain("How can one circle be silent and also say ng? Isn't that confusing? Explain it out loud.", "It depends on where it sits. On top it only keeps a seat, underneath it's heard. You always know which seat it's in, so you always know what it does.",
        "Point at the top circle, then the bottom one, and ask them what each one is doing there.", "앙")
    ]],

    // 11 · more underneath
    [[
      explore("Change what's underneath, and don't let go at the end.", "간", "ㄴㄱㅂㅅㅈㅌ", 5, "How many different endings do ㅅ, ㅈ and ㅌ give you?",
        ["one", ["three", "Say 갓, 갖 and 같, and stop dead each time. What do you hear?"], ["two", "Say 갓, 갖 and 같, and stop dead each time. Which one stands out?"]], "All three end with your tongue in the same place, and the air shut in."),
      pick("Say it, and freeze at the very end. How are your lips?", ["closed", ["open", "Then you let the p go. Say it again and keep it in."]], "The word ends when your lips meet. Nothing pops.", show("밥")),
      pick("One ends in ㅂ, the other in ㅍ. Which lets out a puff at the end?", ["neither", ["집", "Say it with your palm up. Do you feel anything?"], ["앞", "On top it would. Down here your lips stay shut."]], "The puff needs an open mouth, and at the end the mouth is shut.", show("집 앞")),
      pick("Korea, and its alphabet. What could the block they share stand for?", ["Korean", ["writing", "Is there writing in the name of the country?"], ["a country", "Is there a country in the name of the alphabet?"]], "Then 글 is writing, and 국 is a country. You got three words for one.", show("한국 한글"))
    ], [
      lab("This says bak. Make it say bat. There's more than one way.", "박", "bat", "ㄴㅌㅁㅅㅊㅇ", "ㅌ, ㅅ and ㅊ all land on that same t. If you go back, try another one."),
      pick("Some of them vacuum while you're out. What is it?", ["a robot", ["a rowing boat", "Count the blocks. Would you leave it alone in the house?"], ["a rocket", "That's 로켓. Look at the second block."]], "ro-bot. The ㅅ underneath stops like a t.", show("로봇")),
      build("Write internet. For a held t at the end of a borrowed word, Korean uses the tooth.", "인터넷", "ㄷㅁㅐ", "Say in, teo, net.", "in-teo-net. It looks like an s and stops like a t."),
      pick("국 can also be soup, and 밥 is rice. So what do you get?", ["soup with rice in it", ["a bowl", "You'd need one. But what did the words say?"], ["a country of rice", "국 can be a country too. But this one is on a menu."]], "guk-bap. A whole meal in two blocks.", show("국밥"))
    ], [
      pick("Something sweet. Watch the ㅅ: where is it sitting?", ["chocolate", ["a cocktail", "Read the first block. Does it start with k?"], ["a cherry", "Count the blocks. This one has three."]], "cho-kol-lit. The s is underneath, so it stops like a t.", show("초콜릿")),
      build("Write popcorn. Which letter keeps your lips shut in the middle?", "팝콘", "ㄱㅁㅓ", "Say pap, then kon. The first p at the end is the plain one, ㅂ.", "pap-kon. Air on both starts, none in between."),
      pick("Someone says nat. It could be daytime, 낮, or a sickle, 낫. How do you know which?", ["from the sentence", ["from how it ends", "Say both. Do they end differently?"], ["you never know", "Would you mix them up in a story about a farmer at noon?"]], "On paper the spelling tells you. Aloud, the rest of the sentence does.", show("낮 낫")),
      explain("A friend asks: if 옷 is said ot, why is it written with an s? Explain it, or make a good guess.", "The s is only waiting. Put a vowel after it and it comes back, so the spelling remembers what you can't always hear.",
        "Say it with i after it: 옷이. Now it's o-shi. The s was there all along.", "옷")
    ]],

    // 12 · ㅃ ㄸ ㄲ ㅆ ㅉ
    [[
      pick("Hold a strip of paper in front of your lips. Say all three. Which one moves it most?", ["파", ["바", "A little, perhaps. Try the others and compare."], ["빠", "Tight lips, and the air stays in."]], "One pair of lips, three ways to let go: soft, with air, tight.", big),
      explore("Say each block to your palm before you swap.", "다", "ㄷㅌㄸㅏㅗ", 4, "Which one is tight, with no air at all?",
        ["따", ["타", "You should have felt that one."], ["다", "Soft and loose. Which one makes your throat work?"]], "Doubling a letter doubles the grip, and holds back the air."),
      pick("쌍 is a pair. These two were born on the same day. Who are they?", ["twins", ["a married couple", "A pair, yes. But born on the same day?"], ["best friends", "A pair, perhaps. But born on the same day?"]], "ssang-dung-i. Koreans call ㅆ a pair as well: a twin s.", show("쌍둥이")),
      pick("ㅋ has an extra stroke, ㄲ is ㄱ twice. What's the difference?", ["air, or grip", ["loud, or quiet", "You can whisper both. Try your palm."], ["one beat, or two", "Clap 까. How many?"]], "A stroke lets air out. A double holds it in.")
    ], [
      pick("The moon, a mask and a daughter. Which one gives you a puff of air?", ["탈", ["달", "The moon is soft. Try the others."], ["딸", "The daughter is tight. No air there."]], "tal, a mask. Three words, and your palm can tell them apart.", big),
      build("Write dad: a, then a tight pa.", "아빠", "ㅂㅍㅓ", "The circle, a, then the double one.", "a-ppa. One of the first words Korean children say."),
      pick("꿀 is honey and 물 is water. What is this?", ["honey water", ["a beehive", "Where do you see water in a hive?"], ["honeycomb", "What was the second block?"]], "kkul-mul, a warm drink for the morning after.", show("꿀물")),
      pick("코 is a nose. Which animal is known for a very long one?", ["an elephant", ["a mosquito", "Long for its size. But that's 모기."], ["a rabbit", "Close: that's 토끼, and it's known for its ears."]], "ko-kki-ri. The nose was in the name all along.", show("코끼리"))
    ], [
      pick("불 is fire, 풀 is grass and 뿔 is a horn. Your friend points at a bull's horn and says grass. What went wrong?", ["they let the air out", ["they were too tight", "Too tight would have been right. What did they do instead?"], ["they were too soft", "Then the bull would be on fire."]], "Same lips, same vowel, same l. Only the air was different."),
      build("딸기 is a strawberry. Now write strawberry jam.", "딸기잼", "ㄷㅔㄴ", "Say ttal, gi, jaem. The vowel in jam is ㅏ leaning on ㅣ.", "ttal-gi-jaem. One tight letter, and breakfast is ready."),
      explain("A friend can't hear how 빵 differs from 방. Teach them, out loud.", "Close your lips tightly, hold the air back, then let the vowel out with no puff at all.",
        "Ask them to say spy. The p after an s is tight like this, very close to ㅃ.", "빵 방"),
      free("You start a band. Name it, then say it as if you were on stage.", "ㄴㅁㅂㅅㄱㅇㄹㅃㅏㅗㅣㅜㅕㅐ", 2, "You can read that off a poster. So can your fans.", true)
    ]],

    // 13 · ㅘ ㅝ ㅟ ㅢ ㅙ ㅞ ㅚ
    [[
      pick("Put ㅗ and ㅏ after ㄱ, in one breath. Which block is it?", ["과", ["거", "That's geo. Only one vowel in there."], ["귀", "That's gwi: u with i."]], "gwa. Both vowels are still there, in the order you say them.", big),
      explore("Try the single vowels, then the ones that stand together.", "오", "ㄱㅇㅗㅏㅘㅜㅓㅝ", 6, "Which two never stand together?",
        ["ㅗ and ㅓ", ["ㅗ and ㅏ", "They do: 와."], ["ㅜ and ㅓ", "They do: 워."]], "ㅗ keeps company with ㅏ, ㅜ with ㅓ. The bright pair and the dark pair."),
      pick("Three spellings. Say all of them. What do you notice?", ["they sound alike", ["the first is oh-ee", "It was, long ago. Today it has drifted to the others."], ["the last is longer", "Try it with your eyes shut. Is it?"]], "All of them start like wedding. As with ㅐ and ㅔ, only your eyes can tell.", show("외 왜 웨")),
      pick("Say 우, then 이, faster and faster. Which English word do you hear?", ["we", ["you", "That's the other way round: i, then u."], ["oh", "Where did the ee go?"]], "wi. In Korean it means above.", show("위"))
    ], [
      lab("This says go. Make it say gwi.", "고", "귀", "ㄱㄴㅗㅘㅜㅟ", "gwi, an ear."),
      build("Write Wi-Fi. It starts with two vowels in one breath, and there's still no f.", "와이파이", "ㅂㅟㅓ", "Say wa, i, pa, i.", "The most useful sign in any café."),
      pick("Watches, chocolate and mountains. Which country is it?", ["Switzerland", ["Sweden", "That one is 스웨덴. Compare the second block."], ["Scotland", "Whisky is 위스키, so you're not far off. But read the first block."]], "seu-wi-seu.", show("스위스")),
      pick("가위 is scissors, 바위 is a rock and 보 is a cloth. What are the children shouting?", ["rock, paper, scissors", ["a shopping list", "Who shops for a rock?"], ["help", "Then they wouldn't be holding out their hands."]], "ga-wi-ba-wi-bo. The cloth wraps the rock, just as paper does.", show("가위바위보"))
    ], [
      build("Write sandwich.", "샌드위치", "ㅔㅈ", "Say saen, deu, wi, chi.", "saen-deu-wi-chi. Two beats in English, four in Korean."),
      pick("You're in the middle of one. What is it?", ["a quiz", ["a kiss", "A pity. Read the first vowel again."], ["a queue", "Not today. How does it end?"]], "kwi-jeu.", show("퀴즈")),
      pick("뭐 is what, and 왜 is why. Someone looks at a broken window and shouts 왜! What do they want?", ["a reason", ["a name", "That would be who."], ["a new window", "Later. What did they ask?"]], "One block, and it's a whole question."),
      explain("A friend says 40 letters is too many. Use these to talk them round.", "These aren't new letters. They're two old ones said in one breath. The same goes for ㅐ and ㅔ, and a double is only a letter twice. The real number is much smaller.",
        "Ask them to say o, then a, faster and faster, and to tell you which letter they've just invented.", "ㅘ ㅝ ㅟ ㅢ")
    ]],

    // 14 · a street in Seoul
    [[
      pick("You just got off the subway and you're in a hurry. Which sign gets you to the street?", ["출구", ["화장실", "That's a different kind of hurry."], ["지하철", "That's the train you just left."]], "chul-gu, the exit."),
      pick("지 is earth, 하 is below and 철 is iron. What does the subway say, word for word?", ["iron under the earth", ["an iron planet", "What does the middle block add?"], ["down to the river", "Which block would be a river?"]], "The same 지 as in map and planet. You met it in lesson 5.", show("지하철")),
      pick("출구 is the way out, and 구 is an opening. What does this door do?", ["let you in", ["sell tickets", "It's a door like the other one, the other way round."], ["keep you out", "Then why call it an opening?"]], "ip-gu, the entrance.", show("입구")),
      pick("The voice on the train says shi-cheong. Which sign do you look for?", ["시청", ["신촌", "shin-chon. Listen for the end."], ["강남", "gang-nam. Listen for the start."]], "City hall. You matched a voice to a sign.")
    ], [
      lab("This says dal, the moon. Make it say dong.", "달", "동", "ㅏㅗㅜㄴㄹㅇㄱ", "The dong in 명동. In place names it means a neighbourhood."),
      pick("빵집 sells bread and 꽃집 sells flowers. 떡 is rice cake. So what is this?", ["a rice cake shop", ["a cake tin", "What was 집 in the other two?"], ["a rice field", "What was 집 in the other two?"]], "집 is a house, so it's the house of whatever comes first. One small word, a whole street of shops.", show("떡집")),
      pick("강 is river, and 남 is south. So where is 강남?", ["south of the river", ["on a bridge", "Neither part says bridge."], ["at the seaside", "Which river town has a sea? Read the parts again."]], "And so it is: the part of Seoul south of the Han.", show("강남")),
      build("실 is a room, and 교 is teaching. Write classroom.", "교실", "ㅈㅇㅗ", "The teaching first, then the room.", "gyo-shil. You put it together the way Korean did.")
    ], [
      pick("화장 is make-up, and 실 is a room. So what was 화장실 before it meant toilets?", ["a powder room", ["a waiting room", "Which part would say waiting?"], ["a shop", "Which part would say shop?"]], "English did exactly the same. Long words are often two short ones.", show("화장실")),
      pick("You see this on half the corners in Seoul. What is it?", ["Starbucks", ["a bus stop", "There's a bus in there, but read the first two blocks."], ["a star museum", "A good start. What are the last two blocks?"]], "seu-ta-beok-seu. Nine letters, and you needed no help.", show("스타벅스")),
      order("You brought a friend. Order two things, all in one go.", ["커피", "우유", "빵", "라면"], 2, "Each thing, then how many, and please only once at the end."),
      explain("You're lost, and there's a sign you've never seen. Explain out loud what you do.", "Take it block by block: first letter, vowel, whatever is underneath. Then say it quickly, and listen for a word you know. If none turns up, I can still say it to somebody.",
        "Try it on this one. It says u-che-guk, and it's where you post a letter.", "우체국")
    ]]
  ];
})();
if (typeof module !== "undefined") module.exports = LessonQuizzes;
