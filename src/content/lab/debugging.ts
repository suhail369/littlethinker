/**
 * DEBUGGING – one line is wrong. Tap it, then pick the fix.
 * Easy: everyday instructions with an obvious mistake (a hairbrush instead of a toothbrush).
 * Medium: subtler everyday mistakes, if/else rules with a wrong branch, and robot routes with a wrong turn.
 * Hard: tiny pseudo-code programs – counting loops, variables, comparisons – and longer robot routes.
 */
import type { Difficulty, PuzzleGenerator, Rng } from '../types';
import type { PuzzleDraft } from './helpers';
import { choices, finish, int, maybeExplain, pick } from './helpers';

interface Bug {
  at: number;
  wrong: string;
  others: [string, string];
  why: string;
}

interface LifeCase {
  goal: string;
  emoji: string;
  steps: string[];
  easy: Bug;
  medium: Bug;
}

export const LIFE_CASES: LifeCase[] = [
  {
    goal: 'brush their teeth',
    emoji: '🪥',
    steps: ['Pick up your toothbrush', 'Squeeze toothpaste onto the brush', 'Brush your teeth for two minutes', 'Spit out the toothpaste', 'Rinse your mouth with water'],
    easy: { at: 1, wrong: 'Squeeze toothpaste onto your hairbrush', others: ['Squeeze ketchup onto the brush', 'Squeeze toothpaste into your shoe'], why: 'You can’t clean teeth with a hairbrush!' },
    medium: { at: 2, wrong: 'Brush your teeth for two seconds', others: ['Brush your hair for two minutes', 'Brush your teeth for two hours'], why: 'Two seconds is far too short – teeth need about two minutes of brushing to get clean.' },
  },
  {
    goal: 'make toast',
    emoji: '🍞',
    steps: ['Put a slice of bread in the toaster', 'Push the lever down', 'Wait for the toast to pop up', 'Put the toast on a plate', 'Spread butter on the toast'],
    easy: { at: 0, wrong: 'Put a slice of bread in the fridge', others: ['Put a sock in the toaster', 'Put a slice of cheese in the toaster'], why: 'The fridge makes bread cold, not toasted!' },
    medium: { at: 2, wrong: 'Take the bread out straight away', others: ['Wait for the toast to turn black', 'Wait for the toaster to fall asleep'], why: 'If you take it out straight away it is still just bread – it needs time to toast.' },
  },
  {
    goal: 'wash their hands',
    emoji: '🧼',
    steps: ['Turn on the tap', 'Wet your hands', 'Rub soap all over your hands', 'Rinse off the soap', 'Dry your hands on a towel'],
    easy: { at: 2, wrong: 'Rub jam all over your hands', others: ['Rub mud all over your hands', 'Rub soap all over the towel'], why: 'Jam makes hands sticky, not clean! You need soap.' },
    medium: { at: 1, wrong: 'Turn off the tap', others: ['Dry your hands', 'Turn on the tap again tomorrow'], why: 'If the tap is turned off straight away, there is no water to wet your hands or rinse off the soap.' },
  },
  {
    goal: 'plant a seed',
    emoji: '🌱',
    steps: ['Fill a pot with soil', 'Make a small hole in the soil', 'Drop the seed in the hole', 'Cover the seed with soil', 'Water the pot'],
    easy: { at: 2, wrong: 'Drop a pebble in the hole', others: ['Drop your shoe in the hole', 'Drop the seed in the bin'], why: 'A pebble will never grow into a plant – it needs to be a seed!' },
    medium: { at: 4, wrong: 'Water the pot with lemonade', others: ['Water the pot with milk', 'Put the pot in a dark cupboard'], why: 'Plants need plain water. Sugary lemonade makes the soil sticky and can hurt the seed.' },
  },
  {
    goal: 'get ready for the rain',
    emoji: '☔',
    steps: ['Put on your wellies', 'Put on your raincoat', 'Pick up your umbrella', 'Open the door', 'Go outside and splash in puddles'],
    easy: { at: 1, wrong: 'Put on your swimming costume', others: ['Put on your pyjamas', 'Put on your sunglasses'], why: 'A swimming costume won’t keep you dry in the rain – a raincoat will.' },
    medium: { at: 3, wrong: 'Lock the door', others: ['Open the window', 'Close the door'], why: 'With the door locked, Beep can’t get outside to splash!' },
  },
  {
    goal: 'post a letter',
    emoji: '✉️',
    steps: ['Write the letter', 'Fold it in half', 'Put it in the envelope', 'Seal the envelope', 'Stick on a stamp', 'Drop it in the post box'],
    easy: { at: 5, wrong: 'Drop it in the bath', others: ['Drop it in the bin', 'Drop it in the fish tank'], why: 'A letter in the bath gets soggy and never reaches anyone. It goes in the post box!' },
    medium: { at: 4, wrong: 'Stick on a plaster', others: ['Stick on a bus ticket', 'Stick on a sweet wrapper'], why: 'A letter needs a stamp to pay for the post. A plaster won’t do!' },
  },
  {
    goal: 'bake cookies',
    emoji: '🍪',
    steps: ['Mix butter and sugar in a bowl', 'Add flour and stir', 'Roll the dough into balls', 'Bake them in the oven for 12 minutes', 'Let them cool', 'Eat a cookie'],
    easy: { at: 3, wrong: 'Bake them in the freezer for 12 minutes', others: ['Bake them in the bath for 12 minutes', 'Bake them in the washing machine'], why: 'A freezer makes things cold. Cookies need the HOT oven.' },
    medium: { at: 3, wrong: 'Bake them in the oven for 12 hours', others: ['Bake them in the oven for 12 seconds', 'Bake them in the oven for 12 days'], why: 'Twelve hours would burn the cookies into black crisps! They only need 12 minutes.' },
  },
  {
    goal: 'feed the cat',
    emoji: '🐱',
    steps: ['Get the cat’s bowl', 'Open a tin of cat food', 'Spoon the food into the bowl', 'Put the bowl on the floor', 'Call the cat'],
    easy: { at: 1, wrong: 'Open a tin of paint', others: ['Open the front door', 'Open a tin of custard'], why: 'Cats can’t eat paint! It should be cat food.' },
    medium: { at: 2, wrong: 'Spoon the food onto the floor', others: ['Spoon the food into your mouth', 'Spoon the food back into the tin'], why: 'The food should go in the bowl, not on the floor – what a mess!' },
  },
  {
    goal: 'make a cup of tea',
    emoji: '🫖',
    steps: ['Fill the kettle with water', 'Boil the water', 'Put a tea bag in a cup', 'Pour the hot water into the cup', 'Take out the tea bag', 'Add a splash of milk'],
    easy: { at: 0, wrong: 'Fill the kettle with sand', others: ['Fill the kettle with orange juice', 'Fill the cup with sand'], why: 'You can’t make tea with sand! The kettle needs water.' },
    medium: { at: 3, wrong: 'Pour the hot water into the sugar bowl', others: ['Pour cold water into the cup', 'Pour the milk into the kettle'], why: 'The hot water has to go into the cup with the tea bag, not the sugar bowl.' },
  },
  {
    goal: 'get ready for bed',
    emoji: '🛏️',
    steps: ['Put on your pyjamas', 'Brush your teeth', 'Get into bed', 'Read a story', 'Turn off the light', 'Go to sleep'],
    easy: { at: 0, wrong: 'Put on your football boots', others: ['Put on your swimming goggles', 'Put on your coat and hat'], why: 'Football boots in bed? Ouch! Pyjamas are for bedtime.' },
    medium: { at: 4, wrong: 'Turn on all the lights', others: ['Turn on the TV', 'Turn up the music'], why: 'It’s hard to fall asleep with all the lights on – the light should go OFF.' },
  },
  {
    goal: 'cross the road',
    emoji: '🚦',
    steps: ['Stop at the kerb', 'Look right', 'Look left', 'Look right again', 'Listen for cars', 'Walk across when it is clear'],
    easy: { at: 5, wrong: 'Run across with your eyes closed', others: ['Walk across while cars are coming', 'Skip across backwards'], why: 'You must see that the road is clear and walk, never run with your eyes closed!' },
    medium: { at: 2, wrong: 'Look at your shoes', others: ['Look at the sky', 'Look at a bird'], why: 'Cars can come from both sides, so you must look left too – not at your shoes.' },
  },
  {
    goal: 'tidy their room',
    emoji: '🧸',
    steps: ['Pick up the toys from the floor', 'Put the toys in the toy box', 'Put dirty clothes in the wash basket', 'Put books on the shelf', 'Make the bed'],
    easy: { at: 1, wrong: 'Throw the toys out of the window', others: ['Put the toys in the oven', 'Put the toys in the bath'], why: 'Toys out of the window? They’d get lost! They go in the toy box.' },
    medium: { at: 2, wrong: 'Put dirty clothes back in the wardrobe', others: ['Put dirty clothes under the bed', 'Put clean clothes in the wash basket'], why: 'Dirty clothes go in the wash basket so they get washed – not back in the wardrobe!' },
  },
  {
    goal: 'water the plants',
    emoji: '🪴',
    steps: ['Fill the watering can', 'Carry it to the plants', 'Pour water on the soil', 'Stop when the soil is damp', 'Put the can away'],
    easy: { at: 0, wrong: 'Fill the watering can with sand', others: ['Fill the watering can with milk', 'Fill your wellies with water'], why: 'Plants need water, not sand!' },
    medium: { at: 3, wrong: 'Keep pouring until water floods the carpet', others: ['Stop after one tiny drop', 'Keep pouring all day long'], why: 'Too much water drowns the plant and soaks the carpet. Stop when the soil is damp.' },
  },
  {
    goal: 'build a block tower',
    emoji: '🧱',
    steps: ['Put the biggest block on the floor', 'Put a medium block on top', 'Put a small block on top', 'Put the tiniest block on top', 'Take a photo of your tower'],
    easy: { at: 0, wrong: 'Put the biggest block in your pocket', others: ['Put the tiniest block on the floor', 'Put the biggest block on the ceiling'], why: 'If the biggest block is in your pocket, there is nothing to build on!' },
    medium: { at: 1, wrong: 'Put a giant wobbly block on top', others: ['Put a ball on top', 'Put a block under the floor'], why: 'A giant block on top makes the tower wobble and fall. Each block should be smaller than the one below.' },
  },
  {
    goal: 'make a cheese sandwich',
    emoji: '🥪',
    steps: ['Take two slices of bread', 'Spread butter on one slice', 'Add cheese and tomato', 'Put the other slice on top', 'Cut it in half'],
    easy: { at: 2, wrong: 'Add a sock and a shoe', others: ['Add soap and bubbles', 'Add sand and shells'], why: 'Nobody wants a sock sandwich! The filling should be cheese and tomato.' },
    medium: { at: 3, wrong: 'Put the other slice under the plate', others: ['Put the other slice in the toaster', 'Eat the other slice'], why: 'The top slice has to go on top of the filling, or it isn’t a sandwich!' },
  },
  {
    goal: 'wash the dog',
    emoji: '🐶',
    steps: ['Fill a tub with warm water', 'Put the dog in the tub', 'Rub dog shampoo into the fur', 'Rinse off the shampoo', 'Dry the dog with a towel'],
    easy: { at: 2, wrong: 'Rub toothpaste into the fur', others: ['Rub ketchup into the fur', 'Rub shampoo into the carpet'], why: 'Toothpaste is for teeth! Dogs need dog shampoo.' },
    medium: { at: 0, wrong: 'Fill a tub with ice-cold water', others: ['Fill a tub with boiling water', 'Fill a tub with sand'], why: 'Ice-cold water is horrible for a dog. Warm water is kind and comfy.' },
  },
  {
    goal: 'pack a school bag',
    emoji: '🎒',
    steps: ['Put in your reading book', 'Put in your pencil case', 'Put in your lunchbox', 'Put in your water bottle', 'Zip up the bag'],
    easy: { at: 2, wrong: 'Put in your goldfish', others: ['Put in your pillow', 'Put in the TV remote'], why: 'A goldfish can’t go to school in a bag! It should be your lunchbox.' },
    medium: { at: 4, wrong: 'Turn the bag upside down', others: ['Unzip the bag', 'Leave the bag on the bus'], why: 'Turning the bag upside down tips everything out! It should be zipped up.' },
  },
  {
    goal: 'ride a bike',
    emoji: '🚲',
    steps: ['Put on your helmet', 'Check the tyres have air', 'Sit on the seat', 'Push the pedals', 'Squeeze the brakes to stop'],
    easy: { at: 0, wrong: 'Put on your swimming hat', others: ['Put on your slippers', 'Put on your bike'], why: 'A swimming hat won’t protect your head. You need a helmet!' },
    medium: { at: 4, wrong: 'Close your eyes to stop', others: ['Ring the bell to stop', 'Sing a song to stop'], why: 'Closing your eyes won’t stop a bike – it’s dangerous! The brakes stop the wheels.' },
  },
  {
    goal: 'make a banana smoothie',
    emoji: '🥤',
    steps: ['Peel a banana', 'Put the banana in the blender', 'Add strawberries and milk', 'Put the lid on', 'Press the blend button', 'Pour it into a glass'],
    easy: { at: 1, wrong: 'Put the banana in your ear', others: ['Put the banana peel in the blender', 'Put the blender in the banana'], why: 'Bananas don’t go in ears! It goes in the blender.' },
    medium: { at: 3, wrong: 'Take the lid off', others: ['Put the lid in the fridge', 'Put the glass on the lid'], why: 'Blending without the lid sprays smoothie all over the kitchen!' },
  },
  {
    goal: 'have a bath',
    emoji: '🛁',
    steps: ['Put the plug in', 'Turn on the taps', 'Check the water is warm, not hot', 'Turn off the taps', 'Climb in and wash'],
    easy: { at: 4, wrong: 'Climb in wearing your school uniform', others: ['Climb in with your shoes on', 'Climb onto the roof'], why: 'You take your clothes off before a bath – a soggy uniform is no fun!' },
    medium: { at: 0, wrong: 'Pull the plug out', others: ['Put the plug in the sink', 'Turn off the light'], why: 'Without the plug, the water drains away as fast as it comes in!' },
  },
  {
    goal: 'play hide-and-seek',
    emoji: '🙈',
    steps: ['Choose who is the seeker', 'The seeker covers their eyes', 'The seeker counts to 20', 'Everyone else hides', 'The seeker shouts “Ready or not!”', 'The seeker looks for everyone'],
    easy: { at: 1, wrong: 'The seeker watches where everyone hides', others: ['The seeker goes home', 'The seeker hides too'], why: 'If the seeker watches, the game is spoiled! They must cover their eyes.' },
    medium: { at: 2, wrong: 'The seeker counts to 2', others: ['The seeker counts to 2000', 'The seeker counts the windows'], why: 'Counting to 2 is far too quick – nobody has time to hide!' },
  },
  {
    goal: 'eat a bowl of cereal',
    emoji: '🥣',
    steps: ['Get a bowl', 'Pour in the cereal', 'Pour in the milk', 'Get a spoon', 'Eat your breakfast'],
    easy: { at: 2, wrong: 'Pour in the washing-up liquid', others: ['Pour in the pepper', 'Pour the milk on the table'], why: 'Washing-up liquid is for dishes, not breakfast! It should be milk.' },
    medium: { at: 0, wrong: 'Get a flat plate', others: ['Get a cup with a hole in it', 'Get a fork'], why: 'Milk runs straight off a flat plate – cereal needs a bowl!' },
  },
];

