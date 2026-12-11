import type { Lesson } from '../../types';

/**
 * M1 L2 – PROBLEMS & SOLUTIONS
 * What is thinking? What is logic? What are problems, solutions and instructions?
 * How do we solve a problem step by step?
 */
const lesson: Lesson = {
  id: 'm1-l2',
  moduleId: 'm1',
  title: 'Problems & Solutions',
  emoji: '🧩',
  summary: 'Your brain solves problems every day. Let’s learn to solve them like a programmer – step by step!',
  concepts: ['thinking', 'algorithms', 'sequencing'],
  steps: [
    {
      type: 'story',
      title: 'Your amazing thinking machine',
      mascot: 'wave',
      picture: '🧠',
      paragraphs: [
        'Hi, it’s Beep again! 👋 Did you know you carry a super-computer with you everywhere? It’s your BRAIN! 🧠',
        'THINKING is what your brain does when it works something out. Like choosing what to wear, or working out how to build a tall LEGO tower.',
        'LOGIC is careful thinking that makes sense. You use clues to work out what must be true. If your shoes are wet and muddy, logic says: it was probably raining! 🌧️',
        'Today you will learn four words that programmers use every single day: PROBLEM, SOLUTION, INSTRUCTION and STEP BY STEP.',
      ],
    },
    {
      type: 'story',
      title: 'Problems and solutions',
      mascot: 'thinking',
      picture: '🔒 ➜ 🔑',
      paragraphs: [
        'A PROBLEM is something that is wrong, or something we want to do but don’t know how to do yet. “I am thirsty” is a problem! 🥤',
        'A SOLUTION is the way we fix the problem. “Get a glass of water and drink it” is a solution! 💧',
        'A problem is like a locked door 🔒. The solution is the key 🔑 that opens it.',
        'Some problems have more than one solution. If you are cold, you could put on a jumper OR wrap up in a blanket. Both work! 🧣',
      ],
    },
    {
      type: 'examples',
      title: 'Problems and their solutions',
      intro: 'You solve problems all day long – you just never called them that! 😄',
      cards: [
        { emoji: '🥤', title: 'I am thirsty', text: 'Solution: pour a glass of water and drink it.' },
        { emoji: '👟', title: 'My shoelace is undone', text: 'Solution: tie it in a bow so I don’t trip over.' },
        { emoji: '🔦', title: 'My torch won’t switch on', text: 'Solution: put new batteries in it.' },
        { emoji: '🐶', title: 'The dog keeps scratching at the door', text: 'Solution: take the dog out for a walk.' },
        { emoji: '📚', title: 'I can’t reach the top shelf', text: 'Solution: ask a grown-up for help, or use a safe step stool.' },
      ],
    },
    {
      type: 'story',
      title: 'Instructions: tiny jobs',
      mascot: 'happy',
      picture: '1️⃣ 2️⃣ 3️⃣',
      paragraphs: [
        'An INSTRUCTION is one small job that tells someone exactly what to do. “Pick up the cup.” “Turn on the tap.” Short and clear!',
        'Most solutions are made of SEVERAL instructions. To fix “I am thirsty”: get a glass, turn on the tap, fill the glass, turn off the tap, drink! 🚰',
        'Doing one instruction at a time, in the right order, is called thinking STEP BY STEP. 🪜',
        'Programmers solve every problem like this: understand the problem, think of a solution, then write the solution as small instructions, step by step.',
      ],
    },
    {
      type: 'quiz',
      title: 'Problem, solution or instruction?',
      intro: 'Let’s sort them out! Read each one carefully.',
      questions: [
        {
          id: 'm1-l2-q1',
          kind: 'choice',
          prompt: '“My bike has a flat tyre.” What is this?',
          picture: '🚲💨',
          options: ['A problem', 'A solution', 'An instruction'],
          answer: 0,
          hint: 'Is something WRONG here, or is something being fixed?',
          reteach:
            'When your ice lolly melts on a hot day, something has gone wrong – that’s a problem. Eating it faster would be a solution!',
          explanation: 'A flat tyre is something wrong that stops you riding. That makes it a PROBLEM. Pumping up the tyre would be the solution.',
          concept: 'thinking',
          difficulty: 1,
          easier: {
            id: 'm1-l2-q1e',
            kind: 'choice',
            prompt: '“I dropped my ice cream on the floor!” Is this a problem?',
            picture: '🍦⬇️',
            options: ['Yes, something went wrong', 'No, everything is fine'],
            answer: 0,
            hint: 'Can you still eat the ice cream?',
            explanation: 'Something went wrong, so it is a problem. A solution might be to get a new one (and hold it more carefully!).',
            concept: 'thinking',
            difficulty: 1,
          },
        },
        {
          id: 'm1-l2-q2',
          kind: 'choice',
          prompt: 'Problem: “The plant’s leaves are droopy and its soil is dry.” What is the best solution?',
          picture: '🥀',
          options: ['Paint the leaves green', 'Give the plant some water', 'Put the plant in the fridge'],
          answer: 1,
          hint: 'Dry soil is a clue. What does the plant need?',
          reteach:
            'If you are sleepy, the best solution is to sleep – it fixes the real reason. Look for the solution that fixes the real reason the plant is droopy.',
          explanation: 'Dry soil means the plant is thirsty. Watering it fixes the real reason. A good solution fixes the CAUSE of the problem.',
          concept: 'thinking',
          difficulty: 1,
        },
        {
          id: 'm1-l2-q3',
          kind: 'choice',
          prompt: 'Which one is an INSTRUCTION?',
          options: ['I am bored', 'Turn off the tap', 'My room is messy'],
          answer: 1,
          hint: 'An instruction tells someone what to DO.',
          reteach:
            'A PE teacher gives instructions: “Run to the cone!” “Jump three times!” Each one tells you an action to do right now.',
          explanation: '“Turn off the tap” tells you exactly what to do. “I am bored” and “My room is messy” are problems, not instructions.',
          concept: 'algorithms',
          difficulty: 1,
          easier: {
            id: 'm1-l2-q3e',
            kind: 'choice',
            prompt: 'Which one tells you to DO something?',
            options: ['Clap your hands 👏', 'The sky is blue'],
            answer: 0,
            hint: 'Which one could you actually do right now?',
            explanation: '“Clap your hands” is an instruction – it tells you an action to do.',
            concept: 'algorithms',
            difficulty: 1,
          },
          challenge: {
            id: 'm1-l2-q3c',
            kind: 'choice',
            prompt: 'Which instruction is the CLEAREST for filling a glass with water?',
            options: ['Do something with the water', 'Make it nice', 'Fill the glass up to the top line, then turn off the tap'],
            answer: 2,
            hint: 'Which one says exactly what to do AND when to stop?',
            explanation: 'It says exactly what to do and exactly when to stop. The others are too fuzzy for a robot (or a person!).',
            concept: 'algorithms',
            difficulty: 2,
          },
        },
        {
          id: 'm1-l2-q4',
          kind: 'number',
          prompt:
            'To fix “I am thirsty”, Beep wrote: 1. Get a glass. 2. Turn on the tap. 3. Fill the glass. 4. Turn off the tap. 5. Drink. How many instructions is that?',
          picture: '🥛',
          answer: 5,
          hint: 'Count each small job, one at a time.',
          reteach: 'A recipe card has numbered steps, and each number is one instruction. Count the numbers!',
          explanation: 'There are 5 instructions. Together, all 5 make ONE solution to the problem.',
          concept: 'sequencing',
          difficulty: 1,
        },
      ],
    },
    {
      type: 'order',
      title: 'Think step by step',
      intro: 'Each problem has a solution made of instructions. Drag them into the right order!',
      tasks: [
        {
          id: 'm1-l2-o1',
          title: 'Problem: sticky hands before lunch',
          emoji: '🧼',
          steps: [
            'Turn on the tap and wet your hands',
            'Rub soap all over your hands',
            'Rinse the bubbles off under the water',
            'Turn off the tap',
            'Dry your hands on a towel',
          ],
          hint: 'Your hands need to be wet before the soap can make bubbles.',
          explanation:
            'Water first so the soap can make bubbles, then rinse, then turn off the tap to save water, then dry. Each step needs the step before it.',
        },
        {
          id: 'm1-l2-o2',
          title: 'Problem: the goldfish is hungry',
          emoji: '🐠',
          steps: [
            'Find the tub of fish food',
            'Open the lid of the tub',
            'Take a tiny pinch of food',
            'Sprinkle it on top of the water',
            'Put the lid back on the tub',
          ],
          hint: 'You can’t take food out until the tub is open.',
          explanation:
            'Find it, open it, take a pinch, sprinkle it, close it. If you swapped “open” and “take a pinch”, your fingers would bump into the lid!',
        },
        {
          id: 'm1-l2-o3',
          title: 'Problem: your favourite ball is lost',
          emoji: '⚽',
          steps: [
            'Stop and think: where did I play with it last?',
            'Go to that place – the garden',
            'Look carefully under the bushes and behind the shed',
            'Found it! Carry it back inside',
            'Put it in the toy box so it doesn’t get lost again',
          ],
          distractors: ['Give up straight away', 'Look for it inside the fridge'],
          hint: 'A good detective THINKS first, then searches. Two of the steps don’t help at all – leave them out!',
          explanation:
            'Thinking first saves time: you remember the garden, so you search there. Giving up doesn’t solve anything, and a ball in the fridge? Not very logical!',
        },
      ],
    },
    {
      type: 'story',
      title: 'Logic: be a thinking detective',
      mascot: 'thinking',
      picture: '🕵️🍪🐶',
      paragraphs: [
        'LOGIC means using clues to work out what MUST be true. Let’s try!',
        'Clue 1: The cookie jar was full this morning. Clue 2: Now it is empty. Clue 3: There are cookie crumbs on the dog’s nose! 🐶🍪',
        'Logic says: the dog probably ate the cookies! Nobody saw it happen, but the clues fit together.',
        'Programmers use logic all the time with IF and THEN: “IF it is raining, THEN take an umbrella.” ☔',
        'When you know what is true, logic tells you what to do next. That’s thinking like a programmer!',
      ],
    },
    {
      type: 'quiz',
      title: 'Think it through',
      intro: 'Use your logic! Look for clues in every question.',
      questions: [
        {
          id: 'm1-l2-q5',
          kind: 'choice',
          prompt: 'Clue: the ground outside is wet and there are puddles everywhere. What probably happened?',
          picture: '💧🌧️💧',
          options: ['The sun was very hot', 'It rained', 'It snowed sweets'],
          answer: 1,
          hint: 'What makes puddles?',
          reteach:
            'If you see muddy footprints going to the door, logic says someone with muddy shoes came in. The clues point to the answer.',
          explanation: 'Wet ground and puddles are clues that point to rain. That is logic: using clues to work out what happened.',
          concept: 'thinking',
          difficulty: 1,
          easier: {
            id: 'm1-l2-q5e',
            kind: 'choice',
            prompt: 'Clue: there is an empty banana skin on the table. What happened?',
            picture: '🍌',
            options: ['Someone ate a banana', 'A banana grew on the table'],
            answer: 0,
            hint: 'Where did the inside of the banana go?',
            explanation: 'The skin is a clue that someone ate the banana. Bananas don’t grow on tables!',
            concept: 'thinking',
            difficulty: 1,
          },
        },
        {
          id: 'm1-l2-q6',
          kind: 'choice',
          prompt: 'The rule is: IF it is dark outside, THEN turn on the light. It IS dark outside. What should you do?',
          picture: '🌙💡',
          options: ['Turn on the light', 'Turn off the light', 'Go and get a snack'],
          answer: 0,
          hint: 'Is the “IF” part true right now?',
          reteach:
            'Rule: IF the bath is full, THEN turn off the taps. When the bath IS full, you follow the THEN part and turn off the taps.',
          explanation: 'The IF part (“it is dark”) is true, so we do the THEN part: turn on the light.',
          concept: 'thinking',
          difficulty: 1,
          challenge: {
            id: 'm1-l2-q6c',
            kind: 'choice',
            prompt: 'Rule: IF you finish your homework, THEN you can play. Mia has NOT finished her homework yet. Can she play now?',
            options: ['Yes, straight away', 'Not yet – she must finish her homework first'],
            answer: 1,
            hint: 'Is the IF part true for Mia?',
            explanation: 'The IF part is not true yet, so the THEN part doesn’t happen yet. When Mia finishes, she can play!',
            concept: 'thinking',
            difficulty: 2,
          },
        },
        {
          id: 'm1-l2-q7',
          kind: 'choice',
          prompt: 'Which solution is broken into small step-by-step instructions?',
          options: [
            'Make breakfast',
            'Do the morning things',
            '1. Get a bowl. 2. Pour in cereal. 3. Add milk. 4. Eat with a spoon.',
          ],
          answer: 2,
          hint: 'Look for the one with numbered steps.',
          reteach:
            'Building a LEGO model, the booklet shows one small step on each page. It never just says “build the castle”!',
          explanation: 'It has small, clear instructions in order. “Make breakfast” is a whole job, not one small step.',
          concept: 'sequencing',
          difficulty: 1,
          easier: {
            id: 'm1-l2-q7e',
            kind: 'choice',
            prompt: 'Which one has small steps?',
            options: ['Get dressed', '1. Put on socks. 2. Put on shoes.'],
            answer: 1,
            hint: 'Which one has numbers?',
            explanation: 'It splits the job into small steps, one at a time.',
            concept: 'sequencing',
            difficulty: 1,
          },
        },
        {
          id: 'm1-l2-q8',
          kind: 'choice',
          prompt: 'Ben’s problem: “My bedroom is too dark to read.” Which one is NOT a solution?',
          picture: '📖🌑',
          options: ['Turn on the lamp', 'Open the curtains', 'Close the door'],
          answer: 2,
          hint: 'Which choice does NOT bring any more light into the room?',
          reteach:
            'If your drink is too hot, blowing on it or waiting both cool it down. Putting a lid on it doesn’t help. Check each idea really fixes the problem!',
          explanation: 'Closing the door doesn’t add any light. The lamp and the curtains both let Ben see, so they are real solutions.',
          concept: 'thinking',
          difficulty: 2,
        },
        {
          id: 'm1-l2-q9',
          kind: 'text',
          prompt: 'Fill the gap: a ________ is the way we fix a problem.',
          answer: 'solution',
          accept: ['a solution', 'solutions', 'the solution', 'soluton', 'sollution'],
          hint: 'It starts with “s”. Think of the key 🔑 that opens the locked door 🔒.',
          reteach: 'When your pencil is blunt (a problem), sharpening it is the… what? The way to fix it!',
          explanation: 'A SOLUTION is the way we fix a problem. Problem 🔒, solution 🔑!',
          concept: 'thinking',
          difficulty: 2,
        },
      ],
    },
  ],
  teachBack: {
    prompt:
      'Imagine your friend has never heard these words. Can you explain what a problem and a solution are, and how to solve a problem step by step?',
    keyIdeas: [
      {
        label: 'A problem is something wrong that we need to fix',
        words: ['problem', 'something wrong', 'goes wrong', 'need to fix', 'stuck', 'trouble', 'work out', 'figure out', 'puzzle'],
      },
      {
        label: 'A solution is the way to fix it',
        words: ['solution', 'answer', 'fix it', 'fixes', 'solve', 'way to', 'how to', 'sort it'],
      },
      {
        label: 'Solve it with small instructions, step by step, in order',
        words: ['step by step', 'steps', 'instruction', 'one at a time', 'small', 'first', 'then', 'next', 'order'],
      },
      {
        label: 'Use logic: think with clues that make sense',
        words: ['think', 'logic', 'clue', 'makes sense', 'reason', 'brain', 'because'],
      },
    ],
    minIdeas: 2,
    cards: [
      'A problem is something that is wrong, or something we don’t know how to do yet.',
      'We think carefully to find a solution – a way to fix it.',
      'We write the solution as small, clear instructions.',
      'Then we do the instructions one at a time, in the right order.',
    ],
    distractorCards: ['A solution is a big problem.', 'Instructions can go in any order you like.'],
    guided: [
      {
        id: 'm1-l2-tb1',
        kind: 'choice',
        prompt: 'What is a problem?',
        options: ['Something wrong that we need to fix', 'A type of sandwich'],
        answer: 0,
        hint: 'Think of the flat bike tyre.',
        explanation: 'A problem is something wrong, or something we don’t know how to do yet.',
      },
      {
        id: 'm1-l2-tb2',
        kind: 'choice',
        prompt: 'What is a solution?',
        options: ['Another problem', 'The way we fix the problem'],
        answer: 1,
        hint: 'Think of the key and the locked door.',
        explanation: 'A solution is the way we fix a problem – the key that opens the door.',
      },
      {
        id: 'm1-l2-tb3',
        kind: 'choice',
        prompt: 'How do programmers carry out a solution?',
        options: ['All at once, in any order', 'As small instructions, one step at a time, in order'],
        answer: 1,
        hint: 'Remember how Beep fixed “I am thirsty”.',
        explanation: 'Small, clear instructions, one at a time, in the right order. That’s thinking step by step!',
      },
    ],
    example:
      'A problem is something that is wrong, like being thirsty. A solution is the way to fix it. You think about it, then you break the solution into small instructions and do them step by step, in order: get a glass, fill it with water, then drink it.',
  },
  guide: {
    objective:
      'By the end, your child can explain the words problem, solution, instruction, step by step and logic with everyday examples, and can turn a simple everyday problem into a short list of ordered instructions.',
    minutes: 30,
    materials: [
      'An empty glass and a jug of water (for the “I am thirsty” demonstration)',
      'Paper and a pencil',
      'A few small objects to hide for the detective game (a toy, a spoon, a sock)',
      'Optional: a biscuit and some crumbs for the “cookie mystery”',
    ],
    parentNotes: [
      {
        term: 'Thinking',
        meaning: 'Using your brain to work something out. In this course we mean careful, step-by-step thinking.',
      },
      {
        term: 'Logic',
        meaning:
          'Careful thinking that makes sense: using clues or facts to work out what must be true. Computers run on logic rules like “IF this is true, THEN do that”.',
      },
      {
        term: 'Problem',
        meaning:
          'Anything that needs fixing or working out – from “I’m thirsty” to “make a game”. Programmers see every task as a problem to solve.',
      },
      {
        term: 'Solution',
        meaning: 'The way a problem is fixed. There is often more than one good solution.',
      },
      {
        term: 'Instruction',
        meaning:
          'One small, exact action, such as “turn on the tap”. In programming, one line of code is usually one instruction to the computer.',
      },
      {
        term: 'Step by step',
        meaning:
          'Doing one instruction at a time, in the right order. Computers ALWAYS work step by step, from the top of the program to the bottom.',
      },
      {
        term: 'Algorithm',
        meaning:
          'A list of instructions, in order, that solves a problem – like a recipe. Today’s ordered solutions are algorithms (we use the word properly in Lesson 3).',
      },
    ],
    script: [
      'Today we are going to learn how programmers solve problems. And guess what – you already solve problems every single day!',
      'Your brain is a thinking machine. Thinking is when your brain works something out, like deciding what game to play, or how to fit all your toys in a box.',
      'A PROBLEM is something that is wrong, or something we don’t know how to do yet. Let me show you one: (hold up the empty glass) “I am thirsty!” That’s a problem.',
      'A SOLUTION is the way we fix a problem. What is the solution to “I am thirsty”? Yes – drink some water! A problem is like a locked door, and the solution is the key.',
      'But a robot can’t just “drink some water”. It needs small INSTRUCTIONS. Tell me the instructions, one at a time, and I will follow them exactly. (Follow their words literally – if they forget “pick up the jug”, just stand still!)',
      'See? Doing one instruction at a time, in the right order, is called thinking STEP BY STEP. That is exactly how programmers tell computers what to do.',
      'There is one more word: LOGIC. Logic is using clues to work out what must be true. If the cookie jar is empty and the dog has crumbs on its nose… who ate the cookies? That’s logic!',
      'Programmers use logic with IF and THEN: IF it is raining, THEN take an umbrella. We will use this a lot later on.',
      'Now let’s do the activities on the screen. Read everything carefully – a programmer is a careful thinker, not a fast clicker!',
      'At the end, you will be the teacher and explain these words to me. I’m looking forward to learning from you!',
    ],
    demonstrate: [
      'Play “thirsty robot”: put the empty glass and jug on the table. Your child gives you instructions; you follow them exactly and literally (pour water on the table if they forget to mention the glass!).',
      'Write their final working instructions on paper as a numbered list. Point out: “This is a solution made of 5 instructions.”',
      'On screen, open the “Problems and their solutions” cards and read two aloud. Ask them to add a problem and solution of their own.',
      'Act out the cookie mystery: put a few crumbs next to a toy dog (or a family member!) and ask “What does logic tell us?”',
      'During the ordering activity, show how to drag a step and how the distractor steps in the “lost ball” task must be left out.',
    ],
    questions: [
      {
        level: 'basic',
        q: 'What is the difference between a problem and a solution?',
        answer: 'A problem is something wrong or something we need to work out. A solution is the way we fix it.',
      },
      {
        level: 'basic',
        q: 'Is “Turn on the tap” a problem or an instruction?',
        answer: 'An instruction – it tells you exactly what to do.',
      },
      {
        level: 'thinking',
        q: 'Can a problem have more than one solution? Give an example.',
        answer:
          'Yes. If you are cold, you could put on a jumper, get a blanket, or turn up the heating. All of them fix the problem.',
      },
      {
        level: 'thinking',
        q: 'Why does a robot need small instructions instead of “make me a drink”?',
        answer:
          'Because a robot can’t think for itself. It doesn’t know which glass, where the water is, or when to stop pouring. Small exact steps tell it everything.',
      },
      {
        level: 'application',
        q: 'Our problem: “The dog is hungry.” Tell me the solution as step-by-step instructions.',
        answer:
          'Something like: 1. Get the dog bowl. 2. Open the dog food. 3. Put a scoop of food in the bowl. 4. Put the bowl on the floor. 5. Put the food away. Any sensible ordered list is great.',
      },
      {
        level: 'application',
        q: 'You come home and the front door mat is wet and there is an umbrella dripping by the door. What does logic tell you?',
        answer: 'Someone has just come in from the rain. The wet mat and dripping umbrella are clues.',
      },
      {
        level: 'challenge',
        q: 'Rule: IF it is the weekend AND it is sunny, THEN we go to the park. It is Saturday, but it is raining. Do we go to the park?',
        answer: 'No. Both parts need to be true. It is the weekend, but it is not sunny, so we don’t go.',
      },
    ],
    mistakes: [
      {
        mistake: 'Mixing up “problem” and “solution”.',
        why: 'Both words are new and sound grown-up, and children often name the solution when asked for the problem.',
        fix: 'Use the lock-and-key picture: the problem is the locked door 🔒, the solution is the key 🔑. Ask “Is this the lock or the key?”',
      },
      {
        mistake: 'Giving one giant instruction like “make a drink” and thinking that is enough.',
        why: 'People fill in the missing steps automatically, so children don’t notice the steps are there.',
        fix: 'Play the literal robot: do only what they say, nothing more. When nothing happens, ask “What tiny step comes first?”',
      },
      {
        mistake: 'Rushing the ordering activity and getting steps in the wrong order.',
        why: 'Children often drag steps without imagining them being done.',
        fix: 'Ask them to act out each step with their hands, in order, before pressing check. Acting it out makes wrong orders obvious.',
      },
      {
        mistake: 'Thinking logic means “guessing”.',
        why: 'In the cookie mystery nobody saw the dog eat the cookies, so it can feel like a guess.',
        fix: 'Explain that a guess has no clues, but logic USES clues. Ask “Which clue told you that?” after every answer.',
      },
    ],
    offline: [
      'Problem Swap: take turns saying a problem (“My pencil is blunt”, “The plant is droopy”) while the other person gives a solution. Then try to give a SECOND different solution for the same problem.',
      'Thirsty Robot: one person is the robot and only follows exact instructions to pour a glass of water (use a tray to catch spills!). Swap roles.',
      'Detective Clues: hide a toy and leave three small clues (a sock by the stairs, a sock on the stairs, a sock by a bedroom door). Your child uses logic to find the toy, saying which clue helped.',
    ],
    exercises: [
      'Complete the sorting quiz, the three ordering tasks and the “Think it through” quiz on screen.',
      'On paper, write a problem at the top (e.g. “My hands are dirty”) and the solution underneath as numbered instructions. Then you follow it exactly and see if it works.',
      'For the lost-ball task, ask them to say out loud WHY the two silly steps don’t belong.',
    ],
    homework: [
      'Spot three problems at home today and write down a solution for each. For one of them, write the solution as step-by-step instructions.',
      'Make up an IF-THEN rule for the family (e.g. “IF the bin is full, THEN take it outside”) and stick it on the fridge.',
    ],
    checklist: [
      'Can explain what a problem and a solution are, with their own example.',
      'Can tell the difference between a problem, a solution and an instruction.',
      'Can write a solution as at least four ordered instructions.',
      'Can use clues to reach a logical conclusion and say which clue helped.',
      'Can follow a simple IF-THEN rule correctly.',
    ],
    ifStuck:
      'Use a first-aid example instead. “You fell over and grazed your knee – that’s the problem. The solution is to clean it and put on a plaster. But we can’t just say ‘fix it’: first wash your hands, then clean the graze, then dry it, then put the plaster on.” Children understand plasters very well, and it shows that a solution is made of small steps in order.',
    extension:
      'Give them a bigger problem: “Our family needs to get ready for a day at the beach.” Ask them to find at least three different smaller problems inside it (food, clothes, travel) and write a step-by-step solution for one of them. Then ask: which steps could be done in a different order, and which must stay in order?',
  },
};

export default lesson;
