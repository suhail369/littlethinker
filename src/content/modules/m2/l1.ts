import type { Lesson } from '../../types';

/**
 * MODULE 2 · LESSON 1 – ALGORITHMS ARE RECIPES
 * An algorithm is like a recipe: it tells us exactly what to do and in what order.
 */
const lesson: Lesson = {
  id: 'm2-l1',
  moduleId: 'm2',
  title: 'Algorithms Are Recipes',
  emoji: '🧁',
  summary: 'An algorithm is like a recipe: it tells us exactly what to do and in what order.',
  concepts: ['algorithms', 'sequencing', 'decomposition'],
  steps: [
    {
      type: 'story',
      title: 'Beep wants pancakes!',
      mascot: 'wave',
      picture: '🤖🥞',
      paragraphs: [
        'Beep is hungry. Beep wants to make pancakes! 🥞',
        'But Beep has never cooked before. So Beep opens a recipe book. The recipe says exactly what to do, one step at a time.',
        'A recipe is a list of steps in the right order. Programmers have a special word for a list like this: an ALGORITHM.',
        'An algorithm is like a recipe: it tells us exactly what to do and in what order. Today you will write your own!',
      ],
    },
    {
      type: 'examples',
      title: 'Algorithms are everywhere!',
      intro: 'You follow algorithms every day – even before breakfast!',
      cards: [
        {
          emoji: '🪥',
          title: 'Brushing your teeth',
          text: 'Wet the brush, add toothpaste, brush every tooth, rinse. Same steps, same order, every day.',
        },
        {
          emoji: '🧱',
          title: 'Building-block instructions',
          text: 'The booklet shows step 1, step 2, step 3… Skip a page and your spaceship falls apart!',
        },
        {
          emoji: '🧼',
          title: 'Washing your hands',
          text: 'Water, soap, scrub, rinse, dry. Drying first and soaping after doesn’t work!',
        },
        {
          emoji: '🧦',
          title: 'Getting dressed',
          text: 'Socks go on BEFORE shoes. Try it the other way round – it looks very silly!',
        },
        {
          emoji: '🚦',
          title: 'Crossing the road',
          text: 'Stop at the edge, look both ways, listen, and cross only when it is safe.',
        },
        {
          emoji: '🎮',
          title: 'Video games',
          text: 'When you press “jump”, the game follows an algorithm: crouch, push up, fly, fall, land.',
        },
      ],
    },
    {
      type: 'story',
      title: 'The 4 secrets of a good algorithm',
      mascot: 'thinking',
      picture: '📜✅',
      paragraphs: [
        '1️⃣ Every step is CLEAR. “Add one cup of milk” is clear. “Add some stuff” is not!',
        '2️⃣ The steps are in the RIGHT ORDER. You crack the egg before you mix it – not after the pancake is cooked!',
        '3️⃣ NOTHING is missing. If the recipe forgets “heat the pan”, the pancake stays raw and gloopy. 🥶',
        '4️⃣ It has a START and an END. When the last step is done, the job is finished. 🏁',
      ],
    },
    {
      type: 'order',
      title: 'Create a recipe',
      intro: 'Drag the steps into the right order. Some cards are silly – leave those out!',
      tasks: [
        {
          id: 'm2-l1-o1',
          title: 'Wash your hands',
          emoji: '🧼',
          steps: [
            'Wet your hands under the tap',
            'Rub soap all over your hands',
            'Rinse the soap off with water',
            'Dry your hands on a towel',
          ],
          hint: 'What do your hands need FIRST so that the soap can make bubbles?',
          explanation:
            'Water first so the soap can bubble, then scrub, then rinse the soap away, and dry LAST. Drying first would be pointless!',
        },
        {
          id: 'm2-l1-o2',
          title: 'Beep’s cheese and tomato sandwich',
          emoji: '🥪',
          steps: [
            'Wash your hands',
            'Put two slices of bread on a plate',
            'Spread butter on one slice',
            'Put a slice of cheese on the butter',
            'Put slices of tomato on top of the cheese',
            'Put the second slice of bread on top',
            'Cut the sandwich in half',
          ],
          distractors: ['Put the sandwich in the washing machine'],
          hint: 'Clean hands first. Then build the sandwich from the bottom up, like a tower.',
          explanation:
            'Clean hands, then the bottom slice, butter, cheese, tomato – and the top slice goes on LAST, like a lid. You can only cut it once it is built!',
        },
        {
          id: 'm2-l1-o3',
          title: 'Plant a sunflower seed',
          emoji: '🌻',
          steps: [
            'Fill a pot with soil',
            'Poke a small hole in the soil with your finger',
            'Drop the seed into the hole',
            'Cover the seed with soil',
            'Water the soil gently',
          ],
          distractors: ['Eat the seed'],
          hint: 'You can’t make a hole until there is soil, and you can’t cover the seed until it is in the hole.',
          explanation:
            'Each step needs the one before it: soil, then a hole in the soil, then the seed in the hole, then soil on top, then water. That chain is what makes the order exact.',
        },
        {
          id: 'm2-l1-o4',
          title: 'Pancakes!',
          emoji: '🥞',
          steps: [
            'Crack 2 eggs into a bowl',
            'Add flour and milk to the eggs',
            'Whisk everything into a smooth batter',
            'With a grown-up, pour some batter into a hot pan',
            'Flip the pancake when the bottom is golden',
            'Slide the pancake onto a plate',
            'Add your favourite topping',
          ],
          distractors: ['Put the frying pan in the freezer', 'Throw the eggs at the ceiling'],
          hint: 'Look for words that point back to an earlier step, like “to the eggs” or “the batter”.',
          explanation:
            'You need eggs before you can add things “to the eggs”, batter before you can pour it, and a cooked pancake on a plate before the topping. Every step uses something an earlier step made.',
        },
      ],
    },
    {
      type: 'story',
      title: 'Big jobs, small steps',
      mascot: 'thinking',
      picture: '🐘 ➡️ 🐜🐜🐜',
      paragraphs: [
        '“Make breakfast” is a BIG job. Too big for Beep! Beep doesn’t know where to start. 😵',
        'So we break it into smaller jobs: make toast, pour juice, lay the table.',
        'Then we break each small job into tiny steps: “Put the bread in the toaster. Push the lever down. Wait for it to pop. Take out the toast.”',
        'Breaking a big job into small pieces is a programmer superpower. Every algorithm is built from tiny, clear steps like these!',
      ],
    },
    {
      type: 'spot',
      title: 'Oops! One step is wrong',
      intro: 'Beep followed each algorithm exactly. Something went wrong! Tap the wrong step, then pick the fix.',
      tasks: [
        {
          id: 'm2-l1-s1',
          title: 'Sticky teeth',
          intro: 'Beep brushed for two minutes, but now its hair is full of toothpaste! 😬',
          lines: [
            'Pick up your toothbrush',
            'Squeeze toothpaste onto your hairbrush',
            'Brush all your teeth for two minutes',
            'Spit and rinse your mouth',
            'Put your toothbrush away',
          ],
          mode: 'wrong-line',
          answer: 1,
          fixOptions: [
            'Squeeze toothpaste onto your toothbrush',
            'Squeeze toothpaste into your shoe',
            'Skip the toothpaste',
          ],
          fixAnswer: 0,
          hint: 'Read each step slowly. Which brush is the toothpaste going on?',
          explanation:
            'One word was wrong: hairbrush instead of toothbrush. Beep follows every word exactly, so one wrong word gives a very wrong result!',
        },
        {
          id: 'm2-l1-s2',
          title: 'The heavy sandwich',
          intro: 'Beep made a jam sandwich… and there is a whole glass jar sitting on top of it! 🫙',
          lines: [
            'Take two slices of bread',
            'Spread jam on one slice',
            'Put the jam jar on top of the bread',
            'Cut the sandwich in half',
          ],
          mode: 'wrong-line',
          answer: 2,
          fixOptions: ['Put the second slice of bread on top', 'Put the jam jar in the toaster', 'Spread more jam on the jar'],
          fixAnswer: 0,
          hint: 'What should go on top of a sandwich – bread or a jar?',
          explanation:
            'The lid of a sandwich is the second slice of bread. Beep doesn’t know that – it just does what the step says!',
        },
        {
          id: 'm2-l1-s3',
          title: 'Gloopy pancakes',
          intro: 'Beep’s pancake batter just sat in the pan and stayed runny and raw. 🥶',
          lines: [
            'Crack the eggs into a bowl',
            'Add flour and milk',
            'Whisk it all into a batter',
            'Pour the batter into a cold, switched-off pan',
            'Flip the pancake when it is golden',
            'Serve it on a plate',
          ],
          mode: 'wrong-line',
          answer: 3,
          fixOptions: [
            'With a grown-up, pour the batter into a hot pan',
            'Pour the batter onto the floor',
            'Put the batter back in the fridge',
          ],
          fixAnswer: 0,
          hint: 'Which step would stop the pancake from ever cooking?',
          explanation: 'A cold pan never cooks anything. The pan must be hot – so that step needed fixing.',
        },
        {
          id: 'm2-l1-s4',
          title: 'The fuzzy step',
          intro: 'Beep wanted to water the plants, but it just stood still holding the watering can. 🤖❓',
          lines: [
            'Fill the watering can with water',
            'Walk to the plants',
            'Do the plant thing',
            'Put the watering can away',
          ],
          mode: 'wrong-line',
          answer: 2,
          fixOptions: ['Pour a little water on each plant', 'Do the plant thing again', 'Do something nice'],
          fixAnswer: 0,
          hint: 'Which step is too FUZZY? Beep can’t guess what you mean.',
          explanation:
            '“Do the plant thing” is not clear. A good algorithm says exactly what to do: “Pour a little water on each plant.”',
        },
      ],
    },
    {
      type: 'quiz',
      title: 'Algorithm check',
      intro: 'Show Beep what you know about algorithms!',
      questions: [
        {
          id: 'm2-l1-q1',
          kind: 'choice',
          prompt: 'What is an algorithm?',
          options: [
            'A kind of robot',
            'A list of exact steps, in the right order, to do a job',
            'A very hard sum',
            'A type of sandwich',
          ],
          answer: 1,
          hint: 'Think of a recipe. What is a recipe made of?',
          reteach:
            'Instructions for folding a paper aeroplane say: fold here, then here, then here. That list of steps in order is an algorithm!',
          explanation: 'An algorithm is a list of clear steps in the right order that does a job – just like a recipe.',
          concept: 'algorithms',
          difficulty: 1,
          easier: {
            id: 'm2-l1-q1e',
            kind: 'choice',
            prompt: 'Which one is MOST like an algorithm?',
            picture: '📜 or 🍪',
            options: ['A recipe for cookies', 'A cookie'],
            answer: 0,
            hint: 'Which one is a list of steps?',
            explanation: 'A recipe is a list of steps in order – that is an algorithm. The cookie is what you get at the end!',
            concept: 'algorithms',
            difficulty: 1,
          },
          challenge: {
            id: 'm2-l1-q1c',
            kind: 'choice',
            prompt: 'Which of these is NOT an algorithm?',
            options: [
              'Instructions for building a toy car',
              'The steps for tying your shoelaces',
              'A photo of a cat',
              'Directions from school to the park',
            ],
            answer: 2,
            hint: 'Three of them tell you what to do, step by step. Which one doesn’t tell you to DO anything?',
            explanation:
              'A photo of a cat has no steps. The others are all lists of instructions in order, so they are algorithms.',
            concept: 'algorithms',
            difficulty: 2,
          },
        },
        {
          id: 'm2-l1-q2',
          kind: 'choice',
          prompt: 'Beep’s cake recipe says: “1. Bake in the oven for 30 minutes. 2. Mix the flour, eggs and sugar in the tin.” What happens?',
          picture: '🎂❓',
          options: [
            'A perfect cake',
            'Beep bakes an empty tin, then ends up with raw cake mix',
            'The cake bakes itself twice',
          ],
          answer: 1,
          hint: 'Beep does step 1 first. What is in the tin during step 1?',
          reteach:
            'If you put on your shoes and THEN your socks, the socks end up on the outside! Same steps, wrong order, silly result.',
          explanation:
            'Beep follows the steps in the order they are written. Baking comes first, so the tin is empty – and the mix never gets cooked. Order matters!',
          concept: 'sequencing',
          difficulty: 2,
        },
        {
          id: 'm2-l1-q3',
          kind: 'number',
          prompt:
            'The recipe has 4 steps: 1. Crack the eggs. 2. Add milk. 3. Whisk. 4. Cook. Beep has just finished step 2. How many steps are LEFT?',
          picture: '✅✅⬜⬜',
          answer: 2,
          hint: 'Point at each step that is NOT done yet and count them.',
          reteach:
            'If a staircase has 4 steps and you are standing on step 2, you still have 2 more steps to climb to reach the top.',
          explanation: 'Steps 3 (whisk) and 4 (cook) are still to do. That is 2 steps left.',
          concept: 'sequencing',
          difficulty: 1,
        },
        {
          id: 'm2-l1-q4',
          kind: 'choice',
          prompt: 'Which step is CLEAR enough for Beep to follow?',
          options: ['Add some stuff', 'Add 2 spoons of sugar', 'Make it nice', 'Do the next bit'],
          answer: 1,
          hint: 'Which one says exactly WHAT and HOW MUCH?',
          reteach:
            'If a coach says “run a bit”, you don’t know how far. If the coach says “run 2 laps of the field”, you know exactly what to do.',
          explanation: '“Add 2 spoons of sugar” says exactly what to add and how much. The others make Beep guess.',
          concept: 'algorithms',
          difficulty: 1,
          easier: {
            id: 'm2-l1-q4e',
            kind: 'choice',
            prompt: 'Which instruction tells Beep exactly where the cup goes?',
            picture: '🥤',
            options: ['Put it somewhere', 'Put the cup on the table'],
            answer: 1,
            hint: 'Which one names a real place?',
            explanation: '“On the table” is exact. “Somewhere” could be anywhere – Beep can’t guess!',
            concept: 'algorithms',
            difficulty: 1,
          },
        },
        {
          id: 'm2-l1-q5',
          kind: 'choice',
          prompt: '“Tidy your bedroom” is a BIG job. What is the best first move for a programmer?',
          picture: '🧸👕📚🛏️',
          options: [
            'Give up because it is too big',
            'Break it into smaller jobs: pick up toys, make the bed, put clothes away',
            'Try to do everything at the same time',
            'Wait for the room to tidy itself',
          ],
          answer: 1,
          hint: 'How did we turn “make breakfast” into something Beep could do?',
          reteach:
            'You can’t eat a whole pizza in one bite – you cut it into slices and eat one slice at a time. Big jobs work the same way.',
          explanation:
            'Programmers break big jobs into small jobs, then break those into tiny steps. Small steps are easy to write and easy to check.',
          concept: 'decomposition',
          difficulty: 1,
        },
        {
          id: 'm2-l1-q6',
          kind: 'choice',
          prompt: 'A good algorithm must FINISH. Which instruction would never finish?',
          options: ['Stir the soup 10 times', 'Stir the soup until it is mixed', 'Keep stirring the soup forever'],
          answer: 2,
          hint: 'Which one has no ending?',
          reteach:
            'A song that loops forever never lets you go to bed! A good playlist has a last song, so you know when it is over.',
          explanation:
            '“Forever” never ends, so the soup is never served! The other two know when to stop: after 10 stirs, or when it is mixed.',
          concept: 'algorithms',
          difficulty: 2,
        },
      ],
    },
  ],
  teachBack: {
    prompt: 'Your friend has never heard the word “algorithm”. Can you explain what an algorithm is?',
    keyIdeas: [
      {
        label: 'An algorithm is like a recipe – a list of steps',
        words: ['recipe', 'instructions', 'list of steps', 'set of steps', 'steps', 'directions', 'how to', 'plan'],
      },
      {
        label: 'The steps go in the right order',
        words: ['order', 'first', 'then', 'next', 'after', 'sequence', 'one by one', 'one at a time', 'step by step'],
      },
      {
        label: 'Each step must be clear and exact',
        words: ['exact', 'clear', 'precise', 'simple', 'specific', 'detail', 'small step', 'tiny', 'not fuzzy'],
      },
      {
        label: 'Nothing is missing and it finishes',
        words: ['missing', 'forget', 'every step', 'all the steps', 'end', 'finish', 'done', 'complete', 'stop'],
      },
    ],
    minIdeas: 2,
    cards: [
      'An algorithm is a list of steps for doing a job.',
      'It is like a recipe.',
      'Each step must be clear and exact.',
      'The steps must go in the right order.',
      'When the last step is done, the job is finished.',
    ],
    distractorCards: ['An algorithm is a kind of robot.', 'You can do the steps in any order you like.'],
    guided: [
      {
        id: 'm2-l1-tb1',
        kind: 'choice',
        prompt: 'An algorithm is most like…',
        options: ['A recipe', 'A football', 'A rainbow'],
        answer: 0,
        hint: 'Think about Beep’s pancakes.',
        explanation: 'A recipe is a list of steps in order – exactly what an algorithm is.',
      },
      {
        id: 'm2-l1-tb2',
        kind: 'choice',
        prompt: 'Does the order of the steps matter?',
        options: ['No, any order works', 'Yes – the wrong order gives the wrong result'],
        answer: 1,
        hint: 'Remember the cake that was baked before it was mixed!',
        explanation: 'The order matters. Mix first, then bake – otherwise you get an empty tin and raw mix.',
      },
      {
        id: 'm2-l1-tb3',
        kind: 'choice',
        prompt: 'What should you do with a BIG job like “make breakfast”?',
        options: ['Break it into small, clear steps', 'Give it to Beep as one big instruction'],
        answer: 0,
        hint: 'Beep only understands tiny steps.',
        explanation: 'Big jobs get broken into small jobs, and small jobs into tiny steps. That’s how algorithms are built.',
      },
    ],
    example:
      'An algorithm is like a recipe. It is a list of clear, exact steps that tells you what to do and in what order. If you mix up the order or forget a step, it goes wrong. When you finish the last step, the job is done!',
  },
  guide: {
    objective:
      'By the end, your child can explain that an algorithm is a list of clear steps in the right order (like a recipe), put scrambled steps in order, spot a wrong or fuzzy step, and break a big job into small steps.',
    minutes: 35,
    materials: [
      'Bread, butter and a sandwich filling (or paper cut-outs of bread, cheese and tomato)',
      'A few sticky notes or small pieces of paper and a pen',
      'A recipe book or a recipe printed from a packet (e.g. the back of a pancake mix)',
    ],
    parentNotes: [
      {
        term: 'Algorithm',
        meaning:
          'A list of clear instructions, in the right order, that does a job. A recipe is a perfect example. Every computer program is made of algorithms.',
      },
      {
        term: 'Step / instruction',
        meaning: 'One single action in an algorithm, like “crack the eggs”. A computer does one step at a time.',
      },
      {
        term: 'Sequence (sequencing)',
        meaning:
          'The order the steps happen in. Computers follow steps strictly from top to bottom, so getting the order right is essential.',
      },
      {
        term: 'Decomposition',
        meaning:
          'A programmer’s word for breaking a big problem into smaller, easier pieces. “Make breakfast” becomes “make toast”, “pour juice”, and so on.',
      },
      {
        term: 'Bug',
        meaning:
          'A mistake in an algorithm or program – a wrong step, a step in the wrong place, or a missing step. Finding and fixing bugs is called debugging.',
      },
      {
        term: 'Program',
        meaning: 'An algorithm written in a language a computer understands. We will start writing real programs in Module 3.',
      },
    ],
    script: [
      'Today we are going to learn a big, important word that programmers use every single day: ALGORITHM. It sounds tricky, but you already know what it means – you just don’t know it yet!',
      'Have you ever followed a recipe? A recipe tells you exactly what to do: crack the eggs, add the milk, whisk, cook. It tells you WHAT to do, and in what ORDER. That is an algorithm. An algorithm is like a recipe.',
      'Let’s test it. I am going to make a sandwich, but I am going to do the steps in the wrong order. (Put the top slice of bread down first, then the butter on top of it, then the bottom slice on top of that. Look puzzled.) Hmm, why is this a strange sandwich?',
      'Exactly – the order matters! A computer always does the steps in the exact order we write them. It never thinks “oh, they probably meant something else”.',
      'A good algorithm has four secrets. Every step is clear. The steps are in the right order. Nothing is missing. And it has an end, so we know when the job is finished.',
      'On the screen, Beep needs your help to put recipes in order. Some of the cards are silly – a programmer leaves those out.',
      'Then Beep will follow some algorithms that have a mistake in them. Your job is to be a detective: find the wrong step and choose the fix.',
      'One more trick: when a job is too big, like “make breakfast”, we break it into small jobs, then break those into tiny steps. That is how programmers solve big problems.',
      'At the end, you will be the teacher and explain to me what an algorithm is. I can’t wait to hear it!',
    ],
    demonstrate: [
      'Make (or pretend to make) a sandwich in the WRONG order, slowly and seriously, and let your child tell you what went wrong.',
      'Read a real recipe out loud and point at the numbered steps. Ask: “What would happen if we did step 4 first?”',
      'On screen, show the first order task: drag one card to show how the cards move, then let your child finish.',
      'Show how to leave a silly distractor card out of the answer.',
      'In the “wrong step” activity, read each line out loud in a robot voice, doing exactly what it says. Pause at the wrong one with a funny face.',
    ],
    questions: [
      {
        level: 'basic',
        q: 'What is an algorithm?',
        answer: 'A list of clear steps, in the right order, that does a job – like a recipe.',
      },
      {
        level: 'basic',
        q: 'Can you name an algorithm you followed today?',
        answer: 'Any everyday routine: brushing teeth, getting dressed, making a drink, the way to school.',
      },
      {
        level: 'thinking',
        q: 'Why does a computer need the steps in exactly the right order?',
        answer: 'Because it follows them strictly from first to last. It can’t notice that something is in the wrong place and fix it by itself.',
      },
      {
        level: 'thinking',
        q: 'What is wrong with the step “do the plant thing”?',
        answer: 'It is fuzzy – it doesn’t say what to do. A clear step would be “pour a little water on each plant”.',
      },
      {
        level: 'application',
        q: 'Write (or say) an algorithm for making a glass of squash or juice.',
        answer:
          'For example: take a glass, pour in a little squash, fill it with water, stir, drink. Check the order makes sense and nothing is missing.',
      },
      {
        level: 'application',
        q: 'Break “get ready for school” into smaller jobs.',
        answer: 'For example: wash, get dressed, eat breakfast, brush teeth, pack your bag, put shoes on. Each of these could be broken down further.',
      },
      {
        level: 'challenge',
        q: 'Can two different algorithms do the same job? Give an example.',
        answer:
          'Yes. You could butter both slices of bread or just one – both make a sandwich. Some steps can swap (like pouring milk or juice first), but others can’t (you must crack the egg before you whisk it).',
      },
    ],
    mistakes: [
      {
        mistake: 'Thinking any order is fine as long as all the steps are there.',
        why: 'People fix bad order automatically in real life, so children don’t notice it matters.',
        fix: 'Act out the steps in the wrong order, literally, like a robot. The funny result shows why order matters.',
      },
      {
        mistake: 'Writing steps that are too big or fuzzy (“make the sandwich”).',
        why: 'Children know how to do it, so they assume the robot does too.',
        fix: 'Play “robot parent”: only do exactly what is said. If the step is too big, say “I don’t understand” in a robot voice.',
      },
      {
        mistake: 'Including the silly distractor cards.',
        why: 'They try to use every card on the screen.',
        fix: 'Explain that real programmers leave out steps that don’t help. Ask “does this step help make the sandwich?” for each card.',
      },
      {
        mistake: 'Forgetting the first or last step (washing hands, serving the food).',
        why: 'Start and end steps feel obvious, so they get skipped.',
        fix: 'Ask two questions every time: “What is the very first thing?” and “How do we know we are finished?”',
      },
    ],
    offline: [
      'Sandwich robot: your child gives you instructions to make a real sandwich. You follow them literally (if they say “put butter on the bread” you put the whole tub on it!). Swap roles.',
      'Recipe scramble: write the steps of a simple recipe on sticky notes, mix them up, and ask your child to put them in order on the table.',
      'Morning algorithm poster: draw the steps of the morning routine as a numbered comic strip and stick it on the fridge.',
    ],
    exercises: [
      'Complete all four recipe tasks on screen, leaving out the silly cards.',
      'Find the wrong step in all four “Oops!” algorithms and say out loud why each one was wrong.',
      'Choose a big job (like “have a birthday party”) and break it into at least four smaller jobs together.',
    ],
    homework: [
      'Write an algorithm with at least 6 steps for something you do every day. Give it to someone at home and watch them follow it exactly.',
      'Find a real recipe or set of instructions at home (a game box, a toy, a packet) and count how many steps it has.',
      'Break “clean your bedroom” into small jobs, then break one of those jobs into tiny steps.',
    ],
    checklist: [
      'Can say in their own words that an algorithm is a list of steps in the right order, like a recipe.',
      'Can put 5–7 scrambled steps in the right order and leave out silly steps.',
      'Can spot a step that is wrong or too fuzzy and suggest a clear one.',
      'Can break a big job into smaller jobs.',
      'Explains why a computer needs exact steps (it cannot guess).',
    ],
    ifStuck:
      'Use getting dressed instead of cooking. Lay out socks, shoes, trousers and a jumper. Ask your child to tell you what to put on, one item at a time, and follow it exactly – shoes before socks if they say so! Then write the correct order on paper together and call it “our getting-dressed algorithm”.',
    extension:
      'Ask your child to write the algorithm for a magic trick or a simple card game, then test it on a family member who has never seen it. Did the person manage? Which steps needed to be clearer? Improving an algorithm after testing it is exactly what programmers do.',
  },
};

export default lesson;
