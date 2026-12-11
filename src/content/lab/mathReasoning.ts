/**
 * MATHS REASONING – story problems, missing numbers, balance scales, money and time.
 * Every explanation shows the working step by step.
 * Easy: one step, small numbers.  Medium: two steps or remainders.  Hard: several steps or
 * "think backwards" problems (hens and cows, two-step missing numbers, sums of ages).
 */
import type { Difficulty, PuzzleGenerator, Rng } from '../types';
import { NAMES, capital, finish, int, maybeExplain, pick, plural, sample } from './helpers';

interface Problem {
  title: string;
  prompt: string;
  answer: number;
  hints: [string, string, ...string[]];
  working: string;
  picture?: string;
}

type Maker = (rng: Rng) => Problem;

const SHAREABLES = [
  { one: 'sweet', many: 'sweets', e: '🍬' },
  { one: 'sticker', many: 'stickers', e: '⭐' },
  { one: 'marble', many: 'marbles', e: '🔵' },
  { one: 'cookie', many: 'cookies', e: '🍪' },
  { one: 'crayon', many: 'crayons', e: '🖍️' },
  { one: 'grape', many: 'grapes', e: '🍇' },
  { one: 'card', many: 'cards', e: '🃏' },
];

const ANIMALS = [
  { one: 'dog', many: 'dogs', e: '🐶', legs: 4 },
  { one: 'cat', many: 'cats', e: '🐱', legs: 4 },
  { one: 'hen', many: 'hens', e: '🐔', legs: 2 },
  { one: 'duck', many: 'ducks', e: '🦆', legs: 2 },
  { one: 'spider', many: 'spiders', e: '🕷️', legs: 8 },
  { one: 'cow', many: 'cows', e: '🐄', legs: 4 },
  { one: 'beetle', many: 'beetles', e: '🪲', legs: 6 },
];

const TREATS = [
  { w: 'an ice lolly', e: '🍦' },
  { w: 'a comic', e: '📖' },
  { w: 'a toy car', e: '🚗' },
  { w: 'a bouncy ball', e: '🏀' },
  { w: 'a cupcake', e: '🧁' },
  { w: 'a yo-yo', e: '🪀' },
];

const FRUIT = ['🍎', '🍐', '🍊', '🍌', '🍉', '🥥', '🍍'];

const getOff = (n: number) => `${n} ${n === 1 ? 'person gets' : 'people get'} off`;
const getOn = (n: number) => `${n} ${n === 1 ? 'person gets' : 'people get'} on`;

// ---------------------------------------------------------------------------
// EASY
// ---------------------------------------------------------------------------

const easyShare: Maker = (rng) => {
  const it = pick(rng, SHAREABLES);
  const people = int(rng, 2, 4);
  const each = int(rng, 2, 5);
  const total = people * each;
  const name = pick(rng, NAMES);
  return {
    title: 'Fair Shares',
    prompt: `${name} has ${total} ${it.many} ${it.e}. ${name} shares them equally between ${people} friends. How many ${it.many} does each friend get?`,
    picture: total <= 12 ? it.e.repeat(total) : undefined,
    answer: each,
    hints: [`Draw ${people} plates. Give one ${it.one} to each plate, again and again, until they are all gone.`, `Sharing equally means dividing: ${total} ÷ ${people}. What times ${people} makes ${total}?`],
    working: `${total} ÷ ${people} = ${each}, because ${people} × ${each} = ${total}. Each friend gets ${each}.`,
  };
};

const easyAdd: Maker = (rng) => {
  const name = pick(rng, NAMES);
  const f = pick(rng, FRUIT);
  const a = int(rng, 2, 9);
  const b = int(rng, 2, 9);
  const giver = pick(rng, ['Grandma', 'Dad', 'Mum', 'Auntie', 'a neighbour']);
  return {
    title: 'More, Please!',
    prompt: `${name} has ${a} ${f}. ${giver} gives ${name} ${b} more. How many ${f} does ${name} have now?`,
    picture: `${f.repeat(a)} + ${f.repeat(b)}`,
    answer: a + b,
    hints: ['"More" means the number gets bigger. Do we add or take away?', `Start at ${a} and count on ${b} more on your fingers.`],
    working: `${a} + ${b} = ${a + b}.`,
  };
};

