import type { Lesson } from '../../types';

/**
 * M7 · L1 – ONE LIST, MANY THINGS
 * What a list is, items, order, building lists, len().
 */
const lesson: Lesson = {
  id: 'm7-l1',
  moduleId: 'm7',
  title: 'One List, Many Things',
  emoji: '📋',
  summary: 'Why use five boxes when one list can hold everything – neatly, in order?',
  concepts: ['lists', 'variables'],
  steps: [
    {
      type: 'story',
      title: 'Five friends, five boxes?',
      mascot: 'thinking',
      picture: '📦📦📦📦📦 ➜ 📋',
      paragraphs: [
        'Imagine you have five friends: Ali, Mia, Sam, Zoe and Leo. 👫👭',
        'Remember variables? We could make five boxes: friend1, friend2, friend3, friend4, friend5. That’s a LOT of boxes! What if you had 30 friends? 😵',
        'Here’s a better idea: put all their names into ONE list. One name – friends – and every name lives inside it, in order.',
        'A list is like a box with lots of little compartments in a row. Each thing in the list is called an ITEM.',
      ],
    },
    {
      type: 'examples',
      title: 'Lists all around you',
      intro: 'You already use lists every day! Each one keeps many things together, in order. 📋',
      cards: [
        {
          emoji: '🛒',
          title: 'Shopping list',
          text: 'Milk, eggs, bread, apples. One piece of paper holds everything you need to buy.',
        },
        {
          emoji: '🏫',
          title: 'Class register',
          text: 'Your teacher has ONE list with every child’s name, not 30 separate pieces of paper.',
        },
        {
          emoji: '🎵',
          title: 'Music playlist',
          text: 'Songs in order: the first song plays, then the second, then the third…',
        },
        {
          emoji: '🚂',
          title: 'A train',
          text: 'One train, many carriages joined in a row. You can add a carriage at the end, or take one off.',
        },
        {
          emoji: '🥚',
          title: 'Egg box',
          text: 'One box with a row of spaces. Each space holds one egg – one item.',
        },
      ],
    },
    {
      type: 'list',
      title: 'Build your first lists',
      intro:
        'This is a list machine! The list’s name is on the left, and its items sit in a row. Adding an item puts it at the END of the list – in Python this is called append. You can also remove an item.',
      tasks: [
        {
          id: 'm7-l1-t1',
          instruction: 'Beep is going shopping! Add 🍎, then 🍌, then 🍇 to the end of the list – in that order.',
          listName: 'shopping',
          start: [],
          goal: ['🍎', '🍌', '🍇'],
          palette: ['🍎', '🍌', '🍇', '🥕'],
          ops: ['append'],
          hint: 'The list starts empty. Add the apple first – each new item goes on the end.',
          success: 'Your first list! Three items, all kept together under one name: shopping.',
        },
        {
          id: 'm7-l1-t2',
          instruction: 'Three friends are already in the list. Add Zoe and then Leo, so all five friends are in it.',
          listName: 'friends',
          start: ['Ali', 'Mia', 'Sam'],
          goal: ['Ali', 'Mia', 'Sam', 'Zoe', 'Leo'],
          palette: ['Zoe', 'Leo', 'Max'],
          ops: ['append'],
          hint: 'Zoe goes first, then Leo. Max isn’t coming today!',
          success: 'Five friends, ONE list. Much tidier than five separate boxes!',
        },
        {
          id: 'm7-l1-t3',
          instruction: 'Oops! Chocolate is not a vegetable. Take 🍫 out of the vegetables list.',
          listName: 'vegetables',
          start: ['🥕', '🍫', '🥦', '🌽'],
          goal: ['🥕', '🥦', '🌽'],
          palette: ['🥒'],
          ops: ['append', 'remove'],
          hint: 'Use remove and choose the chocolate.',
          success: 'Removed! Notice how the other items closed up the gap and stayed in order.',
        },
        {
          id: 'm7-l1-t4',
          instruction: 'You gave your yo-yo 🪀 to your cousin and got a new kite 🪁. Change your toys list to match.',
          listName: 'toys',
          start: ['🧸', '⚽', '🪀'],
          goal: ['🧸', '⚽', '🪁'],
          palette: ['🪁', '🚗'],
          ops: ['append', 'remove'],
          hint: 'Two jobs: remove the yo-yo, then add the kite to the end.',
          success: 'Lists can change! Things can leave, and new things can join.',
        },
        {
          id: 'm7-l1-t5',
          instruction: 'The medals are in the wrong order! Make the list go 🥇, 🥈, 🥉. You can only remove and add to the end.',
          listName: 'medals',
          start: ['🥇', '🥉', '🥈'],
          goal: ['🥇', '🥈', '🥉'],
          palette: ['🥈', '🥉'],
          ops: ['append', 'remove'],
          hint: 'Which medal is in the wrong place? Take it out, then add it again at the end.',
          success: 'Clever thinking! Removing 🥉 and adding it to the end fixed the order. In a list, ORDER matters.',
        },
      ],
    },
    {
      type: 'story',
      title: 'Writing a list in Python',
      mascot: 'happy',
      picture: '[ 🍎 , 🍌 , 🍇 ]',
      paragraphs: [
        'In Python, a list starts with a square bracket [ and ends with a square bracket ].',
        'Items are separated by commas. Words need quotes: friends = ["Ali", "Mia", "Sam"]',
        'Lists can hold numbers too – no quotes needed: scores = [10, 7, 9]',
        'A list can even be empty, waiting for things to be added: basket = [] 🧺',
        'And Python can count the items for you with len (short for “length”): len(friends) gives 3.',
      ],
    },
    {
      type: 'walkthrough',
      title: 'Five boxes vs. one list',
      intro: 'Look at the difference! The top part uses five separate boxes. The bottom part uses one list. Press Run to see what the list looks like.',
      code: 'friend1 = "Ali"\nfriend2 = "Mia"\nfriend3 = "Sam"\nfriend4 = "Zoe"\nfriend5 = "Leo"\n\nfriends = ["Ali", "Mia", "Sam", "Zoe", "Leo"]\nprint(friends)\nprint(len(friends))',
      lines: [
        'The old way: a box (variable) called friend1 holding "Ali".',
        'Another separate box, friend2, holding "Mia".',
        'A third box, friend3, holding "Sam".',
        'A fourth box… this is getting long!',
        'And a fifth box. Imagine doing this for 30 friends! 😩',
        'An empty line to keep things tidy.',
        'The list way: ONE box called friends holding all five names, inside square brackets, separated by commas. Much better!',
        'Print the whole list. Python shows it with its square brackets: [\'Ali\', \'Mia\', \'Sam\', \'Zoe\', \'Leo\'].',
        'len counts the items in the list. It prints 5.',
      ],
    },
    {
      type: 'code',
      title: 'Make lists in Python',
      intro: 'Build some lists of your own! Remember: square brackets on the outside, commas between items, quotes around words.',
      exercises: [
        {
          id: 'm7-l1-c1',
          title: 'My pets list',
          task: 'Make a list called pets with THREE animals in it (any animals you like). Then print the list.',
          starter: '# Make a list called pets with three animals:\npets = \n\nprint(pets)\n',
          solution: '# Make a list called pets with three animals:\npets = ["dog", "cat", "fish"]\n\nprint(pets)\n',
          hints: [
            'A list starts with [ and ends with ].',
            'Put each animal in quotes, with commas between them.',
            'For example: pets = ["dog", "cat", "fish"]',
          ],
          check: {
            codeIncludes: ['['],
            testCode:
              'assert isinstance(pets, list), "pets should be a list – use square brackets [ ]"\nassert len(pets) == 3, "Put exactly three animals in the list"\nassert all(isinstance(p, str) for p in pets), "Animal names are words, so they need quotes"',
          },
          explanation: 'You made a list! One name, pets, holds three items.',
          concept: 'lists',
          difficulty: 1,
        },
        {
          id: 'm7-l1-c2',
          title: 'How many colours?',
          task: 'Use len to print how many colours are in the list. Don’t count them yourself – let Python do it!',
          starter: 'colours = ["red", "orange", "yellow", "green", "blue", "purple"]\n\n# Print how many colours there are:\n',
          solution: 'colours = ["red", "orange", "yellow", "green", "blue", "purple"]\n\n# Print how many colours there are:\nprint(len(colours))\n',
          hints: [
            'len(colours) counts the items.',
            'Put it inside print: print(len(colours))',
          ],
          check: {
            expectedOutput: '6',
            codeIncludes: ['len('],
          },
          explanation: 'len counted 6 items for you. If you add more colours, len will still count them correctly!',
          concept: 'lists',
          difficulty: 1,
        },
        {
          id: 'm7-l1-c3',
          title: 'A list of numbers',
          task: 'Make a list called scores that holds the numbers 10, 7 and 9 (in that order). Numbers don’t need quotes! Then print it.',
          starter: '# Make the scores list here:\n\n\nprint(scores)\n',
          solution: '# Make the scores list here:\nscores = [10, 7, 9]\n\nprint(scores)\n',
          hints: [
            'It looks like a word list, but without quotes.',
            'scores = [10, 7, 9]',
          ],
          check: {
            expectedOutput: '[10, 7, 9]',
            testCode: 'assert scores == [10, 7, 9], "scores should be the numbers 10, 7 and 9, without quotes"',
          },
          explanation: 'Lists can hold numbers as well as words. Later we’ll add them all up!',
          concept: 'lists',
          difficulty: 1,
        },
        {
          id: 'm7-l1-c4',
          title: 'Two lists, two lengths',
          task: 'Make an EMPTY list called basket. Then print len(basket) and len(snacks) – two lines.',
          starter: 'snacks = ["crisps", "apple", "biscuit", "grapes"]\n\n# Make an empty list called basket:\n\n\n# Print len(basket) and then len(snacks):\n',
          solution:
            'snacks = ["crisps", "apple", "biscuit", "grapes"]\n\n# Make an empty list called basket:\nbasket = []\n\n# Print len(basket) and then len(snacks):\nprint(len(basket))\nprint(len(snacks))\n',
          hints: [
            'An empty list is just two square brackets with nothing inside: []',
            'basket = [] and then print(len(basket)) on its own line.',
            'Finally print(len(snacks)).',
          ],
          check: {
            expectedOutput: '0\n4',
            testCode: 'assert basket == [], "basket should be an empty list: []"',
          },
          explanation: 'An empty list has 0 items. It’s like an empty shopping basket – ready to be filled!',
          concept: 'lists',
          difficulty: 2,
        },
      ],
    },
    {
      type: 'quiz',
      title: 'List quiz',
      questions: [
        {
          id: 'm7-l1-q1',
          kind: 'choice',
          prompt: 'What is a list?',
          options: [
            'One named box that holds lots of things, in order',
            'A single number',
            'A kind of robot',
          ],
          answer: 0,
          hint: 'Think of a shopping list or a class register.',
          reteach:
            'A pencil case is like a list: one case, with lots of pencils inside, lined up in a row. You carry ONE case instead of 10 loose pencils.',
          explanation: 'A list keeps many items together under one name, in order.',
          concept: 'lists',
          difficulty: 1,
          easier: {
            id: 'm7-l1-q1e',
            kind: 'choice',
            prompt: 'Which one is a list?',
            options: ['🛒 milk, eggs, bread, apples', '🍎 one apple'],
            answer: 0,
            hint: 'A list has MANY things.',
            explanation: 'The shopping list holds many items together – that’s a list!',
            concept: 'lists',
            difficulty: 1,
          },
        },
        {
          id: 'm7-l1-q2',
          kind: 'number',
          prompt: 'How many items are in this list?',
          code: 'pets = ["dog", "cat", "fish", "hamster"]',
          answer: 4,
          hint: 'Count the words in quotes. The commas help you see where each one ends.',
          reteach:
            'Count the carriages on a toy train: each carriage is one item, and the joins between them are like commas.',
          explanation: 'dog, cat, fish, hamster – 4 items. len(pets) would give 4 too.',
          concept: 'lists',
          difficulty: 1,
          easier: {
            id: 'm7-l1-q2e',
            kind: 'number',
            prompt: 'How many items are in this list?',
            code: 'fruits = ["apple", "pear"]',
            answer: 2,
            hint: 'Count the words in quotes.',
            explanation: 'apple and pear – 2 items.',
            concept: 'lists',
            difficulty: 1,
          },
          challenge: {
            id: 'm7-l1-q2c',
            kind: 'number',
            prompt: 'Careful! How many items are in this list?',
            code: 'stickers = ["star", "star", "star", "moon"]',
            answer: 4,
            hint: 'Can the same thing be in a list more than once?',
            explanation: 'Each “star” is its own item, so there are 4 items. Lists can hold the same thing many times.',
            concept: 'lists',
            difficulty: 2,
          },
        },
        {
          id: 'm7-l1-q3',
          kind: 'choice',
          prompt: 'Which line makes a correct Python list?',
          options: [
            'fruits = ["apple", "pear", "plum"]',
            'fruits = "apple, pear, plum"',
            'fruits = [apple pear plum]',
          ],
          answer: 0,
          hint: 'A list needs square brackets, commas between items, and quotes around words.',
          reteach:
            'Think of a necklace: the clasp at each end is the square bracket, each bead is an item, and the knots between beads are commas.',
          explanation:
            'The first one has everything: [ ], commas and quotes. The second is just ONE piece of text, and the third has no quotes or commas.',
          concept: 'lists',
          difficulty: 2,
        },
        {
          id: 'm7-l1-q4',
          kind: 'choice',
          prompt: 'Your class has 30 children. Why is one list of names better than 30 separate boxes?',
          options: [
            'Everything stays together under one name, so it’s easy to add, count and go through the names',
            'Lists are a nicer colour',
            'Computers can only make 3 boxes',
          ],
          answer: 0,
          hint: 'Imagine writing friend1, friend2 … all the way to friend30!',
          reteach:
            'A bookshelf keeps all your books together in a row. Imagine keeping 30 books in 30 different rooms – finding and counting them would be a nightmare!',
          explanation: 'One list is tidy: one name, easy to count with len, easy to add or remove names.',
          concept: 'lists',
          difficulty: 2,
        },
        {
          id: 'm7-l1-q5',
          kind: 'choice',
          prompt: 'Is ["Mia", "Ali"] the same list as ["Ali", "Mia"]?',
          options: ['No – the order is different, and lists keep their order', 'Yes – they have the same names'],
          answer: 0,
          hint: 'Does a list remember which item comes first?',
          reteach:
            'In a queue for the slide, being first or second matters! Two queues with the same children in a different order are different queues.',
          explanation: 'A list remembers the order of its items. Mia-then-Ali is a different list from Ali-then-Mia.',
          concept: 'lists',
          difficulty: 2,
        },
      ],
    },
  ],
  teachBack: {
    prompt: 'Can you explain what a list is, and why it is useful, to a friend who has never heard of one?',
    keyIdeas: [
      {
        label: 'A list holds many things together',
        words: ['many', 'lots', 'several', 'together', 'more than one', 'bunch', 'group', 'collection', 'all the'],
      },
      {
        label: 'The whole list has one name',
        words: ['one name', 'a name', 'name', 'called', 'one box', 'one list', 'one variable'],
      },
      {
        label: 'Items are kept in order',
        words: ['order', 'first', 'in a row', 'queue', 'line', 'next', 'after'],
      },
      {
        label: 'It is easy to add, remove and count',
        words: ['add', 'remove', 'take out', 'count', 'how many', 'len', 'easy', 'easier', 'change'],
      },
      {
        label: 'Python uses square brackets and commas',
        words: ['bracket', 'comma', 'square'],
      },
    ],
    minIdeas: 2,
    cards: [
      'A list is one named box that holds lots of items.',
      'The items stay in order: first, second, third…',
      'We can add items, remove items and count them.',
      'In Python we write a list with square brackets and commas: ["Ali", "Mia"].',
    ],
    distractorCards: ['A list can only hold one thing.', 'The order of items in a list never matters.'],
    guided: [
      {
        id: 'm7-l1-tb1',
        kind: 'choice',
        prompt: 'How many things can a list hold?',
        options: ['Lots of things', 'Only one thing'],
        answer: 0,
        hint: 'Think of a shopping list.',
        explanation: 'A list can hold lots of items.',
      },
      {
        id: 'm7-l1-tb2',
        kind: 'choice',
        prompt: 'Does a list keep its items in order?',
        options: ['Yes, it remembers the order', 'No, it mixes them up'],
        answer: 0,
        hint: 'Remember the medals 🥇🥈🥉.',
        explanation: 'Lists keep their order.',
      },
      {
        id: 'm7-l1-tb3',
        kind: 'choice',
        prompt: 'How do we write a list in Python?',
        options: ['With square brackets and commas', 'With lots of separate boxes'],
        answer: 0,
        hint: 'friends = ["Ali", "Mia"]',
        explanation: 'Square brackets on the outside, commas between items.',
      },
    ],
    example:
      'A list is like one box with a name that holds lots of things together, like a shopping list. The items stay in order: first, second, third. It is easier than lots of separate boxes, because you can add, remove and count the items. In Python you write it with square brackets and commas.',
  },
  guide: {
    objective:
      'By the end, your child can explain what a list is, give everyday examples, build and change a list by adding and removing items, write a simple Python list with square brackets and commas, and use len to count its items.',
    minutes: 35,
    materials: [
      'An egg box or ice-cube tray (a “list” with compartments)',
      'Small objects to put in it: buttons, coins, sweets or Lego bricks',
      'Paper and pen for a real shopping list',
    ],
    parentNotes: [
      {
        term: 'List',
        meaning:
          'A single named container in Python that holds many values in a particular order, for example friends = ["Ali", "Mia", "Sam"]. In other languages it is often called an array.',
      },
      {
        term: 'Item (element)',
        meaning: 'One value inside a list, such as "Mia". Programmers also call items “elements”.',
      },
      {
        term: 'Square brackets [ ]',
        meaning: 'The symbols that start and end a list in Python. An empty list is written [].',
      },
      {
        term: 'Comma',
        meaning: 'Separates the items in a list: [10, 7, 9].',
      },
      {
        term: 'String (text in quotes)',
        meaning: 'Words in Python must be inside quotes, like "dog". Numbers are written without quotes, like 10.',
      },
      {
        term: 'len',
        meaning: 'Short for “length”. len(friends) counts how many items are in the list.',
      },
      {
        term: 'Append / remove',
        meaning:
          'Append means “add to the end of the list”. Remove means “take this item out”. Your child uses these as buttons today; Lesson 3 shows how to write them in Python.',
      },
      {
        term: 'Variable',
        meaning: 'A named box holding a value (from Module 3). A list is stored in a variable too – it’s one box that holds many items.',
      },
    ],
    script: [
      'Let’s start with a question. If you wanted to remember the names of five friends, how could the computer do it? (Maybe five boxes, like we did with variables.)',
      'That works… but what if you had 30 friends? Or 1,000? We’d need 1,000 boxes with 1,000 names. That’s silly!',
      'Instead, we can put all the names into ONE list. A list is one box with a name that holds lots of items, lined up in order.',
      'You already know lots of lists: a shopping list, the class register, a playlist of songs. Each one keeps many things together.',
      'Look at this egg box. It’s one box, but it has a row of spaces. Each space holds one egg – one item. The egg box is like a list!',
      'On the screen there’s a list machine. You can add items to the end and remove items. Watch how the other items close up the gap when you remove one.',
      'Order matters in a list. The first item stays first unless we change it. Two lists with the same things in a different order are different lists.',
      'Then we’ll write lists in Python. They use square brackets on the outside and commas between the items, like friends = ["Ali", "Mia", "Sam"].',
      'Python can also count the items for us with len. Then you’ll be the teacher and explain what a list is.',
    ],
    demonstrate: [
      'Put 5 objects in an egg box in a row and say “this is my list called treasures”. Add one at the end, take one out, and show the others moving up to close the gap.',
      'On screen, do the first list task slowly, saying “add apple… to the END. Add banana… to the END.”',
      'In the medals task, think out loud: “Which one is in the wrong place? If I take out the bronze and add it again, where does it go?”',
      'In the walkthrough, cover the bottom half with your hand and show the five-box version first, then reveal the list version.',
      'Press Run on the walkthrough and point at the square brackets in the output.',
    ],
    questions: [
      {
        level: 'basic',
        q: 'What is a list?',
        answer: 'One named box that holds many items in order.',
      },
      {
        level: 'basic',
        q: 'How many items are in ["red", "blue", "green"]?',
        answer: '3.',
      },
      {
        level: 'thinking',
        q: 'Why is one list better than lots of separate variables for your friends’ names?',
        answer: 'It keeps them together under one name, so it’s easy to count, add, remove or go through them all – even if there are hundreds.',
      },
      {
        level: 'thinking',
        q: 'When we add a new item, where does it go?',
        answer: 'To the end of the list (that’s what append does).',
      },
      {
        level: 'application',
        q: 'Write a Python list called lunch with three foods in it.',
        answer: 'For example lunch = ["sandwich", "apple", "yoghurt"]. Check for square brackets, commas, and quotes around each word.',
      },
      {
        level: 'application',
        q: 'What does len(["a", "b", "c", "d"]) give?',
        answer: '4.',
      },
      {
        level: 'challenge',
        q: 'Could a list hold a mix of words and numbers, like ["Mia", 11]? When might that be useful?',
        answer: 'Yes, Python allows it. It could store a name and an age together. (Usually, though, a list holds the same kind of thing.)',
      },
    ],
    mistakes: [
      {
        mistake: 'Forgetting commas between items, like ["dog" "cat"].',
        why: 'Commas are tiny and easy to miss.',
        fix: 'Read the list aloud and say “comma” each time you see one. If you can’t say “comma” between two items, one is missing.',
      },
      {
        mistake: 'Forgetting quotes around words, like [dog, cat].',
        why: 'Children don’t yet see why words need quotes.',
        fix: 'Remind them: without quotes, Python thinks dog is the name of a variable and looks for it. Quotes mean “this is just text”.',
      },
      {
        mistake: 'Using round brackets ( ) or curly brackets { } instead of square brackets.',
        why: 'All brackets look similar to a beginner.',
        fix: 'Point to the [ ] keys on the keyboard and call them “list brackets”.',
      },
      {
        mistake: 'Thinking order doesn’t matter in a list.',
        why: 'In everyday life a “list” of things to buy often doesn’t care about order.',
        fix: 'Use the medals or a queue for the slide: being first or last really matters there.',
      },
    ],
    offline: [
      'Egg-Box List: use an egg box as a list. Call out instructions like “add a button to the end”, “remove the red button”, “how many items?”. Take turns being the computer.',
      'Human List: family members stand in a line. That line is a list called family. Someone new joins at the end (append). Someone leaves (remove). Count with len!',
      'Real Shopping List: write a real shopping list together, then rewrite it as a Python list on paper with square brackets, quotes and commas.',
    ],
    exercises: [
      'Complete all five list-machine tasks on screen.',
      'Run the walkthrough and ask your child to count the lines of code in the five-box version versus the list version.',
      'Complete the four Python list exercises.',
    ],
    homework: [
      'Write three Python lists on paper: your favourite foods, your family’s names, and three numbers you like.',
      'Find two lists at home (a recipe’s ingredients, a TV guide, a bookshelf) and explain to someone why they are lists.',
      'Make a “list” of toys on a shelf and practise adding one to the end and removing one.',
    ],
    checklist: [
      'Can explain that a list is one named box holding many items in order.',
      'Can give at least two everyday examples of lists.',
      'Can add an item to the end and remove an item using the list machine.',
      'Can write a Python list with square brackets, commas and quotes.',
      'Knows that len counts the items in a list.',
    ],
    ifStuck:
      'Use a bus. One bus has a name (“Bus 42”) and lots of seats in a row. Each passenger is an item. People get on at the back (append) and get off (remove). The bus doesn’t need a new name for every passenger – one bus carries them all. Then point to friends = [...] and say “this is the bus, the names are the passengers”.',
    extension:
      'Ask them to make two lists – fruits and vegetables – and then make a third list called lunchbox that takes one item from each. Then challenge: can a list hold other lists? Try lunch = [["apple", "pear"], ["carrot"]] and print it.',
  },
};

export default lesson;
