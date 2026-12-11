/**
 * DECOMPOSITION – break a big job into small pieces.
 * Easy: spot the silly job that is NOT part of the big job; count small steps (items × steps);
 *       add up groups (bags of apples + loose apples).
 * Medium: spot the sneaky "not part" job; find the FIRST small step; count steps with a set-up;
 *       split numbers into tens and ones.
 * Hard: find the LAST small step; count steps with set-up AND tidy-up for two kinds of things;
 *       multiply by splitting (6 × 14 = 6 × 10 + 6 × 4); add up three kinds of groups.
 */
import type { Difficulty, PuzzleGenerator, Rng } from '../types';
import type { PuzzleDraft } from './helpers';
import { choices, finish, int, listJoin, maybeExplain, pick, sample } from './helpers';

interface Job {
  job: string; // "have a picnic"
  emoji: string;
  /** Small jobs, in the order you would do them. */
  parts: string[];
  /** Jobs that sound like they could belong, but aren't needed. */
  tricky: string[];
}

export const JOBS: Job[] = [
  {
    job: 'have a picnic',
    emoji: '🧺',
    parts: ['Make the sandwiches', 'Pack the basket', 'Walk to the park', 'Spread out the blanket', 'Eat the food', 'Put the rubbish in the bin'],
    tricky: ['Put on your swimming goggles', 'Wash the car', 'Wrap a birthday present'],
  },
  {
    job: 'tidy the bedroom',
    emoji: '🧸',
    parts: ['Pick up the toys from the floor', 'Put the toys in the toy box', 'Put dirty clothes in the wash basket', 'Put books back on the shelf', 'Make the bed', 'Open the window for fresh air'],
    tricky: ['Bake a cake', 'Buy new toys', 'Paint the kitchen'],
  },
  {
    job: 'throw a birthday party',
    emoji: '🎉',
    parts: ['Write the invitations', 'Give out the invitations', 'Bake the birthday cake', 'Blow up the balloons', 'Welcome the guests', 'Sing "Happy Birthday"'],
    tricky: ['Do your maths homework', 'Mow the lawn', 'Fix the bike puncture'],
  },
  {
    job: 'make a fruit salad',
    emoji: '🍓',
    parts: ['Wash your hands', 'Wash the fruit', 'Peel the banana and orange', 'Chop the fruit into pieces', 'Mix the pieces in a bowl', 'Share it out into small bowls'],
    tricky: ['Turn on the oven', 'Toast some bread', 'Boil the kettle'],
  },
  {
    job: 'build a den',
    emoji: '⛺',
    parts: ['Choose a good spot', 'Collect blankets and cushions', 'Push two chairs apart', 'Drape a blanket over the chairs', 'Put cushions inside', 'Crawl in with a torch'],
    tricky: ['Dig a hole in the garden', 'Wash the dishes', 'Sharpen your pencils'],
  },
  {
    job: 'make a birthday card',
    emoji: '💌',
    parts: ['Fold a piece of card in half', 'Draw a picture on the front', 'Colour in the picture', 'Write a message inside', 'Sign your name', 'Put it in an envelope'],
    tricky: ['Buy a stamp for a parcel', 'Clean your shoes', 'Bake some bread'],
  },
  {
    job: 'make a video game',
    emoji: '🎮',
    parts: ['Think of an idea for the game', 'Decide the rules', 'Draw the characters', 'Write the code', 'Test the game', 'Fix the bugs you find'],
    tricky: ['Buy a new games console', 'Tidy the garden shed', 'Learn to juggle'],
  },
  {
    job: 'write a story',
    emoji: '📖',
    parts: ['Think of a main character', 'Plan what will happen', 'Write the beginning', 'Write the middle', 'Write the ending', 'Check the spelling'],
    tricky: ['Sharpen every crayon in the house', 'Read the whole dictionary', 'Build a bookshelf'],
  },
  {
    job: 'plant a vegetable garden',
    emoji: '🥕',
    parts: ['Choose a sunny patch of ground', 'Pull out the weeds', 'Dig over the soil', 'Plant the seeds in rows', 'Water the seeds', 'Pick the vegetables when they are ready'],
    tricky: ['Paint the fence purple', 'Buy a lawnmower', 'Feed the goldfish'],
  },
  {
    job: 'get ready for a sleepover',
    emoji: '🌙',
    parts: ['Ask a grown-up if it’s OK', 'Pack your pyjamas and toothbrush', 'Pack your sleeping bag', 'Get a lift to your friend’s house', 'Play games and have fun', 'Go to sleep (eventually!)'],
    tricky: ['Pack your football boots', 'Do the weekly shopping', 'Clean the car'],
  },
  {
    job: 'run a lemonade stand',
    emoji: '🍋',
    parts: ['Make the lemonade', 'Make a sign with the price', 'Set up a table outside', 'Pour drinks for customers', 'Count the money', 'Pack everything away'],
    tricky: ['Bake a lasagne', 'Paint your bedroom', 'Clean the windows upstairs'],
  },
  {
    job: 'put on a puppet show',
    emoji: '🎭',
    parts: ['Make up a story', 'Make the puppets', 'Build a stage from a box', 'Practise the show', 'Invite the audience', 'Perform the show'],
    tricky: ['Wash the dog', 'Learn to swim', 'Go to the dentist'],
  },
  {
    job: 'go on a camping trip',
    emoji: '🏕️',
    parts: ['Pack the tent and sleeping bags', 'Drive to the campsite', 'Put up the tent', 'Collect sticks for a campfire', 'Cook dinner', 'Crawl into your sleeping bag'],
    tricky: ['Iron your school shirt', 'Hoover the stairs', 'Water the house plants'],
  },
  {
    job: 'make pancakes for breakfast',
    emoji: '🥞',
    parts: ['Get out the flour, eggs and milk', 'Whisk them into a batter', 'Heat the pan', 'Pour in some batter', 'Flip the pancake', 'Add your toppings'],
    tricky: ['Set the alarm for tomorrow', 'Turn on the washing machine', 'Make the bed'],
  },
  {
    job: 'wash the family car',
    emoji: '🚗',
    parts: ['Fill a bucket with soapy water', 'Wet the car with the hose', 'Scrub the car with a sponge', 'Rinse off the soap', 'Dry the car with a cloth', 'Polish the windows'],
    tricky: ['Fill the car with petrol', 'Bake some biscuits', 'Change the light bulb'],
  },
  {
    job: 'make a holiday scrapbook',
    emoji: '📒',
    parts: ['Collect your photos and tickets', 'Choose the best ones', 'Plan which page each goes on', 'Glue them onto the pages', 'Write captions underneath', 'Decorate the cover'],
    tricky: ['Book another holiday', 'Buy a new camera', 'Pack a suitcase'],
  },
  {
    job: 'set up a fish tank',
    emoji: '🐠',
    parts: ['Wash the tank', 'Put gravel on the bottom', 'Add plants and a little castle', 'Fill the tank with water', 'Switch on the filter', 'Add the fish after a few days'],
    tricky: ['Buy a cat', 'Plant a tree', 'Walk the dog'],
  },
  {
    job: 'organise a football match',
    emoji: '⚽',
    parts: ['Find enough players', 'Book the pitch', 'Pick the two teams', 'Put up the goals', 'Play the match', 'Shake hands at the end'],
    tricky: ['Buy a tennis racket', 'Learn the violin', 'Bake a pie'],
  },
];

