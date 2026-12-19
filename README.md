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
  <img src="docs/screenshots/tense-map.jpg" alt="The tense map: present and past blocks of four tiles, two of them marked Nauczone" width="250">
  <img src="docs/screenshots/lesson.jpg" alt="Present Perfect lesson: the summary bubble and section 1, Kiedy używamy, with examples" width="250">
  <img src="docs/screenshots/lesson-dark.jpg" alt="Second Conditional lesson in dark mode, level B1, with English examples and Polish translations" width="250">
</p>

Grammy is a personal iPhone app for learning English grammar, written in Polish for one learner. It starts with simple A1 explanations and goes up to C1, as short lessons with tables, examples, common mistakes and tips. There are no accounts, no server and no network requests: every lesson, font and icon ships inside the app, and your progress stays on the phone.

The stack and the project rules live in [AGENTS.md](AGENTS.md); installed versions live in [package.json](package.json).

> [!NOTE]
> Grammy teaches; it does not test. There are no exercises or quizzes on purpose: each lesson is something to read, check against an example, and mark as learned.

## What it does

| Tenses | Beyond tenses | Your progress |
| --- | --- | --- |
| All 12 tenses on a map of 3 time frames by 4 aspects (Simple, Continuous, Perfect, Perfect Continuous). | 67 more topics in 14 categories, from word order and articles to inversion and the subjunctive. | Mark any lesson as learned (`Nauczone`) and unmark it again. |
| Each tense lesson follows the same 8 sections: when to use it, form, spelling, negatives, questions, signal words, typical mistakes and how it differs from its neighbour. | Every topic carries a level, A1 to C1, shown on its card and its lesson. | Counts of learned lessons on the tense map and on each category page. |
| A two question picker (`Jak wybrać czas?`): when does it happen, and how do you see it? It names the matching tense and opens its lesson. | Three side by side comparisons of forms that are easy to mix up, such as Present Perfect or Past Simple. | The home screen offers `Kontynuuj` for the last lesson you opened, or `Następna lekcja` once that one is learned. |

- **Lessons:** 79 topics in 16 categories, every one written and checked. Lessons link to each other, and English example lines are read by VoiceOver in an English voice.
- **Grammar map:** the home screen holds the tense map and `Inne tematy`, one card per category: sentences and questions, nouns and articles, quantifiers, pronouns, adjectives and adverbs, prepositions, verb forms, modal verbs, words and spelling, conditionals, the passive, reported speech, clauses and advanced grammar.
- **Look:** a warm notebook. Light mode is paper and dark mode is a chalkboard, with hand written headings (Patrick Hand), orange marker highlights and speech bubbles. Everything you read for long uses the iPhone's own font, so it grows with Dynamic Type. The rules are in [docs/design.md](docs/design.md).
- **Accessibility:** WCAG AA contrast in both schemes, checked by tests, headings and labels for VoiceOver, and text that scales with your text size.

**Platform:** iPhone only, portrait, light and dark. It installs with a free Apple ID, so it needs a reinstall about every 7 days; nothing is lost when you do.

## Screenshots

Captured on 2026-12-19 in the iOS Simulator (iPhone 18 Pro) from a Release build, with a few lessons already marked as learned.

| Home | Tense map | Tense picker | Category page |
| --- | --- | --- | --- |
| ![Home: the Kontynuuj card, the intro bubble about the 12 tenses and the tense picker card](docs/screenshots/home.jpg) | ![The tense map: present and past blocks of four tiles, two of them marked Nauczone](docs/screenshots/tense-map.jpg) | ![The tense picker after choosing the past and an ongoing action: it suggests Past Continuous](docs/screenshots/picker.jpg) | ![The modal verbs category: three lessons with their A1 and A2 levels](docs/screenshots/category.jpg) |

| Lesson | Home, dark | Lesson, dark |
| --- | --- | --- |
| ![Present Perfect lesson: the summary bubble and section 1, Kiedy używamy, with examples](docs/screenshots/lesson.jpg) | ![Home in dark mode, offering to continue the Second Conditional lesson](docs/screenshots/home-dark.jpg) | ![Second Conditional lesson in dark mode, level B1, with English examples and Polish translations](docs/screenshots/lesson-dark.jpg) |

