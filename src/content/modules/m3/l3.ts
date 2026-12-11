import type { Lesson } from '../../types';

/**
 * MODULE 3 · LESSON 3 – NUMBERS AND WORDS IN BOXES
 * Boxes can hold numbers or words (strings). Words wear quotation marks: player_name = "Sam".
 */
const lesson: Lesson = {
  id: 'm3-l3',
  moduleId: 'm3',
  title: 'Numbers and Words in Boxes',
  emoji: '🔤',
  summary: 'Boxes can hold numbers AND words. Words wear quotation marks, like "Sam".',
  concepts: ['variables', 'strings'],
  steps: [
    {
      type: 'story',
      title: 'Beep makes a player card',
      mascot: 'wave',
      picture: '🪪 player_name: "Sam"   age: 11',
      paragraphs: [
        'Beep is making a player card for a new game. It needs the player’s NAME and AGE.',
        'The box age holds a number: 11. But the box player_name holds a WORD: Sam. Boxes can hold words too!',
        'When we write a word for the computer, we put it inside quotation marks, like this: "Sam". The marks are like a coat 🧥 that says “I am text!”',
        'Programmers call text a STRING – like letters threaded on a string, one after another: S-a-m. 📿',
      ],
    },
    {
      type: 'examples',
      title: 'Numbers or words?',
      intro: 'Words wear quotation marks. Numbers don’t.',
      cards: [
        { emoji: '🧑', title: 'player_name = "Sam"', text: 'A word (a string). It wears quotation marks.' },
        { emoji: '🎂', title: 'age = 11', text: 'A number. No quotation marks needed.' },
        { emoji: '🍕', title: 'favourite_food = "pizza"', text: 'A word. You can’t do maths with pizza! 😄' },
        { emoji: '🏆', title: 'score = 100', text: 'A number. You can add points to it.' },
        { emoji: '🐶', title: 'pet = "Rex"', text: 'A word – your pet’s name.' },
        {
          emoji: '👕',
          title: 'shirt = "7"',
          text: 'Careful! In quotation marks, 7 is TEXT, like the 7 printed on a football shirt. You don’t add shirt numbers together.',
        },
      ],
    },
    {
      type: 'story',
      title: 'Why the quotation marks matter',
      mascot: 'thinking',
      picture: '"Sam" 🧥   vs   Sam 📦❓',
      paragraphs: [
        'Without quotation marks, the computer thinks a word is the NAME of a box. It goes looking for a box called Sam… and gets confused if there isn’t one! 😵',
        'With quotation marks, "Sam" is just the word Sam – a value to put inside a box.',
        'So player_name = "Sam" means “put the word Sam into the box called player_name”.',
        'Numbers like 11 don’t need quotation marks. The computer already knows 11 is a number.',
      ],
    },
    {
      type: 'variables',
      title: 'Words in boxes',
      intro: 'Some boxes hold numbers, some hold words. Type words exactly – capital letters count!',
      tasks: [
        {
          id: 'm3-l3-v1',
          instruction: 'Make a box called player_name and put the word Sam inside.',
          goal: [{ name: 'player_name', value: 'Sam' }],
          hint: 'The box name is player_name (with an underscore). The value is the word Sam, with a capital S.',
          success: 'Hello, Sam! Your box holds a word – a string. 🧑',
        },
        {
          id: 'm3-l3-v2',
          instruction: 'Make a box called pet and put the word Rex inside.',
          goal: [{ name: 'pet', value: 'Rex' }],
          hint: 'Name the box pet. Put the word Rex inside, with a capital R.',
          success: 'Woof! The pet box holds the word Rex. 🐶',
        },
        {
          id: 'm3-l3-v3',
          instruction: 'A new player has joined! Change player_name from Sam to Mia.',
          start: [{ name: 'player_name', value: 'Sam' }],
          goal: [{ name: 'player_name', value: 'Mia' }],
          hint: 'Words can change too. Replace Sam with Mia in the player_name box.',
          success: 'Welcome, Mia! A word in a box can be replaced, just like a number. 👋',
        },
        {
          id: 'm3-l3-v4',
          instruction: 'Make a hero card: a box called hero with the word Beep inside, and a box called level with the number 1 inside.',
          goal: [
            { name: 'hero', value: 'Beep' },
            { name: 'level', value: 1 },
          ],
          hint: 'Two boxes. hero holds a word (Beep). level holds a number (1).',
          success: 'Your hero card has a word AND a number. 🦸',
        },
        {
          id: 'm3-l3-v5',
          instruction: 'Pizza night! Make a box called favourite_food with the word pizza inside, and a box called slices with 8 inside.',
          goal: [
            { name: 'favourite_food', value: 'pizza' },
            { name: 'slices', value: 8 },
          ],
          hint: 'favourite_food holds the word pizza (all small letters). slices holds the number 8.',
          success: 'One word, one number, eight slices. 🍕',
        },
        {
          id: 'm3-l3-v6',
          instruction: 'Level up! Change hero to Super Beep and change level to 2.',
          start: [
            { name: 'hero', value: 'Beep' },
            { name: 'level', value: 1 },
          ],
          goal: [
            { name: 'hero', value: 'Super Beep' },
            { name: 'level', value: 2 },
          ],
          hint: 'Two changes: the word in hero becomes Super Beep (with a space and two capital letters), and the number in level becomes 2.',
          success: 'SUPER BEEP, level 2! A word can even have a space inside it. 🚀',
        },
      ],
    },
    {
      type: 'story',
      title: 'Numbers do maths, words join up',
      mascot: 'surprised',
      picture: '2 + 3 = 5    "2" + "3" = "23"',
      paragraphs: [
        'Numbers can do maths: 2 + 3 makes 5. ➕',
        'Words can be joined with +: "ice" + "cream" makes "icecream". 🍦 The + glues them end to end!',
        'So what does "2" + "3" make? Not 5… it makes "23"! The quotation marks turned them into text, so they get glued. 🤯',
        'That’s why it matters whether a box holds a number or a word.',
      ],
    },
    {
      type: 'walkthrough',
      title: 'Numbers and words in Python',
      intro: 'Here is Beep’s player card in real Python. Read each line, then press Run to see what it prints!',
      code: 'player_name = "Sam"\nage = 11\nprint(player_name)\nprint(age)\nprint("ice" + "cream")',
      lines: [
        'Make a box called player_name and put the WORD Sam inside. The quotation marks show it is text (a string).',
        'Make a box called age and put the NUMBER 11 inside. Numbers don’t need quotation marks.',
        'Show what is inside player_name. It prints Sam – without the quotation marks, because they were only the coat!',
        'Show what is inside age. It prints 11.',
        'Glue two words together with + and show the result: icecream.',
      ],
    },
    {
      type: 'quiz',
      title: 'Number or word?',
      intro: 'Look carefully for the quotation marks!',
      questions: [
        {
          id: 'm3-l3-q1',
          kind: 'choice',
          prompt: 'Which one is a WORD (a string)?',
          options: ['42', '"Sam"', '7'],
          answer: 1,
          hint: 'Look for the quotation marks – the coat that text wears.',
          reteach:
            'On a birthday cake, the candles are a number (how old you are), but the writing in icing, like “Happy Birthday”, is words. In code, words wear quotation marks.',
          explanation: '"Sam" has quotation marks, so it is a string (text). 42 and 7 are numbers.',
          concept: 'strings',
          difficulty: 1,
          easier: {
            id: 'm3-l3-q1e',
            kind: 'choice',
            prompt: 'Is "pizza" a number or a word?',
            picture: '🍕',
            options: ['A number', 'A word'],
            answer: 1,
            hint: 'Can you count with pizza?',
            explanation: '"pizza" is a word (a string). It wears quotation marks.',
            concept: 'strings',
            difficulty: 1,
          },
        },
        {
          id: 'm3-l3-q2',
          kind: 'choice',
          prompt: 'Which line puts the word Mia into the box player_name?',
          options: ['player_name = "Mia"', 'player_name = Mia', '"player_name" = Mia'],
          answer: 0,
          hint: 'The box name has no quotation marks. The WORD you put inside does.',
          reteach:
            'A label on a jar is not in a speech bubble, but the note you put inside is. The box name is the label; the word "Mia" is the note inside.',
          explanation:
            'player_name = "Mia" puts the word Mia into the box. Without quotes, the computer would look for a box called Mia!',
          concept: 'strings',
          difficulty: 2,
        },
        {
          id: 'm3-l3-q3',
          kind: 'choice',
          prompt: 'What does "ice" + "cream" make?',
          picture: '🧊 ➕ 🥛 = ❓',
          options: ['"icecream"', '"ice cream" with a space in the middle', 'A number', 'An error'],
          answer: 0,
          hint: '+ glues words end to end. Does it add a space?',
          reteach:
            'Two train carriages coupled together: they join right up against each other, with nothing in between. + joins words the same way.',
          explanation: '+ glues strings together exactly as they are, with no space: "icecream".',
          concept: 'strings',
          difficulty: 2,
          challenge: {
            id: 'm3-l3-q3c',
            kind: 'choice',
            prompt: 'What does "2" + "3" make?',
            options: ['5', '"23"', '"5"'],
            answer: 1,
            hint: 'Look at the quotation marks. Are these numbers or words?',
            explanation: 'With quotation marks, "2" and "3" are text, so + glues them: "23". Only real numbers add up to 5.',
            concept: 'strings',
            difficulty: 3,
          },
        },
        {
          id: 'm3-l3-q4',
          kind: 'number',
          prompt: 'What number is inside age at the end?',
          code: 'age = 11\nage = age + 1',
          answer: 12,
          hint: 'age holds a NUMBER, so + does real maths.',
          reteach:
            'On your birthday you look at your age (11), add 1, and now you are 12. The number grows by one.',
          explanation: 'age is a number, so age + 1 does maths: 11 + 1 = 12.',
          concept: 'variables',
          difficulty: 1,
        },
        {
          id: 'm3-l3-q5',
          kind: 'choice',
          prompt: 'Which box should hold a WORD instead of a number?',
          options: ['score', 'lives', 'pet_name', 'apples'],
          answer: 2,
          hint: 'Which one would you answer with letters, not digits?',
          reteach:
            'On a library card there is your name (letters) and a card number (digits). Some information is words, some is numbers.',
          explanation: 'A pet’s name, like "Rex", is a word. score, lives and apples are all counted with numbers.',
          concept: 'strings',
          difficulty: 1,
          easier: {
            id: 'm3-l3-q5e',
            kind: 'choice',
            prompt: 'Your favourite colour is blue. Is that a number or a word?',
            picture: '🔵',
            options: ['A number', 'A word'],
            answer: 1,
            hint: 'Do you write blue with letters or digits?',
            explanation: 'blue is a word, so in code it would be the string "blue".',
            concept: 'strings',
            difficulty: 1,
          },
        },
        {
          id: 'm3-l3-q6',
          kind: 'text',
          prompt: 'player_name = "Sam". What does print(player_name) show on the screen? Type it.',
          code: 'player_name = "Sam"\nprint(player_name)',
          answer: 'Sam',
          accept: ['"Sam"'],
          hint: 'print shows what is INSIDE the box.',
          reteach:
            'If you open a lunchbox labelled “lunch”, you see the sandwich, not the label. print shows the value inside the box, not the box’s name.',
          explanation: 'print shows the value inside player_name: Sam. (The quotation marks are not printed – they were just the coat.)',
          concept: 'strings',
          difficulty: 2,
        },
      ],
    },
  ],
  teachBack: {
    prompt: 'Can you explain to a friend the difference between a box that holds a number and a box that holds a word?',
    keyIdeas: [
      {
        label: 'Boxes can hold numbers or words',
        words: ['number', 'word', 'text', 'string', 'letters'],
      },
      {
        label: 'Words need quotation marks',
        words: ['quotation', 'quote', 'speech marks', 'inverted commas', 'marks', 'coat'],
      },
      {
        label: 'Numbers do maths, words just join together',
        words: ['maths', 'math', 'add', 'plus', 'join', 'glue', 'stick together', 'icecream', 'ice cream', '23'],
      },
    ],
    minIdeas: 2,
    cards: [
      'A box can hold a number or a word.',
      'Words are called strings.',
      'Strings wear quotation marks, like "Sam".',
      'Numbers can do maths, but + just glues words together.',
    ],
    distractorCards: ['Numbers always need quotation marks.', '"2" + "3" makes 5.'],
    guided: [
      {
        id: 'm3-l3-tb1',
        kind: 'choice',
        prompt: 'What do programmers call text, like "Sam"?',
        options: ['A string', 'A number', 'A loop'],
        answer: 0,
        hint: 'Letters threaded together like beads…',
        explanation: 'Text is called a string.',
      },
      {
        id: 'm3-l3-tb2',
        kind: 'choice',
        prompt: 'How does the computer know "Sam" is a word and not a box name?',
        options: ['The quotation marks', 'The capital S'],
        answer: 0,
        hint: 'What coat does text wear?',
        explanation: 'Quotation marks tell the computer it is text, not the name of a box.',
      },
      {
        id: 'm3-l3-tb3',
        kind: 'choice',
        prompt: 'What does "ice" + "cream" make?',
        options: ['"icecream"', 'A number'],
        answer: 0,
        hint: '+ glues words.',
        explanation: '+ glues strings end to end: "icecream".',
      },
    ],
    example:
      'A box can hold a number, like age = 11, or a word, like player_name = "Sam". Words are called strings and they need quotation marks around them. Numbers can do maths, but words just join together, so "ice" + "cream" makes icecream.',
  },
  guide: {
    objective:
      'By the end, your child can store both numbers and words in variables, explain that words (strings) need quotation marks, predict that numbers add up while words join together, and read a short Python program that uses both.',
    minutes: 35,
    materials: [
      'A few labelled boxes or cups from the last lessons',
      'Sticky notes: some with numbers, some with words',
      'Two pens of different colours (one for numbers, one for words)',
    ],
    parentNotes: [
      {
        term: 'String',
        meaning:
          'Programmers’ name for text – letters, words or sentences – like "Sam" or "pizza". It is called a string because the characters are strung together like beads.',
      },
      {
        term: 'Quotation marks ( " " )',
        meaning:
          'In Python, text must be inside quotation marks: "Sam". Without them, Python thinks Sam is the name of a variable and gives an error if none exists.',
      },
      {
        term: 'Number (integer)',
        meaning: 'A whole number like 11 or 100, written without quotation marks. Numbers can be used for maths.',
      },
      {
        term: 'Joining strings (concatenation)',
        meaning: 'Using + with two strings glues them together: "ice" + "cream" gives "icecream". With numbers, + adds instead.',
      },
      {
        term: 'print',
        meaning: 'A Python instruction that shows a value on the screen. print(player_name) shows Sam – without the quotation marks.',
      },
      {
        term: 'Variable',
        meaning: 'A named box that holds a value. The value can be a number or a string.',
      },
    ],
    script: [
      'So far our boxes have held numbers. Today we find out that boxes can hold WORDS too!',
      'Imagine a game asks for your name. Where does it keep it? In a box! The box might be called player_name, and inside is the word Sam.',
      'But here’s a problem. If I just write Sam, the computer thinks Sam is the NAME of a box and goes looking for it. So we put words inside quotation marks: "Sam". The quotation marks are like a coat that says “I’m text!”',
      'Programmers call text a STRING – like letters on a string of beads. Numbers like 11 don’t need a coat; the computer knows they are numbers.',
      'Here’s a fun puzzle: 2 + 3 makes 5. But what does "2" + "3" make? The quotation marks turn them into text, and + glues text together – so you get "23"!',
      'On the screen, you’ll put words and numbers into boxes. Capital letters count, so type carefully.',
      'Then we’ll read a little Python program that uses both a word and a number, and press Run to see what happens.',
      'At the end you’ll be the teacher and explain the difference between a number box and a word box.',
    ],
    demonstrate: [
      'Write "Sam" on a sticky note WITH big quotation marks, and 11 on another without. Put them in boxes labelled player_name and age.',
      'Act out “no coat”: say “player_name = Sam” and pretend to search the room for a box called Sam, looking confused.',
      'Write "ice" and "cream" on two notes and physically stick them together to show joining.',
      'In the walkthrough, ask your child to predict each printed line before pressing Run.',
    ],
    questions: [
      {
        level: 'basic',
        q: 'What is a string?',
        answer: 'Text – letters, words or sentences – stored in quotation marks, like "Sam".',
      },
      {
        level: 'basic',
        q: 'Which needs quotation marks: 11 or Sam?',
        answer: 'Sam, because it is text. 11 is a number and doesn’t need them.',
      },
      {
        level: 'thinking',
        q: 'What goes wrong if you write player_name = Sam without quotation marks?',
        answer: 'The computer thinks Sam is the name of another box. If there isn’t one, it gives an error.',
      },
      {
        level: 'thinking',
        q: 'Why does "2" + "3" make "23" and not 5?',
        answer: 'The quotation marks make them text. + glues text together instead of adding numbers.',
      },
      {
        level: 'application',
        q: 'Make a player card for yourself: which boxes would hold words and which would hold numbers?',
        answer: 'Words: player_name, favourite_food, pet. Numbers: age, score, level. (Any sensible split.)',
      },
      {
        level: 'challenge',
        q: 'A football shirt has the number 7 on it. Should it be stored as 7 or "7"? Why?',
        answer: 'Probably "7", because you never do maths with shirt numbers – it is more like a label. Either can be argued; the important thing is knowing the difference.',
      },
    ],
    mistakes: [
      {
        mistake: 'Forgetting the quotation marks around words.',
        why: 'In normal writing, words don’t need quotation marks.',
        fix: 'Use the “coat” idea every time: words go outside in a coat. Point at each word value and ask “where’s its coat?”',
      },
      {
        mistake: 'Putting quotation marks around the box NAME ("player_name" = "Sam").',
        why: 'Once they learn about quotes, children put them everywhere.',
        fix: 'Explain: the name is the label on the box, never in a coat. Only the value that goes inside can be text.',
      },
      {
        mistake: 'Not matching capital letters (sam instead of Sam).',
        why: 'People don’t usually notice capitals.',
        fix: 'Explain that to a computer, S and s are different letters. Compare the two carefully together.',
      },
    ],
    offline: [
      'Number or word sort: write 10 values on cards (11, "Sam", 100, "pizza", "7", 3…). Your child sorts them into a number pile and a string pile.',
      'Glue game: write short words on paper strips. Your child “adds” them with sticky tape to make new words ("sun" + "flower", "foot" + "ball").',
      'Player cards: each family member makes a paper player card with boxes for name, age, favourite food and score – words in one colour, numbers in another.',
    ],
    exercises: [
      'Complete all six “Words in boxes” tasks, typing words exactly.',
      'Predict the output of the walkthrough program before pressing Run.',
      'Answer the Number or word? quiz and explain the "2" + "3" puzzle in your own words.',
    ],
    homework: [
      'Write a “player card” for three family members as boxes, e.g. player_name = "Mum", age = 40.',
      'Find three things that are numbers and three that are words on a cereal box or game box. Write them as boxes.',
    ],
    checklist: [
      'Can store words and numbers in boxes.',
      'Remembers quotation marks around words but not around numbers or box names.',
      'Knows that text is called a string.',
      'Can predict that "ice" + "cream" makes "icecream" and "2" + "3" makes "23".',
      'Knows print(player_name) shows the value, without quotation marks.',
    ],
    ifStuck:
      'Use parcels. A parcel has an address label (the box name) and something inside. If what’s inside is a letter you write, you put it in an envelope (the quotation marks) so the post office knows it is a message, not another address. Numbers are like coins – you can drop them straight in.',
    extension:
      'Show that + can build sentences: "Hello, " + "Sam" makes "Hello, Sam" (point out the space inside the first string). Ask your child to predict what "ha" + "ha" + "ha" makes, and to make a box called greeting that joins "Good morning, " with their own name.',
  },
};

export default lesson;