// ---------------------------------------------------------------------------
// Choice puzzles about a job
// ---------------------------------------------------------------------------

function notPart(d: Difficulty, rng: Rng): PuzzleDraft {
  const j = pick(rng, JOBS);
  const real = sample(rng, j.parts, d === 3 ? 4 : 3);
  // Easy: the odd job is from a totally different big job. Medium/hard: a sneaky one.
  const other = pick(
    rng,
    JOBS.filter((x) => x !== j),
  );
  // Leave out general-purpose steps (planning, washing hands…) that could fit almost any job.
  const clearlyOther = other.parts.filter((x) => !/hands|bed|plan|think|choose|practise|test|money|invite|welcome|rubbish|share|fun|sleep|decide/i.test(x));
  const odd = d === 1 ? pick(rng, clearlyOther) : pick(rng, j.tricky);
  const { options, answer } = choices(rng, odd, real);
  return {
    category: 'decomposition',
    difficulty: d,
    title: `Big Job: ${j.job} ${j.emoji}`,
    prompt: `Beep wants to ${j.job} ${j.emoji}. Beep broke the big job into small jobs – but one of these does NOT belong. Which one?`,
    picture: j.emoji,
    kind: 'choice',
    options,
    answer,
    hints: [
      `Imagine you are really going to ${j.job}. Which jobs would you actually need to do?`,
      `Ask about each one: "If I skipped this, could I still ${j.job}?"`,
    ],
    explanation: `"${odd}" is not needed to ${j.job}. The real small jobs are things like ${listJoin(j.parts.slice(0, 4).map((p) => `"${p.toLowerCase()}"`))}. Breaking a big job into small jobs – and leaving out what isn’t needed – is called decomposition! 🪓`,
  };
}