const easyTakeAway: Maker = (rng) => {
  const total = int(rng, 7, 15);
  const gone = int(rng, 2, total - 2);
  const scene = pick(rng, [
    { thing: 'birds 🐦 sit on a fence', go: 'fly away' },
    { thing: 'ducks 🦆 swim in the pond', go: 'waddle off' },
    { thing: 'balloons 🎈 are tied to a chair', go: 'float away' },
    { thing: 'frogs 🐸 sit on a log', go: 'hop into the water' },
  ]);
  return {
    title: 'How Many Are Left?',
    prompt: `${total} ${scene.thing}. ${gone} ${scene.go}. How many are left?`,
    answer: total - gone,
    hints: ['Some went away, so will the number get bigger or smaller?', `Start at ${total} and count back ${gone}.`],
    working: `${total} − ${gone} = ${total - gone}.`,
  };
};

const easyLegs: Maker = (rng) => {
  const a = pick(rng, ANIMALS.filter((x) => x.legs <= 4));
  const n = int(rng, 2, 5);
  return {
    title: 'Counting Legs',
    prompt: `How many legs do ${n} ${a.many} ${a.e} have altogether?`,
    picture: a.e.repeat(n),
    answer: n * a.legs,
    hints: [`How many legs does ONE ${a.one} have?`, `Count in ${a.legs}s, once for each ${a.one}.`],
    working: `Each ${a.one} has ${a.legs} legs. ${n} × ${a.legs} = ${n * a.legs}.`,
  };
};

const easyMissingAdd: Maker = (rng) => {
  const x = int(rng, 2, 12);
  const a = int(rng, 2, 9);
  const left = rng() < 0.5;
  const eq = left ? `□ + ${a} = ${x + a}` : `${a} + □ = ${x + a}`;
  return {
    title: 'Missing Number',
    prompt: `What number goes in the box? ${eq}`,
    picture: eq,
    answer: x,
    hints: [`What do you add to ${a} to make ${x + a}?`, `Count up from ${a} to ${x + a}. How many steps is that?`],
    working: `${x + a} − ${a} = ${x}, so ${left ? `${x} + ${a}` : `${a} + ${x}`} = ${x + a}. ✔`,
  };
};

const easyMoney: Maker = (rng) => {
  const t = pick(rng, TREATS);
  const cost = int(rng, 2, 8);
  const have = int(rng, cost + 1, 12);
  const name = pick(rng, NAMES);
  return {
    title: 'Pocket Money',
    prompt: `${name} has ${have} coins 🪙. ${name} buys ${t.w} ${t.e} for ${cost} coins. How many coins are left?`,
    answer: have - cost,
    hints: ['Spending money makes your coins go down. Add or take away?', `Take ${cost} away from ${have}.`],
    working: `${have} − ${cost} = ${have - cost} coins left.`,
  };
};

const easyAge: Maker = (rng) => {
  const name = pick(rng, NAMES);
  const age = int(rng, 4, 9);
  const diff = int(rng, 1, 5);
  const older = rng() < 0.5;
  const rel = pick(rng, ['sister', 'brother', 'cousin']);
  return {
    title: 'How Old?',
    prompt: `${name} is ${age} years old. ${name}'s ${rel} is ${diff} years ${older ? 'older' : 'younger'}. How old is the ${rel}?`,
    picture: '🎂',
    answer: older ? age + diff : age - diff,
    hints: [`Older means a bigger number of years. Younger means a smaller number.`, `Start at ${age} and count ${older ? 'up' : 'down'} ${diff}.`],
    working: older ? `${age} + ${diff} = ${age + diff}.` : `${age} − ${diff} = ${age - diff}.`,
  };
};

const easyClock: Maker = (rng) => {
  const start = int(rng, 1, 7);
  const len = int(rng, 1, 4);
  const what = pick(rng, ['party 🎉', 'football match ⚽', 'film 🎬', 'swimming lesson 🏊', 'school trip 🚌']);
  return {
    title: 'Clock Time',
    prompt: `The ${what} starts at ${start} o'clock and lasts ${plural(len, 'hour')}. At what o'clock does it finish?`,
    picture: '🕐',
    answer: start + len,
    hints: ['Imagine the little hour hand on a clock moving forward.', `Count on ${len} from ${start}.`],
    working: `${start} o'clock + ${plural(len, 'hour')} = ${start + len} o'clock.`,
  };
};