## Development status

All 19 features of the [scope](docs/scope/scope.md) are done: the foundations, the first lesson, all 12 tenses, the tense picker, the comparisons, the full grammar map and every lesson on it. The decisions behind each feature are in [docs/specs/](docs/specs/). Left out for now, and listed in the scope: exercises, review reminders, search, favourites, audio and Android.

## How it fits together

```mermaid
flowchart LR
  subgraph phone["iPhone, offline"]
    routes["Routes<br/>src/app"]
    subgraph features["Features"]
      home["home"]
      map["grammar-map"]
      picker["tense-picker"]
      lessons["lessons<br/>catalog and content"]
      progress["progress"]
    end
    ui["Shared UI<br/>src/ui"]
    kv[("expo-sqlite<br/>kv-store")]
  end

  routes --> features
  home --> map
  home --> lessons
  home --> progress
  map --> lessons
  map --> progress
  picker --> lessons
  picker --> progress
  progress --> lessons
  features --> ui
  progress --> kv
```

Routes in `src/app` are thin and hand off to a feature. Lesson text is plain TypeScript data in `src/features/lessons/content`, so a new lesson is one file and one line in an index, with no new screen. Only `src/features/progress` touches storage; a missing or unreadable saved value falls back to an empty default and never crashes the app.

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

Apple stops apps signed with a free Apple ID from opening after about 7 days; run the command again to reinstall. Installing over the old app keeps your learned marks and last lesson.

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
| [src/app/](src/app/) | Thin Expo Router routes: home, `/lesson/[id]`, `/category/[id]` and `/choose-tense`. |
| [src/features/lessons/](src/features/lessons/) | The lesson model, the catalog of 16 categories and 79 topics, every lesson's content and the lesson screen. |
| [src/features/home/](src/features/home/) | The home screen: the start card, the intro bubble, the tense map and `Inne tematy`. |
| [src/features/grammar-map/](src/features/grammar-map/) | The category cards on home and the category page, with their icons. |
| [src/features/tense-picker/](src/features/tense-picker/) | The two question tense picker, built from the tense grid. |
| [src/features/progress/](src/features/progress/) | Learned marks and the last lesson, and the only code that touches storage. |
| [src/ui/](src/ui/) | Shared parts: theme tokens, fonts, cards, tables, speech bubbles, headings and text. |
| [__tests__/](__tests__/) | Jest tests, one folder per feature, plus theme, contrast and import boundary checks. |
| [test-fixtures/](test-fixtures/) | Test helpers: the import resolver, the lesson template checker and starter data. |
| [assets/](assets/) | The app icon, the splash images and the bundled Patrick Hand font. |
| [docs/](docs/) | The scope, the specs, the design system and screenshots. |
| [.github/](.github/) | CI. |

Each feature folder has its own `AGENTS.md` with its layout and rules.

## Working on Grammy

This is a solo project built with the help of AI agents. Before you change anything, it helps to read [AGENTS.md](AGENTS.md) and the `AGENTS.md` in the folder you are touching. The usual loop is: agree a spec in `docs/specs/`, build one small piece end to end, verify it on the real app, then add the next.

Code is functional (plain data and pure functions), grouped by feature, with named exports and `kebab-case` file names. All app text is Polish. To add a lesson, follow [src/features/lessons/AGENTS.md](src/features/lessons/AGENTS.md): one file in `content/lessons/`, one entry in its `index.ts`, and a grammar check before its `review` flips to `checked`.

Work on a `feat/<slug>` branch and merge through a pull request, with Conventional Commit messages (`feat:`, `fix:`, `docs:`, `chore:`, `test:`).

## Credits

Lessons were drafted with AI and checked by hand. Headings use [Patrick Hand](https://fonts.google.com/specimen/Patrick+Hand) by Patrick Wagesreiter, under the [SIL Open Font License](assets/fonts/OFL.txt). Icons are Apple's SF Symbols.

## License

Copyright (c) 2026 kris1027. All rights reserved. The source is public so you can read it, but no license is granted to use, copy, modify or distribute it without written permission. See [LICENSE](LICENSE).
