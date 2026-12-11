/**
 * PATTERN RECOGNITION – "what comes next?" and "odd one out".
 * Easy: AB, ABC, AAB, ABB patterns; quarter-turn arrows; odd one out from very different groups.
 * Medium: AABB, ABBC, ABAC, AABC; growing towers; anticlockwise / eighth turns; clock +1 hour; closer groups and even/odd numbers.
 * Hard: ABCD, AABBC, ABCB; a missing piece in the middle; growing by 2; clocks +2/+3 hours; tricky groups (penguins, dolphins) and number families.
 */
import type { Difficulty, PuzzleGenerator, Rng } from '../types';
import type { PuzzleDraft } from './helpers';
import { choices, finish, int, maybeExplain, pick, sample, shuffle } from './helpers';

const THEMES: { name: string; items: string[] }[] = [
  { name: 'fruit', items: ['🍎', '🍌', '🍇', '🍓', '🍊', '🍐', '🍉', '🍒'] },
  { name: 'animals', items: ['🐶', '🐱', '🐭', '🐰', '🦊', '🐻', '🐼', '🐸'] },
  { name: 'colours', items: ['🔴', '🔵', '🟢', '🟡', '🟣', '🟠'] },
  { name: 'squares', items: ['🟥', '🟦', '🟩', '🟨', '🟪', '🟧'] },
  { name: 'sky', items: ['☀️', '🌙', '⭐', '☁️', '🌈', '❄️'] },
  { name: 'vehicles', items: ['🚗', '🚌', '🚲', '🚀', '✈️', '🚂'] },
  { name: 'sports', items: ['⚽', '🏀', '🎾', '🏈', '⚾', '🏐'] },
  { name: 'sea', items: ['🐟', '🐙', '🦀', '🐳', '🐚', '🐬'] },
  { name: 'sweets', items: ['🍰', '🍩', '🍪', '🍦', '🧁', '🍫'] },
];

const UNITS: Record<Difficulty, string[]> = {
  1: ['AB', 'ABC', 'AAB', 'ABB'],
  2: ['AABB', 'ABBC', 'ABAC', 'AABC', 'ABCC'],
  3: ['ABCD', 'AABBC', 'ABCB', 'ABBCD', 'AABCC'],
};

function repeating(d: Difficulty, rng: Rng): PuzzleDraft {
  const unit = pick(rng, UNITS[d]);
  const letters = [...new Set(unit.split(''))];
  const theme = pick(rng, THEMES);
  const syms = sample(rng, theme.items, letters.length + 2);
  const map = new Map(letters.map((l, i) => [l, syms[i]]));
  const unitSyms = unit.split('').map((l) => map.get(l)!);
  // Show 2 full repeats (3 for short units) plus a few extra, then ask.
  const reps = unit.length <= 2 ? 3 : 2;
  const extra = int(rng, 0, unit.length - 1);
  const full = Array.from({ length: unit.length * reps + extra + 1 }, (_, i) => unitSyms[i % unit.length]);
  const middle = d === 3 && rng() < 0.4;
  const hidden = middle ? int(rng, unit.length, full.length - 2) : full.length - 1;
  const answerSym = full[hidden];
  const shown = middle ? full.map((s, i) => (i === hidden ? '❓' : s)) : [...full.slice(0, -1), '❓'];
  const distractors = [...unitSyms.filter((s) => s !== answerSym), ...syms.slice(letters.length)];
  const { options, answer } = choices(rng, answerSym, sample(rng, [...new Set(distractors)], d === 1 ? 2 : 3));
  const unitText = unitSyms.join(' ');
  return {
    category: 'pattern-recognition',
    difficulty: d,
    title: pick(rng, ['What Comes Next?', 'Pattern Train', 'Necklace Pattern', 'Copy the Pattern']),
    prompt: middle
      ? 'One picture in this pattern is hidden under the ❓. Which picture is it?'
      : `${pick(rng, ['Beep is making a necklace 📿 in a pattern.', 'Look carefully at this pattern.', 'The parade goes by in a pattern.'])} What comes next?`,
    picture: shown.join(' '),
    kind: 'choice',
    options,
    answer,
    hints: [
      'Say the pattern out loud. Where does it start to repeat?',
      `The part that repeats has ${unit.length} pictures. Find where it starts again.`,
    ],
    explanation: `The repeating part is ${unitText} – it goes round and round, again and again. So the ❓ must be ${answerSym}.`,
  };
}

