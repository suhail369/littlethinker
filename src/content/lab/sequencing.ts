/**
 * SEQUENCING – put real-life steps in the right order.
 * A bank of everyday scenarios, each written as 7–8 steps that can only happen in one order.
 * Easy: 3–4 of the steps (always the first and last).  Medium: 5 steps.  Hard: 6–7 steps.
 */
import type { Difficulty, PuzzleGenerator, Rng } from '../types';
import { finish, int, maybeExplain, pick, shuffle } from './helpers';

interface Scenario {
  task: string; // "wash your hands"
  emoji: string;
  steps: string[]; // correct order
  why: string; // why the order matters
}

export const SCENARIOS: Scenario[] = [
  {
    task: 'wash your hands',
    emoji: '🧼',
    steps: ['Turn on the tap', 'Wet your hands', 'Put soap on your hands', 'Rub your hands together for 20 seconds', 'Rinse off the soap', 'Turn off the tap', 'Dry your hands on a towel'],
    why: 'You need water before soap can make bubbles, and you can only dry your hands once the soap is rinsed off.',
  },
  {
    task: 'plant a seed',
    emoji: '🌱',
    steps: ['Fill a pot with soil', 'Poke a small hole in the soil', 'Drop the seed into the hole', 'Cover the seed with soil', 'Water the soil', 'Wait for a few sunny days', 'See a tiny green shoot pop up'],
    why: 'The hole has to be there before the seed goes in, and the seed must be covered before you water it, or it washes away.',
  },
  {
    task: 'make toast',
    emoji: '🍞',
    steps: ['Take a slice of bread out of the bag', 'Put the bread in the toaster', 'Push the lever down', 'Wait for the toast to pop up', 'Put the toast on a plate', 'Spread butter on the toast', 'Eat your toast'],
    why: 'The bread must be in the toaster before you push the lever, and you can only butter it once it has popped up.',
  },
  {
    task: 'post a letter',
    emoji: '✉️',
    steps: ['Write the letter', 'Fold the letter in half', 'Slide it into the envelope', 'Seal the envelope', 'Walk to the post box', 'Drop it through the slot', 'The postman delivers it to your friend'],
    why: 'You can’t put the letter in the envelope before it is written, and it must be sealed before it goes in the post box.',
  },
  {
    task: 'bake a cake',
    emoji: '🎂',
    steps: ['Weigh the flour, sugar and butter', 'Mix everything in a bowl', 'Pour the mixture into a cake tin', 'Put the tin in the hot oven', 'Take the cake out when it is golden', 'Let the cake cool down', 'Spread icing on top'],
    why: 'The mixture has to be made before it goes in the tin, and icing melts on a hot cake – so it must cool first.',
  },
  {
    task: 'grow a butterfly',
    emoji: '🦋',
    steps: ['A butterfly lays a tiny egg on a leaf', 'A caterpillar hatches out of the egg', 'The caterpillar eats lots of leaves', 'The caterpillar grows bigger and bigger', 'The caterpillar makes a chrysalis around itself', 'Inside, it slowly changes shape', 'A butterfly comes out and flies away'],
    why: 'This is a life cycle: every stage grows out of the one before. A caterpillar can only come from an egg, and a butterfly only from a chrysalis.',
  },
  {
    task: 'follow a raindrop round the water cycle',
    emoji: '💧',
    steps: ['The sun warms the water in the sea', 'The water turns into invisible vapour and rises', 'High up, the vapour cools down', 'It turns into tiny drops that make clouds', 'The clouds get heavy with water', 'Rain falls from the clouds', 'Rivers carry the rain back to the sea'],
    why: 'Water has to rise and cool before it can make clouds, and clouds have to fill up before it can rain.',
  },
  {
    task: 'get ready for school',
    emoji: '🎒',
    steps: ['Wake up when the alarm rings', 'Get out of bed', 'Take off your pyjamas', 'Put on your school uniform', 'Put on your shoes and coat', 'Open the front door', 'Walk to school'],
    why: 'You can’t do anything until you wake up, and your shoes and coat go on last, just before you leave.',
  },
  {
    task: 'brush your teeth',
    emoji: '🪥',
    steps: ['Pick up your toothbrush', 'Squeeze toothpaste onto the brush', 'Brush every tooth for two minutes', 'Spit out the toothpaste', 'Rinse your mouth with water', 'Smile in the mirror at your clean teeth'],
    why: 'The toothpaste goes on before you brush, and you spit and rinse only after brushing.',
  },
  {
    task: 'make a jam sandwich',
    emoji: '🥪',
    steps: ['Get two slices of bread', 'Open the jam jar', 'Scoop out some jam with a knife', 'Spread the jam on one slice', 'Put the other slice on top', 'Cut the sandwich in half', 'Eat your sandwich'],
    why: 'You need the jar open before you can scoop jam, and the sandwich must be closed before you cut it.',
  },
  {
    task: 'build a snowman',
    emoji: '⛄',
    steps: ['Put on your warm coat and gloves', 'Go outside into the snow', 'Roll a big snowball for the body', 'Lift a smaller snowball on top for the head', 'Push in a carrot for the nose', 'Take a photo of your snowman'],
    why: 'The body must be there before the head goes on top, and the nose goes on the head after it is in place.',
  },
  {
    task: 'grow a frog',
    emoji: '🐸',
    steps: ['A frog lays frogspawn in a pond', 'Tiny tadpoles hatch out', 'The tadpoles swim and eat', 'The tadpoles grow back legs', 'Then they grow front legs', 'Their tails shrink away', 'Young frogs hop out of the pond'],
    why: 'It is a life cycle: tadpoles come from frogspawn, and legs grow before the tail disappears.',
  },
  {
    task: 'grow a chicken',
    emoji: '🐔',
    steps: ['A hen lays an egg', 'The hen sits on the egg to keep it warm', 'A chick grows inside the egg', 'The chick pecks a crack in the shell', 'The chick wriggles out', 'Its fluffy feathers dry', 'It grows into a hen or a rooster'],
    why: 'Every stage needs the one before it: no egg, no chick; no crack, no way out!',
  },
  {
    task: 'make a pizza',
    emoji: '🍕',
    steps: ['Roll out the pizza dough', 'Spread tomato sauce on the dough', 'Sprinkle on cheese and toppings', 'Bake the pizza in the hot oven', 'Take it out with oven gloves', 'Cut it into slices', 'Share it with your family'],
    why: 'The base comes first, then sauce, then cheese and toppings. It must be baked before you cut and eat it.',
  },
  {
    task: 'wrap a present',
    emoji: '🎁',
    steps: ['Cut a piece of wrapping paper', 'Put the present in the middle', 'Fold the paper over the present', 'Stick it down with tape', 'Fold in the ends and tape them', 'Tie a ribbon around it', 'Give the present to your friend'],
    why: 'You can’t fold paper around a present that isn’t on it yet, and the ribbon goes on once the paper is taped down.',
  },
  {
    task: 'cross the road safely',
    emoji: '🚦',
    steps: ['Walk to the pedestrian crossing', 'Stop at the edge of the pavement', 'Press the button', 'Wait for the green person', 'Look left and right for cars', 'Walk straight across', 'Step onto the far pavement'],
    why: 'You must stop and wait before you cross, and always look for cars before you step out.',
  },
  {
    task: 'have a bath',
    emoji: '🛁',
    steps: ['Put the plug in', 'Turn on the taps', 'Check the water is not too hot', 'Turn off the taps', 'Climb into the bath', 'Wash with soap', 'Pull out the plug and get out'],
    why: 'The plug goes in first or the water runs away, and you check the temperature BEFORE you climb in.',
  },
  {
    task: 'make a fruit smoothie',
    emoji: '🥤',
    steps: ['Wash the strawberries', 'Chop the strawberries and a banana', 'Put the fruit and some milk in the blender', 'Put the lid on tightly', 'Blend until smooth', 'Pour the smoothie into a glass', 'Drink it with a straw'],
    why: 'Fruit is washed and chopped before it goes in, and the lid MUST be on before you blend!',
  },
  {
    task: 'build a sandcastle',
    emoji: '🏰',
    steps: ['Find a spot with damp sand', 'Fill the bucket with sand', 'Pat the sand down firmly', 'Turn the bucket upside down', 'Tap the top of the bucket', 'Lift the bucket off slowly', 'Put a flag on top'],
    why: 'The bucket has to be full and packed before you flip it, and the flag only goes on once the castle is standing.',
  },
  {
    task: 'make pancakes',
    emoji: '🥞',
    steps: ['Put flour, eggs and milk in a bowl', 'Whisk it into a smooth batter', 'Pour some batter into the hot pan', 'Wait for little bubbles to appear', 'Flip the pancake over', 'Slide it onto a plate', 'Squeeze on some lemon and eat it'],
    why: 'The batter is mixed before it goes in a hot pan, and you can only flip a pancake that is already cooking.',
  },
  {
    task: 'wash your clothes',
    emoji: '👕',
    steps: ['Sort the dirty clothes', 'Put them in the machine with washing powder', 'Close the door and press start', 'Wait for the wash to finish', 'Take the wet clothes out', 'Hang the clothes up to dry', 'Fold the dry clothes and put them away'],
    why: 'Clothes go in before the machine starts, and they must be dry before you fold them away.',
  },
  {
    task: 'catch the bus',
    emoji: '🚌',
    steps: ['Walk to the bus stop', 'Wait for the bus', 'Wave so the driver stops', 'Get on when the doors open', 'Show your ticket', 'Find a seat and sit down', 'Press the bell before your stop'],
    why: 'The bus must arrive before you can get on, and you ring the bell near the end of the journey.',
  },
  {
    task: 'make a paper aeroplane',
    emoji: '✈️',
    steps: ['Take a sheet of paper', 'Fold it in half the long way', 'Open it out again', 'Fold the top corners into the middle', 'Fold the new edges into the middle', 'Fold the whole thing in half', 'Fold down the wings'],
    why: 'Each fold is made on top of the folds before it. Doing them in a different order makes a different shape!',
  },
  {
    task: 'feed the goldfish',
    emoji: '🐠',
    steps: ['Pick up the fish food tub', 'Open the lid', 'Take a small pinch of food', 'Sprinkle it on the water', 'The fish swim up to the top', 'The fish gobble up the food'],
    why: 'You must open the tub before you take food, and the food goes in the water before the fish can eat it.',
  },
  {
    task: 'make lemonade',
    emoji: '🍋',
    steps: ['Cut the lemons in half', 'Squeeze the juice into a jug', 'Add sugar and cold water', 'Stir until the sugar disappears', 'Pour it into glasses', 'Sip it on a sunny day'],
    why: 'The juice has to be squeezed before it can go in the jug, and you stir after everything is in.',
  },
  {
    task: 'make your bed',
    emoji: '🛏️',
    steps: ['Take the pillow off the bed', 'Pull the bottom sheet tight', 'Shake out the duvet', 'Lay the duvet flat on the bed', 'Smooth out the bumps', 'Put the pillow back at the top', 'Put your teddy on the pillow'],
    why: 'The pillow comes off first so you can reach the sheet, and it goes back on once the duvet is flat.',
  },
  {
    task: 'paint a picture',
    emoji: '🎨',
    steps: ['Draw the outline in pencil', 'Dip the brush in paint', 'Paint inside the lines', 'Leave the painting to dry', 'Hang it on the wall', 'Show everyone your art'],
    why: 'You draw the outline before painting it, and the paint must be dry before you hang it up.',
  },
  {
    task: 'get ready for bed',
    emoji: '🌙',
    steps: ['Have a bath', 'Dry off with a towel', 'Put on your pyjamas', 'Climb into bed', 'Listen to a bedtime story', 'Turn off the light', 'Fall asleep'],
    why: 'You get washed and changed first, and the light goes off last – once the story is finished.',
  },
  {
    task: 'fly a kite',
    emoji: '🪁',
    steps: ['Wait for a windy day', 'Go to an open field', 'Unroll a little of the string', 'Hold the kite up into the wind', 'Let go and pull the string gently', 'Let out more string as it climbs', 'Wind the string back in to land it'],
    why: 'Without wind the kite can’t fly, and you only let out more string once it is already up.',
  },
  {
    task: 'turn wheat into bread',
    emoji: '🌾',
    steps: ['A farmer plants wheat seeds', 'The wheat grows tall and golden', 'The farmer harvests the wheat', 'A mill grinds the grain into flour', 'A baker mixes flour, water and yeast', 'The dough rises', 'The bread is baked in an oven'],
    why: 'Each step needs what the step before it made: no wheat, no flour; no flour, no dough; no dough, no bread!',
  },
  {
    task: 'make a cup of tea for Grandma',
    emoji: '🫖',
    steps: ['Fill the kettle with water', 'Switch the kettle on', 'Wait for the water to boil', 'Pour the hot water onto the tea bag', 'Wait for the tea to brew', 'Take out the tea bag', 'Give the cup to Grandma'],
    why: 'The water must boil before you pour it, and the tea bag comes out after the tea has brewed.',
  },
  {
    task: 'take a photo',
    emoji: '📷',
    steps: ['Pick up the camera', 'Switch it on', 'Point it at your friends', 'Press the button', 'Look at the photo on the screen', 'Show the photo to your friends'],
    why: 'The camera must be on and pointing at your friends before you press the button, or you’ll miss the picture.',
  },
  {
    task: 'buy something at the shop',
    emoji: '🛍️',
    steps: ['Walk into the shop', 'Find the thing you want', 'Join the queue at the till', 'Pay the shopkeeper', 'Get your change', 'Say thank you and leave'],
    why: 'You must choose something before you can pay for it, and you get change after you have paid.',
  },
  {
    task: 'grow an apple tree',
    emoji: '🍎',
    steps: ['Plant an apple pip', 'A tiny shoot pushes up', 'It grows into a young tree', 'Many years later, it grows blossom', 'Bees visit the flowers', 'Apples grow where the flowers were', 'The apples turn ripe and red'],
    why: 'It’s a life cycle: the tree must grow before it flowers, and apples grow from the flowers.',
  },
  {
    task: 'go swimming',
    emoji: '🏊',
    steps: ['Pack your swimming bag', 'Travel to the pool', 'Get changed into your swimsuit', 'Take a shower', 'Swim in the pool', 'Dry yourself with a towel', 'Get dressed again'],
    why: 'You pack before you go, get changed before you swim, and dry yourself before getting dressed.',
  },
];