const easyBalance: Maker = (rng) => {
  const [big, small] = sample(rng, ['🍉', '🍍', '🥥', '🍎', '🍓', '🍒'], 2);
  const k = int(rng, 2, 4);
  const n = int(rng, 2, 3);
  return {
    title: 'Balance Scale',
    prompt: `⚖️ On a balance scale, 1 ${big} weighs the same as ${k} ${small}. How many ${small} weigh the same as ${n} ${big}?`,
    picture: `${big} ⚖️ ${small.repeat(k)}`,
    answer: n * k,
    hints: [`Each ${big} needs ${k} ${small} on the other side.`, `Draw ${n} ${big}. Under each one, draw ${k} ${small}. Count them!`],
    working: `${n} ${big} need ${k} ${small} each: ${n} × ${k} = ${n * k}.`,
  };
};

// ---------------------------------------------------------------------------
// MEDIUM
// ---------------------------------------------------------------------------

const midLeftover: Maker = (rng) => {
  const it = pick(rng, SHAREABLES);
  const people = int(rng, 3, 5);
  const each = int(rng, 2, 6);
  const extra = int(rng, 1, people - 1);
  const total = people * each + extra;
  const askLeft = rng() < 0.5;
  return {
    title: 'Sharing With Leftovers',
    prompt: `${total} ${it.many} ${it.e} are shared equally between ${people} children. Everyone gets the same, and nobody gets a broken one. ${askLeft ? `How many ${it.many} are LEFT OVER?` : `How many ${it.many} does each child get?`}`,
    answer: askLeft ? extra : each,
    hints: [`Which number in the ${people} times table is closest to ${total} without going over?`, `${people} × ${each} = ${people * each}. How does that compare with ${total}?`],
    working: `${people} × ${each} = ${people * each}, and ${total} − ${people * each} = ${extra}. So each child gets ${each} and ${extra} ${extra === 1 ? 'is' : 'are'} left over.`,
  };
};

const midLegs: Maker = (rng) => {
  const [a, b] = sample(rng, ANIMALS, 2);
  const na = int(rng, 2, 5);
  const nb = int(rng, 1, 4);
  return {
    title: 'Farmyard Legs',
    prompt: `In the yard there are ${na} ${a.many} ${a.e} and ${nb} ${nb === 1 ? b.one : b.many} ${b.e}. How many legs are there altogether?`,
    picture: `${a.e.repeat(na)} ${b.e.repeat(nb)}`,
    answer: na * a.legs + nb * b.legs,
    hints: [`Work out the ${a.many}' legs first, then the ${b.many}' legs, then add.`, `A ${a.one} has ${a.legs} legs and a ${b.one} has ${b.legs} legs.`],
    working: `${capital(a.many)}: ${na} × ${a.legs} = ${na * a.legs}. ${capital(b.many)}: ${nb} × ${b.legs} = ${nb * b.legs}. Altogether ${na * a.legs} + ${nb * b.legs} = ${na * a.legs + nb * b.legs}.`,
  };
};

const midMissing: Maker = (rng) => {
  const kind = pick(rng, ['times', 'minus', 'div'] as const);
  if (kind === 'times') {
    const a = int(rng, 2, 9);
    const x = int(rng, 2, 10);
    const eq = `${a} × □ = ${a * x}`;
    return {
      title: 'Missing Number',
      prompt: `What number goes in the box? ${eq}`,
      picture: eq,
      answer: x,
      hints: [`How many ${a}s make ${a * x}?`, `Count in ${a}s until you reach ${a * x}. Count how many jumps you made.`],
      working: `${a * x} ÷ ${a} = ${x}, so ${a} × ${x} = ${a * x}. ✔`,
    };
  }
  if (kind === 'minus') {
    const a = int(rng, 3, 12);
    const r = int(rng, 4, 20);
    const eq = `□ − ${a} = ${r}`;
    return {
      title: 'Missing Number',
      prompt: `What number goes in the box? ${eq}`,
      picture: eq,
      answer: r + a,
      hints: [`Something take away ${a} leaves ${r}. Was the mystery number bigger or smaller than ${r}?`, `Undo the take-away: add ${a} back on to ${r}.`],
      working: `Undo the − ${a} by adding: ${r} + ${a} = ${r + a}. Check: ${r + a} − ${a} = ${r}. ✔`,
    };
  }
  const a = int(rng, 2, 6);
  const r = int(rng, 2, 9);
  const eq = `□ ÷ ${a} = ${r}`;
  return {
    title: 'Missing Number',
    prompt: `What number goes in the box? ${eq}`,
    picture: eq,
    answer: a * r,
    hints: [`Something shared into ${a} equal groups gives ${r} in each group.`, `Undo the sharing: ${a} groups of ${r} is ${a} × ${r}.`],
    working: `${a} × ${r} = ${a * r}. Check: ${a * r} ÷ ${a} = ${r}. ✔`,
  };
};