const ARROWS4 = ['⬆️', '➡️', '⬇️', '⬅️'];
const ARROWS8 = ['⬆️', '↗️', '➡️', '↘️', '⬇️', '↙️', '⬅️', '↖️'];
const CLOCKS = ['🕐', '🕑', '🕒', '🕓', '🕔', '🕕', '🕖', '🕗', '🕘', '🕙', '🕚', '🕛'];
const MOONS = ['🌑', '🌒', '🌓', '🌔', '🌕', '🌖', '🌗', '🌘'];

function turning(d: Difficulty, rng: Rng): PuzzleDraft {
  type Cycle = { set: string[]; step: number; rule: string; title: string; hint: string };
  const cycles: Cycle[] =
    d === 1
      ? [
          { set: ARROWS4, step: 1, rule: 'the arrow turns a quarter turn clockwise (the way clock hands go) each time', title: 'Turning Arrow', hint: 'Watch the arrow. Which way does it turn each time – like a clock, or the other way?' },
          { set: MOONS, step: 1, rule: 'the moon grows a little brighter, then shrinks again, one step at a time', title: 'Moon Pattern', hint: 'Look at how much of the moon is bright. Does it grow or shrink each time?' },
        ]
      : d === 2
        ? [
            { set: ARROWS4, step: 3, rule: 'the arrow turns a quarter turn ANTICLOCKWISE (the opposite way to clock hands) each time', title: 'Backwards Arrow', hint: 'This arrow turns the opposite way to clock hands.' },
            { set: ARROWS8, step: 1, rule: 'the arrow turns an eighth of a turn clockwise (half of a quarter turn) each time', title: 'Tiny Turns', hint: 'The arrow only turns a LITTLE bit each time – it points between the main directions too.' },
            { set: CLOCKS, step: 1, rule: 'the clock goes forward 1 hour each time', title: 'Tick Tock', hint: 'Read each clock. What time does each one show?' },
          ]
        : [
            { set: ARROWS8, step: 3, rule: 'the arrow turns three eighths of a turn clockwise each time', title: 'Tricky Turns', hint: 'Count the small turns between one arrow and the next: ⬆️ to ↗️ is one small turn.' },
            { set: ARROWS8, step: 6, rule: 'the arrow turns a quarter turn ANTICLOCKWISE each time', title: 'Backwards Turns', hint: 'Does the arrow turn the same way clock hands go, or the opposite way?' },
            { set: CLOCKS, step: 2, rule: 'the clock goes forward 2 hours each time', title: 'Clock Jumps', hint: 'Read each clock. How many hours does it jump each time?' },
            { set: CLOCKS, step: 3, rule: 'the clock goes forward 3 hours each time', title: 'Clock Jumps', hint: 'Read each clock. How many hours does it jump each time?' },
          ];
  const c = pick(rng, cycles);
  const start = int(rng, 0, c.set.length - 1);
  const len = d === 1 ? 5 : 6;
  const seq = Array.from({ length: len + 1 }, (_, i) => c.set[(start + i * c.step) % c.set.length]);
  const right = seq[len];
  const wrong = sample(
    rng,
    c.set.filter((s) => s !== right),
    3,
  );
  const shown = [...seq.slice(0, len), '❓'];
  const { options, answer } = choices(rng, right, wrong);
  return {
    category: 'pattern-recognition',
    difficulty: d,
    title: c.title,
    prompt: 'Something changes a little each time. What comes next?',
    picture: shown.join(' '),
    kind: 'choice',
    options,
    answer,
    hints: [c.hint, `Compare the last picture with the one before it. Do the same change once more.`],
    explanation: `The rule: ${c.rule}. Doing that once more after ${seq[len - 1]} gives ${right}.`,
  };
}

