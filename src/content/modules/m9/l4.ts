import type { Lesson } from '../../types';

/**
 * M9 L4 – TALKING TO YOUR PROGRAM
 * input() to ask questions, why input always gives text, and int() to turn text into numbers.
 * Exercises use check.inputs (the checker types the answers automatically) and outputIncludes.
 */
const lesson: Lesson = {
  id: 'm9-l4',
  moduleId: 'm9',
  title: 'Talking to Your Program',
  emoji: '💬',
  summary: 'Make your program ask questions, listen to the answers – and turn typed numbers into real numbers!',
  concepts: ['python-input', 'strings', 'variables', 'python-basics'],
  steps: [
    {
      type: 'story',
      title: 'A program that listens',
      mascot: 'wave',
      picture: '🗣️ ➜ 💻 ➜ 💬',
      paragraphs: [
        'So far our programs could TALK (with print), but they never LISTENED. That’s a bit rude, isn’t it? 😄',
        'Today we learn input(). It lets your program ask a question and then WAIT while you type an answer.',
        'When you press Enter, your answer is put into a variable, so the program can use it – to say your name, do a sum, or tell a story about you!',
        'There is one sneaky surprise about input… but we will find out about that soon. 🕵️',
      ],
    },
    {
      type: 'examples',
      title: 'Programs that ask questions',
      intro: 'You meet “input” every day, even without a computer.',
      cards: [
        {
          emoji: '🍽️',
          title: 'A waiter',
          text: '“What would you like to eat?” The waiter waits, listens, and writes your answer down. That’s input!',
        },
        {
          emoji: '🎤',
          title: 'A quiz host',
          text: 'The host asks a question, waits for your answer, and then decides if it is right.',
        },
        {
          emoji: '🎟️',
          title: 'A ticket machine',
          text: '“How many tickets?” You type 3. The machine uses your number to work out the price.',
        },
        {
          emoji: '📝',
          title: 'Input always gives TEXT',
          text: 'Even if you type 12, input gives back "12" – text, like a number written on paper. You can’t do sums with writing!',
        },
        {
          emoji: '🔄',
          title: 'int() makes a real number',
          text: 'int("12") turns the text "12" into the real number 12. Now you CAN do maths with it.',
        },
      ],
    },
    {
      type: 'story',
      title: 'How input() works',
      mascot: 'thinking',
      picture: 'name = input("What is your name? ")',
      paragraphs: [
        'Look at the line in the picture. The words in quotes are the QUESTION. Python shows it in the output panel.',
        'Then the program stops and waits. ⏳ A box appears where you type your answer. Press Enter when you are done.',
        'Your answer goes into the variable on the left – here, name. Now you can use it: print("Hello, " + name).',
        'Tip: put a space at the end of the question, inside the quotes, so the answer doesn’t stick to the question mark.',
        'When you press Check, the checker types example answers for you automatically – so don’t be surprised to see names like Sam!',
      ],
    },
    {
      type: 'code',
      title: 'Ask and answer',
      intro: 'Press Run, type an answer when the program asks, and press Enter. Then press Check!',
      exercises: [
        {
          id: 'm9-l4-c1',
          title: 'Hello, you!',
          task: 'This program asks for a name but never uses it! Change the print so it greets the person by name, like this: Hello, Sam!',
          starter: `name = input("What is your name? ")
print("Hello!")`,
          solution: `name = input("What is your name? ")
print("Hello, " + name + "!")`,
          hints: [
            'The answer is stored in the variable name. Use it in the print.',
            'Glue three strings: "Hello, " then name then "!"',
            'print("Hello, " + name + "!")   (or with an f-string: print(f"Hello, {name}!"))',
          ],
          check: { inputs: ['Sam'], outputIncludes: ['Hello, Sam!'], codeIncludes: ['input('] },
          explanation: 'Your program listened! The name you typed went into the variable name, and print used it.',
          concept: 'python-input',
          difficulty: 1,
        },
        {
          id: 'm9-l4-c2',
          title: 'Echo cave',
          task: 'Make a cave echo that gets quieter. Print the word 3 times: first in CAPITALS, then exactly as typed, then in small letters.',
          starter: `word = input("Shout into the cave: ")
print(word)`,
          solution: `word = input("Shout into the cave: ")
print(word.upper())
print(word)
print(word.lower())`,
          hints: [
            'You need three print lines, one for each echo.',
            'Use the string tricks from last lesson: word.upper() and word.lower()',
            'print(word.upper()) then print(word) then print(word.lower())',
          ],
          check: { inputs: ['Hello'], outputIncludes: ['HELLO', 'Hello', 'hello'], codeIncludes: ['.upper()', '.lower()'] },
          explanation: 'HELLO… Hello… hello… The answer from input is a string, so all your string tricks work on it! 🏔️',
          concept: 'python-input',
          difficulty: 1,
        },
      ],
    },
    {
      type: 'walkthrough',
      title: 'The sneaky surprise: text is not a number',
      intro:
        'Here we PRETEND someone typed 12 into input(). Watch what happens when we try to add it – then see how int() saves the day. Press Run!',
      code: `typed = "12"
print(typed + typed)
number = int(typed)
print(number + number)
print(type(typed))
print(type(number))`,
      lines: [
        'Pretend someone typed 12. input() ALWAYS gives text, so it is "12" – with quotes.',
        'Text + text GLUES: "12" + "12" shows 1212. That’s not a sum at all!',
        'int() turns the text "12" into the real number 12, and we keep it in a box called number.',
        'Now it is a real number, so + does maths: 12 + 12 shows 24. 🎉',
        `type() tells you what kind of thing is in a box. <class 'str'> means string – text.`,
        `<class 'int'> means integer – a whole number you can do maths with.`,
      ],
    },
    {
      type: 'code',
      title: 'Numbers from the keyboard',
      intro: 'Whenever you want to do maths with an answer, wrap input() in int(). Watch out for sneaky bugs!',
      exercises: [
        {
          id: 'm9-l4-c3',
          title: 'Fix the age bug',
          task: 'Type 11 and this program crashes with a TypeError. Fix it with int() so it prints: Next year you will be 12',
          starter: `age = input("How old are you? ")
next_year = age + 1
print("Next year you will be", next_year)`,
          solution: `age = int(input("How old are you? "))
next_year = age + 1
print("Next year you will be", next_year)`,
          hints: [
            'The TypeError means Python is trying to add text ("11") and a number (1).',
            'Turn the answer into a number straight away by wrapping input(...) inside int(...).',
            'Change the first line to: age = int(input("How old are you? "))',
          ],
          check: { inputs: ['11'], outputIncludes: ['Next year you will be 12'], codeIncludes: ['int('] },
          explanation: 'int() turned "11" into 11, so age + 1 could do real maths. Happy almost-birthday! 🎂',
          concept: 'python-input',
          difficulty: 2,
        },
        {
          id: 'm9-l4-c4',
          title: 'The doubling machine',
          task: 'Type 21 and this program says Double is 2121 – a sneaky bug with NO error message! Fix it so it says Double is 42.',
          starter: `number = input("Give me a number: ")
print("Double is", number * 2)`,
          solution: `number = int(input("Give me a number: "))
print("Double is", number * 2)`,
          hints: [
            'Remember: "ha" * 2 gives haha. What does "21" * 2 give?',
            'The answer from input is text, so * repeats it. Make it a real number first.',
            'Change the first line to: number = int(input("Give me a number: "))',
          ],
          check: { inputs: ['21'], outputIncludes: ['Double is 42'], codeIncludes: ['int('] },
          explanation:
            'Not every bug shows an error! "21" * 2 repeats the text, but 21 * 2 does maths. Always check the output makes sense.',
          concept: 'python-input',
          difficulty: 2,
        },
        {
          id: 'm9-l4-c5',
          title: 'How many days old?',
          task: 'Ask for an age and work out roughly how many days old the person is (age times 365). For 11 it should print: You are about 4015 days old!',
          starter: `age = int(input("How old are you? "))
days = 0
print(f"You are about {days} days old!")`,
          solution: `age = int(input("How old are you? "))
days = age * 365
print(f"You are about {days} days old!")`,
          hints: [
            'There are about 365 days in a year.',
            'days should be the age times 365. Use the variable age, not a number you typed in.',
            'Change the second line to: days = age * 365',
          ],
          check: { inputs: ['11'], outputIncludes: ['You are about 4015 days old!'], codeIncludes: ['365', '*'] },
          explanation: 'Because age is a real number (thanks to int), you can do any maths with it. Try your own age!',
          concept: 'python-input',
          difficulty: 2,
        },
        {
          id: 'm9-l4-c6',
          title: 'Sweet sharing machine',
          task: 'Ask how many sweets there are AND how many friends. Then print how many whole sweets each friend gets and how many are left over, like: Each friend gets 3 and Left over: 2',
          starter: `sweets = int(input("How many sweets? "))
# Ask how many friends there are (remember int!)

# Work out each and left with // and %, then print them`,
          solution: `sweets = int(input("How many sweets? "))
# Ask how many friends there are (remember int!)
friends = int(input("How many friends? "))
# Work out each and left with // and %, then print them
each = sweets // friends
left = sweets % friends
print("Each friend gets", each)
print("Left over:", left)`,
          hints: [
            'Copy the first line and change it to ask about friends: friends = int(input("How many friends? "))',
            'Whole sweets each: sweets // friends. Leftovers: sweets % friends.',
            'Then print them: print("Each friend gets", each) and print("Left over:", left)',
          ],
          check: {
            inputs: ['17', '5'],
            outputIncludes: ['Each friend gets 3', 'Left over: 2'],
            codeIncludes: ['//', '%'],
          },
          explanation:
            'Two questions, two numbers, two answers! 17 sweets for 5 friends: 3 each, 2 left over. Your program works for ANY numbers now.',
          concept: 'python-input',
          difficulty: 3,
        },
        {
          id: 'm9-l4-c7',
          title: 'Silly story maker',
          task: 'Ask for an animal, a food and a number. Then print two lines, like: Once upon a time, a dragon ate 3 bowls of spaghetti. and Then it ate 3 more! That makes 6 bowls! (using the answers the player typed).',
          starter: `# Plan:
# 1. Ask for an animal
# 2. Ask for a food
# 3. Ask for a number (make it a real number with int!)
# 4. Print the story with f-strings
animal = input("Name an animal: ")`,
          solution: `# Plan:
# 1. Ask for an animal
# 2. Ask for a food
# 3. Ask for a number (make it a real number with int!)
# 4. Print the story with f-strings
animal = input("Name an animal: ")
food = input("Name a food: ")
number = int(input("Pick a number: "))
print(f"Once upon a time, a {animal} ate {number} bowls of {food}.")
print(f"Then it ate {number} more! That makes {number * 2} bowls!")`,
          hints: [
            'Add two more input lines: one for food, and one for the number (wrapped in int).',
            'Use an f-string: f"Once upon a time, a {animal} ate {number} bowls of {food}."',
            'For the second line, do maths inside the curly brackets: {number * 2}',
          ],
          check: {
            inputs: ['dragon', 'spaghetti', '3'],
            outputIncludes: ['a dragon ate 3 bowls of spaghetti', 'That makes 6 bowls'],
            codeIncludes: ['input(', 'int('],
          },
          explanation:
            'A program that writes a different story for every player! Text answers went straight into the story, and the number answer did maths. 🐉🍝',
          concept: 'python-input',
          difficulty: 3,
        },
      ],
    },
    {
      type: 'quiz',
      title: 'Predict what happens',
      intro: 'Imagine you are the person typing. What will the program do?',
      questions: [
        {
          id: 'm9-l4-q1',
          kind: 'choice',
          prompt: 'What kind of thing does input() ALWAYS give back?',
          options: ['Text (a string) – even if you type a number', 'Always a number', 'Nothing at all'],
          answer: 0,
          hint: 'Remember the sneaky surprise: typed = "12".',
          reteach:
            'If you write the number 5 on a sticky note, the note is still just paper with writing on it. input gives you the note, not the number.',
          explanation: 'input() always gives a string. To do maths with it, turn it into a number with int().',
          concept: 'python-input',
          difficulty: 1,
          easier: {
            id: 'm9-l4-q1e',
            kind: 'choice',
            prompt: 'What does input() do?',
            options: ['Asks a question and waits for the person to type', 'Draws a picture'],
            answer: 0,
            hint: 'Think of the waiter asking for your order.',
            explanation: 'input() shows a question, waits for an answer, and gives the answer back.',
            concept: 'python-input',
            difficulty: 1,
          },
        },
        {
          id: 'm9-l4-q2',
          kind: 'choice',
          prompt: 'The person types 5. What is printed after the question?',
          code: 'x = input("Number? ")\nprint(x + x)',
          options: ['10', '55', 'An error'],
          answer: 1,
          hint: 'x is text: "5". What does + do with two pieces of text?',
          reteach: 'If you tape a paper card saying “5” next to another card saying “5”, you see 55 – not 10.',
          explanation: '"5" + "5" glues the text together: 55. No maths happens, because x is a string.',
          concept: 'python-input',
          difficulty: 2,
        },
        {
          id: 'm9-l4-q3',
          kind: 'number',
          prompt: 'Now with int(). The person types 5. What number is printed?',
          code: 'x = int(input("Number? "))\nprint(x + x)',
          answer: 10,
          hint: 'int() turned the text into a real number.',
          reteach: 'Swapping a paper “5” card for 5 real coins: now you can add them up and get 10 coins.',
          explanation: 'int("5") is the number 5, so x + x is 5 + 5 = 10.',
          concept: 'python-input',
          difficulty: 1,
        },
        {
          id: 'm9-l4-q4',
          kind: 'number',
          prompt: 'What does this print?',
          code: 'age = int("12")\nprint(age + 1)',
          answer: 13,
          hint: 'int("12") is the real number 12.',
          reteach: 'A shop label says “12 years” – once you read it as the number 12, you can add 1 to get 13.',
          explanation: 'int turns "12" into 12, and 12 + 1 is 13.',
          concept: 'python-input',
          difficulty: 1,
          challenge: {
            id: 'm9-l4-q4c',
            kind: 'choice',
            prompt: 'Tricky! What does this print?',
            code: 'print("7" * 3)',
            options: ['21', '777', 'An error'],
            answer: 1,
            hint: '"7" has quotes – is it text or a number?',
            explanation: '"7" is text, and * repeats text: 777. Only the number 7 would give 21.',
            concept: 'strings',
            difficulty: 3,
          },
        },
        {
          id: 'm9-l4-q5',
          kind: 'choice',
          prompt: 'Which line asks for a number you can do maths with?',
          options: ['age = int(input("Age? "))', 'age = input(int("Age? "))', 'age = input("Age? ") + 1'],
          answer: 0,
          hint: 'First input asks the question, THEN int turns the answer into a number. Which one is on the outside?',
          reteach:
            'You first catch the ball (input), THEN throw it (int). In code, the thing that happens first goes on the inside.',
          explanation: 'input("Age? ") runs first and gives text. int( … ) wrapped around it turns that text into a number.',
          concept: 'python-input',
          difficulty: 2,
          easier: {
            id: 'm9-l4-q5e',
            kind: 'choice',
            prompt: 'int() turns text into…',
            options: ['a number', 'a picture', 'capital letters'],
            answer: 0,
            hint: 'int is short for “integer”.',
            explanation: 'int() turns text like "12" into the whole number 12.',
            concept: 'python-input',
            difficulty: 1,
          },
        },
        {
          id: 'm9-l4-q6',
          kind: 'choice',
          prompt: 'The person types Zoe. What is printed after the question?',
          code: 'name = input("Name? ")\nprint("Hi " + name.upper())',
          options: ['Hi ZOE', 'Hi Zoe', 'HI ZOE', 'Hi name'],
          answer: 0,
          hint: 'Only the name gets the .upper() trick.',
          reteach: 'If only one word on a poster is written in capitals, the rest stays normal. .upper() only changes name.',
          explanation: 'name is "Zoe", so name.upper() is "ZOE". "Hi " stays the same: Hi ZOE.',
          concept: 'strings',
          difficulty: 2,
        },
      ],
    },
  ],
  teachBack: {
    prompt: 'Can you explain to a friend how a Python program asks a question, and how to use the answer in a sum?',
    keyIdeas: [
      {
        label: 'input() asks a question and waits',
        words: ['input', 'ask', 'question', 'wait', 'type', 'answer'],
      },
      {
        label: 'The answer goes into a variable',
        words: ['variable', 'box', 'store', 'save', 'keep', 'remember', 'goes into'],
      },
      {
        label: 'input always gives text, not a number',
        words: ['text', 'string', 'words', 'not a number', 'quote', 'writing'],
      },
      {
        label: 'int() turns text into a real number',
        words: ['int', 'convert', 'turn it into', 'turn into', 'change it into', 'integer', 'real number', 'whole number'],
      },
    ],
    minIdeas: 2,
    cards: [
      'Use input() to ask a question.',
      'The program waits while the person types an answer.',
      'The answer goes into a variable, but it is text.',
      'Wrap it in int() to turn it into a number, then do the sum.',
    ],
    distractorCards: ['input() always gives a number.', '"5" + "5" gives 10.'],
    guided: [
      {
        id: 'm9-l4-tb1',
        kind: 'choice',
        prompt: 'Which word makes a program ask a question?',
        options: ['input', 'print'],
        answer: 0,
        hint: 'print talks, … listens.',
        explanation: 'input asks and listens. print only talks.',
      },
      {
        id: 'm9-l4-tb2',
        kind: 'choice',
        prompt: 'You type 7 into input(). What does the program get?',
        options: ['The text "7"', 'The number 7'],
        answer: 0,
        hint: 'Remember the sneaky surprise!',
        explanation: 'input always gives text, so it is "7".',
      },
      {
        id: 'm9-l4-tb3',
        kind: 'choice',
        prompt: 'How do you turn "7" into a number you can add?',
        options: ['int("7")', '"7" + 0'],
        answer: 0,
        hint: 'Which one did we use in the age bug?',
        explanation: 'int() converts text into a whole number.',
      },
    ],
    example:
      'You use input to ask a question, and the program waits for you to type an answer. The answer goes into a variable. But input always gives text, even if you type a number, so you use int to turn it into a real number. Then you can do sums with it.',
  },
  guide: {
    objective:
      'By the end, your child can write programs that ask questions with input(), store and use the answers, explain why input always gives text, and use int() to turn typed numbers into real numbers for maths.',
    minutes: 40,
    materials: [
      'A notepad and pen (for playing “waiter”)',
      'A few paper cards with numbers written on them',
      'Some coins or counters',
    ],
    parentNotes: [
      {
        term: 'input()',
        meaning:
          'Python’s instruction for asking the person at the keyboard a question. It shows the question, PAUSES the program until the person types an answer and presses Enter, then gives that answer back.',
      },
      {
        term: 'Prompt',
        meaning:
          'The question text inside input("…"). It is shown on screen before the person types. A space at the end keeps the typed answer from touching the question.',
      },
      {
        term: 'Storing the answer',
        meaning: 'name = input("What is your name? ") puts whatever was typed into a variable called name, so the program can use it later.',
      },
      {
        term: 'String vs integer',
        meaning:
          'A string is text ("12"); an integer is a whole number (12). They look the same on screen but behave differently: "12" + "12" glues to "1212", while 12 + 12 adds to 24.',
      },
      {
        term: 'Why input gives text',
        meaning:
          'The keyboard sends characters, so Python can’t know whether you meant a number or a word. It always hands back text and lets the programmer decide.',
      },
      {
        term: 'int()',
        meaning:
          'Converts text that looks like a whole number into a real number: int("12") is 12. Usually written around input: age = int(input("How old are you? ")).',
      },
      {
        term: 'type()',
        meaning: 'Shows what kind of value something is. <class \'str\'> means text; <class \'int\'> means whole number.',
      },
      {
        term: 'TypeError',
        meaning: 'Appears when text and numbers are mixed in a way Python can’t handle, e.g. "11" + 1. Usually fixed with int().',
      },
      {
        term: 'ValueError',
        meaning:
          'Appears if int() is given text that isn’t a number, e.g. typing “ten” or “3.5” when the program expects a whole number. It is not a bug in the program – just type a whole number.',
      },
      {
        term: 'Automatic check inputs',
        meaning:
          'When your child presses Check, the app automatically “types” example answers (like Sam, 11 or 21) into the program to test it. That is why those names and numbers appear.',
      },
      {
        term: 'f-string',
        meaning: 'Text with f before the quotes; anything in {curly brackets} is filled in, e.g. f"Hello, {name}!". Taught in the previous lesson.',
      },
    ],
    script: [
      '(Pick up a notepad.) Let’s play restaurant. I am the waiter. “What would you like to eat?” (Wait for the answer and write it down.) I asked a question, I waited, and I wrote your answer down so I can remember it. That is exactly what input does in Python.',
      'Until now, our programs could only talk with print. Today they will listen. input("What is your name? ") shows the question, waits for you to type, and gives back your answer.',
      'We store the answer in a variable: name = input("What is your name? "). Then we can use it, for example print("Hello, " + name).',
      'Now the sneaky surprise. (Hold up a paper card with 5 written on it.) Is this card a number, or is it writing? It is writing! You can’t add two cards together and get 10 – you just get two cards side by side: 55.',
      'input always gives back writing – text – even if you type a number. So if we want to do maths, we must turn the text into a real number. The tool for that is int(). (Swap the card for 5 real coins.) Now we can add!',
      'We usually write it in one line: age = int(input("How old are you? ")). input asks first, then int turns the answer into a number.',
      'Some bugs show an error, like the TypeError in the age program. But some bugs are sneaky and show NO error – like the doubling machine that says 2121. Always check that your output makes sense.',
      'When you press Check, the app will type pretend answers for you, like the name Sam. That is how it tests your program.',
      'At the end, you will be the teacher and explain how a program asks a question and uses the answer in a sum.',
    ],
    demonstrate: [
      'Play waiter with a notepad: ask, wait, write down the answer. Connect each part to input, the pause, and the variable.',
      'Run the “Hello, you!” starter, type your own name, and show that the program ignores it. Then fix it together.',
      'Hold up two paper “5” cards side by side to show 55, then swap for coins to show 10. Run the walkthrough to see 1212 and 24.',
      'In the doubling machine, run the buggy version and type 21 to see 2121. Ask: “Is that the double of 21?” Then fix it with int().',
      'Run a program with int(input(...)) and type the word “ten” to show a ValueError – explain that the program wanted a whole number.',
    ],
    questions: [
      {
        level: 'basic',
        q: 'What does input() do?',
        answer: 'It shows a question, waits for the person to type an answer, and gives that answer back to the program.',
      },
      {
        level: 'basic',
        q: 'What kind of value does input() give back?',
        answer: 'Always text (a string), even if a number was typed.',
      },
      {
        level: 'thinking',
        q: 'Why does "5" + "5" give 55 and not 10?',
        answer: 'Because they are text, and + glues text together. Only real numbers are added up.',
      },
      {
        level: 'thinking',
        q: 'Why is the doubling machine bug “sneaky”?',
        answer: 'It shows no error message – "21" * 2 just repeats the text to make 2121. You only spot it by checking the answer makes sense.',
      },
      {
        level: 'application',
        q: 'Write a line that asks how many pets someone has and stores it as a number.',
        answer: 'pets = int(input("How many pets do you have? "))',
      },
      {
        level: 'application',
        q: 'How would you write a program that asks for two numbers and prints their total?',
        answer: 'a = int(input("First number? ")), b = int(input("Second number? ")), then print(a + b).',
      },
      {
        level: 'challenge',
        q: 'What happens if someone types “ten” instead of 10 into int(input(...))? How could you avoid confusing users?',
        answer: 'Python shows a ValueError because “ten” is not a number. A clear prompt like “Type a number (like 10): ” helps. (Later, programmers learn ways to check answers first.)',
      },
    ],
    mistakes: [
      {
        mistake: 'Forgetting int() and getting a TypeError or a strange answer like 2121.',
        why: 'Typed numbers look like numbers, so children don’t expect them to be text.',
        fix: 'Use the paper card vs coins demonstration. Make a rule: “If I want to do maths with it, I wrap it in int().”',
      },
      {
        mistake: 'Writing input(int("Age? ")) instead of int(input("Age? ")).',
        why: 'The order of wrapping is confusing.',
        fix: 'Read it from the inside out: first ask (input), then convert (int). The first job goes in the middle.',
      },
      {
        mistake: 'No space at the end of the prompt, so the answer sticks to the question (“Name?Sam”).',
        why: 'It is invisible when writing the code.',
        fix: 'Run it and look at the output together. Add a space before the closing quote.',
      },
      {
        mistake: 'Being confused when the Check button shows names like Sam.',
        why: 'They didn’t type that name.',
        fix: 'Explain that the checker pretends to be a player and types example answers automatically to test the program.',
      },
    ],
    offline: [
      'Restaurant role-play: one person is the “program” and may only ask questions from a written script (input) and repeat back answers (print). The other is the customer.',
      'Card vs coins: write numbers on paper cards. Show that putting two cards together makes a longer “word” (5 and 5 makes 55), while converting them to coins lets you add (5 + 5 = 10).',
      'Mad-libs on paper: write a short story with blanks for an animal, a food and a number. Ask family members for words without showing the story, then read it out loud.',
    ],
    exercises: [
      'Complete all 7 exercises. Run each one yourself first and type your own answers before pressing Check.',
      'In the age bug, read the TypeError message together before fixing it.',
      'After the story maker works, add a fourth question (for example a place) and use it in the story.',
    ],
    homework: [
      'Write a program that asks for your favourite colour and replies with it in capital letters.',
      'Write a “pocket money calculator” that asks how much you get per week and prints how much you will have after 10 weeks.',
      'Write a 3-question “getting to know you” program for a family member to try.',
    ],
    checklist: [
      'Can use input() to ask a question and store the answer in a variable.',
      'Explains that input() always gives text.',
      'Uses int(input(...)) when the answer is needed for maths.',
      'Can fix a TypeError caused by mixing text and numbers.',
      'Spots a “sneaky” wrong answer (like 2121) and knows why it happened.',
    ],
    ifStuck:
      'Use a letterbox idea: input is like a letter arriving through the door. Even if the letter says “5”, it is still a piece of paper – you can’t spend it. int() is like taking the letter to the bank and swapping it for 5 real coins. Act it out with a paper note and coins, then return to the screen.',
    extension:
      'Ask your child to build a mini quiz: ask “What is 7 × 8?”, convert the answer with int(), and use an if to print “Correct!” or “Not quite – it is 56.” Or write a “tip calculator” that asks for a price and the number of people, then shares the bill.',
  },
};

export default lesson;
