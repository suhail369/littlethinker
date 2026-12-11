import type { Lesson } from '../../types';

/**
 * MODULE 3 · LESSON 1 – BOXES WITH NAMES
 * A variable is like a box with a name. We put information inside it.
 * (No Python yet – the idea is shown visually with the box simulator.)
 */
const lesson: Lesson = {
  id: 'm3-l1',
  moduleId: 'm3',
  title: 'Boxes With Names',
  emoji: '📦',
  summary: 'A variable is like a box with a name. We put information inside it.',
  concepts: ['variables'],
  steps: [
    {
      type: 'story',
      title: 'Beep keeps forgetting!',
      mascot: 'surprised',
      picture: '🤖❓🍫',
      paragraphs: [
        'Beep counts its chocolates: 5! 🍫 Then Beep plays a game… and completely forgets the number. 😢',
        'Computers need to REMEMBER things too: your score, your name, how many lives you have left.',
        'So programmers use boxes with names on them. They write a label on the box and put information inside.',
        'A box with a name is called a VARIABLE. A variable is like a box with a name. We put information inside it. 📦',
      ],
    },
    {
      type: 'examples',
      title: 'Named boxes everywhere',
      intro: 'Each box has a NAME on the outside and a VALUE inside.',
      cards: [
        { emoji: '🍫', title: 'chocolates', text: 'A chocolate box. Name: chocolates. Inside: 5.' },
        { emoji: '👛', title: 'money', text: 'Your wallet. Name: money. Inside: 10 coins.' },
        { emoji: '🎮', title: 'score', text: 'A game score. Name: score. Inside: 0 at the start of the game.' },
        { emoji: '🍎', title: 'apples', text: 'A fruit bowl. Name: apples. Inside: 3.' },
        { emoji: '🧑', title: 'player_name', text: 'A name badge. Name: player_name. Inside: the word Sam.' },
        { emoji: '❤️', title: 'lives', text: 'Lives in a game. Name: lives. Inside: 3.' },
      ],
    },
    {
      type: 'story',
      title: 'A name outside, a value inside',
      mascot: 'thinking',
      picture: '🏷️ chocolates ➡️ 📦 5',
      paragraphs: [
        'The NAME is the label on the outside, like chocolates. It tells us what the box is for.',
        'The VALUE is what is inside, like 5. We can look inside the box any time to READ the value.',
        'Box names have rules: use small letters, no spaces, and join words with an underscore _ like player_name.',
        'Pick names that tell you what is inside. A box called apples should hold the number of apples – not your shoe size! 👟',
      ],
    },
    {
      type: 'variables',
      title: 'Make your first boxes',
      intro: 'Create a box, give it a name, and put a value inside. Names use small letters only!',
      tasks: [
        {
          id: 'm3-l1-v1',
          instruction: 'Make a box called chocolates and put 5 inside.',
          goal: [{ name: 'chocolates', value: 5 }],
          hint: 'Name the box chocolates (all small letters), then put the number 5 inside it.',
          success: 'Yum! Your chocolates box holds 5. 🍫',
        },
        {
          id: 'm3-l1-v2',
          instruction: 'Make a box called apples and put 3 inside.',
          goal: [{ name: 'apples', value: 3 }],
          hint: 'Make a new box, write apples on the label, and put 3 inside.',
          success: 'Three apples, safely stored in a box called apples. 🍎',
        },
        {
          id: 'm3-l1-v3',
          instruction: 'Your wallet has 10 coins. Make a box called money with 10 inside.',
          goal: [{ name: 'money', value: 10 }],
          hint: 'The name is money. The value is 10.',
          success: 'Now the computer will remember how much money you have. 👛',
        },
        {
          id: 'm3-l1-v4',
          instruction: 'A game is starting! Make a box called score with 0 inside, and a box called lives with 3 inside.',
          goal: [
            { name: 'score', value: 0 },
            { name: 'lives', value: 3 },
          ],
          hint: 'You need TWO boxes. Make score first (put 0 inside), then make lives (put 3 inside).',
          success: 'Two boxes, two names, two values. Your game is ready! 🎮',
        },
        {
          id: 'm3-l1-v5',
          instruction: 'Count the pets: 🐶 🐱 🐹 🐟. Make a box called pets with that number inside.',
          goal: [{ name: 'pets', value: 4 }],
          hint: 'Count each animal once. Then put that number in a box called pets.',
          success: 'Four pets! The box called pets remembers it for you. 🐾',
        },
        {
          id: 'm3-l1-v6',
          instruction: 'Read the value! Look inside the box called secret. Then make a box called copy with the SAME number inside.',
          start: [{ name: 'secret', value: 7 }],
          goal: [
            { name: 'secret', value: 7 },
            { name: 'copy', value: 7 },
          ],
          hint: 'Peek inside secret – what number is there? Make a box called copy and put exactly that number inside.',
          success: 'You READ a value from one box and used it in another. Programs do that all the time! 🕵️',
        },
      ],
    },
    {
      type: 'quiz',
      title: 'Box detective',
      intro: 'Look closely at the boxes and answer Beep’s questions.',
      questions: [
        {
          id: 'm3-l1-q1',
          kind: 'choice',
          prompt: 'What is a variable?',
          options: [
            'A box with a name that holds information',
            'A kind of robot arm',
            'A very, very long number',
            'A broken computer',
          ],
          answer: 0,
          hint: 'Think about Beep’s chocolate box.',
          reteach:
            'At school, each child has a coat peg with their name above it. The name tells you whose coat hangs there. A variable is a named place to keep something.',
          explanation: 'A variable is like a box with a name. We put information inside it so the computer can remember it.',
          concept: 'variables',
          difficulty: 1,
          easier: {
            id: 'm3-l1-q1e',
            kind: 'choice',
            prompt: 'A box has the label apples and 3 is inside. What is the box’s NAME?',
            picture: '🏷️ apples ➡️ 📦 3',
            options: ['apples', '3'],
            answer: 0,
            hint: 'The name is written on the label outside.',
            explanation: 'The name is apples (the label). The value inside is 3.',
            concept: 'variables',
            difficulty: 1,
          },
        },
        {
          id: 'm3-l1-q2',
          kind: 'number',
          prompt: 'Beep looks inside the box called score. What VALUE does Beep read?',
          picture: '🏷️ score ➡️ 📦 12',
          answer: 12,
          hint: 'The value is the thing inside the box, not the label.',
          reteach:
            'A jar labelled “buttons” might have 12 buttons inside. “Buttons” is the label; 12 is how many are inside.',
          explanation: 'The label says score, and the value inside is 12. Reading a variable means looking at its value.',
          concept: 'variables',
          difficulty: 1,
          easier: {
            id: 'm3-l1-q2e',
            kind: 'choice',
            prompt: 'The box called lives has 3 inside. What is the VALUE?',
            picture: '🏷️ lives ➡️ 📦 3',
            options: ['lives', '3'],
            answer: 1,
            hint: 'The value is what is INSIDE the box.',
            explanation: 'The value is 3. The name is lives.',
            concept: 'variables',
            difficulty: 1,
          },
        },
        {
          id: 'm3-l1-q3',
          kind: 'choice',
          prompt: 'Which is the BEST name for a box that holds the number of cats you have?',
          options: ['cats', 'x', 'banana', 'stuff'],
          answer: 0,
          hint: 'A good name tells you what is inside without opening the box.',
          reteach:
            'In a kitchen, jars are labelled sugar, flour and rice, so you know what is inside without opening them. Good box names work the same way.',
          explanation: 'cats tells everyone exactly what the box holds. x, banana and stuff don’t tell you anything useful.',
          concept: 'variables',
          difficulty: 1,
          challenge: {
            id: 'm3-l1-q3c',
            kind: 'choice',
            prompt: 'Which box name follows ALL the naming rules?',
            options: ['player name', 'player_name', 'Player-Name!', '2player'],
            answer: 1,
            hint: 'Small letters, no spaces, no symbols except _, and don’t start with a number.',
            explanation:
              'player_name uses small letters and joins the words with an underscore. The others have a space, symbols, or start with a number.',
            concept: 'variables',
            difficulty: 3,
          },
        },
        {
          id: 'm3-l1-q4',
          kind: 'choice',
          prompt: 'Beep has three boxes: apples holds 3, pears holds 2, plums holds 6. Which box holds the BIGGEST number?',
          picture: '🍎 3   🍐 2   🟣 6',
          options: ['apples', 'pears', 'plums'],
          answer: 2,
          hint: 'Read the value inside each box and compare them.',
          reteach:
            'Three piggy banks: one has 3 coins, one has 2, one has 6. You look inside each one to see which has the most.',
          explanation: 'plums holds 6, which is bigger than 3 and 2. You found it by reading each value.',
          concept: 'variables',
          difficulty: 1,
        },
        {
          id: 'm3-l1-q5',
          kind: 'number',
          prompt: 'The box chocolates holds 5 and the box sweets holds 4. How many treats are there in both boxes together?',
          picture: '📦🍫 5  ➕  📦🍬 4',
          answer: 9,
          hint: 'Read both values, then add them.',
          reteach:
            'If your left pocket has 5 marbles and your right pocket has 4, you count both pockets: 5 + 4.',
          explanation: 'Read the values 5 and 4, then add them: 5 + 4 = 9.',
          concept: 'variables',
          difficulty: 2,
        },
        {
          id: 'm3-l1-q6',
          kind: 'choice',
          prompt: 'Can a box hold a NAME, like Sam, instead of a number?',
          options: ['Yes – boxes can hold words too', 'No – boxes can only ever hold numbers'],
          answer: 0,
          hint: 'Remember the player_name box from the examples.',
          reteach:
            'A name badge holds a word – your name – not a number. Boxes in a computer can hold words as well.',
          explanation: 'Yes! The box player_name can hold the word Sam. We will learn more about words in boxes soon.',
          concept: 'variables',
          difficulty: 1,
        },
      ],
    },
  ],
  teachBack: {
    prompt: 'Can you explain what a variable is to a friend who has never heard of one?',
    keyIdeas: [
      {
        label: 'A variable is like a box',
        words: ['box', 'container', 'jar', 'bag', 'store', 'keep', 'holds', 'hold', 'put inside', 'put in'],
      },
      {
        label: 'It has a name (a label)',
        words: ['name', 'label', 'called', 'sticker', 'tag'],
      },
      {
        label: 'It holds information we can look at later',
        words: ['information', 'value', 'number', 'remember', 'inside', 'look inside', 'read', 'later', 'word'],
      },
    ],
    minIdeas: 2,
    cards: [
      'A variable is like a box.',
      'The box has a name on the outside, like chocolates.',
      'We put information inside, like the number 5.',
      'The computer can look inside the box later to remember the value.',
    ],
    distractorCards: ['A variable is a kind of robot.', 'Box names can have spaces in them.'],
    guided: [
      {
        id: 'm3-l1-tb1',
        kind: 'choice',
        prompt: 'A variable is like…',
        options: ['A box with a name', 'A sandwich', 'A cloud'],
        answer: 0,
        hint: 'Think of Beep’s chocolate box.',
        explanation: 'A variable is like a box with a name – we put information inside it.',
      },
      {
        id: 'm3-l1-tb2',
        kind: 'choice',
        prompt: 'In the box chocolates holding 5, what is 5?',
        options: ['The value inside', 'The name'],
        answer: 0,
        hint: 'Is 5 on the label or inside?',
        explanation: '5 is the value inside. chocolates is the name.',
      },
      {
        id: 'm3-l1-tb3',
        kind: 'choice',
        prompt: 'Why do computers use variables?',
        options: ['To remember information', 'To make the screen brighter'],
        answer: 0,
        hint: 'What was Beep’s problem at the start?',
        explanation: 'Variables help a computer remember things like your score, your name and your lives.',
      },
    ],
    example:
      'A variable is like a box with a name on it. The name is the label, like chocolates. We put information inside, like the number 5. Later the computer can look inside the box and remember what is there.',
  },
  guide: {
    objective:
      'By the end, your child can explain that a variable is a named box that holds information, tell the difference between a box’s name and its value, choose a sensible name that follows the rules, and create boxes with values in the simulator.',
    minutes: 30,
    materials: [
      'Three or four small boxes, cups or envelopes',
      'Sticky notes or masking tape and a pen for labels',
      'Small objects to put inside: sweets, coins, buttons',
    ],
    parentNotes: [
      {
        term: 'Variable',
        meaning:
          'A named storage place in a program – think of a labelled box. Programs use variables to remember things such as a score, a name or a number of lives.',
      },
      {
        term: 'Name (of a variable)',
        meaning:
          'The label on the box, e.g. chocolates or player_name. In Python, names use small letters, no spaces, and underscores (_) to join words.',
      },
      {
        term: 'Value',
        meaning: 'What is stored inside the box, e.g. the number 5 or the word Sam.',
      },
      {
        term: 'Reading a variable',
        meaning: 'Looking at the value inside a box so the program can use it. Reading does not change or empty the box.',
      },
      {
        term: 'Underscore ( _ )',
        meaning: 'The low line character, typed with Shift and the minus key. Programmers use it instead of a space in names, because names cannot contain spaces.',
      },
    ],
    script: [
      'Today we are going to learn how computers REMEMBER things. Let me ask you: how does a game remember your score?',
      'Here is a box. I am going to write a label on it: chocolates. Now I put 5 sweets inside. (Do it.) This box has a NAME on the outside and a VALUE inside.',
      'Programmers call a box like this a VARIABLE. A variable is like a box with a name. We put information inside it.',
      'Why do we need the name? Imagine I had ten boxes with no labels. How would I find the chocolates? The name tells us which box is which.',
      'We can look inside any time. What is inside the chocolates box? (5!) Looking inside is called READING the value. Reading doesn’t take anything out – the 5 is still there.',
      'Box names have rules. Small letters, no spaces, and if you need two words, join them with an underscore, like player_name. And choose names that say what is inside!',
      'On the screen, you can make your own boxes. You give each box a name and put a value inside. Then Beep will ask you some box-detective questions.',
      'At the end you will be the teacher and explain what a variable is. Try to use the words name and value!',
    ],
    demonstrate: [
      'Label three real boxes or cups (chocolates, apples, score) and put a matching number of objects inside each one.',
      'Ask your child to read each value by peeking inside – then put the lid back on to show the value is still there.',
      'Write a bad label (x) on a fourth box and ask: “What do you think is in here?” to show why good names matter.',
      'On screen, make the first box (chocolates = 5) together, then let your child do the rest.',
    ],
    questions: [
      {
        level: 'basic',
        q: 'What is a variable?',
        answer: 'A box with a name that holds information (a value).',
      },
      {
        level: 'basic',
        q: 'In a box called apples holding 3, what is the name and what is the value?',
        answer: 'The name is apples; the value is 3.',
      },
      {
        level: 'thinking',
        q: 'Why is apples a better name than x for a box holding the number of apples?',
        answer: 'Because it tells you what is inside without having to guess. Anyone reading the program understands it.',
      },
      {
        level: 'thinking',
        q: 'If you read the value inside a box, does the box become empty?',
        answer: 'No. Reading just looks at the value. It stays inside the box.',
      },
      {
        level: 'application',
        q: 'A game needs to remember your name, your score and your lives. What boxes would you make?',
        answer: 'For example: player_name (holding a name), score (starting at 0) and lives (starting at 3).',
      },
      {
        level: 'application',
        q: 'Think of three things in our house that could be variables. What would you name them?',
        answer: 'Any sensible ideas, e.g. eggs_in_fridge = 6, cups_on_table = 4, family_name = "Smith".',
      },
      {
        level: 'challenge',
        q: 'Why do you think box names can’t have spaces in them?',
        answer: 'The computer uses spaces to separate different words, so “player name” would look like two separate names. The underscore keeps it as one name.',
      },
    ],
    mistakes: [
      {
        mistake: 'Mixing up the name and the value (“the box is called 5”).',
        why: 'Both are written next to each other and are new ideas.',
        fix: 'Use a real box: the label is the name (outside), the objects are the value (inside). Point and say “outside… inside”.',
      },
      {
        mistake: 'Using capital letters or spaces in names (Chocolates, player name).',
        why: 'In normal writing we use capitals and spaces.',
        fix: 'Explain the computer’s rules: small letters, underscores instead of spaces. It’s like a secret code for names.',
      },
      {
        mistake: 'Thinking that reading a value takes it out of the box.',
        why: 'With real objects, using something often means taking it.',
        fix: 'Show it with a real box: peek inside, say the number, close the lid. Still there!',
      },
    ],
    offline: [
      'Box shop: label several cups (apples, pencils, coins), put objects inside, and ask each other “What value is in the pencils box?”',
      'Name badge game: everyone writes a variable name on a sticky note (snake_case style) for something about themselves, like favourite_number, with the value on the back.',
      'Memory boxes: hide a number of sweets in three labelled boxes. Your child writes down each box name and value, then you check by opening them.',
    ],
    exercises: [
      'Complete all six box-making tasks on screen.',
      'Answer the Box detective quiz and say out loud which part is the name and which is the value.',
      'Make up two new boxes of your own (name and value) and explain why the names are good.',
    ],
    homework: [
      'Find five things at home you could count. Write each as a box: a name and a value (e.g. chairs = 4).',
      'Explain to someone in your family what a variable is, using a real box or cup.',
    ],
    checklist: [
      'Can explain that a variable is a named box that holds information.',
      'Knows the difference between a variable’s name and its value.',
      'Can choose a sensible name using small letters and underscores.',
      'Can create boxes with values in the simulator.',
      'Understands that reading a value does not remove it.',
    ],
    ifStuck:
      'Use school lockers or coat pegs. Each locker has a name or number on the door (the variable name) and something inside (the value). If someone asks “what is in Sam’s locker?”, you open the door marked Sam and look inside. A variable works exactly the same way.',
    extension:
      'Ask your child to design the “memory” for a simple game they like: list every variable the game needs (e.g. score, lives, level, player_name, coins), what each starts at, and why. Can they spot which variables will change during the game? (That’s next lesson!)',
  },
};

export default lesson;