function lifeCase(d: Difficulty, rng: Rng): PuzzleDraft {
  const c = pick(rng, LIFE_CASES);
  const bug = d === 1 ? c.easy : c.medium;
  const lines = c.steps.map((s, i) => (i === bug.at ? bug.wrong : s));
  const correct = c.steps[bug.at];
  const { options, answer } = choices(rng, correct, bug.others);
  const lo = Math.max(0, bug.at - 1);
  const hi = Math.min(lines.length - 1, lo + 2);
  return {
    category: 'debugging',
    difficulty: d,
    title: `Bug Hunt: ${c.goal.replace('their ', 'your ')} ${c.emoji}`,
    prompt: pick(rng, introList(c.goal, c.emoji)),
    kind: 'spot',
    spot: { lines, wrong: bug.at, fixOptions: options, fixAnswer: answer },
    hints: [
      'Read each step slowly and imagine really doing it. Which step would make things go wrong?',
      `The bug is somewhere in steps ${lo + 1} to ${hi + 1}.`,
    ],
    explanation: `Step ${bug.at + 1} said "${bug.wrong}". ${bug.why} It should say "${correct}". Finding the exact step that breaks things is called debugging! 🐞`,
  };
}

function introList(goal: string, emoji: string): string[] {
  return [
    `Beep tried to ${goal} ${emoji}, but something went wrong! Tap the step that is wrong, then pick the right fix.`,
    `Here are Beep’s instructions to ${goal} ${emoji}. One step has a bug 🐞. Can you find it and fix it?`,
    `Uh-oh! Beep followed these steps to ${goal} ${emoji} and it didn’t work. Which step is the bug?`,
  ];
}