const midBus: Maker = (rng) => {
  const start = int(rng, 8, 20);
  const off1 = int(rng, 1, 6);
  const on1 = int(rng, 1, 6);
  const off2 = int(rng, 1, Math.min(6, start - off1 + on1 - 1));
  const on2 = int(rng, 1, 5);
  const after1 = start - off1 + on1;
  const end = after1 - off2 + on2;
  return {
    title: 'The Busy Bus',
    prompt: `🚌 A bus has ${start} people on it. At the first stop, ${getOff(off1)} and ${getOn(on1)}. At the second stop, ${getOff(off2)} and ${getOn(on2)}. How many people are on the bus now?`,
    answer: end,
    hints: ['Do one stop at a time. Getting OFF is take away, getting ON is add.', `After the first stop there are ${start} − ${off1} + ${on1} people. Work that out first.`],
    working: `Stop 1: ${start} − ${off1} + ${on1} = ${after1}. Stop 2: ${after1} − ${off2} + ${on2} = ${end}.`,
  };
};

const midSaving: Maker = (rng) => {
  const name = pick(rng, NAMES);
  const per = int(rng, 2, 5);
  const weeks = int(rng, 3, 8);
  const t = pick(rng, [...TREATS, { w: 'a kite', e: '🪁' }, { w: 'a puzzle', e: '🧩' }]);
  return {
    title: 'Saving Up',
    prompt: `${name} wants ${t.w} ${t.e} that costs ${per * weeks} coins. ${name} saves ${per} coins every week. How many weeks until ${name} has enough?`,
    answer: weeks,
    hints: [`Count in ${per}s: week 1 = ${per}, week 2 = ${per * 2} … keep going.`, `How many ${per}s make ${per * weeks}?`],
    working: `${per * weeks} ÷ ${per} = ${weeks}. After ${weeks} weeks ${name} has ${per} × ${weeks} = ${per * weeks} coins.`,
  };
};

const midChange: Maker = (rng) => {
  const name = pick(rng, NAMES);
  const price = int(rng, 2, 4);
  const n = int(rng, 2, 4);
  const pay = n * price >= 10 ? 20 : 10;
  const item = pick(rng, [
    { one: 'pencil', many: 'pencils', e: '✏️' },
    { one: 'rubber', many: 'rubbers', e: '🧽' },
    { one: 'apple', many: 'apples', e: '🍎' },
    { one: 'badge', many: 'badges', e: '📛' },
  ]);
  return {
    title: 'At the Shop',
    prompt: `🛒 ${item.many[0].toUpperCase() + item.many.slice(1)} ${item.e} cost ${price} coins each. ${name} buys ${n} ${item.many} and pays with ${pay} coins. How many coins does ${name} get back?`,
    answer: pay - n * price,
    hints: ['First work out how much the shopping costs. Then work out the change.', `${n} ${item.many} at ${price} coins each costs ${n} × ${price}.`],
    working: `Cost: ${n} × ${price} = ${n * price} coins. Change: ${pay} − ${n * price} = ${pay - n * price} coins.`,
  };
};

const midAge: Maker = (rng) => {
  const name = pick(rng, NAMES);
  const age = int(rng, 3, 8);
  const k = int(rng, 2, 4);
  const later = int(rng, 2, 6);
  const who = pick(rng, ['cousin', 'big sister', 'big brother', 'aunt']);
  return {
    title: 'Birthday Maths',
    prompt: `${name} is ${age}. ${name}'s ${who} is ${k} times as old. How old will the ${who} be in ${later} years?`,
    picture: '🎂🎂',
    answer: age * k + later,
    hints: [`First find the ${who}'s age now.`, `"${k} times as old" means ${age} × ${k}. Then add the years that pass.`],
    working: `Now: ${age} × ${k} = ${age * k}. In ${later} years: ${age * k} + ${later} = ${age * k + later}.`,
  };
};

