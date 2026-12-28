# Russia Quiz Challenge

A mobile quiz about Russia for Android and iOS, built with React Native, Expo and
TypeScript. It has 20 topics and 600 questions: 10 easy, 10 medium
and 10 hard in every topic.

**Author:** YOUR NAME (YOUR NICKNAME)

## Getting started

You need a current LTS version of Node.js, and either the Expo Go app on your
phone or an Android emulator / iOS simulator.

1. Install the dependencies: `npm install`
2. Start the project: `npm start`
3. Scan the QR code with Expo Go (Android) or the Camera app (iPhone).
   The phone and the computer must be on the same Wi-Fi network.

| Command | What it does |
| --- | --- |
| `npm start` | Starts the development server |
| `npm run android` | Opens the app on an Android emulator or device |
| `npm run ios` | Opens the app on an iOS simulator (macOS only) |
| `npm run typecheck` | Checks the TypeScript types |

If Expo Go reports an incompatible SDK version, update Expo Go.

## Ways to play

| Mode | Questions | Notes |
| --- | --- | --- |
| Topic | 20 | 10 if you choose one difficulty |
| Daily Russia Quiz | 10 | Same questions all day. The first try counts |
| Random Quiz | 10 | From all topics |
| Timed Quiz | 20 | 20 seconds per question |
| Challenge | 20 or 50 | From all topics |
| Review Wrong Answers | All you last got wrong | Not on the scoreboard |

Topic and mixed quizzes choose the questions you have answered least often first. The daily
quiz uses the whole question bank before it repeats a question.

## Structure

```text
App.tsx              chooses the screen, starts quizzes, saves answers
src/
  components/        reusable parts, one folder each
  data/topics.ts     the list of 20 topics
  data/questions/    one file of questions per topic
  hooks/             useQuiz, useProgress, useCountdown, useReducedMotion
  screens/           start, question, results, progress
  theme/theme.ts     colours, sizes and fonts
  types/             shared types
  utils/             choosing questions, scoring, statistics, dates
```

`useQuiz` controls the current quiz and which screen is open. `useProgress` keeps
statistics, the scoreboard and the daily result, and saves them on the phone with
AsyncStorage.

## Adding questions

Open a file in `src/data/questions` and add a line **at the end** of the list:

```ts
easy('Question?', 'Right answer', ['Wrong 1', 'Wrong 2', 'Wrong 3'], 'Explanation.'),
```

Use `easy`, `medium` or `hard`. Saved progress depends on the order of the
questions, so do not insert new ones in the middle.