// ---------------------------------------------------------------------------
// IF / ELSE rules
// ---------------------------------------------------------------------------

const RULES = [
  { cond: 'it is raining', opp: 'it is sunny', yes: 'take an umbrella', no: 'wear sunglasses', silly: ['eat a sock', 'take a bath outside'] },
  { cond: 'it is cold', opp: 'it is hot', yes: 'wear a warm coat', no: 'wear a T-shirt', silly: ['wear a swimming costume', 'wear a paper hat'] },
  { cond: 'you are hungry', opp: 'you are full', yes: 'eat a snack', no: 'keep playing', silly: ['eat your homework', 'go to sleep for a week'] },
  { cond: 'the traffic light is red', opp: 'the traffic light is green', yes: 'stop', no: 'go', silly: ['honk the horn forever', 'turn around and go home'] },
  { cond: 'it is dark', opp: 'it is light', yes: 'turn on the lamp', no: 'turn off the lamp', silly: ['paint the window black', 'close your eyes'] },
  { cond: 'the bath is too hot', opp: 'the bath is just right', yes: 'add cold water', no: 'climb in', silly: ['add more hot water', 'add some ice cream'] },
  { cond: 'your shoelace is untied', opp: 'your shoelace is tied', yes: 'tie your shoelace', no: 'keep running', silly: ['take off your sock', 'run faster'] },
  { cond: 'the plant soil is dry', opp: 'the plant soil is wet', yes: 'water the plant', no: 'leave the plant alone', silly: ['give the plant a biscuit', 'put the plant in the fridge'] },
  { cond: 'the cup is full', opp: 'the cup is empty', yes: 'stop pouring', no: 'keep pouring', silly: ['pour faster', 'drink from the jug'] },
  { cond: 'the dog is barking at the door', opp: 'the dog is asleep', yes: 'check who is at the door', no: 'keep reading your book', silly: ['bark back at the dog', 'hide under the bed'] },
  { cond: 'your hands are muddy', opp: 'your hands are clean', yes: 'wash your hands', no: 'eat your lunch', silly: ['wipe them on the cat', 'eat the mud'] },
];