const midTimer: Maker = (rng) => {
  const total = 5 * int(rng, 5, 12);
  const done = 5 * int(rng, 1, total / 5 - 1);
  const what = pick(rng, ['cake 🎂 needs', 'bread 🍞 needs', 'cookies 🍪 need', 'pizza 🍕 needs']);
  return {
    title: 'Kitchen Timer',
    prompt: `The ${what} ${total} minutes in the oven. It has been in for ${done} minutes. How many more minutes until it is ready?`,
    picture: '⏲️',
    answer: total - done,
    hints: ['Some time has passed already. How much time is still left?', `Count up from ${done} to ${total} in fives.`],
    working: `${total} − ${done} = ${total - done} more minutes.`,
  };
};

const midBalance: Maker = (rng) => {
  const [a, b] = sample(rng, FRUIT, 2);
  const wb = int(rng, 1, 5);
  const k = int(rng, 2, 4);
  return {
    title: 'Balance Scale',
    prompt: `⚖️ 1 ${a} balances ${k} ${b}. Each ${b} weighs ${wb} kg. How many kg does 1 ${a} weigh?`,
    picture: `${a} ⚖️ ${b.repeat(k)}`,
    answer: k * wb,
    hints: [`The ${a} weighs the same as all the ${b} together.`, `${k} ${b}, each ${wb} kg: work out ${k} × ${wb}.`],
    working: `${k} × ${wb} kg = ${k * wb} kg, so 1 ${a} weighs ${k * wb} kg.`,
  };
};

// ---------------------------------------------------------------------------
// HARD
// ---------------------------------------------------------------------------

const hardBagsShare: Maker = (rng) => {
  const it = pick(rng, SHAREABLES);
  const people = int(rng, 2, 5);
  const each = int(rng, 3, 8);
  const total = people * each;
  // total = bags × perBag (+ loose)
  const perBag = pick(rng, [3, 4, 5, 6].filter((p) => total / p >= 2));
  const bags = Math.floor(total / perBag);
  const loose = total - bags * perBag;
  const name = pick(rng, NAMES);
  return {
    title: 'Bags to Share',
    prompt: `${name} has ${bags} bags with ${perBag} ${it.many} ${it.e} in each${loose ? `, plus ${loose} loose ${loose === 1 ? it.one : it.many}` : ''}. ${name} shares ALL of them equally between ${people} friends. How many does each friend get?`,
    answer: each,
    hints: [`Step 1: find how many ${it.many} there are altogether. Step 2: share them.`, `Altogether: ${bags} × ${perBag}${loose ? ` + ${loose}` : ''}. Then divide by ${people}.`],
    working: `Altogether: ${bags} × ${perBag} = ${bags * perBag}${loose ? `, + ${loose} = ${total}` : ''}. Shared: ${total} ÷ ${people} = ${each} each.`,
  };
};

const hardHensCows: Maker = (rng) => {
  const [two, four] = pick(rng, [
    [ANIMALS[2], ANIMALS[5]],
    [ANIMALS[3], ANIMALS[0]],
    [ANIMALS[2], ANIMALS[1]],
  ] as const);
  const n4 = int(rng, 1, 5);
  const n2 = int(rng, 1, 6);
  const heads = n2 + n4;
  const legs = n2 * two.legs + n4 * four.legs;
  const askFour = rng() < 0.6;
  return {
    title: 'Heads and Legs',
    prompt: `A farm has only ${two.many} ${two.e} and ${four.many} ${four.e}. Together they have ${heads} heads and ${legs} legs. How many ${askFour ? four.many : two.many} are there?`,
    answer: askFour ? n4 : n2,
    hints: [
      `Pretend ALL ${heads} animals are ${two.many}. How many legs would that be?`,
      `${heads} ${two.many} would have ${heads * 2} legs. There are ${legs - heads * 2} legs extra – and each ${four.one} brings 2 extra legs.`,
    ],
    working: `If all ${heads} were ${two.many}: ${heads} × 2 = ${heads * 2} legs. Extra legs: ${legs} − ${heads * 2} = ${legs - heads * 2}. Each ${four.one} has 2 extra legs, so ${legs - heads * 2} ÷ 2 = ${n4} ${n4 === 1 ? four.one : four.many}, and ${heads} − ${n4} = ${n2} ${n2 === 1 ? two.one : two.many}. Check: ${n2} × 2 + ${n4} × 4 = ${legs}. ✔`,
  };
};

