# Changelog

Newest first. Each entry carries the stakeholder summary that also goes in the GitHub Release.

## 0.14.0 · Saved in the learning repo (2026-12-25)

**What's new for you**

- Bora can save in your private learning repo instead of a gist. Open github sync in settings and tap connect. If Fika is connected on the same device, there's nothing to paste. Everything you've done comes along.
- Friends can save too, each in a private repo called learning in their own GitHub account.
- Your notebook is there to read too, in the Korean folder: each lesson with its letters and words, newest first.
- "Connect" beside Bora in the launchpad now opens the sync page, not the home screen.
- Until you connect a device, it goes on saving in the gist. The gist is never deleted.

**What we're testing**

- Is the notebook in the repo something you go back to?

**Known gaps**

- A device that still saves in the gist doesn't see what the others do in the repo, until you connect it too.
- "Connect all" in the launchpad no longer covers Bora.
- Checked against an imitation of GitHub only.

## 0.13.0 · The name on every screen (2026-12-25)

**What's new for you**

- Settings opens from the gear beside Bora's name on the home screen, so the word is gone from the bottom. Bora's name stays where it was.
- Every other screen has Bora's small icon and name at the top right, next to the sun. Tap them to go home; they take the place of "close".
- At the top left is the way back, or which lesson or quiz you're in. Pages like the notebook have their title in large.

**What we're testing**

- Do you find the way home and the way back without "close"?

**Known gaps**

- Checked in a simulated phone and iPad only.

## 0.12.0 · The sun on every screen (2026-12-25)

**What's new for you**

- The sun that switches between light and dark is at the top right of every screen now, not only the first one: in lessons, quizzes, the notebook and settings.
- Switching in the middle of a lesson or a quiz leaves you at the same step, with your answers as they were.

**What we're testing**

- Is the switch where you look for it, and does it stay out of the way when you don't?

**Known gaps**

- Checked in a simulated phone and iPad only.
- On a long page the sun scrolls away with the top of the page.

## 0.11.0 · Customize, with the seasons (2026-12-24)

**What's new for you**

- How Bora looks is on its own page now, customize, the first row in settings: theme, texture and typeface. Each follows the launchpad until you choose one here.
- Eight new themes, two for each season: aurora and dusk, blossom and leaf, lupin and sea, moss and mushroom. The old autumn is gone; if you had it, you now have mushroom.
- Texture: a blackboard's chalk dust, or plain.
- Bora stays purple in all of them.

**What we're testing**

- Is a short list easier to choose from, and does one of them stick?

**Known gaps**

- Checked in a simulated phone only.

## 0.10.0 · Slate (2026-12-24)

**What's new for you**

- A new theme, slate: a blackboard in dark, with soft chalk colors, and pebble gray in light. Bora follows the launchpad's choice, or takes one of its own.
- Bora stays purple, in a chalkier shade.
- A device where you haven't chosen anything starts in slate, dark, with space. What you have chosen in the launchpad stays.

**What we're testing**

- Is slate comfortable to read for longer, by day and in the evening?

**Known gaps**

- If you open Bora from its own Home Screen icon, it can't see the launchpad's choice. Choose the theme in Bora's settings there.
- Checked in a simulated phone only.

## 0.9.0 · Choose the typeface (2026-12-23)

**What's new for you**

- A typeface setting, under the theme: lora, a soft serif, or space, a crisp sans. Bora follows the launchpad's choice, or takes one of its own.
- Titles and other bold text are lighter.
- Simple takes the typeface you choose too.
- A device where you haven't chosen anything starts in ocean, light, with space. What you have chosen stays.
- Until you tap the sun it is light, and no longer follows the device.
- Korean keeps its plain letters, where the strokes are clearest.

**What we're testing**

- Is the text inside Bora light enough now, and still easy to find your way by?

**Known gaps**

- If you open Bora from its own Home Screen icon, it can't see the launchpad's choice. Choose the typeface in Bora's settings there.
- Checked in a simulated phone only.

## 0.8.0 · One settings page for every app (2026-12-23)