function firstOrLast(d: Difficulty, rng: Rng, which: 'first' | 'last'): PuzzleDraft {
  const j = pick(rng, JOBS);
  const n = j.parts.length;
  const target = which === 'first' ? j.parts[0] : j.parts[n - 1];
  // Distractors come from well after (or before) the target, so the order is clear.
  const pool = which === 'first' ? j.parts.slice(2) : j.parts.slice(0, n - 2);
  const { options, answer } = choices(rng, target, sample(rng, pool, d === 1 ? 2 : 3));
  return {
    category: 'decomposition',
    difficulty: d,
    title: `${which === 'first' ? 'First' : 'Last'} Small Step ${j.emoji}`,
    prompt: `Beep wants to ${j.job} ${j.emoji}. Here are some of the small jobs. Which one should Beep do ${which === 'first' ? 'FIRST' : 'LAST'}?`,
    picture: j.emoji,
    kind: 'choice',
    options,
    answer,
    hints: [
      which === 'first' ? 'Which job has to be done before any of the others can happen?' : 'Which job only makes sense once everything else is finished?',
      `Try putting all the jobs in order, from start to finish. Which one ends up at the ${which === 'first' ? 'start' : 'end'}?`,
    ],
    explanation: `The whole plan goes: ${j.parts.map((p, i) => `${i + 1}. ${p}`).join('  ')}. So "${target}" comes ${which}. Small jobs often have to happen in the right order!`,
  };
}

// ---------------------------------------------------------------------------
// Number puzzles
// ---------------------------------------------------------------------------

const REPEATABLE = [
  { one: 'cupcake', many: 'cupcakes', e: '🧁', verb: 'decorate', steps: ['spread on icing', 'add sprinkles', 'put a cherry on top'], setup: ['wash your hands', 'get the icing out'], tidy: ['wash the bowl'] },
  { one: 'present', many: 'presents', e: '🎁', verb: 'wrap', steps: ['fold the paper around it', 'stick it with tape', 'add a bow'], setup: ['find the paper', 'find the scissors'], tidy: ['put the tape away'] },
  { one: 'plant pot', many: 'plant pots', e: '🪴', verb: 'plant', steps: ['fill it with soil', 'push in a seed', 'water it'], setup: ['put on gloves', 'open the seed packet'], tidy: ['sweep up the soil'] },
  { one: 'sandwich', many: 'sandwiches', e: '🥪', verb: 'make', steps: ['butter the bread', 'add the filling', 'put the top on', 'cut it in half'], setup: ['wash your hands', 'get out the bread'], tidy: ['wipe the table'] },
  { one: 'place at the table', many: 'places at the table', e: '🍽️', verb: 'set', steps: ['put down a plate', 'add a knife and fork', 'add a cup'], setup: ['wipe the table'], tidy: ['put a jug of water in the middle'] },
  { one: 'toy car', many: 'toy cars', e: '🚗', verb: 'wash', steps: ['dip it in soapy water', 'scrub it', 'rinse it', 'dry it'], setup: ['fill a bowl with water', 'add soap'], tidy: ['empty the bowl'] },
  { one: 'snowman', many: 'snowmen', e: '⛄', verb: 'build', steps: ['roll the body', 'add the head', 'push in a carrot nose'], setup: ['put on your gloves'], tidy: ['go inside and warm up'] },
];

