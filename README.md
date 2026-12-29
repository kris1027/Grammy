<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/images/splash-icon-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="assets/images/splash-icon.png">
    <img src="assets/images/splash-icon.png" alt="Grammy" width="120">
  </picture>
  <br>
  Grammy
</h1>

<p align="center">
  <strong>English grammar explained in Polish, on your iPhone, with no internet: from the 12 tenses to C1 structures.</strong>
</p>

<p align="center">
  <a href="https://github.com/kris1027/Grammy/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/kris1027/Grammy/ci.yml?branch=main&style=flat-square&label=checks&labelColor=2B2622&color=A34A00" alt="Checks"></a>
  <img src="https://img.shields.io/badge/Expo-SDK%2058-F5A524?style=flat-square&logo=expo&logoColor=white&labelColor=2B2622" alt="Expo SDK 58">
  <img src="https://img.shields.io/badge/React%20Native-0.88-F5A524?style=flat-square&logo=react&logoColor=white&labelColor=2B2622" alt="React Native 0.88">
  <img src="https://img.shields.io/badge/TypeScript-strict-F5A524?style=flat-square&logo=typescript&logoColor=white&labelColor=2B2622" alt="TypeScript strict">
  <img src="https://img.shields.io/badge/iPhone-offline-F5A524?style=flat-square&logo=apple&logoColor=white&labelColor=2B2622" alt="Platform: iPhone, offline">
  <img src="https://img.shields.io/badge/lessons-79%20checked-F5A524?style=flat-square&labelColor=2B2622" alt="79 checked lessons">
</p>

<p align="center">
  <img src="docs/screenshots/tense-map.jpg" alt="The Czasy tab: a short intro, then the 12 tenses as tiles by time frame, two of them with a green learned check" width="250">
  <img src="docs/screenshots/search.jpg" alt="The Szukaj tab: typing went finds Irregular Verbs, with its category, level and matched word" width="250">
  <img src="docs/screenshots/lesson-dark.jpg" alt="Second Conditional lesson in dark mode, level B1, with English examples and Polish translations" width="250">
</p>

Grammy is a personal iPhone app for learning English grammar, written in Polish for one learner. It starts with simple A1 explanations and goes up to C1, as short lessons with tables, examples, common mistakes and tips. Four tabs (`Start`, `Czasy`, `Tematy`, `Szukaj`) and an offline search put every lesson close at hand, and a day streak, a daily goal and three quick questions bring you back to them. There are no accounts, no server and no network requests: every lesson ships inside the app, and your progress stays on the phone.

The stack and the project rules live in [AGENTS.md](AGENTS.md); installed versions live in [package.json](package.json).

> [!NOTE]
> Grammy teaches first. Each lesson is something to read, check against an example, and mark as learned. The only practice is three quick questions a day on `Start`, for the 12 tenses, with a hint after a wrong answer and another try.

## What it does

| Tenses | Beyond tenses | Your progress |
| --- | --- | --- |
| All 12 tenses on a map of 3 time frames by 4 aspects (Simple, Continuous, Perfect, Perfect Continuous). | 67 more topics in 14 categories, from word order and articles to inversion and the subjunctive. | Mark any lesson as learned (`Nauczone`) and unmark it again. |
| Each tense lesson follows the same 8 sections: when to use it, form, spelling, negatives, questions, signal words, typical mistakes and how it differs from its neighbour. | Every topic carries a level, A1 to C1, shown on its card, its lesson and in search results. | Counts of learned lessons on the tense map, in the topic list and on each category page. |
| A two question picker (`Jak wybrać czas?`): when does it happen, and how do you see it? It names the matching tense and opens its lesson. | Three side by side comparisons of forms that are easy to mix up, such as Present Perfect or Past Simple. | The `Start` tab offers `Kontynuuj` for the last lesson you opened, or `Następna lekcja` once that one is learned, and shows how many of its sections you read. |
| A small timeline in each tense lesson shows when things happen. | | A streak counts the days in a row you studied 15 minutes, and a ring shows today's minutes. |