**What's new for you**

- Settings is laid out as in the launchpad and the other apps: theme, github sync and the launchpad first, then the Korean voice, then the version and sources.
- Each theme shows a strip of its colors.
- The sources have a page of their own, so settings fits on one screen. No more lines between the rows.

**What we're testing**

- Do you find a setting without looking for it, whichever app you are in?

**Known gaps**

- Checked in a simulated phone only.

## 0.7.0 · Tests that grow (2026-12-23)

**What's new for you**

- Every unit test covers everything so far in the level, not only its own lessons. They grow as you go: 6, 8, 10, 12 and 14 questions a step, then 16 in the final tests.
- 78 new questions, most of them on earlier letters in words you haven't seen.
- What you miss comes back at the end of the quiz until you have it right. When every question is right, the next step opens.
- Amber now means some are left to come back, and green that every question is right.
- Every quiz remembers where you left it, not only the last one.

**What we're testing**

- Do the earlier letters hold when they come back lessons later?
- Do the longest tests still feel worth the time?

**Known gaps**

- A missed question comes back in the same words; only the order of the answers changes.
- Quizzes you've already beaten keep their colour, and what they opened stays open.

## 0.6.0 · Themes, light and dark (2026-12-23)

**What's new for you**

- Bora wears the launchpad's themes: autumn, ocean and simple, each in light and dark. Simple in light is Bora as it was.
- Bora stays purple in all of them, with a purple to suit each theme.
- Bora follows the launchpad, so a theme you pick there shows up here. To give Bora its own, choose one in settings under "theme".
- A sun at the top right of the home screen switches Bora between light and dark. It is filled in dark.

**What we're testing**

- Do you let Bora follow the launchpad, or give it a theme of its own?

**Known gaps**

- If you open Bora from its own Home Screen icon, it can't see the launchpad's choice. Choose the theme in Bora's settings there.
- The choice is kept on each device, not in the gist.
- Checked in a simulated phone only.

## 0.5.5 · The time, not only the day (2026-12-23)

**What's new for you**

- Bora notes the time when you finish something, so the launchpad can say "5 minutes ago" instead of only "today".

**What we're testing**

- Is the time on the launchpad the one you expect?

**Known gaps**

- What you finished before this version has only its day.
- Another device still on the older version doesn't note the time.

## 0.5.4 · Back to the launchpad (2026-12-23)

**What's new for you**

- Settings has a new row, "launchpad", that takes you to your other apps.

**What we're testing**

- Do you use it to go from one app to the next?

**Known gaps**

- If you open Bora from its own Home Screen icon, the launchpad there may not show your other apps as connected, because an app opened that way keeps its own storage.
- Checked in a simulated phone and iPad only.

## 0.5.3 · Keep here, or keep saved (2026-12-23)

**What's new for you**

- When you connect a token and this device has progress that isn't in your gist, Bora asks which to keep: what's here, or what's saved. Before, it added the two together.
- After "disconnect all" on the launchpad, connecting Bora by itself brings your own progress back first.

**What we're testing**

- Is it clear what each choice does?

**Known gaps**

- After "keep what's here", another connected device that still has the old progress adds it back when it next syncs.
- Checked in a simulated phone only, with a made-up GitHub.

## 0.5.2 · A quieter quiz page (2026-12-22)

**What's new for you**

- The quiz page is only the list now. Tap the information icon beside its name to read about the steps, the kinds of test and the colours.

**What we're testing**

- Is the list clear without its explanation underneath?

**Known gaps**

- None new.

## 0.5.1 · Quizzes at a glance (2026-12-22)

**What's new for you**

- The quiz list uses Fika's colours. A ring is open and not done, amber is done with some missed, green is every question right on the first try. Locked ones are faint.

**What we're testing**

- Does one look at the list tell you what's done and what's left?

**Known gaps**

- Quizzes you beat before this version show amber, because the score wasn't kept. Take one again and get them all right to turn it green.

## 0.5.0 · Look, try, explain (2026-12-22)

**What's new for you**