function ifElse(d: Difficulty, rng: Rng): PuzzleDraft {
  const r = pick(rng, RULES);
  const lines = [`if ${r.cond}:`, `    ${r.yes}`, 'else:', `    ${r.no}`];
  const kind = d === 3 ? pick(rng, ['cond', 'yes', 'no'] as const) : pick(rng, ['yes', 'no'] as const);
  let wrong: number;
  let correct: string;
  let others: string[];
  let symptom: string;
  let why: string;
  if (kind === 'cond') {
    wrong = 0;
    correct = lines[0];
    lines[0] = `if ${r.opp}:`;
    others = [`if ${r.cond} and ${r.opp}:`, `if it is Tuesday:`];
    symptom = `When ${r.cond}, Beep chose to ${r.no}. And when ${r.opp}, Beep chose to ${r.yes}!`;
    why = `The question in the "if" line was the wrong way round, so Beep did everything backwards.`;
  } else if (kind === 'yes') {
    wrong = 1;
    correct = lines[1];
    const bad = rng() < 0.5 ? r.no : pick(rng, r.silly);
    lines[1] = `    ${bad}`;
    others = [`    ${pick(rng, r.silly.filter((x) => x !== bad).concat(r.no === bad ? [] : [r.no]))}`, `    ${r.yes} tomorrow`];
    symptom = `When ${r.cond}, Beep decided to ${bad}. Oops!`;
    why = `When ${r.cond}, the sensible thing is to ${r.yes}. The line under "if" is what happens when the question is TRUE.`;
  } else {
    wrong = 3;
    correct = lines[3];
    const bad = rng() < 0.5 ? r.yes : pick(rng, r.silly);
    lines[3] = `    ${bad}`;
    others = [`    ${pick(rng, r.silly.filter((x) => x !== bad).concat(r.yes === bad ? [] : [r.yes]))}`, `    ${r.no} and ${r.yes}`];
    symptom = `When ${r.opp}, Beep decided to ${bad}. That’s not right!`;
    why = `When ${r.opp}, the question "${r.cond}?" is FALSE, so the "else" line runs – and it should ${r.no}.`;
  }
  const { options, answer } = choices(
    rng,
    correct.trim(),
    others.map((o) => o.trim()),
  );
  return {
    category: 'debugging',
    difficulty: d,
    title: 'Bug in the Decision 🔀',
    prompt: `Beep uses this rule to decide what to do. ${symptom} Which line has the bug?`,
    kind: 'spot',
    spot: { lines, wrong, isCode: true, fixOptions: options, fixAnswer: answer },
    hints: [
      'The line under "if" runs when the question is TRUE. The line under "else" runs when it is FALSE.',
      kind === 'cond' ? 'Both answers look swapped. Which ONE line could swap them both?' : `Think about the time when ${kind === 'yes' ? r.cond : r.opp}. Which line runs then?`,
    ],
    explanation: `Line ${wrong + 1} was "${lines[wrong].trim()}". ${why} It should say "${correct.trim()}".`,
  };
}

