import type { Question, Worksheet } from "./types";

/*
 * Days of the Week — Learn, Listen & Spell (English, Sr. KG).
 * Our own learning game, not a school sheet. Four parts:
 *   1. Listen & learn  — one word card per day ("learn")
 *   2. Spelling builder — tap the letters in order ("spell")
 *   3. Choose the day  — Hindi meaning → English day (normal choices)
 *   4. Arrange the week — tap the seven days in order ("order")
 */

type Day = { name: string; hindi: string; /** Hindi meaning in Latin letters, for the English voice. */ roman: string; emoji: string };

export const DAYS: Day[] = [
  { name: "Sunday", hindi: "रविवार", roman: "Ravivaar", emoji: "☀️" },
  { name: "Monday", hindi: "सोमवार", roman: "Somvaar", emoji: "🌙" },
  { name: "Tuesday", hindi: "मंगलवार", roman: "Mangalvaar", emoji: "🔥" },
  { name: "Wednesday", hindi: "बुधवार", roman: "Budhvaar", emoji: "🌿" },
  { name: "Thursday", hindi: "गुरुवार", roman: "Guruvaar", emoji: "⭐" },
  { name: "Friday", hindi: "शुक्रवार", roman: "Shukravaar", emoji: "🌸" },
  { name: "Saturday", hindi: "शनिवार", roman: "Shanivaar", emoji: "🎈" },
];

const spellHint = (d: Day) => `${d.name} starts with “${d.name[0]}” and has ${d.name.length} letters.`;

const learn = (d: Day, i: number): Question => ({
  id: `dw-learn-${i + 1}`,
  kind: "learn",
  prompt: d.name,
  image: d.emoji,
  meaning: d.hindi,
  answer: d.name,
  say: d.name,
});

const spell = (d: Day, i: number): Question => ({
  id: `dw-spell-${i + 1}`,
  kind: "spell",
  prompt: `Spell ${d.name.toUpperCase()}`,
  image: d.emoji,
  meaning: d.hindi,
  answer: d.name,
  say: `Spell ${d.name}`,
  hint: spellHint(d),
});

const choose = (d: Day, i: number): Question => ({
  id: `dw-choose-${i + 1}`,
  prompt: `Which day is ${d.hindi}?`,
  say: `Which day is ${d.roman}?`,
  answer: d.name,
  // Two other days; the Runner shuffles all three.
  choices: [DAYS[(i + 1) % 7].name, DAYS[(i + 4) % 7].name],
  hint: `${d.hindi} = ${d.name} ${d.emoji}`,
});

const WEEK = DAYS.map((d) => d.name).join(" ");

export const DAYS_OF_WEEK: Worksheet = {
  id: "en-days-of-week",
  title: "Days of the Week – Learn & Spell",
  subject: "English",
  lang: "en",
  builtIn: true,
  parts: [
    {
      id: "dw-learn",
      instruction: "Listen and say the day.",
      helper: "Listen & learn — tap 🔊, say the word, then tap “I said it”",
      questions: DAYS.map(learn),
    },
    {
      id: "dw-spell",
      instruction: "Tap the letters to spell the day.",
      helper: "Spelling builder — tap the letters in the right order",
      questions: DAYS.map(spell),
    },
    {
      id: "dw-choose",
      instruction: "Choose the correct day.",
      helper: "Choose the day for the Hindi word",
      questions: DAYS.map(choose),
    },
    {
      id: "dw-order",
      instruction: "Arrange the week in order.",
      helper: "Arrange the week — Sunday first",
      questions: [
        {
          id: "dw-order-1",
          kind: "order",
          prompt: "Tap the days in order — Sunday first!",
          image: "🚂",
          answer: WEEK,
          say: "Tap the days in order. Sunday comes first.",
          hint: "Sunday → Monday → Tuesday → Wednesday → Thursday → Friday → Saturday",
        },
      ],
    },
  ],
};