function growing(d: Difficulty, rng: Rng): PuzzleDraft {
  const block = pick(rng, ['🟦', '🟥', '🟩', '⭐', '🍪', '🧱', '🌸', '🎈']);
  const step = d === 3 ? pick(rng, [2, 3]) : 1;
  const first = int(rng, 1, d === 3 ? 2 : 3);
  const groups = Array.from({ length: 4 }, (_, i) => block.repeat(first + i * step));
  const right = groups[3];
  const wrongCounts = [first + 2 * step, first + 3 * step + 1, first + 3 * step - 1, first + 4 * step, first + 3 * step + 2].filter((k) => k > 0 && k !== first + 3 * step);
  const { options, answer } = choices(
    rng,
    right,
    sample(rng, [...new Set(wrongCounts)], 3).map((k) => block.repeat(k)),
  );
  return {
    category: 'pattern-recognition',
    difficulty: d,
    title: pick(rng, ['Growing Tower', 'Getting Bigger', 'Grow, Grow, Grow!']),
    prompt: 'This pattern GROWS each time. Which group comes next?',
    picture: `${groups.slice(0, 3).join(' | ')} | ❓`,
    kind: 'choice',
    options,
    answer,
    hints: ['Count how many are in each group.', `From one group to the next, how many ${block} are added?`],
    explanation: `The groups have ${first}, ${first + step}, ${first + 2 * step} … – each group gets ${step} more ${block}. So the next group has ${first + 3 * step}.`,
  };
}

// ---------------------------------------------------------------------------
// Odd one out
// ---------------------------------------------------------------------------

interface Group {
  label: string; // "fruit"
  items: string[]; // "🍎 apple"
}

const G: Record<string, Group> = {
  fruit: { label: 'fruit', items: ['🍎 apple', '🍌 banana', '🍇 grapes', '🍓 strawberry', '🍊 orange', '🍐 pear', '🍒 cherries', '🍉 watermelon'] },
  veg: { label: 'vegetables', items: ['🥕 carrot', '🥦 broccoli', '🌽 corn', '🥔 potato', '🧅 onion', '🥒 cucumber'] },
  flyers: { label: 'animals that can fly', items: ['🐦 bird', '🦋 butterfly', '🐝 bee', '🦅 eagle', '🦉 owl', '🦇 bat'] },
  sea: { label: 'animals that live in water', items: ['🐟 fish', '🐙 octopus', '🐬 dolphin', '🦈 shark', '🐳 whale', '🦀 crab'] },
  wheels: { label: 'things with wheels', items: ['🚗 car', '🚌 bus', '🚲 bike', '🚂 train', '🛴 scooter', '🚜 tractor'] },
  sky: { label: 'things that fly in the sky', items: ['✈️ plane', '🚁 helicopter', '🚀 rocket', '🎈 balloon', '🪁 kite'] },
  clothes: { label: 'clothes', items: ['👕 T-shirt', '👖 jeans', '🧦 socks', '🧢 cap', '🧣 scarf', '👟 trainers'] },
  music: { label: 'musical instruments', items: ['🎸 guitar', '🥁 drum', '🎹 piano', '🎺 trumpet', '🎻 violin'] },
  balls: { label: 'balls for sport', items: ['⚽ football', '🏀 basketball', '🎾 tennis ball', '🏐 volleyball', '⚾ baseball'] },
  farm: { label: 'farm animals', items: ['🐄 cow', '🐖 pig', '🐑 sheep', '🐔 hen', '🐴 horse', '🐐 goat'] },
  sweets: { label: 'sweet treats', items: ['🍰 cake', '🍩 doughnut', '🍪 cookie', '🍦 ice cream', '🧁 cupcake', '🍫 chocolate'] },
  hot: { label: 'hot things', items: ['☀️ sun', '🔥 fire', '☕ hot cocoa', '🌋 volcano', '🍲 hot soup'] },
  cold: { label: 'cold things', items: ['❄️ snowflake', '🧊 ice cube', '⛄ snowman', '🍦 ice cream', '🐧 penguin'] },
  tools: { label: 'tools', items: ['🔨 hammer', '🪛 screwdriver', '🔧 spanner', '🪚 saw', '✂️ scissors'] },
};

// Pairs that are clearly different (easy) or closer together (medium).
const EASY_PAIRS: [string, string][] = [
  ['fruit', 'wheels'], ['farm', 'music'], ['clothes', 'fruit'], ['sea', 'tools'], ['balls', 'farm'], ['sweets', 'wheels'], ['music', 'veg'], ['tools', 'sweets'],
];
const MEDIUM_PAIRS: [string, string][] = [
  ['fruit', 'veg'], ['veg', 'fruit'], ['flyers', 'sea'], ['sea', 'flyers'], ['wheels', 'sky'], ['sky', 'wheels'], ['farm', 'sea'], ['hot', 'cold'], ['cold', 'hot'], ['sweets', 'fruit'],
];

