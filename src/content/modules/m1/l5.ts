import type { Lesson } from '../../types';

/**
 * M1 L5 – FIND THE MISTAKE
 * Activity "FIND THE MISTAKE": wrong steps and missing steps in real-life instructions.
 * Introduces the words BUG and DEBUGGING.
 */
const lesson: Lesson = {
  id: 'm1-l5',
  moduleId: 'm1',
  title: 'Find the Mistake',
  emoji: '🐛',
  summary: 'Uh-oh, these instructions have bugs! Become a debugging detective and fix them.',
  concepts: ['debugging', 'sequencing', 'thinking'],
  steps: [
    {
      type: 'story',
      title: 'Oops! A bug!',
      mascot: 'surprised',
      picture: '🤖🍊👟',
      paragraphs: [
        'Beep tried to make a glass of orange juice… and poured it into its shoe! 👟🍊 The instructions had a mistake in them.',
        'In programming, a mistake in instructions is called a BUG. 🐛',
        'Here’s a true story: in 1947, a real moth got stuck inside a giant computer and stopped it working! The team taped the moth into their notebook and wrote that they had found a real “bug”. 🦋',
        'Finding and fixing bugs is called DEBUGGING. Every programmer in the world does it every day – even the very best ones!',
        'Today YOU are a debugging detective. 🕵️ Let’s hunt some bugs!',
      ],
    },
    {
      type: 'examples',
      title: 'Different kinds of bugs',
      intro: 'Bugs come in different shapes. Here are the ones detectives find most often.',
      cards: [
        { emoji: '❌', title: 'Wrong step', text: '“Put the milk in the oven.” The step is there, but it is WRONG.' },
        { emoji: '🕳️', title: 'Missing step', text: 'You put on your shoes but forgot your socks. A step was LEFT OUT!' },
        { emoji: '🔀', title: 'Wrong order', text: '“Dry your hands, then wash them.” Good steps, but in the wrong ORDER.' },
        { emoji: '🔢', title: 'Wrong number', text: '“Brush your teeth for 2 seconds.” Far too short! The NUMBER is wrong.' },
      ],
    },
    {
      type: 'spot',
      title: 'FIND THE MISTAKE!',
      intro:
        'Activity time! Each list of instructions has ONE bug. If a step is wrong, tap that step. If a step is missing, tap the GAP where it should go. Then choose the fix!',
      tasks: [
        {
          id: 'm1-l5-s1',
          title: 'Brushing teeth',
          intro: 'Beep followed these steps to brush its teeth. Yuck – something tasted very wrong! 🤢',
          lines: [
            'Pick up your toothbrush',
            'Squeeze a little shampoo onto the brush',
            'Brush every tooth for two minutes',
            'Spit into the sink',
            'Rinse your toothbrush',
          ],
          mode: 'wrong-line',
          answer: 1,
          fixOptions: ['Squeeze a little toothpaste onto the brush', 'Squeeze a LOT of shampoo onto the brush', 'Skip this step'],
          fixAnswer: 0,
          hint: 'Read each step and imagine doing it. Which one would taste horrible?',
          explanation:
            'Shampoo is for hair, not teeth! The step should say toothpaste. One wrong word made the whole thing go wrong – that’s a bug!',
        },
        {
          id: 'm1-l5-s2',
          title: 'Crossing the road safely',
          intro: 'These are Beep’s steps for crossing the road. One VERY important step is missing! Tap the gap where it belongs.',
          lines: [
            'Hold a grown-up’s hand',
            'Stop at the edge of the pavement',
            'Walk straight across when the road is clear',
            'Keep looking and listening while you cross',
          ],
          mode: 'missing-step',
          answer: 2,
          fixOptions: ['Run across as fast as you can', 'Look all around and listen for traffic 👀👂', 'Close your eyes and count to three'],
          fixAnswer: 1,
          hint: 'How do you KNOW the road is clear before you step out?',
          explanation:
            'Before walking, you must stop, LOOK all around and LISTEN. Without that step, Beep can’t know if the road is clear. A missing step can be just as big a bug as a wrong one!',
        },
        {
          id: 'm1-l5-s3',
          title: 'Making tea with an adult',
          intro: 'Beep is helping a grown-up make a cup of tea. ☕ At the end, the kettle was full of milk!',
          lines: [
            'Ask an adult to boil the kettle',
            'Put a tea bag in a mug',
            'Ask the adult to pour the hot water into the mug',
            'Wait three minutes for the tea to brew',
            'Take out the tea bag with a spoon',
            'Pour a splash of milk into the kettle 🥛',
          ],
          mode: 'wrong-line',
          answer: 5,
          fixOptions: ['Pour the tea into the milk bottle', 'Pour a whole bottle of milk into the kettle', 'Pour a splash of milk into the mug'],
          fixAnswer: 2,
          hint: 'The symptom is a kettle full of milk. Which step mentions the kettle and milk together?',
          explanation:
            'The milk belongs in the MUG with the tea, not in the kettle. All the other steps were fine – the bug was right at the end.',
        },
        {
          id: 'm1-l5-s4',
          title: 'Getting dressed',
          intro:
            'Beep got dressed for school… then walked outside in just its socks, trying to tie laces that weren’t there! 🧦 One step is missing.',
          lines: [
            'Put on your underwear',
            'Put on your trousers',
            'Put on your T-shirt',
            'Put on your socks 🧦',
            'Do up your laces',
          ],
          mode: 'missing-step',
          answer: 4,
          fixOptions: ['Put on your hat', 'Take off your socks', 'Put on your shoes 👟'],
          fixAnswer: 2,
          hint: 'Beep tried to do up laces. What do laces belong to? It must go on after socks but before the laces.',
          explanation:
            'The shoes are missing! They must go on after the socks and before doing up the laces, so the gap is between “Put on your socks” and “Do up your laces”.',
        },
        {
          id: 'm1-l5-s5',
          title: 'Beep’s robot instructions',
          intro:
            'Beep is facing RIGHT ➡️. The 🍪 cookie is 2 squares to the right, then 1 square UP. Beep followed these steps but ended up in the wrong place!',
          lines: ['Move forward', 'Move forward', 'Turn right', 'Move forward', 'Pick up the cookie'],
          mode: 'wrong-line',
          answer: 2,
          fixOptions: ['Move back', 'Turn left', 'Pick up the cookie'],
          fixAnswer: 1,
          hint: 'Stand up and face right. Which way do you turn to face UP?',
          explanation:
            'When Beep faces right, turning RIGHT makes it face DOWN. To face UP, Beep must turn LEFT. Try it yourself standing up!',
        },
      ],
    },
    {
      type: 'story',
      title: 'How a debugging detective works',
      mascot: 'thinking',
      picture: '🕵️🔍🐛',
      paragraphs: [
        'Step 1: Read the instructions ONE line at a time. Don’t rush!',
        'Step 2: Pretend you are the robot. Do exactly what each line says – in your head, or for real.',
        'Step 3: Ask: “Does this step make sense? Is anything missing before it?” The bug is where things FIRST go wrong.',
        'Step 4: Fix the bug, then TEST again to check it really works. ✅',
        'Remember: a bug is not a disaster. It is a clue! Every bug you find makes you a better programmer. 🌟',
      ],
    },
    {
      type: 'spot',
      title: 'Harder cases for detectives',
      intro: 'These bugs are sneakier. Read slowly, and imagine you ARE the robot.',
      tasks: [
        {
          id: 'm1-l5-s6',
          title: 'Washing hands',
          intro: 'Beep washed its hands, but they are still grubby! 🦠 One step is missing. Tap the gap.',
          lines: [
            'Turn on the tap',
            'Wet your hands',
            'Rub your hands together for 20 seconds',
            'Rinse your hands under the water',
            'Turn off the tap',
            'Dry your hands on a towel',
          ],
          mode: 'missing-step',
          answer: 2,
          fixOptions: ['Turn off the tap', 'Put some soap on your wet hands 🧼', 'Dry your hands'],
          fixAnswer: 1,
          hint: 'What makes the bubbles that wash the germs away? It goes on WET hands, before the rubbing.',
          explanation:
            'No soap! Soap goes on after wetting your hands and before rubbing them together. Without it, rubbing doesn’t wash away the germs.',
        },
        {
          id: 'm1-l5-s7',
          title: 'Beep’s treasure hunt',
          intro: 'The treasure 💎 is 3 squares straight ahead of Beep. But Beep walked right past it and bumped into the wall! 💥',
          lines: [
            'Move forward 5 squares',
            'Pick up the treasure',
            'Turn around',
            'Move forward 3 squares to get back home',
          ],
          mode: 'wrong-line',
          answer: 0,
          fixOptions: ['Move forward 4 squares', 'Move forward 3 squares', 'Move back 5 squares'],
          fixAnswer: 1,
          hint: 'How far away is the treasure? How far did Beep walk?',
          explanation:
            'The treasure is 3 squares away, but Beep walked 5. That’s a wrong NUMBER bug. With 3 squares, Beep stops right on the treasure – and the way home is 3 squares too.',
        },
        {
          id: 'm1-l5-s8',
          title: 'Setting the table',
          intro: 'Beep set the table for 4 people: Mum, Dad, Zara and Leo. But one person had nothing to drink! 🥤',
          lines: [
            'Put 4 plates on the table',
            'Put a fork next to each plate',
            'Put a knife next to each plate',
            'Put 3 cups on the table',
            'Call everyone for dinner',
          ],
          mode: 'wrong-line',
          answer: 3,
          fixOptions: ['Put 5 cups on the table', 'Put 4 cups on the table', 'Put 3 plates on the table'],
          fixAnswer: 1,
          hint: 'Count the people. Now count the cups.',
          explanation: '4 people need 4 cups. The number 3 was the bug. Detectives always check their numbers!',
        },
      ],
    },
    {
      type: 'quiz',
      title: 'Bug-hunting quiz',
      intro: 'Show what you know, detective!',
      questions: [
        {
          id: 'm1-l5-q1',
          kind: 'choice',
          prompt: 'What do programmers call a mistake in instructions?',
          options: ['A bun 🍞', 'A bug 🐛', 'A bag 👜'],
          answer: 1,
          hint: 'It’s a little creepy-crawly word!',
          reteach:
            'If a recipe says “add 100 spoons of salt”, the cake will taste horrible because of a mistake in the recipe. Programmers call that kind of mistake a bug.',
          explanation: 'A mistake in instructions (or in a computer program) is called a BUG.',
          concept: 'debugging',
          difficulty: 1,
        },
        {
          id: 'm1-l5-q2',
          kind: 'choice',
          prompt: 'What is DEBUGGING?',
          options: ['Making new mistakes on purpose', 'Catching real insects in the garden', 'Finding and fixing mistakes'],
          answer: 2,
          hint: '“De-” means taking something away. What are we taking away?',
          reteach:
            'When a bike chain falls off, a mechanic looks for what went wrong and fixes it. Debugging is the same, but for instructions.',
          explanation: 'DEBUGGING means finding bugs and fixing them. It’s a normal part of programming.',
          concept: 'debugging',
          difficulty: 1,
          easier: {
            id: 'm1-l5-q2e',
            kind: 'choice',
            prompt: 'You find a mistake in your instructions and fix it. What did you just do?',
            options: ['Debugging', 'Sleeping'],
            answer: 0,
            hint: 'Get rid of the bug = de-bug!',
            explanation: 'Finding and fixing a mistake is called debugging.',
            concept: 'debugging',
            difficulty: 1,
          },
        },
        {
          id: 'm1-l5-q3',
          kind: 'choice',
          prompt:
            'Picnic instructions: 1. Pack the sandwiches. 2. Walk to the park. 3. Sit on the blanket. But there was NO blanket at the park! What kind of bug is this?',
          picture: '🧺🌳',
          options: ['A wrong number', 'A missing step – nobody packed the blanket', 'There is no bug'],
          answer: 1,
          hint: 'Was there a step that told anyone to bring the blanket?',
          reteach:
            'If you go swimming but nobody packed your towel, you end up dripping wet. A step (“pack the towel”) was missing.',
          explanation: 'No step said “Pack the blanket”, so nobody brought it. That is a MISSING STEP bug.',
          concept: 'debugging',
          difficulty: 2,
          easier: {
            id: 'm1-l5-q3e',
            kind: 'choice',
            prompt: 'Beep put on its shoes, but forgot to put on socks first. What kind of bug is that?',
            options: ['A missing step', 'A wrong colour'],
            answer: 0,
            hint: 'Was a step left out?',
            explanation: 'The socks step was left out, so it is a missing step.',
            concept: 'debugging',
            difficulty: 1,
          },
          challenge: {
            id: 'm1-l5-q3c',
            kind: 'choice',
            prompt: 'Where should the missing step “Pack the blanket” go?',
            options: ['After “Sit on the blanket”', 'Before “Walk to the park”', 'Right at the very end'],
            answer: 1,
            hint: 'Does the blanket need to come WITH you to the park?',
            explanation:
              'The blanket must be packed before you leave, so it goes before “Walk to the park”. Putting a fix in the right PLACE matters too!',
            concept: 'sequencing',
            difficulty: 3,
          },
        },
        {
          id: 'm1-l5-q4',
          kind: 'number',
          prompt: 'Egg recipe: 1. Crack 2 eggs into a bowl. 2. Put the bowl in the washing machine. 3. Whisk the eggs. 4. Cook them in a pan. Which step NUMBER is the bug?',
          picture: '🥚🥣',
          answer: 2,
          hint: 'Imagine doing each step. Which one would make a big mess?',
          reteach: 'If a dressing-up guide said “put your hat on your feet”, that one step would be wrong even though the rest are fine. Find the one that doesn’t make sense.',
          explanation: 'Step 2 is the bug: eggs do not go in the washing machine! Every other step makes sense.',
          concept: 'debugging',
          difficulty: 1,
        },
        {
          id: 'm1-l5-q5',
          kind: 'choice',
          prompt: 'You fixed a bug. What should you do next?',
          options: ['Test it again to check it really works', 'Delete all the instructions', 'Never use them again'],
          answer: 0,
          hint: 'How do you know your fix worked?',
          reteach: 'After a mechanic fixes a bike, they ride it round the block to check. Programmers test their fixes too.',
          explanation: 'Always TEST again after a fix. Sometimes a fix doesn’t work, or there is a second bug hiding!',
          concept: 'debugging',
          difficulty: 2,
        },
        {
          id: 'm1-l5-q6',
          kind: 'choice',
          prompt: 'How should a programmer feel when they find a bug?',
          options: ['Sad – I’m bad at this', 'Angry at the computer', 'Pleased – I found a clue and now I can fix it!'],
          answer: 2,
          hint: 'Do even the best programmers make bugs?',
          reteach:
            'Footballers miss goals in training all the time. Each miss shows them what to practise. Bugs are just like that!',
          explanation: 'Every programmer makes bugs. Finding one is GOOD news – it means you can fix it and make your instructions better.',
          concept: 'debugging',
          difficulty: 1,
        },
      ],
    },
  ],
  teachBack: {
    prompt: 'Can you explain to a friend what a bug is, and how to debug a set of instructions?',
    keyIdeas: [
      {
        label: 'A bug is a mistake in the instructions',
        words: ['bug', 'mistake', 'wrong', 'error', 'oops', 'problem'],
      },
      {
        label: 'Check one step at a time to find it',
        words: ['one at a time', 'each step', 'every step', 'check', 'read', 'line by line', 'step by step', 'look at'],
      },
      {
        label: 'Bugs can be wrong steps, missing steps or the wrong order',
        words: ['missing', 'forgot', 'left out', 'wrong order', 'wrong step', 'extra', 'wrong number'],
      },
      {
        label: 'Fix it, then test it again',
        words: ['fix', 'test', 'try again', 'run again', 'change', 'correct', 'debug'],
      },
    ],
    minIdeas: 2,
    cards: [
      'A bug is a mistake in some instructions.',
      'To find it, check each step one at a time.',
      'Look for a wrong step, a missing step, or steps in the wrong order.',
      'Fix the bug, then test again to make sure it works.',
    ],
    distractorCards: ['A bug means you are bad at programming.', 'Once you fix something, you never need to test it.'],
    guided: [
      {
        id: 'm1-l5-tb1',
        kind: 'choice',
        prompt: 'What is a bug?',
        options: ['A mistake in instructions', 'A brand new robot'],
        answer: 0,
        hint: 'Remember the shampoo on the toothbrush.',
        explanation: 'A bug is a mistake in instructions or in a program.',
      },
      {
        id: 'm1-l5-tb2',
        kind: 'choice',
        prompt: 'How do you find a bug?',
        options: ['Check each step, one at a time', 'Shake the computer'],
        answer: 0,
        hint: 'What does a detective do with clues?',
        explanation: 'Go through the steps one by one until you find where things go wrong.',
      },
      {
        id: 'm1-l5-tb3',
        kind: 'choice',
        prompt: 'What do you do after fixing a bug?',
        options: ['Test it again', 'Throw the instructions away'],
        answer: 0,
        hint: 'How do you know the fix worked?',
        explanation: 'Always test again to check the fix really works.',
      },
    ],
    example:
      'A bug is a mistake in instructions, like a wrong step or a missing step. To find it, you check each step one at a time and look for where it goes wrong. Then you fix it and test it again to make sure it works.',
  },
  guide: {
    objective:
      'By the end, your child knows that a mistake in instructions is called a bug and that finding and fixing it is called debugging. They can find wrong steps, missing steps, wrong numbers and wrong orders in everyday instructions, choose a fix, and know to test again afterwards.',
    minutes: 35,
    materials: [
      'Paper and a pencil',
      'A toothbrush and a shampoo bottle (for a funny demonstration)',
      'Three cups and four plates for the “set the table” bug',
      'Optional: a magnifying glass to make it feel like real detective work 🔍',
    ],
    parentNotes: [
      {
        term: 'Bug',
        meaning:
          'A mistake in instructions or in a computer program that makes it do the wrong thing. The word became famous in 1947, when a real moth was found inside an early computer.',
      },
      {
        term: 'Debugging',
        meaning:
          'Finding and fixing bugs. Professional programmers spend a big part of every day debugging. It is a skill to practise, not a sign of failure.',
      },
      {
        term: 'Missing step',
        meaning: 'A bug where an instruction was left out (e.g. forgetting socks before shoes). In the activity, your child taps the GAP where the step should go.',
      },
      {
        term: 'Wrong step',
        meaning: 'A bug where an instruction is there but says the wrong thing (shampoo instead of toothpaste, 5 squares instead of 3).',
      },
      {
        term: 'Testing',
        meaning:
          'Trying the instructions (or program) again after a fix to check it really works. Programmers test after every change.',
      },
    ],
    script: [
      'Today I have a confession: I wrote some instructions and they went WRONG. Watch! (Pretend to squeeze the shampoo bottle onto the toothbrush and pull a disgusted face.)',
      'My instructions said “put shampoo on the toothbrush”. That’s a mistake! In programming, a mistake in instructions is called a BUG.',
      'Here is a true story. In 1947, a giant computer stopped working. The engineers looked inside and found… a real moth stuck in it! They taped it into their notebook and wrote that they had found a real bug.',
      'Finding and fixing bugs is called DEBUGGING. Every programmer in the world does it every day. Even the people who make games and phones make bugs all the time!',
      'There are different kinds of bugs. A WRONG step, like shampoo instead of toothpaste. A MISSING step, like forgetting your socks. A WRONG ORDER, like drying your hands before washing them. And a WRONG NUMBER, like brushing your teeth for 2 seconds.',
      'Detectives have a method. Read one step at a time. Pretend to be the robot and do exactly what it says. When something goes wrong, stop – that’s where the bug is!',
      'After you fix a bug, you must TEST again. That means trying the instructions again to make sure the fix really works.',
      'Now let’s solve the cases on screen. If the bug is a wrong step, you tap that step. If a step is missing, you tap the GAP where it should go.',
      'And remember: when you find a bug, smile! A bug is just a clue, and you are the detective.',
    ],
    demonstrate: [
      'Do the shampoo-toothbrush skit to introduce the word “bug” with a laugh.',
      'Set the table with 4 plates but only 3 cups. Ask your child to find the bug and fix it.',
      'On screen, show the difference between tapping a LINE (wrong step) and tapping a GAP between lines (missing step).',
      'For the robot task, stand up together facing “right” and act out the turns to find the wrong one.',
      'After fixing a bug, model saying out loud: “Now let’s test it again,” and read the fixed instructions from the top.',
    ],
    questions: [
      {
        level: 'basic',
        q: 'What is a bug?',
        answer: 'A mistake in instructions or in a computer program.',
      },
      {
        level: 'basic',
        q: 'What is debugging?',
        answer: 'Finding and fixing bugs.',
      },
      {
        level: 'thinking',
        q: 'What is the difference between a wrong step and a missing step?',
        answer:
          'A wrong step is there but says the wrong thing (shampoo instead of toothpaste). A missing step is not there at all (no socks before shoes).',
      },
      {
        level: 'thinking',
        q: 'Why should you test your instructions again after fixing a bug?',
        answer: 'To make sure the fix really works – and to check there isn’t another bug hiding somewhere else.',
      },
      {
        level: 'application',
        q: 'I will read you instructions for making toast: “Put bread in the toaster. Eat the toast. Push the lever down.” Where is the bug?',
        answer: 'The order is wrong: you must push the lever down (and wait) before eating. “Eat the toast” should come last.',
      },
      {
        level: 'application',
        q: 'Write instructions for packing your school bag, but put in one bug on purpose. I will find it!',
        answer: 'Any short list with one wrong, missing or out-of-order step. Find it and explain what kind of bug it is.',
      },
      {
        level: 'challenge',
        q: 'Sometimes a mistake early on only causes trouble much later. Can you think of an example?',
        answer:
          'Forgetting to pack your PE kit in the morning only becomes a problem at PE time in the afternoon. The bug is in the morning step, even though you notice it later.',
      },
    ],
    mistakes: [
      {
        mistake: 'Tapping the line AFTER the missing step instead of the gap.',
        why: 'Children notice where things go wrong and tap that line, not the space where something is missing.',
        fix: 'Ask: “Is this step wrong, or is it fine but something is missing before it?” If it’s fine, tap the gap just above it.',
      },
      {
        mistake: 'Choosing a “fix” that changes the step but is still wrong (e.g. 5 cups instead of 3).',
        why: 'Children rush to change something without checking the new version.',
        fix: 'After choosing a fix, read the whole list again from the top and act it out. This is the “test again” habit.',
      },
      {
        mistake: 'Saying “I’m rubbish at this” after a wrong answer.',
        why: 'Children often see mistakes as failure.',
        fix: 'Say “Brilliant – you just found a bug in YOUR thinking! Let’s debug it.” Treat every wrong answer as a clue.',
      },
      {
        mistake: 'Mixing up left and right on the robot task.',
        why: 'Left and right depend on which way Beep is facing, not on the screen.',
        fix: 'Stand up and face the same way as Beep, then turn your body. Let your feet show you the answer.',
      },
    ],
    offline: [
      'Bug Hunt Instructions: write simple instructions for a task (make a drink, feed a pet) with one bug in each. Your child finds and fixes them. Then they write some for you!',
      'Silly Robot: your child gives you instructions for a task; you add one secret bug when you act it out (e.g. put the cup upside down). They must spot which step you did wrongly.',
      'Spot the Difference: draw two nearly identical pictures with one difference. Explain that finding bugs is like spot the difference – careful looking, one part at a time.',
    ],
    exercises: [
      'Complete the five “FIND THE MISTAKE!” cases and the three harder cases on screen.',
      'For each case, ask your child to say which KIND of bug it was: wrong step, missing step, wrong order or wrong number.',
      'Finish with the bug-hunting quiz.',
    ],
    homework: [
      'Find a real set of instructions at home (a recipe, a game rule) and imagine one bug that could break it. Draw what would happen!',
      'Write the steps for your bedtime routine. Then read them to someone at home, who must try to spot any missing steps.',
    ],
    checklist: [
      'Can explain what a bug is and what debugging means.',
      'Can find a wrong step in a list of instructions and choose the correct fix.',
      'Can find where a missing step should go.',
      'Can name the kind of bug (wrong step, missing step, wrong order or wrong number).',
      'Remembers to test again after fixing a bug.',
    ],
    ifStuck:
      'Use a treasure map game. Draw a simple map of a room and write directions to a hidden treat, but make one direction wrong (“take 10 steps” when it should be 3). When your child follows it and ends up at the wrong place, ask: “Where did the directions first take us the wrong way?” Walk it again step by step until they find the wrong direction. That “walk it step by step” is exactly what debugging is.',
    extension:
      'Write a set of 8 instructions with TWO bugs hidden inside – one wrong step and one missing step – and challenge your child to find both. Then let them write a set with two bugs for you to find. Talk about why fixing one bug and testing again can reveal another one.',
  },
};

export default lesson;
