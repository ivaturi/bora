# Bora

Learn to read Korean on the phone, five minutes at a time. The first course is the alphabet: 40 letters in 14 lessons. *Bora* (보라) is Korean for purple.

Live at https://ivaturi.github.io/bora/. Static site: plain JS, no build step, progress in localStorage and, if you connect a token, your own private repository `learning`.

- [Vision, principles and persona](docs/vision.md)
- [Learning log](docs/learning-log.md)
- [Ideas parking lot](docs/ideas.md)
- [Changelog](CHANGELOG.md)

Run locally: `python3 -m http.server` and open it in a browser. The themes and the page where you choose one come from `/themes.css` and `/looks.js` on the launchpad's site (repo `ivaturi.github.io`); without them, Bora shows its built-in simple look. Test after any change: `node tools/test.mjs`.

## How it's put together

- `js/hangul.js`: which letters each lesson teaches, how they form blocks, how they sound.
- `js/lessons.js`: the lessons, as data. The test checks that no step uses a letter before it has been taught.
- `js/levels.js`: which lessons and units make up each level, and what opens the next. Adding a level starts here.
- `js/lesson-quizzes.js` holds three quizzes per lesson, `js/test-quizzes.js` the unit and final tests, in the kinds of question from `js/questions.js`. `js/quizzes.js` puts them in order; `js/quiz.js` plays and lists them.
- `js/lesson.js` plays a lesson; `js/app.js` has home, the list of lessons, the notebook, settings, sync and versions.
- `js/theme.js`: the theme, the texture, the typeface and light or dark, the launchpad's or Bora's own.
- `js/store.js`: progress. It is saved, with the notebook, in the `languages/korean` folder of the private repository `learning` by `/learning.js`, which the learning apps share: it is in the launchpad's repository. `js/speech.js`: the phone's Korean voice.
- `fonts/`: the Korean font holds only the characters the app shows. After adding lessons, run `tools/make-font.sh`.

## Branches

- **main** is live, at the site's root. **dev** is for trying things first, at `/dev/`, with its own data and its own files.
- A push to either branch rebuilds both.

MIT, see [LICENSE](LICENSE). The fonts have their own licences, in `fonts/`.