- **Lessons:** 79 topics in 16 categories, every one written and checked. Lessons link to each other, and English example lines are read by VoiceOver in an English voice.
- **Four tabs:** `Start` holds the day streak, the lesson to continue, today's goal and the quick questions. `Czasy` is the tense map, with a short intro and the tense picker. `Tematy` lists the other 15 categories with their learned counts: choosing a tense and comparisons, sentences and questions, nouns and articles, quantifiers, pronouns, adjectives and adverbs, prepositions, verb forms, modal verbs, words and spelling, conditionals, the passive, reported speech, clauses and advanced grammar. `Szukaj` is search. The native tab bar stays inside lessons and shrinks as you scroll down, and each tab remembers its place.
- **Quick questions:** three a day from the tense you learned last, 6 for each of the 12 tenses. Your answers stay until the day ends.
- **Search:** works offline and updates as you type. It looks at titles, subtitles, category names, summaries, hidden keywords and the full word lists, so `went` finds Irregular Verbs and shows why (`pasuje: went`). Capitals, Polish accents and apostrophes do not matter; typos are not corrected. Before you type, it lists every lesson by category.
- **Look:** calm and close to Apple's own apps. Light mode is white cards with a soft shadow on light grey, dark mode is dark grey cards on black, and orange marks only what you can press or what carries meaning. All text uses the iPhone's own font, so it follows Dynamic Type and Bold Text. Blocks slide in once when a page opens, and nothing moves with Reduce Motion on. The rules are in [docs/design.md](docs/design.md).
- **Accessibility:** text at 7:1 contrast in both schemes, checked by tests, headings and labels for VoiceOver, and text that scales with your text size.

**Platform:** iPhone only, portrait, light and dark. It installs with a free Apple ID, so it needs a reinstall about every 7 days; nothing is lost when you do.

## Screenshots

Captured on 2026-12-29 in the iOS Simulator (iPhone 18 Pro) from a Release build, with sample progress: a few lessons marked as learned, a streak and some study time.

| Start | Tenses (`Czasy`) | Topics (`Tematy`) | Search (`Szukaj`) |
| --- | --- | --- | --- |
| ![The Start tab: a 5 day streak, the Kontynuuj card with the Past Continuous timeline, 8 of 15 minutes done and the quick questions](docs/screenshots/home.jpg) | ![The Czasy tab: a short intro, then the 12 tenses as tiles by time frame, two of them with a green learned check](docs/screenshots/tense-map.jpg) | ![The Tematy tab: one row per category with its icon and learned count](docs/screenshots/topics.jpg) | ![The Szukaj tab: typing went finds Irregular Verbs, with its category, level and matched word](docs/screenshots/search.jpg) |

| Lesson | Tense picker | Category page |
| --- | --- | --- |
| ![Present Perfect lesson: the summary card, the timeline and section 1, Kiedy używamy](docs/screenshots/lesson.jpg) | ![The tense picker after choosing the past and an ongoing action: it suggests Past Continuous](docs/screenshots/picker.jpg) | ![The modal verbs category: lessons with their A1 and A2 levels](docs/screenshots/category.jpg) |