// ---------------------------------------------------------------------------
// Robot routes
// ---------------------------------------------------------------------------

const FACING = ['up', 'right', 'down', 'left'];
const FACING_ARROW = ['⬆️', '➡️', '⬇️', '⬅️'];

function robotRoute(d: Difficulty, rng: Rng): PuzzleDraft {
  const segments = d === 3 ? 3 : 2;
  let dir = int(rng, 0, 3);
  const startDir = dir;
  const lines: string[] = [];
  const parts: string[] = [];
  const turnAt: number[] = [];
  for (let s = 0; s < segments; s++) {
    if (s > 0) {
      const right = rng() < 0.5;
      dir = (dir + (right ? 1 : 3)) % 4;
      turnAt.push(lines.length);
      lines.push(right ? 'turn right' : 'turn left');
    }
    const n = int(rng, 1, 3);
    for (let k = 0; k < n; k++) lines.push('move forward');
    parts.push(`${n} square${n > 1 ? 's' : ''} ${FACING[dir]}`);
  }
  const goal = pick(rng, ['🔋 battery', '🍪 cookie', '⭐ star', '🎁 present', '🧀 cheese']);
  const flipTurn = rng() < 0.6;
  let wrong: number;
  let correct: string;
  let options: string[];
  let answer: number;
  let why: string;
  if (flipTurn) {
    wrong = pick(rng, turnAt);
    correct = lines[wrong];
    lines[wrong] = correct === 'turn right' ? 'turn left' : 'turn right';
    ({ options, answer } = choices(rng, correct, ['move forward', 'move back']));
    why = `Beep needed to ${correct} here to face the right way. A "${lines[wrong]}" points Beep the opposite way, so every move after it goes wrong.`;
  } else {
    const forwards = lines.map((l, i) => (l === 'move forward' ? i : -1)).filter((i) => i >= 0);
    wrong = pick(rng, forwards);
    correct = 'move forward';
    lines[wrong] = 'move back';
    ({ options, answer } = choices(rng, correct, ['turn left', 'turn right']));
    why = `"move back" makes Beep step backwards, away from the ${goal.split(' ')[1]}. Beep should keep moving forward here.`;
  }
  return {
    category: 'debugging',
    difficulty: d,
    title: 'Robot Route Bug 🤖',
    prompt: `Beep starts facing ${FACING[startDir]} ${FACING_ARROW[startDir]}. To reach the ${goal}, Beep must go ${parts.join(', then ')}. "turn left" and "turn right" turn Beep on the spot. One command is wrong – which one?`,
    picture: `🤖${FACING_ARROW[startDir]}`,
    kind: 'spot',
    spot: { lines, wrong, isCode: true, fixOptions: options, fixAnswer: answer },
    hints: [
      'Act it out! Stand up, face the starting way, and do each command yourself.',
      `After each turn, ask: which way is Beep facing now? Turning right from facing ${FACING[startDir]} makes Beep face ${FACING[(startDir + 1) % 4]}.`,
    ],
    explanation: `Line ${wrong + 1} was "${lines[wrong]}". ${why} It should say "${correct}".`,
  };
}