/** Hard, sneaky sets: the odd one LOOKS like it belongs. */
const TRICKY: { group: string[]; rule: string; odd: string; why: string }[] = [
  { group: ['🐦 robin', '🦅 eagle', '🦉 owl', '🦜 parrot', '🦆 duck'], rule: 'birds that can fly', odd: '🐧 penguin', why: 'A penguin is a bird, but it cannot fly – it swims instead!' },
  { group: ['🐶 dog', '🐱 cat', '🐴 horse', '🐄 cow', '🐘 elephant', '🦒 giraffe'], rule: 'animals with four legs', odd: '🐔 hen', why: 'A hen has only two legs. All the others have four.' },
  { group: ['🐶 dog', '🐱 cat', '🐴 horse', '🐄 cow', '🦊 fox'], rule: 'animals with four legs', odd: '🕷️ spider', why: 'A spider has eight legs. All the others have four.' },
  { group: ['🐟 fish', '🦈 shark', '🐠 tropical fish', '🐡 pufferfish'], rule: 'fish', odd: '🐬 dolphin', why: 'A dolphin lives in the sea, but it is NOT a fish – it is a mammal that breathes air!' },
  { group: ['🐟 fish', '🐙 octopus', '🦀 crab', '🐳 whale', '🦈 shark'], rule: 'animals that live in water', odd: '🐫 camel', why: 'A camel lives in the dry desert. All the others live in water.' },
  { group: ['⚽ ball', '🍌 banana', '🐻 bear', '🚌 bus', '🛏️ bed', '🎈 balloon'], rule: 'words that start with the letter B', odd: '🐱 cat', why: 'Cat starts with C. All the other words start with B.' },
  { group: ['🍎 apple', '🐜 ant', '✈️ aeroplane', '🥑 avocado', '🚑 ambulance'], rule: 'words that start with the letter A', odd: '🍌 banana', why: 'Banana starts with B. All the other words start with A.' },
  { group: ['🔺 triangle', '🟥 square', '🔷 diamond', '⭐ star'], rule: 'shapes with corners', odd: '🔴 circle', why: 'A circle has no corners at all. All the other shapes have corners.' },
  { group: ['🍓 strawberry', '🍒 cherries', '🍅 tomato', '🌶️ red chilli', '🍎 red apple'], rule: 'red things', odd: '🍌 banana', why: 'A banana is yellow. All the others are red.' },
  { group: ['🌞 Monday', '📅 Tuesday', '🗓️ Friday', '🎉 Saturday'], rule: 'days of the week', odd: '❄️ January', why: 'January is a month, not a day of the week.' },
  { group: ['🐝 bee', '🦋 butterfly', '🐞 ladybird', '🐜 ant'], rule: 'insects (six legs)', odd: '🐌 snail', why: 'A snail is not an insect – it has no legs at all and carries a shell.' },
];