| Start, dark | Tenses, dark | Lesson, dark |
| --- | --- | --- |
| ![The Start tab in dark mode with today's goal reached, an orange flame, one right answer and one wrong](docs/screenshots/home-dark.jpg) | ![The tense map in dark mode](docs/screenshots/tense-map-dark.jpg) | ![Second Conditional lesson in dark mode, level B1, with English examples and Polish translations](docs/screenshots/lesson-dark.jpg) |

## Development status

All 23 features of the [scope](docs/scope/scope.md) are done: the foundations, the first lesson, all 12 tenses, the tense picker, the comparisons, the full grammar map and every lesson on it, the readable redesign, the tab bar with search, the shorter `Start` page, and daily learning on it. The decisions behind each feature are in [docs/specs/](docs/specs/). Left out for now, and listed in the scope: full exercises, review reminders, favourites, audio and Android.

## How it fits together

```mermaid
flowchart LR
  subgraph phone["iPhone, offline"]
    routes["Routes<br/>src/app"]
    subgraph features["Features"]
      home["home"]
      tenses["tense-map"]
      map["grammar-map"]
      search["search"]
      picker["tense-picker"]
      lessons["lessons<br/>catalog and content"]
      progress["progress"]
    end
    ui["Shared UI<br/>src/ui"]
    kv[("expo-sqlite<br/>kv-store")]
  end

  routes --> features
  home --> lessons
  home --> progress
  tenses --> lessons
  tenses --> progress
  map --> lessons
  map --> progress
  search --> lessons
  search --> progress
  picker --> lessons
  picker --> progress
  progress --> lessons
  features --> ui
  progress --> kv
```

Routes in `src/app` are thin and hand off to a feature. Each tab is a route group, and the lesson and category pages are shared by all four, so a page opens in the tab you are in. Lesson text is plain TypeScript data in `src/features/lessons/content`, so a new lesson is one file and one line in an index, with no new screen, and it shows up in search by itself. Only `src/features/progress` touches storage; a missing or unreadable saved value falls back to an empty default and never crashes the app.

## Local setup

You will want Node.js 24 (24.3 or newer, the version CI uses), the pnpm version pinned in the `packageManager` field of [package.json](package.json), and Xcode with the iOS Simulator. There are no environment variables and no credentials.

From a clone of this repository:

```sh
pnpm install --frozen-lockfile
```

The install also sets up the pre commit hook. The `ios/` folder is generated by Expo; never edit or commit it.

### Run the app

<details>
<summary><strong>In the iOS Simulator</strong></summary>

The first run builds the development app and installs it; after that, starting the dev server and pressing <kbd>i</kbd> is enough:

```sh
pnpm ios
pnpm start
```

</details>

<details>
<summary><strong>On your iPhone, with a free Apple ID</strong></summary>

A Release build carries its own code, so it runs with no Mac and no internet. With your Apple ID added in Xcode as a Personal Team and the phone plugged in:

```sh
pnpm expo run:ios --device --configuration Release
```

Apple stops apps signed with a free Apple ID from opening after about 7 days; run the command again to reinstall. Installing over the old app keeps your saved progress.

</details>

Use local builds and the simulator, not Expo Go or EAS cloud builds.

## Everyday commands

| Command | Purpose |
| --- | --- |
| `pnpm start` | Start the Expo dev server (press <kbd>i</kbd> for the simulator). |
| `pnpm ios` | Build a debug app and run it in the simulator. |
| `pnpm test` | Run the Jest unit and screen tests (React Native Testing Library). |
| `pnpm typecheck` | Check TypeScript with `tsc --noEmit`. |
| `pnpm lint` | Check lint rules with ESLint (`expo lint`). |
| `pnpm format` | Apply Prettier formatting (`pnpm format:check` only checks). |
| `pnpm expo install <name>` | Add a library at the version that matches the Expo SDK. |

Before each commit, `simple-git-hooks` and `lint-staged` lint and format the staged files, then run the type check.

[CI](.github/workflows/ci.yml) runs lint, the format check, the type check and the tests on Node 24 for every pull request and every push to `main`.

## Repository map

| Path | Contents |
| --- | --- |
| [src/app/](src/app/) | Thin Expo Router routes: the four tabs (`/`, `/tenses`, `/topics`, `/search`), `/choose-tense`, and the shared `/lesson/[id]` and `/category/[id]`. |
| [src/features/lessons/](src/features/lessons/) | The lesson model, the catalog of 16 categories and 79 topics, every lesson's content and search keywords, the quick questions and timelines, and the lesson screen. |
| [src/features/home/](src/features/home/) | The `Start` tab: the streak, the lesson card, the daily goal and the quick questions. |
| [src/features/tense-map/](src/features/tense-map/) | The `Czasy` tab: the 12 tenses as tiles in three time frames. |
| [src/features/grammar-map/](src/features/grammar-map/) | The `Tematy` tab with one row per category, and the category page, with their icons. |
| [src/features/search/](src/features/search/) | The `Szukaj` tab: the offline search rules, the native search field and the results. |
| [src/features/tense-picker/](src/features/tense-picker/) | The two question tense picker, built from the tense grid. |
| [src/features/progress/](src/features/progress/) | Learned marks, the last lesson, sections read, study time, the streak and today's answers, and the only code that touches storage. |
| [src/ui/](src/ui/) | Shared parts: theme tokens, cards, lists, tables, tips, chips, headings, text, progress shapes and motion. |
| [__tests__/](__tests__/) | Jest tests, one folder per feature, plus theme, contrast and import boundary checks. |
| [test-fixtures/](test-fixtures/) | Test helpers: the route map, tab queries, the import resolver, the lesson template checker and starter data. |
| [assets/](assets/) | The app icon and the splash images. |
| [docs/](docs/) | The scope, the specs, the design system and screenshots. |
| [.github/](.github/) | CI. |

Each feature folder has its own `AGENTS.md` with its layout and rules.

## Working on Grammy

This is a solo project built with the help of AI agents. Before you change anything, it helps to read [AGENTS.md](AGENTS.md) and the `AGENTS.md` in the folder you are touching. The usual loop is: agree a spec in `docs/specs/`, build one small piece end to end, verify it on the real app, then add the next.

Code is functional (plain data and pure functions), grouped by feature, with named exports and `kebab-case` file names. All app text is Polish. To add a lesson, follow [src/features/lessons/AGENTS.md](src/features/lessons/AGENTS.md): one file in `content/lessons/`, one entry in its `index.ts`, and a grammar check before its `review` flips to `checked`.

Work on a `feat/<slug>` branch and merge through a pull request, with Conventional Commit messages (`feat:`, `fix:`, `docs:`, `chore:`, `test:`).

## Credits

Lessons were drafted with AI and checked by hand. Icons are Apple's SF Symbols.

## License

Copyright (c) 2026 kris1027. All rights reserved. The source is public so you can read it, but no license is granted to use, copy, modify or distribute it without written permission. See [LICENSE](LICENSE).