function countSteps(d: Difficulty, rng: Rng): PuzzleDraft {
  const r = pick(rng, REPEATABLE);
  const k = r.steps.length;
  const n = d === 1 ? int(rng, 2, 4) : int(rng, 3, 5);
  const setup = d === 1 ? [] : r.setup;
  const tidy = d === 3 ? r.tidy : [];
  const total = setup.length + n * k + tidy.length;
  const parts = [
    ...(setup.length ? [`First, ${listJoin(setup)} (${setup.length} step${setup.length > 1 ? 's' : ''}, done once).`] : []),
    `${setup.length ? 'Then, for' : 'For'} EACH ${r.one}: ${listJoin(r.steps)} (${k} steps).`,
    ...(tidy.length ? [`At the end, ${listJoin(tidy)} (${tidy.length} step, done once).`] : []),
  ];
  return {
    category: 'decomposition',
    difficulty: d,
    title: `Count the Small Steps ${r.e}`,
    prompt: `Beep has to ${r.verb} ${n} ${r.many} ${r.e}. ${parts.join(' ')} How many small steps is that altogether?`,
    picture: r.e.repeat(n),
    kind: 'number',
    answer: total,
    hints: [
      `Break it up! How many steps for ONE ${r.one}? Then how many ${r.many} are there?`,
      setup.length || tidy.length
        ? `${n} ${r.many} × ${k} steps each = ? Then add the steps that happen only once.`
        : `It's ${k} steps, ${n} times: ${Array.from({ length: n }, () => k).join(' + ')}.`,
    ],
    explanation: `For each ${r.one}: ${k} steps, and there are ${n}: ${n} × ${k} = ${n * k}. ${
      setup.length || tidy.length ? `Plus ${setup.length + tidy.length} step${setup.length + tidy.length > 1 ? 's' : ''} done only once: ${n * k} + ${setup.length + tidy.length} = ${total}. ` : ''
    }That's ${total} small steps. Computers love jobs like this – they repeat the same small steps again and again (a loop!). 🔁`,
  };
}

function groupsSum(d: Difficulty, rng: Rng): PuzzleDraft {
  const things = pick(rng, [
    { box: 'bag', boxes: 'bags', one: 'apple', many: 'apples', e: '🍎' },
    { box: 'box', boxes: 'boxes', one: 'crayon', many: 'crayons', e: '🖍️' },
    { box: 'pack', boxes: 'packs', one: 'sticker', many: 'stickers', e: '⭐' },
    { box: 'tray', boxes: 'trays', one: 'cookie', many: 'cookies', e: '🍪' },
    { box: 'tub', boxes: 'tubs', one: 'marble', many: 'marbles', e: '🔵' },
  ]);
  if (d === 1) {
    const g = int(rng, 2, 4);
    const each = int(rng, 2, 5);
    const loose = int(rng, 1, 6);
    return {
      category: 'decomposition',
      difficulty: d,
      title: `Groups and Extras ${things.e}`,
      prompt: `There are ${g} ${things.boxes} with ${each} ${things.many} ${things.e} in each, and ${loose} more ${loose === 1 ? things.one : things.many} on the table. How many ${things.many} altogether?`,
      picture: `${Array.from({ length: g }, () => things.e.repeat(each)).join(' | ')} + ${things.e.repeat(loose)}`,
      kind: 'number',
      answer: g * each + loose,
      hints: ['Split it into two small problems: the ones in the groups, and the extra ones.', `The groups: ${g} × ${each}. Then add the ${loose} extra.`],
      explanation: `Small problem 1: ${g} ${things.boxes} × ${each} = ${g * each}. Small problem 2: add the extra ${loose}: ${g * each} + ${loose} = ${g * each + loose}. Two small problems are easier than one big one!`,
    };
  }
  // Medium: two kinds of groups. Hard: three kinds.
  const kinds = d === 2 ? 2 : 3;
  const sizes = sample(rng, [2, 3, 4, 5, 6, 10], kinds);
  const counts = sizes.map(() => int(rng, 2, d === 2 ? 4 : 5));
  const loose = d === 3 ? int(rng, 1, 7) : 0;
  const totals = sizes.map((s, i) => s * counts[i]);
  const total = totals.reduce((a, b) => a + b, 0) + loose;
  const desc = sizes.map((s, i) => `${counts[i]} ${things.boxes} of ${s}`);
  return {
    category: 'decomposition',
    difficulty: d,
    title: `Count It in Pieces ${things.e}`,
    prompt: `In the classroom there are ${listJoin(desc)} ${things.many} ${things.e}${loose ? `, plus ${loose} loose ${loose === 1 ? things.one : things.many}` : ''}. How many ${things.many} are there altogether?`,
    kind: 'number',
    answer: total,
    hints: ['Don’t try to do it all at once! Work out each kind of group on its own first.', `Start with the first part: ${counts[0]} × ${sizes[0]} = ${totals[0]}. Now do the next part.`],
    explanation: `${sizes.map((s, i) => `${counts[i]} × ${s} = ${totals[i]}`).join('; ')}${loose ? `; plus ${loose} loose` : ''}. Add the pieces: ${[...totals, ...(loose ? [loose] : [])].join(' + ')} = ${total}.`,
  };
}