function numberOdd(d: Difficulty, rng: Rng): { items: string[]; odd: string; why: string; rule: string } {
  type Fam = { rule: string; test: (n: number) => boolean; make: () => number; why: (n: number) => string };
  const fams: Fam[] =
    d === 2
      ? [
          { rule: 'even numbers', test: (n) => n % 2 === 0, make: () => 2 * int(rng, 1, 25), why: (n) => `${n} is odd – it cannot be split into two equal groups. The others are all even.` },
          { rule: 'odd numbers', test: (n) => n % 2 === 1, make: () => 2 * int(rng, 0, 24) + 1, why: (n) => `${n} is even. The others are all odd.` },
          { rule: 'numbers in the 10 times table', test: (n) => n % 10 === 0, make: () => 10 * int(rng, 1, 10), why: (n) => `${n} does not end in 0, so it is not in the 10 times table. The others are.` },
          { rule: 'numbers in the 5 times table', test: (n) => n % 5 === 0, make: () => 5 * int(rng, 1, 12), why: (n) => `${n} does not end in 0 or 5, so it is not in the 5 times table. The others are.` },
        ]
      : [
          { rule: 'numbers in the 3 times table', test: (n) => n % 3 === 0, make: () => 3 * int(rng, 2, 12), why: (n) => `${n} is not in the 3 times table (3, 6, 9, 12 …). The others are.` },
          { rule: 'numbers in the 4 times table', test: (n) => n % 4 === 0, make: () => 4 * int(rng, 2, 12), why: (n) => `${n} is not in the 4 times table (4, 8, 12, 16 …). The others are.` },
          { rule: 'square numbers', test: (n) => Number.isInteger(Math.sqrt(n)), make: () => int(rng, 1, 10) ** 2, why: (n) => `${n} is not a square number. The others are: like 4 = 2 × 2 and 9 = 3 × 3.` },
          { rule: 'numbers whose digits add up to 9', test: (n) => String(n).split('').reduce((a, c) => a + Number(c), 0) === 9, make: () => 9 * int(rng, 2, 11), why: (n) => `The digits of ${n} do NOT add up to 9. For all the others they do (like 27: 2 + 7 = 9).` },
        ];
  const fam = pick(rng, fams);
  const set = new Set<number>();
  let guard = 0;
  while (set.size < 4 && guard++ < 200) set.add(fam.make());
  let odd = int(rng, 2, 60);
  guard = 0;
  while ((fam.test(odd) || set.has(odd)) && guard++ < 200) odd = int(rng, 2, 60);
  return { items: [...set].map(String), odd: String(odd), why: fam.why(odd), rule: fam.rule };
}

function oddOneOut(d: Difficulty, rng: Rng): PuzzleDraft {
  let items: string[];
  let odd: string;
  let why: string;
  let rule: string;
  const useNumbers = d > 1 && rng() < 0.35;
  if (useNumbers) {
    ({ items, odd, why, rule } = numberOdd(d, rng));
  } else if (d === 3) {
    const t = pick(rng, TRICKY);
    items = sample(rng, t.group, 4);
    odd = t.odd;
    why = t.why;
    rule = t.rule;
  } else {
    const [a, b] = pick(rng, d === 1 ? EASY_PAIRS : MEDIUM_PAIRS);
    const pool = G[a].items.filter((x) => !G[b].items.includes(x));
    items = sample(rng, pool, d === 1 ? 3 : 4);
    odd = pick(
      rng,
      G[b].items.filter((x) => !G[a].items.includes(x)),
    );
    rule = G[a].label;
    why = `${odd} belongs with ${G[b].label}. All the others are ${G[a].label}.`;
  }
  const all = shuffle(rng, [...items, odd]);
  return {
    category: 'pattern-recognition',
    difficulty: d,
    title: pick(rng, ['Odd One Out', 'Which One Doesn’t Belong?', 'Spot the Stranger']),
    prompt: pick(rng, ['Which one does NOT belong with the others?', 'One of these is different. Which one?', 'Find the odd one out!']),
    kind: 'choice',
    options: all,
    answer: all.indexOf(odd),
    hints: [
      'What do MOST of them have in common? Think about what they are, what they do, or how they look.',
      `Most of them are ${rule}. Which one is not?`,
    ],
    explanation: `${why} Finding what things have in common is called spotting a pattern – programmers do it all the time! 🧠`,
  };
}

const EXPLAIN_NEXT = [
  'Explain the pattern in your own words, as if to a younger child.',
  'How did you work out what comes next? Tell someone.',
  'Make your own pattern with toys or crayons. Can someone guess what comes next?',
];

const EXPLAIN_ODD = [
  'How did you know which one was different? Tell someone.',
  'What do all the others have in common? Explain it in your own words.',
  'Can you think of another thing that would belong with the others?',
];

export const patternRecognition: PuzzleGenerator = (difficulty: Difficulty, rng: Rng) => {
  const makers =
    difficulty === 1
      ? [repeating, repeating, turning, oddOneOut]
      : [repeating, turning, growing, oddOneOut, oddOneOut];
  const maker = pick(rng, makers);
  const draft = maker(difficulty, rng);
  draft.explainPrompt = maybeExplain(rng, maker === oddOneOut ? EXPLAIN_ODD : EXPLAIN_NEXT);
  return finish(draft);
};