// ---------------------------------------------------------------------------
// Pseudo-code programs (hard)
// ---------------------------------------------------------------------------

function countingLoop(d: Difficulty, rng: Rng): PuzzleDraft {
  const start = int(rng, 0, 5);
  const step = int(rng, 2, 5);
  const count = int(rng, 4, 6);
  const run = (s: number, k: number, c: number) => Array.from({ length: c }, (_, i) => s + i * k);
  const want = run(start, step, count);
  const lines = [`number = ${start}`, `repeat ${count} times:`, '    say number', `    number = number + ${step}`];
  const kind = pick(rng, ['start', 'count', 'step'] as const);
  let wrong: number;
  let got: number[];
  let others: string[];
  if (kind === 'start') {
    const bad = start === 0 ? 1 : 0;
    wrong = 0;
    lines[0] = `number = ${bad}`;
    got = run(bad, step, count);
    others = [`number = ${start + step}`, `number = ${step * count}`];
  } else if (kind === 'count') {
    const bad = count - 1;
    wrong = 1;
    lines[1] = `repeat ${bad} times:`;
    got = run(start, step, bad);
    others = [`repeat ${count + 1} times:`, `repeat ${count * 2} times:`];
  } else {
    const bad = step === 2 ? 1 : step - 1;
    wrong = 3;
    lines[3] = `    number = number + ${bad}`;
    got = run(start, bad, count);
    others = [`number = number - ${step}`, `number = number + ${step + 1}`];
  }
  const correct = [`number = ${start}`, `repeat ${count} times:`, '', `number = number + ${step}`][wrong];
  const { options, answer } = choices(rng, correct, others);
  const why =
    kind === 'start'
      ? `The first number said is the starting value of the box, so it must start at ${start}.`
      : kind === 'count'
        ? `Beep needs to say ${count} numbers, so the loop must repeat ${count} times.`
        : `Each number is ${step} more than the one before, so the box must go up by ${step} every time round the loop.`;
  return {
    category: 'debugging',
    difficulty: d,
    title: 'Loop Bug 🔁',
    prompt: `Beep should say: ${want.join(', ')}. But Beep said: ${got.join(', ')}. Which line has the bug?`,
    kind: 'spot',
    spot: { lines, wrong, isCode: true, fixOptions: options, fixAnswer: answer },
    hints: [
      'Be the computer! Write down what is in the "number" box after each line.',
      'Compare what Beep SHOULD say with what Beep DID say. Is the first number wrong? The gaps? Or how many numbers there are?',
    ],
    explanation: `Line ${wrong + 1} was "${lines[wrong].trim()}". ${why} It should say "${correct}".`,
  };
}