- Every lesson has three short quizzes now: look closely, try things out, then explain. Beating one opens the next.
- A unit test after every three lessons, in the same three steps. The last unit is lessons 13 and 14.
- Three final tests at the end of the level. Beating the third one will open level 2.
- A new kind of question: swap letters as long as you like, then say what you noticed.
- The front page offers the quiz for the lesson you've just finished.
- These take the place of the seven quizzes, so quizzes start afresh. Your lessons and notebook are untouched.

**What we're testing**

- Does a short quiz straight after a lesson help it stick?
- Is each step harder than the one before, in a way you can feel?

**Known gaps**

- The questions stay the same when you go again; only the order of the answers changes.
- When you explain something aloud, you judge yourself.

## 0.4.0 · Levels (2026-12-22)

**What's new for you**

- The 14 lessons and seven quizzes are now level 1, the alphabet. The front page, the lesson list, the notebook and the quizzes all say so.
- The notebook is calmer: one line per lesson, and a tap opens its words. Words on its own is a plain list. The filters stay at the bottom, as in Fika, with the level beside them.
- Bora is ready for more levels. Passing a level's final exam will open the next one.
- Everything you've finished is still there.

**What we're testing**

- Does the level tell you where you are, without getting in the way?

**Known gaps**

- There is only level 1. What level 2 teaches gets decided once you've finished the 14 lessons.

## 0.3.0 · Seven quizzes (2026-12-22)

**What's new for you**

- Quiz, next to the notebook: three on lessons 1 to 7, three on lessons 8 to 14, each harder than the one before.
- A final exam with one question from every lesson.
- Every question is something to try, and a wrong tap shows you what it would have been.
- Get 8 of 10 right on the first try to open the next quiz. The final exam takes 12 of 14.
- Settings and the version history now look like Fika's.

**What we're testing**

- Do the questions make you think, rather than remember?
- Is 8 of 10 the right bar?

**Known gaps**

- The questions stay the same when you go again; only the order of the answers changes.
- When you explain something aloud, you judge yourself.

## 0.2.0 · The whole alphabet (2026-12-22)

**What's new for you**

- Lessons 8 to 14: the other 21 letters, letters that go underneath, and a street in Seoul to read at the end.
- From lesson 9 you ask for things in whole sentences.
- Days are now lessons. Do as many as you like in one go; your progress is kept.
- The front page shows the name as 보라, with bora and its meaning, purple, beside it.

**What we're testing**

- Can you work out most new letters yourself, from the ones you know?
- Does all of it hold when you go faster than one lesson a day?

**Known gaps**

- The small sound changes where two blocks meet aren't taught yet.
- Sound still depends on the phone's own Korean voice.

## 0.1.2 · The whole alphabet at a glance (2026-12-22)

**What's new for you**

- Letters in the notebook now shows all 40. The ones you've met are bold and purple with their sound; the rest stay faint until you get there.

**What we're testing**

- Does seeing what's left make you want the next lesson?

**Known gaps**

- The chart doesn't say which day a muted letter arrives.

## 0.1.1 · Letters or words (2026-12-22)

**What's new for you**

- The notebook can show everything, only the letters or only the words.
- Settings says what to check when you hear nothing: silent mode and the volume.

**What we're testing**

- Do you go back to the notebook more when you can see just the letters?

**Known gaps**

- The notebook opens on everything each time you start the app.

## 0.1.0 · Week one of the alphabet (2026-12-22)

**What's new for you**

- Seven short lessons, from your first three letters to reading a whole café menu: 19 of the 40 letters.
- Nothing to memorise. You get one letter, then work out something with it, the Michel Thomas way.
- Leave a lesson at any point and carry on where you stopped.
- A notebook of every letter and word you've learned, by day. Tap a word to hear it.
- Settings: keep your progress in a private GitHub gist, try the Korean voice, and read this log.

**What we're testing**

- If every day ends with something real you can read, do you come back seven days running and read the day 7 menu without help?

**Known gaps**

- Sound is your phone's own Korean voice. Some devices don't have one.
- Days 8 to 14 are still being written.