const EXPLAIN = [
  'Why does the first step HAVE to come first? Explain it in your own words.',
  'What would go wrong if two of the steps swapped places?',
  'Programmers call a list of steps in order an algorithm. Tell a grown-up an algorithm you use every day.',
];

export const sequencing: PuzzleGenerator = (difficulty: Difficulty, rng: Rng) => {
  const sc = pick(rng, SCENARIOS);
  const n = sc.steps.length;
  const k = difficulty === 1 ? int(rng, 3, 4) : difficulty === 2 ? 5 : int(rng, 6, Math.min(7, n));
  // Keep the first and last step; choose the rest at random, keeping their order.
  const middle = shuffle(
    rng,
    Array.from({ length: n - 2 }, (_, i) => i + 1),
  )
    .slice(0, k - 2)
    .sort((a, b) => a - b);
  const items = [0, ...middle, n - 1].map((i) => sc.steps[i]);
  const prompt = pick(rng, [
    `Beep wants to ${sc.task} ${sc.emoji}, but the steps got mixed up! Put them in the right order.`,
    `How do you ${sc.task}? ${sc.emoji} Put the ${k} steps in order, from first to last.`,
    `Oh no, the instruction cards for "${sc.task}" ${sc.emoji} fell on the floor! Can you put them back in order?`,
  ]);
  return finish({
    category: 'sequencing',
    difficulty,
    title: `${sc.task.charAt(0).toUpperCase() + sc.task.slice(1)} ${sc.emoji}`,
    prompt,
    picture: sc.emoji,
    kind: 'order',
    items,
    hints: [
      'What has to happen FIRST, before anything else can? Find that card and start there.',
      `The first step is "${items[0]}". Which step can happen straight after it?`,
      ...(difficulty > 1 ? [`The very last step is "${items[items.length - 1]}". Now fill in the middle.`] : []),
    ],
    explanation: `${sc.why} The right order is: ${items.map((s, i) => `${i + 1}. ${s}`).join('  ')}.`,
    explainPrompt: maybeExplain(rng, EXPLAIN),
  });
};