function variables(d: Difficulty, rng: Rng): PuzzleDraft {
  const thing = pick(rng, [
    { box: 'cookies', e: '🍪', add: 'Grandma bakes', sub: 'Beep’s friends eat' },
    { box: 'apples', e: '🍎', add: 'Beep picks', sub: 'Beep gives away' },
    { box: 'marbles', e: '🔵', add: 'Beep wins', sub: 'Beep loses' },
    { box: 'stickers', e: '⭐', add: 'Beep buys', sub: 'Beep gives away' },
  ]);
  const kind = pick(rng, ['plus', 'minus', 'say'] as const);
  const a = int(rng, 3, 9);
  const b = int(rng, 2, 6);
  const c = kind === 'plus' ? int(rng, 1, b) : int(rng, 1, a + b - 1);
  const want = a + b - c;
  const lines = [`${thing.box} = ${a}`, `${thing.box} = ${thing.box} + ${b}`, `${thing.box} = ${thing.box} - ${c}`, `say ${thing.box}`];
  const correctLines = lines.slice();
  let wrong: number;
  let got: string;
  let others: string[];
  if (kind === 'plus') {
    wrong = 1;
    lines[1] = `${thing.box} = ${b}`;
    got = String(b - c);
    others = [`${thing.box} = ${thing.box} - ${b}`, `${thing.box} = ${thing.box} + ${b + 1}`];
  } else if (kind === 'minus') {
    wrong = 2;
    lines[2] = `${thing.box} = ${thing.box} + ${c}`;
    got = String(a + b + c);
    others = [`${thing.box} = ${c}`, `${thing.box} = ${thing.box} - ${c + 1}`];
  } else {
    wrong = 3;
    lines[3] = `say "${thing.box}"`;
    got = `the word "${thing.box}"`;
    others = [`say ${thing.box} + 1`, 'say 0'];
  }
  const correct = correctLines[wrong];
  const { options, answer } = choices(rng, correct, others);
  const why =
    kind === 'plus'
      ? `"${thing.box} = ${b}" throws away the ${a} that were in the box and puts in just ${b}. To ADD ${b} more, keep what is there: ${thing.box} + ${b}.`
      : kind === 'minus'
        ? `${thing.sub} ${c}, so the box should go DOWN: − ${c}, not + ${c}.`
        : `Quote marks make Beep say the WORD "${thing.box}". Without them, Beep says what is INSIDE the box.`;
  return {
    category: 'debugging',
    difficulty: d,
    title: 'Box Bug 📦',
    prompt: `Beep has ${a} ${thing.box} ${thing.e}. ${thing.add} ${b} more, then ${thing.sub} ${c}. Beep should say ${want}, but Beep said ${got}. Which line has the bug?`,
    kind: 'spot',
    spot: { lines, wrong, isCode: true, fixOptions: options, fixAnswer: answer },
    hints: [
      `Be the computer! Write the box "${thing.box}" on paper and change the number in it line by line.`,
      'Does each line match the story? More things means +, fewer things means −.',
    ],
    explanation: `Line ${wrong + 1} was:  ${lines[wrong]}  ${why} It should be:  ${correct}  Then Beep says ${want}. ✔`,
  };
}

