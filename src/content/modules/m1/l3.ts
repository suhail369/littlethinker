import type { Lesson } from '../../types';

/**
 * M1 L3 – THE SANDWICH CHALLENGE
 * Activity "MAKE A SANDWICH": scrambled everyday instructions put back in order.
 * Big idea: steps must be small, exact and in the right order (an algorithm).
 */
const lesson: Lesson = {
  id: 'm1-l3',
  moduleId: 'm1',
  title: 'The Sandwich Challenge',
  emoji: '🥪',
  summary: 'Beep wants a jam sandwich! Can you put the steps in the perfect order?',
  concepts: ['sequencing', 'algorithms', 'thinking'],
  steps: [
    {
      type: 'story',
      title: 'Beep is hungry!',
      mascot: 'surprised',
      picture: '🤖🍞🍓',
      paragraphs: [
        'Beep wants a jam sandwich! 🍓🍞 But remember Beep’s secret: Beep does EXACTLY what you say.',
        'You say: “Put the jam on the bread.” Beep puts the whole jam JAR on top of the bread – lid and all! 😱',
        'You say: “Spread it.” Spread what? With what? Where? Beep is very confused!',
        'Beep also needs the steps in the RIGHT ORDER. Putting the top slice on before the jam? The jam ends up on the outside. Sticky fingers! 🫠',
        'Today you are a sandwich programmer. Let’s give Beep perfect steps! 👩‍🍳',
      ],
    },
    {
      type: 'examples',
      title: 'Order matters!',
      intro: 'In real life, lots of things only work if you do them in the right order.',
      cards: [
        { emoji: '🧦', title: 'Socks, then shoes', text: 'Socks go on first. Socks on top of your shoes? Very silly!' },
        { emoji: '🍳', title: 'Crack, then cook', text: 'You crack the egg before you fry it. Frying an egg in its shell? Crunch!' },
        { emoji: '🚪', title: 'Open, then walk', text: 'Open the door BEFORE you walk through it. Otherwise… bonk! 🤕' },
        { emoji: '🛁', title: 'Fill, then get in', text: 'Fill the bath before you climb in. An empty bath is not much fun.' },
        { emoji: '🎁', title: 'Wrap, then give', text: 'Wrap the present first, then give it – or the surprise is spoiled!' },
      ],
    },
    {
      type: 'order',
      title: 'MAKE A SANDWICH!',
      intro: 'Activity time! Beep has scrambled the instructions. Drag them into the right order so Beep can do each job.',
      tasks: [
        {
          id: 'm1-l3-o1',
          title: 'Make a jam sandwich',
          emoji: '🥪',
          steps: [
            'Take two slices of bread out of the bag 🍞',
            'Put both slices on a plate',
            'Now the bread is ready: open the jam jar 🍓',
            'Scoop some jam out of the jar with a knife',
            'Spread the jam all over ONE slice of bread',
            'Put the other slice on top, with the jam in the middle',
            'Cut the sandwich in half and enjoy! 😋',
          ],
          hint: 'What do you need first – the bread or the jam? The jam needs somewhere to go!',
          explanation:
            'Bread first, so the jam has somewhere to go. You must open the jar before you can scoop, scoop before you spread, and spread before the top slice goes on. Each step needs the step before it!',
        },
        {
          id: 'm1-l3-o2',
          title: 'Make a bowl of cereal',
          emoji: '🥣',
          steps: [
            'Take a clean bowl out of the cupboard',
            'Pour the cereal into the bowl',
            'Pour milk over the cereal 🥛',
            'Put the milk back in the fridge',
            'Eat your breakfast with a spoon',
          ],
          hint: 'The milk goes OVER the cereal, so which one must be in the bowl first?',
          explanation:
            'Bowl, cereal, milk over the cereal, milk back in the fridge so it stays cold, then eat. If the milk went first, it would splash everywhere when the cereal landed!',
        },
        {
          id: 'm1-l3-o3',
          title: 'Brush your teeth',
          emoji: '🪥',
          steps: [
            'Pick up your toothbrush',
            'Squeeze a pea-sized blob of toothpaste onto the brush',
            'Brush every tooth – top, bottom, front and back – for two minutes',
            'Spit the foamy toothpaste into the sink',
            'Rinse your toothbrush and put it back in its cup',
          ],
          hint: 'Imagine doing it right now. What do you hold first? When does the foam appear?',
          explanation:
            'You need the brush in your hand before you add toothpaste, and toothpaste before brushing. Spitting comes after brushing, and the brush is rinsed and put away last.',
        },
        {
          id: 'm1-l3-o4',
          title: 'Plant a seed',
          emoji: '🌱',
          steps: [
            'Fill a small pot with soil',
            'Poke a little hole in the soil with your finger',
            'Drop one seed into the hole',
            'Cover the seed with a little soil',
            'Water the soil gently 💧',
            'Put the pot somewhere sunny and wait for a green shoot ☀️',
          ],
          distractors: ['Dig the seed up every hour to check on it', 'Paint the seed blue 🎨'],
          hint: 'Two steps don’t help the seed grow at all – leave them out! Then remember: the hole must be there before the seed goes in.',
          explanation:
            'Soil, hole, seed, cover, water, sunshine. Digging the seed up every hour would stop it growing, and painting it doesn’t help. Good instructions only include steps that help solve the problem.',
        },
      ],
    },
    {
      type: 'story',
      title: 'Silly steps and too-big steps',
      mascot: 'thinking',
      picture: '🎨🌱❌',
      paragraphs: [
        'Did you spot the silly steps in the seed task? A step that doesn’t help solve the problem should be left OUT.',
        'Watch out for steps that are too BIG, too. “Make the sandwich” is not one step – it is the whole job! A robot needs it broken into small steps. 🥪',
        'Good steps are small, clear and in the right order. That is exactly how programmers write instructions for computers.',
        'Programmers have a special name for a list of steps, in order, that solves a problem. It is called an ALGORITHM. A sandwich recipe is an algorithm! 📜',
      ],
    },
    {
      type: 'order',
      title: 'Sandwich master challenge',
      intro: 'These ones are trickier – some have silly steps hiding inside. Leave those out!',
      tasks: [
        {
          id: 'm1-l3-o5',
          title: 'Make a cheese and tomato sandwich',
          emoji: '🧀',
          steps: [
            'Put two slices of bread on a plate',
            'Spread butter thinly on both slices',
            'Lay slices of cheese on one buttered slice 🧀',
            'Add tomato slices on top of the cheese 🍅',
            'Put the other slice on top, butter side down',
            'Press down gently and cut it into triangles 🔺',
          ],
          distractors: ['Spread the butter on the table', 'Put the whole block of cheese on the bread'],
          hint: 'Read every word carefully – some steps would make a terrible sandwich! Then build it from the bottom up.',
          explanation:
            'Bread, butter, cheese, tomato on top of the cheese, top slice, cut. Butter on the table and a whole cheese block are the kind of fuzzy, silly steps a robot would really do!',
        },
        {
          id: 'm1-l3-o6',
          title: 'Make hot chocolate (with a grown-up)',
          emoji: '☕',
          steps: [
            'Ask a grown-up to warm a cup of milk',
            'Pour the warm milk into your favourite mug',
            'Stir in two spoons of chocolate powder 🥄',
            'Wait for it to cool down a little',
            'Sip it slowly – yum!',
          ],
          distractors: ['Put the mug in the freezer', 'Stir it with a pencil'],
          hint: 'The milk needs to be warm and in the mug before the chocolate can be stirred in.',
          explanation:
            'Warm milk, into the mug, stir in chocolate, let it cool so you don’t burn your tongue, then sip. The freezer and the pencil don’t help make hot chocolate!',
        },
        {
          id: 'm1-l3-o7',
          title: 'Wrap a present',
          emoji: '🎁',
          steps: [
            'Cut a piece of wrapping paper big enough for the box ✂️',
            'Put the box in the middle of the paper',
            'Fold the paper up and over the box',
            'Stick the paper down with tape',
            'Tie a ribbon around it 🎀',
          ],
          distractors: ['Unwrap it again to peek inside 👀'],
          hint: 'You can’t fold the paper until the box is sitting on it.',
          explanation:
            'Cut, place, fold, tape, ribbon. The ribbon goes on last so it holds everything neatly. Peeking inside would spoil the surprise – leave that one out!',
        },
      ],
    },
    {
      type: 'quiz',
      title: 'Sandwich thinking',
      intro: 'Show Beep what a great sandwich programmer you are!',
      questions: [
        {
          id: 'm1-l3-q1',
          kind: 'choice',
          prompt: 'You told Beep “Put jam on the bread”, and Beep put the whole jar on the bread! What went wrong?',
          picture: '🍞🫙',
          options: ['Beep was being naughty', 'The instruction was not exact enough', 'Jam is too sticky for robots'],
          answer: 1,
          hint: 'Did the instruction say HOW to get the jam out of the jar?',
          reteach:
            'If you tell a friend “Put water in the bath” but don’t say “turn on the tap”, they might bring a single cup of water! Instructions must say exactly what to do.',
          explanation:
            'Beep did exactly what it was told. The instruction didn’t say to open the jar and spread the jam with a knife. Clear, exact steps fix it.',
          concept: 'algorithms',
          difficulty: 1,
          easier: {
            id: 'm1-l3-q1e',
            kind: 'choice',
            prompt: 'Which instruction is clearer for Beep?',
            options: ['Do the jam', 'Scoop jam out of the jar with a knife'],
            answer: 1,
            hint: 'Which one says exactly what to do and what to use?',
            explanation: 'It says exactly what to do (scoop) and what to use (a knife).',
            concept: 'algorithms',
            difficulty: 1,
          },
        },
        {
          id: 'm1-l3-q2',
          kind: 'choice',
          prompt: 'Which step comes FIRST when making a jam sandwich?',
          options: ['Put the top slice on', 'Cut it in half', 'Take the bread out of the bag'],
          answer: 2,
          hint: 'What do you need before you can do anything else?',
          reteach: 'To build a snowman you roll the big bottom ball first – everything else sits on top of it. The bread is the bottom of your sandwich!',
          explanation: 'Everything else in the sandwich goes onto the bread, so getting the bread out comes first.',
          concept: 'sequencing',
          difficulty: 1,
          easier: {
            id: 'm1-l3-q2e',
            kind: 'choice',
            prompt: 'Getting dressed: which goes on first?',
            picture: '🧦👟',
            options: ['Socks', 'Shoes'],
            answer: 0,
            hint: 'Which one goes inside the other?',
            explanation: 'Socks first, then shoes go over them. Order matters!',
            concept: 'sequencing',
            difficulty: 1,
          },
        },
        {
          id: 'm1-l3-q3',
          kind: 'choice',
          prompt: 'What would happen if Beep did “Put the other slice on top” BEFORE “Spread the jam”?',
          options: [
            'Nothing – it would be just the same',
            'The jam would end up on the outside of the sandwich',
            'The bread would turn into toast',
          ],
          answer: 1,
          hint: 'Imagine the bread is already closed. Where can Beep spread the jam now?',
          reteach:
            'If you put the lid on your lunch box and THEN try to put the apple in, the apple ends up on top of the lid! The order of the steps changes what happens.',
          explanation: 'With the sandwich already closed, the only place left for the jam is on top. Same steps, wrong order = wrong result!',
          concept: 'sequencing',
          difficulty: 2,
          challenge: {
            id: 'm1-l3-q3c',
            kind: 'choice',
            prompt: 'Which TWO steps of a jam sandwich could you swap without causing a problem?',
            options: [
              '“Open the jam jar” and “Take the bread out of the bag”',
              '“Spread the jam” and “Scoop the jam”',
              '“Put the top slice on” and “Spread the jam”',
            ],
            answer: 0,
            hint: 'Look for two steps where neither one needs the other to happen first.',
            explanation:
              'Opening the jar and getting the bread out don’t depend on each other, so either can go first. But you must scoop before you spread, and spread before the lid goes on!',
            concept: 'sequencing',
            difficulty: 3,
          },
        },
        {
          id: 'm1-l3-q4',
          kind: 'number',
          prompt:
            'Beep’s cereal steps are: 1. Get a bowl. 2. Pour cereal. 3. Pour milk. 4. Eat. Beep adds “Get a spoon” before eating. How many steps are there now?',
          picture: '🥣🥄',
          answer: 5,
          hint: 'There were 4 steps. One new step is added.',
          reteach: 'If a train has 4 carriages and you join one more on, the train now has 4 + 1 carriages.',
          explanation: '4 steps + 1 new step = 5 steps. Adding a missing step makes the instructions complete.',
          concept: 'algorithms',
          difficulty: 1,
        },
        {
          id: 'm1-l3-q5',
          kind: 'choice',
          prompt: 'Which of these is a step that is TOO BIG for a robot?',
          options: ['Open the fridge door', 'Make dinner', 'Pick up a spoon'],
          answer: 1,
          hint: 'Which one is really a whole job made of lots of little steps?',
          reteach:
            '“Clean the car” is a big job: it’s really fill a bucket, add soap, wet the car, scrub, rinse and dry. A big step hides lots of little ones.',
          explanation: '“Make dinner” is a whole job with lots of little steps inside it. Robots need it broken into small steps.',
          concept: 'algorithms',
          difficulty: 2,
        },
        {
          id: 'm1-l3-q6',
          kind: 'choice',
          prompt: 'What do programmers call a list of steps, in order, that solves a problem?',
          options: ['An alligator', 'An algorithm', 'An accident'],
          answer: 1,
          hint: 'It starts with “al” and it’s a lot like a recipe.',
          reteach: 'A recipe for pancakes is a list of steps in order that makes pancakes. Programmers call lists like that algorithms.',
          explanation: 'An ALGORITHM is a list of steps, in order, that solves a problem. Your sandwich instructions are an algorithm!',
          concept: 'algorithms',
          difficulty: 1,
        },
      ],
    },
  ],
  teachBack: {
    prompt: 'Your friend wants to teach a robot to make a sandwich. What advice would you give them?',
    keyIdeas: [
      {
        label: 'Use small, clear, exact steps',
        words: ['small', 'clear', 'exact', 'exactly', 'tiny', 'simple', 'precise', 'little steps', 'not fuzzy'],
      },
      {
        label: 'Put the steps in the right order',
        words: ['order', 'first', 'then', 'next', 'after', 'before', 'sequence', 'step by step', 'one at a time'],
      },
      {
        label: 'The robot does exactly what you say',
        words: ['exactly what', 'what you say', 'what you tell', 'cannot think', "can't think", 'only does', 'follow', 'literally', 'jar'],
      },
      {
        label: 'Leave out silly steps that don’t help',
        words: ['leave out', 'silly', "don't need", "doesn't help", 'not needed', 'extra', 'useless', 'take out'],
      },
    ],
    minIdeas: 2,
    cards: [
      'A robot does exactly what you tell it.',
      'So break the job into small, clear steps.',
      'Put the steps in the right order: bread first, then jam, then the top slice.',
      'Leave out any steps that don’t help make the sandwich.',
    ],
    distractorCards: ['Just say “make a sandwich” – the robot will work it out.', 'The order of the steps doesn’t matter.'],
    guided: [
      {
        id: 'm1-l3-tb1',
        kind: 'choice',
        prompt: 'Is “make a sandwich” a good instruction for a robot?',
        options: ['No – it needs to be broken into small steps', 'Yes – robots know about sandwiches'],
        answer: 0,
        hint: 'Remember the whole jam jar on the bread!',
        explanation: 'It is too big and fuzzy. Small, exact steps work much better.',
      },
      {
        id: 'm1-l3-tb2',
        kind: 'choice',
        prompt: 'Does the order of the steps matter?',
        options: ['No, any order is fine', 'Yes – jam before the top slice, or it ends up outside'],
        answer: 1,
        hint: 'What happens if the top slice goes on first?',
        explanation: 'The order matters a lot. Some steps need other steps to happen first.',
      },
      {
        id: 'm1-l3-tb3',
        kind: 'choice',
        prompt: 'What should you do with a step like “Paint the seed blue”?',
        options: ['Leave it out – it doesn’t help', 'Do it twice to be sure'],
        answer: 0,
        hint: 'Does it help solve the problem?',
        explanation: 'Steps that don’t help solve the problem should be left out.',
      },
    ],
    example:
      'A robot does exactly what you tell it, so you have to use small, clear steps. Put them in the right order: first get the bread, then spread the jam, then put the top slice on. And leave out silly steps that don’t help.',
  },
  guide: {
    objective:
      'By the end, your child can put the steps of an everyday task in the correct order, explain why the order matters, spot steps that are too big or don’t belong, and knows that a list of ordered steps is called an algorithm.',
    minutes: 35,
    materials: [
      'Bread, a jar of jam (or any spread), a butter knife and a plate – for the famous sandwich demonstration',
      'Paper, scissors and a pen to make step cards',
      'Optional: a tray or tea towel to catch the mess!',
    ],
    parentNotes: [
      {
        term: 'Sequence / sequencing',
        meaning:
          'Putting steps in an order where each one happens after the other. Computers always run instructions in sequence, top to bottom, so order is everything.',
      },
      {
        term: 'Algorithm',
        meaning:
          'A list of steps, in the right order, that solves a problem. A recipe is the perfect everyday example. Every computer program is built from algorithms.',
      },
      {
        term: 'Instruction / step',
        meaning: 'One small, exact action in an algorithm, like “open the jar”. One line of code is usually one instruction.',
      },
      {
        term: 'Distractor (in the activity)',
        meaning:
          'A wrong or useless step mixed in on purpose. Your child must leave it out. This trains them to check that every step really helps.',
      },
      {
        term: 'Literal',
        meaning:
          'Doing exactly what the words say, without guessing what was meant. Computers are completely literal, which is why programmers must be so precise.',
      },
    ],
    script: [
      'Today we have a very tasty challenge: the Sandwich Challenge! I am going to be a robot who wants a jam sandwich.',
      'Remember – a robot does EXACTLY what you say. It cannot guess. So you will need to give me very clear instructions. (Sit in front of the bread, jam, knife and plate.)',
      'Go on, tell me what to do! (Follow every instruction literally. “Put jam on the bread” – put the closed jar on the loaf. “Open the jar” – try to open the bread bag. Be dramatic and funny!)',
      'Hmm, that went a bit wrong, didn’t it? What could you say to make it clearer? (Let them refine their instructions until the sandwich is made. Celebrate when it works!)',
      'Two things made it work: your steps were SMALL and CLEAR, and they were in the RIGHT ORDER. If you put the top slice on before the jam, where would the jam go?',
      'A list of small steps in the right order that solves a problem has a special name: an ALGORITHM. You just wrote an algorithm for a sandwich!',
      'On the screen, Beep has scrambled some instructions. Your job is to drag them back into the right order. Imagine doing each step with your hands as you go.',
      'Watch out: in some tasks there are SILLY steps that don’t belong, like “Paint the seed blue”. A good programmer leaves those out.',
      'When we finish, you can eat the sandwich – and then teach me how to give a robot perfect sandwich instructions!',
    ],
    demonstrate: [
      'Do the live sandwich demonstration first. Follow their instructions literally – the funnier the mistakes, the better they remember.',
      'Write their final working instructions on paper as a numbered list and point to it: “This is an algorithm.”',
      'Cut the list into strips, shuffle them, and ask them to put them back in order – this is exactly what the screen activity does.',
      'On screen, show how to drag a step into place and how to check the answer.',
      'In the seed task, point out a distractor and ask: “Does this step help the seed grow?” Show how to leave it out.',
    ],
    questions: [
      {
        level: 'basic',
        q: 'What is an algorithm?',
        answer: 'A list of steps, in the right order, that solves a problem – like a recipe.',
      },
      {
        level: 'basic',
        q: 'In a jam sandwich, what comes first: spreading the jam or putting on the top slice?',
        answer: 'Spreading the jam. If the top slice went on first, the jam would end up on the outside.',
      },
      {
        level: 'thinking',
        q: 'Why did the robot put the whole jar on the bread?',
        answer: 'Because the instruction was not exact. It didn’t say to open the jar, scoop with a knife and spread. A robot only does exactly what it is told.',
      },
      {
        level: 'thinking',
        q: 'Can you think of two steps in the sandwich that could swap places without a problem?',
        answer:
          'Yes, for example getting the bread out and opening the jam jar – neither depends on the other. But scooping must come before spreading.',
      },
      {
        level: 'application',
        q: 'Tell me the algorithm for putting on your coat and going outside.',
        answer:
          'For example: take the coat off the hook, put one arm in, put the other arm in, zip it up, open the door, step outside, close the door. Any sensible ordered list works.',
      },
      {
        level: 'challenge',
        q: 'Write an algorithm for something you do every day, then mix in one silly step. Can I find it?',
        answer: 'Any ordered list with one clearly useless step (e.g. “hop on one leg”). Find the silly step and explain why it doesn’t help.',
      },
    ],
    mistakes: [
      {
        mistake: 'Leaving out “obvious” steps such as opening the jar or taking the bread out of the bag.',
        why: 'Adults and children do these automatically without noticing, so they forget a robot needs them.',
        fix: 'Act as a literal robot: freeze when a step is missing. Ask “What do I need to do before that?”',
      },
      {
        mistake: 'Keeping the distractor steps in the answer.',
        why: 'Children assume every card given to them must be used.',
        fix: 'Before ordering, read each card and ask “Does this help solve the problem?” Put the “no” cards to one side first.',
      },
      {
        mistake: 'Getting frustrated when two steps seem like they could go either way.',
        why: 'Some real tasks have steps that don’t depend on each other.',
        fix: 'Praise the observation! Explain that some steps can swap, but in this activity the words give clues (like “Now the bread is ready…”). Read the clues together.',
      },
      {
        mistake: 'Writing one giant step like “make the sandwich”.',
        why: 'It feels like a complete instruction to a person.',
        fix: 'Ask “Could Beep do that with no more information?” If not, break it into smaller steps together.',
      },
    ],
    offline: [
      'The Real Sandwich Challenge: your child gives instructions while you (the robot) make a sandwich, following them literally. Then swap – you give instructions and they are the robot.',
      'Step Strips: write the steps of a routine (brushing teeth, packing a school bag) on paper strips, shuffle them, and race to put them back in order. Add one silly strip for extra fun.',
      'Recipe Detectives: look at a real recipe from a cookbook together and count the steps. Ask: which steps MUST be in this order, and which could swap?',
    ],
    exercises: [
      'Complete the four “MAKE A SANDWICH!” tasks and the three “Sandwich master challenge” tasks.',
      'For the jam sandwich, ask them to explain out loud why each step must come before the next one.',
      'Finish with the “Sandwich thinking” quiz.',
    ],
    homework: [
      'Write the algorithm for making your favourite snack (5–8 steps). Ask someone at home to follow it EXACTLY and see if it works.',
      'Find a set of instructions at home (a game box, a recipe, a toy manual). Count the steps and find one step that must come before another.',
    ],
    checklist: [
      'Can put 5–7 everyday steps in the correct order without help.',
      'Can explain why one particular step must come before another.',
      'Leaves out steps that don’t help solve the problem.',
      'Can spot a step that is too big and break it into smaller steps.',
      'Knows that a list of ordered steps that solves a problem is called an algorithm.',
    ],
    ifStuck:
      'Try a LEGO or building-block tower instead. Build a 4-block tower in four colours and ask them to tell you how to build it exactly the same, block by block. If they say “put the blue one on”, put it next to the tower, not on top. They will quickly see that each step needs to say exactly what to do, and that the bottom block has to come first.',
    extension:
      'Ask them to write the “perfect” sandwich algorithm using as few steps as possible that a literal robot could still follow, then test it on a family member. Then challenge: write one for a sandwich with three fillings, and find which steps could happen in a different order without changing the result.',
  },
};

export default lesson;