const hardTwoStep: Maker = (rng) => {
  const a = int(rng, 2, 6);
  const x = int(rng, 2, 9);
  const b = int(rng, 1, 9);
  const plus = rng() < 0.6;
  const r = plus ? a * x + b : a * x - b;
  const eq = `${a} × □ ${plus ? '+' : '−'} ${b} = ${r}`;
  return {
    title: 'Two-Step Mystery',
    prompt: `What number goes in the box? ${eq}`,
    picture: eq,
    answer: x,
    hints: ['Work BACKWARDS: undo the last step first.', `Undo the ${plus ? `+ ${b}` : `− ${b}`}: ${r} ${plus ? '−' : '+'} ${b} = ${plus ? r - b : r + b}. Now what times ${a} gives that?`],
    working: `Undo ${plus ? `+ ${b}` : `− ${b}`}: ${r} ${plus ? '−' : '+'} ${b} = ${a * x}. Undo × ${a}: ${a * x} ÷ ${a} = ${x}. Check: ${a} × ${x} ${plus ? '+' : '−'} ${b} = ${r}. ✔`,
  };
};

const hardBalance: Maker = (rng) => {
  const [a, b] = sample(rng, FRUIT, 2);
  const wa = int(rng, 2, 7);
  const wb = int(rng, 1, 9);
  return {
    title: 'Fruit Scales',
    prompt: `⚖️ ${a} + ${a} weighs ${2 * wa} kg. ${a} + ${b} weighs ${wa + wb} kg. How many kg does one ${b} weigh?`,
    picture: `${a}${a} = ${2 * wa}   ${a}${b} = ${wa + wb}`,
    answer: wb,
    hints: [`Use the first clue to find what ONE ${a} weighs.`, `Two ${a} weigh ${2 * wa} kg, so one ${a} weighs half of that. Then use the second clue.`],
    working: `One ${a} = ${2 * wa} ÷ 2 = ${wa} kg. Then ${b} = ${wa + wb} − ${wa} = ${wb} kg.`,
  };
};

const hardAgesSum: Maker = (rng) => {
  const [p, q] = sample(rng, NAMES, 2);
  const young = int(rng, 3, 10);
  const gap = int(rng, 1, 5);
  const old = young + gap;
  const askOld = rng() < 0.5;
  return {
    title: 'Age Puzzle',
    prompt: `${p} is ${gap} years older than ${q}. Together their ages add up to ${young + old}. How old is ${askOld ? p : q}?`,
    picture: '🎂 + 🎂',
    answer: askOld ? old : young,
    hints: [
      `Take away the ${gap} extra years first. Then the two ages would be the same.`,
      `${young + old} − ${gap} = ${young + old - gap}. Split that into two equal halves.`,
    ],
    working: `${young + old} − ${gap} = ${2 * young}. Half of ${2 * young} is ${young}, so ${q} is ${young} and ${p} is ${young} + ${gap} = ${old}. Check: ${young} + ${old} = ${young + old}. ✔`,
  };
};