function comparison(d: Difficulty, rng: Rng): PuzzleDraft {
  const target = 5 * int(rng, 2, 6);
  const score = target + int(rng, 1, 9);
  const lines = [`score = ${score}`, `if score >= ${target}:`, '    say "You win! 🏆"', 'else:', '    say "Try again! 💪"'];
  const badOp = pick(rng, ['<', '<=', '=='] as const);
  lines[1] = `if score ${badOp} ${target}:`;
  const correct = `if score >= ${target}:`;
  const { options, answer } = choices(rng, correct, [`if score >= ${score + 10}:`, `if score == 0:`]);
  return {
    category: 'debugging',
    difficulty: d,
    title: 'Comparison Bug ⚖️',
    prompt: `In this game you win with ${target} points or MORE. Beep scored ${score} points, but the program said "Try again!". Which line has the bug?`,
    kind: 'spot',
    spot: { lines, wrong: 1, isCode: true, fixOptions: options, fixAnswer: answer },
    hints: ['Put the score into the "if" line. Is the question true or false?', `">=" means "bigger than or the same as". Which sign is in the "if" line now?`],
    explanation: `Line 2 was:  ${lines[1]}  With ${score} points, ${score} ${badOp} ${target} is FALSE, so the "else" line ran. It should be:  ${correct}  Now ${score} >= ${target} is TRUE, so Beep says "You win!" 🏆`,
  };
}

const EXPLAIN = [
  'Explain how you found the bug. Which step did you check first?',
  'Why did that one wrong line make everything go wrong? Tell a grown-up.',
  'Programmers say bugs are clues, not failures. What clue helped you?',
];

export const debugging: PuzzleGenerator = (difficulty: Difficulty, rng: Rng) => {
  const makers =
    difficulty === 1
      ? [lifeCase]
      : difficulty === 2
        ? [lifeCase, lifeCase, ifElse, robotRoute]
        : [robotRoute, countingLoop, variables, comparison, ifElse];
  const draft = pick(rng, makers)(difficulty, rng);
  draft.explainPrompt = maybeExplain(rng, EXPLAIN);
  return finish(draft);
};