function splitNumbers(d: Difficulty, rng: Rng): PuzzleDraft {
  if (d === 2) {
    const ones = () => 10 * int(rng, 1, 4) + int(rng, 1, 9); // never a whole ten
    const a = ones();
    const b = ones();
    const [at, ao, bt, bo] = [a - (a % 10), a % 10, b - (b % 10), b % 10];
    return {
      category: 'decomposition',
      difficulty: d,
      title: 'Tens and Ones 🔟',
      prompt: `Work out ${a} + ${b} by breaking the numbers into tens and ones. What is the answer?`,
      picture: `${a} + ${b}`,
      kind: 'number',
      answer: a + b,
      hints: [`Split them up: ${a} = ${at} + ${ao}, and ${b} = ${bt} + ${bo}.`, `Add the tens: ${at} + ${bt}. Add the ones: ${ao} + ${bo}. Then put the two answers together.`],
      explanation: `Tens: ${at} + ${bt} = ${at + bt}. Ones: ${ao} + ${bo} = ${ao + bo}. Together: ${at + bt} + ${ao + bo} = ${a + b}. Breaking one big sum into two small sums makes it easy!`,
    };
  }
  const a = int(rng, 3, 9);
  const b = int(rng, 12, 19);
  return {
    category: 'decomposition',
    difficulty: d,
    title: 'Split and Multiply ✖️',
    prompt: `Work out ${a} × ${b} by splitting ${b} into 10 + ${b - 10}. What is the answer?`,
    picture: `${a} × ${b} = ${a} × 10 + ${a} × ${b - 10}`,
    kind: 'number',
    answer: a * b,
    hints: [`${a} × ${b} is the same as ${a} lots of 10 PLUS ${a} lots of ${b - 10}.`, `${a} × 10 = ${a * 10}. Now work out ${a} × ${b - 10} and add them.`],
    explanation: `${a} × 10 = ${a * 10}. ${a} × ${b - 10} = ${a * (b - 10)}. Add them: ${a * 10} + ${a * (b - 10)} = ${a * b}. One hard multiplication became two easy ones!`,
  };
}

const EXPLAIN = [
  'Explain how breaking the big problem into small pieces helped you.',
  'Think of a big job you do at home. What small jobs is it made of? Tell a grown-up.',
  'Which small piece did you solve first, and why?',
];

export const decomposition: PuzzleGenerator = (difficulty: Difficulty, rng: Rng) => {
  type Maker = (d: Difficulty, r: Rng) => PuzzleDraft;
  const first: Maker = (d, r) => firstOrLast(d, r, 'first');
  const last: Maker = (d, r) => firstOrLast(d, r, 'last');
  const makers: Maker[] =
    difficulty === 1
      ? [notPart, notPart, countSteps, groupsSum, first]
      : difficulty === 2
        ? [notPart, first, countSteps, groupsSum, splitNumbers]
        : [notPart, last, countSteps, groupsSum, splitNumbers];
  const draft = pick(rng, makers)(difficulty, rng);
  draft.explainPrompt = maybeExplain(rng, EXPLAIN);
  return finish(draft);
};