const hardShop: Maker = (rng) => {
  const name = pick(rng, NAMES);
  const [x, y] = sample(
    rng,
    [
      { one: 'comic', many: 'comics', e: '📖' },
      { one: 'drink', many: 'drinks', e: '🧃' },
      { one: 'sticker pack', many: 'sticker packs', e: '⭐' },
      { one: 'cupcake', many: 'cupcakes', e: '🧁' },
      { one: 'pencil', many: 'pencils', e: '✏️' },
    ],
    2,
  );
  const px = int(rng, 3, 7);
  const py = int(rng, 1, 4);
  const nx = int(rng, 2, 3);
  const ny = int(rng, 1, 3);
  const cost = nx * px + ny * py;
  const pay = cost <= 20 ? 20 : 50;
  return {
    title: 'Shopping Trip',
    prompt: `🛒 A ${x.one} ${x.e} costs ${px} coins and a ${y.one} ${y.e} costs ${py} coins. ${name} buys ${nx} ${x.many} and ${ny} ${ny === 1 ? y.one : y.many}, and pays with ${pay} coins. How much change does ${name} get?`,
    answer: pay - cost,
    hints: ['Break it into small jobs: cost of the first things, cost of the second things, total, then change.', `${capital(x.many)}: ${nx} × ${px}. ${capital(y.many)}: ${ny} × ${py}. Add them, then take that away from ${pay}.`],
    working: `${capital(x.many)}: ${nx} × ${px} = ${nx * px}. ${capital(y.many)}: ${ny} × ${py} = ${ny * py}. Total: ${nx * px} + ${ny * py} = ${cost}. Change: ${pay} − ${cost} = ${pay - cost}.`,
  };
};

const hardJourney: Maker = (rng) => {
  const startMin = 5 * int(rng, 7, 11); // 35..55 minutes past 3
  const trip = 5 * int(rng, Math.ceil((65 - startMin) / 5), 10); // always arrives after 4 o'clock
  const past4 = startMin + trip - 60;
  return {
    title: 'Bus Timetable',
    prompt: `🚌 The bus leaves at ${startMin} minutes past 3. The journey takes ${trip} minutes. How many minutes past 4 o'clock does it arrive?`,
    picture: '🕒',
    answer: past4,
    hints: [`How many minutes from ${startMin} past 3 until 4 o'clock? (There are 60 minutes in an hour.)`, `It takes ${60 - startMin} minutes to reach 4 o'clock. How many minutes of the journey are left after that?`],
    working: `From ${startMin} past 3 to 4 o'clock is ${60 - startMin} minutes. ${trip} − ${60 - startMin} = ${past4}, so it arrives at ${past4} minutes past 4.`,
  };
};

const hardBus: Maker = (rng) => {
  let people = int(rng, 10, 25);
  const steps: string[] = [];
  const totals: number[] = [];
  const text: string[] = [];
  const startPeople = people;
  for (let s = 1; s <= 3; s++) {
    const off = int(rng, 1, Math.min(7, people - 1));
    const on = int(rng, 1, 6);
    const before = people;
    people = people - off + on;
    totals.push(people);
    text.push(`at stop ${s}, ${getOff(off)} and ${getOn(on)}`);
    steps.push(`Stop ${s}: ${before} − ${off} + ${on} = ${people}.`);
  }
  return {
    title: 'The Long Bus Ride',
    prompt: `🚌 A bus starts with ${startPeople} people. Then ${text.join('; ')}. How many people are on the bus at the end?`,
    answer: people,
    hints: ['Keep a running total. Write the number down after each stop.', `After stop 1 there are ${totals[0]} people. Now do stop 2, then stop 3.`],
    working: steps.join(' '),
  };
};

const MAKERS: Record<Difficulty, Maker[]> = {
  1: [easyShare, easyAdd, easyTakeAway, easyLegs, easyMissingAdd, easyMoney, easyAge, easyClock, easyBalance],
  2: [midLeftover, midLegs, midMissing, midBus, midSaving, midChange, midAge, midTimer, midBalance],
  3: [hardBagsShare, hardHensCows, hardTwoStep, hardBalance, hardAgesSum, hardShop, hardJourney, hardBus],
};

const EXPLAIN = [
  'Explain your working to a grown-up, one step at a time.',
  'Could you draw a picture to show this problem? Try it and explain it.',
  'How could you check your answer another way?',
  'Make up your own story problem like this one for someone else to solve.',
];

export const mathReasoning: PuzzleGenerator = (difficulty: Difficulty, rng: Rng) => {
  const p = pick(rng, MAKERS[difficulty])(rng);
  return finish({
    category: 'math-reasoning',
    difficulty,
    title: p.title,
    prompt: p.prompt,
    picture: p.picture,
    kind: 'number',
    answer: p.answer,
    hints: p.hints,
    explanation: `${p.working} So the answer is ${p.answer}. 🎉`,
    explainPrompt: maybeExplain(rng, EXPLAIN),
  });
};
