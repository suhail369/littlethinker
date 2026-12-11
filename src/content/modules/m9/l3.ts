import type { Lesson } from '../../types';

/**
 * M9 L3 – STRINGS: PLAYING WITH WORDS
 * Quotes, joining with +, repeating with *, len(), .upper()/.lower(), str() for numbers, f-strings.
 */
const lesson: Lesson = {
  id: 'm9-l3',
  moduleId: 'm9',
  title: 'Strings: Playing With Words',
  emoji: '🔤',
  summary: 'Glue words together, make them shout or whisper, count their letters and fill in the blanks!',
  concepts: ['strings', 'python-basics', 'variables'],
  steps: [
    {
      type: 'story',
      title: 'Words on a string',
      mascot: 'happy',
      picture: '📿 P-I-Z-Z-A',
      paragraphs: [
        'Imagine letters threaded on a string, like beads on a necklace: P-I-Z-Z-A. 📿',
        'That is why programmers call text a STRING. A string is any text inside quote marks: "pizza", "Hello!", "Beep 123".',
        'You can use double quotes "like this" or single quotes \'like this\'. Just use the same kind at both ends.',
        'Today you will learn string tricks: gluing, repeating, counting, shouting and filling in blanks! ✨',
      ],
    },
    {
      type: 'examples',
      title: 'String tricks',
      intro: 'Each trick does something different to your words.',
      cards: [
        {
          emoji: '🧲',
          title: 'Glue with +',
          text: '"ice" + "cream" gives "icecream". Plus glues strings together – it does not add spaces for you!',
        },
        {
          emoji: '🔁',
          title: 'Repeat with *',
          text: '"ha" * 3 gives "hahaha". A star repeats the string.',
        },
        {
          emoji: '📏',
          title: 'Count with len()',
          text: 'len("pizza") is 5. It counts every character – and spaces count too!',
        },
        {
          emoji: '📢',
          title: 'Shout and whisper',
          text: '"hi".upper() gives "HI". "HELLO".lower() gives "hello".',
        },
        {
          emoji: '📝',
          title: 'Fill in the blanks with f-strings',
          text: 'Put f before the quotes and a variable in {curly brackets}: f"Hi {name}!" fills in the name.',
        },
        {
          emoji: '🔄',
          title: 'Numbers to text with str()',
          text: 'str(11) turns the number 11 into the text "11", so you can glue it to other text.',
        },
      ],
    },
    {
      type: 'walkthrough',
      title: 'String tricks in action',
      intro: 'One word, five tricks. Read each line, guess the output, then press Run!',
      code: `word = "pizza"
print(word)
print("I love " + word)
print(word * 3)
print(len(word))
print(word.upper())`,
      lines: [
        'A variable called word holds the string "pizza".',
        'Shows pizza. (The quotes are never shown.)',
        'Glues two strings: "I love " + "pizza" shows I love pizza. The space is INSIDE the first string – that is why there is a gap.',
        'Repeats the string 3 times: pizzapizzapizza.',
        'len counts the characters in pizza: 5.',
        '.upper() makes a SHOUTING copy: PIZZA. The dot means “use this trick on word”.',
      ],
    },
    {
      type: 'code',
      title: 'Word tricks',
      intro: 'Use the string tricks to make each program print the right thing.',
      exercises: [
        {
          id: 'm9-l3-c1',
          title: 'Join the words',
          task: 'Use + to glue first and second together, so Python prints sunflower.',
          starter: `first = "sun"
second = "flower"
print(first)`,
          solution: `first = "sun"
second = "flower"
print(first + second)`,
          hints: [
            'You want to print BOTH variables, glued together.',
            'Use + between the two variable names, inside the print brackets.',
            'Change the print line to: print(first + second)',
          ],
          check: { expectedOutput: 'sunflower', codeIncludes: ['+'] },
          explanation: '"sun" + "flower" glues into "sunflower" – with no space, because + never adds spaces by itself. 🌻',
          concept: 'strings',
          difficulty: 1,
        },
        {
          id: 'm9-l3-c2',
          title: 'Laughing robot',
          task: 'Use * to make Beep laugh: print ha 5 times in a row, like this: hahahahaha',
          starter: `laugh = "ha"
print(laugh)`,
          solution: `laugh = "ha"
print(laugh * 5)`,
          hints: [
            'A star repeats a string.',
            'laugh * 2 would give haha. How many do you need?',
            'Change the print line to: print(laugh * 5)',
          ],
          check: { expectedOutput: 'hahahahaha', codeIncludes: ['*'] },
          explanation: '"ha" * 5 repeats the string 5 times. Beep is laughing its head off! 🤖😂',
          concept: 'strings',
          difficulty: 1,
        },
        {
          id: 'm9-l3-c3',
          title: 'Shout and whisper',
          task: 'Print the message twice: first SHOUTING in capital letters, then whispering in small letters.',
          starter: `message = "Hello Beep"
print(message)`,
          solution: `message = "Hello Beep"
print(message.upper())
print(message.lower())`,
          hints: [
            'There are two tricks: .upper() for capitals and .lower() for small letters.',
            'Put the trick straight after the variable name: message.upper()',
            'You need two lines: print(message.upper()) and print(message.lower())',
          ],
          check: { expectedOutput: 'HELLO BEEP\nhello beep', codeIncludes: ['.upper()', '.lower()'] },
          explanation: '.upper() and .lower() make new copies of the string in capitals or small letters. The original message does not change.',
          concept: 'strings',
          difficulty: 1,
        },
        {
          id: 'm9-l3-c4',
          title: 'Count the characters',
          task: 'Use len() to print how many characters are in snack. Careful – a space counts as a character too!',
          starter: `snack = "ice cream"
print(snack)`,
          solution: `snack = "ice cream"
print(len(snack))`,
          hints: [
            'len() counts characters. Put the variable inside its brackets.',
            'You need len inside print: two sets of brackets!',
            'Change the print line to: print(len(snack))',
          ],
          check: { expectedOutput: '9', codeIncludes: ['len('] },
          explanation: 'i-c-e is 3, the space is 1, c-r-e-a-m is 5. 3 + 1 + 5 = 9. Spaces count!',
          concept: 'strings',
          difficulty: 2,
        },
      ],
    },
    {
      type: 'story',
      title: 'Text and numbers don’t mix… unless you help',
      mascot: 'surprised',
      picture: '"I am " + 11 ➜ ⚠️',
      paragraphs: [
        'Try this: "I am " + 11. Python stops with a TypeError! 😮',
        'Why? + glues TEXT, but adds NUMBERS. When it gets one of each, Python doesn’t know which job to do – so it asks you to choose.',
        'Fix 1: turn the number into text with str(): "I am " + str(11) gives "I am 11".',
        'Fix 2 (the easy way): use an f-string. Put f before the quotes and the variable in curly brackets: f"I am {age}". Python fills in the blank for you!',
      ],
    },
    {
      type: 'walkthrough',
      title: 'Mixing words and numbers',
      intro: 'Here are both fixes. Press Run to see that they work!',
      code: `name = "Mia"
age = 11
print("Hi " + name + "!")
print(name + " is " + str(age))
print(f"{name} is {age} years old")
print(f"Next year {name} will be {age + 1}")`,
      lines: [
        'A string variable: name holds "Mia".',
        'A number variable: age holds 11 (no quotes, so it is a number).',
        'Gluing three strings: shows Hi Mia!',
        'str(age) turns 11 into the text "11", so all the pieces are text. Shows Mia is 11.',
        'An f-string: the f before the quotes means “fill in the curly brackets”. Shows Mia is 11 years old.',
        'You can even do maths inside the curly brackets! {age + 1} becomes 12.',
      ],
    },
    {
      type: 'code',
      title: 'Fill in the blanks',
      intro: 'Now mix words and numbers – with str() or with f-strings.',
      exercises: [
        {
          id: 'm9-l3-c5',
          title: 'Fix the birthday card',
          task: 'This birthday card crashes with a TypeError. Press Run to see the clue, then use str() to fix it so it prints: Happy birthday! You are 12',
          starter: `age = 12
print("Happy birthday! You are " + age)`,
          solution: `age = 12
print("Happy birthday! You are " + str(age))`,
          hints: [
            'The TypeError means you are gluing text to a number.',
            'str(age) turns the number 12 into the text "12".',
            'Change age at the end of the print line to str(age)',
          ],
          check: { expectedOutput: 'Happy birthday! You are 12', codeIncludes: ['str('] },
          explanation: 'Now both sides of + are text, so Python happily glues them. 🎂',
          concept: 'strings',
          difficulty: 2,
        },
        {
          id: 'm9-l3-c6',
          title: 'Name badge',
          task: 'Use ONE f-string to print exactly: Leo plays for the Rockets wearing number 7. Use {name}, {team} and {number} inside it.',
          starter: `name = "Leo"
team = "Rockets"
number = 7
print(name)`,
          solution: `name = "Leo"
team = "Rockets"
number = 7
print(f"{name} plays for the {team} wearing number {number}")`,
          hints: [
            'An f-string starts with f right before the opening quote: f"..."',
            'Write the sentence, and wherever a variable should go, put its name in curly brackets.',
            'print(f"{name} plays for the {team} wearing number {number}")',
          ],
          check: {
            expectedOutput: 'Leo plays for the Rockets wearing number 7',
            codeIncludes: ['{name}', '{team}', '{number}'],
          },
          explanation: 'f-strings fill in the blanks for you – even numbers, with no str() needed. Change the variables and the badge changes too!',
          concept: 'strings',
          difficulty: 2,
        },
        {
          id: 'm9-l3-c7',
          title: 'Superhero name maker',
          task: 'Make a superhero name: the animal in CAPITALS, a space, then the power repeated twice. Then use an f-string with len() to say how many characters it has. Follow the plan!',
          starter: `animal = "cat"
power = "zoom"
# Plan:
# 1. hero = the animal in CAPITALS + a space + the power twice
# 2. print hero
# 3. print: Your hero name has ... characters  (use an f-string and len)
hero = ""
print(hero)`,
          solution: `animal = "cat"
power = "zoom"
# Plan:
# 1. hero = the animal in CAPITALS + a space + the power twice
# 2. print hero
# 3. print: Your hero name has ... characters  (use an f-string and len)
hero = animal.upper() + " " + power * 2
print(hero)
print(f"Your hero name has {len(hero)} characters")`,
          hints: [
            'Capitals: animal.upper(). Twice: power * 2. Glue them with + and a " " (a space) in the middle.',
            'hero = animal.upper() + " " + power * 2  – this should print CAT zoomzoom.',
            'For the last line: print(f"Your hero name has {len(hero)} characters")',
          ],
          check: {
            expectedOutput: 'CAT zoomzoom\nYour hero name has 12 characters',
            codeIncludes: ['.upper()', '*', 'len('],
            testCode: 'assert hero == "CAT zoomzoom", "hero should be CAT zoomzoom"',
          },
          explanation:
            'Five string tricks in one program: upper, +, *, len and an f-string. CAT ZOOMZOOM to the rescue! 🦸',
          concept: 'strings',
          difficulty: 3,
        },
      ],
    },
    {
      type: 'quiz',
      title: 'Predict the string',
      intro: 'What does each program show? Watch out for spaces!',
      questions: [
        {
          id: 'm9-l3-q1',
          kind: 'choice',
          prompt: 'What does this show?',
          code: 'print("ice" + "cream")',
          options: ['ice cream', 'icecream', 'ice + cream'],
          answer: 1,
          hint: 'Does + add a space between the strings?',
          reteach:
            'Gluing two Lego bricks together leaves no gap between them. + glues strings the same way – no gap unless you add a space yourself.',
          explanation: '+ glues the strings with nothing in between: icecream. To get a space, write "ice " + "cream".',
          concept: 'strings',
          difficulty: 1,
          easier: {
            id: 'm9-l3-q1e',
            kind: 'choice',
            prompt: 'What does + do to two strings?',
            options: ['Glues them together', 'Adds them up like numbers'],
            answer: 0,
            hint: 'Think of "sun" + "flower".',
            explanation: 'With strings, + glues them together: "sun" + "flower" is "sunflower".',
            concept: 'strings',
            difficulty: 1,
          },
        },
        {
          id: 'm9-l3-q2',
          kind: 'choice',
          prompt: 'What does this show?',
          code: 'print("hip " * 2 + "hooray!")',
          options: ['hip hip hooray!', 'hip 2 hooray!', 'hiphip hooray!', 'An error'],
          answer: 0,
          hint: 'Do the * first: "hip " (with a space) repeated twice.',
          reteach: 'If you stamp “hip ” twice and then stamp “hooray!”, you get hip hip hooray!',
          explanation: '"hip " * 2 is "hip hip " (each copy has its space), then + glues "hooray!" on the end.',
          concept: 'strings',
          difficulty: 2,
        },
        {
          id: 'm9-l3-q3',
          kind: 'number',
          prompt: 'What does this show?',
          code: 'print(len("Beep"))',
          answer: 4,
          hint: 'Count the letters: B-e-e-p.',
          reteach: 'Counting the beads on a bracelet that spells your name tells you how long your name is. len counts beads.',
          explanation: 'B, e, e, p – 4 characters.',
          concept: 'strings',
          difficulty: 1,
          challenge: {
            id: 'm9-l3-q3c',
            kind: 'number',
            prompt: 'Trickier! What does this show?',
            code: 'print(len("Hi Beep!"))',
            answer: 8,
            hint: 'Count EVERYTHING: letters, the space and the !',
            explanation: 'H, i, space, B, e, e, p, ! – that is 8 characters. Spaces and punctuation count too.',
            concept: 'strings',
            difficulty: 3,
          },
        },
        {
          id: 'm9-l3-q4',
          kind: 'choice',
          prompt: 'What does this show?',
          code: 'print("Shh".upper())',
          options: ['SHH', 'shh', 'Shh'],
          answer: 0,
          hint: '.upper() means capital letters.',
          reteach: 'When you write a message in ALL CAPITALS, it looks like shouting. .upper() turns any string into shouting.',
          explanation: '.upper() turns every letter into a capital: SHH. (Funny – a shouting “shh”!)',
          concept: 'strings',
          difficulty: 1,
        },
        {
          id: 'm9-l3-q5',
          kind: 'choice',
          prompt: 'What happens when you run this?',
          code: 'age = 9\nprint("I am " + age)',
          options: ['It shows I am 9', 'A TypeError – you can’t glue text and a number with +', 'It shows I am age'],
          answer: 1,
          hint: 'Is age text or a number? Does it have quotes?',
          reteach:
            'You can’t glue a sticker onto a puddle – they are different kinds of thing. Text and numbers are different kinds of thing too.',
          explanation: 'age is a number, and + can’t glue text to a number. Fix it with str(age) or with f"I am {age}".',
          concept: 'strings',
          difficulty: 2,
        },
        {
          id: 'm9-l3-q6',
          kind: 'choice',
          prompt: 'What does this show?',
          code: 'pet = "dog"\nprint(f"My {pet} says woof")',
          options: ['My dog says woof', 'My {pet} says woof', 'My pet says woof'],
          answer: 0,
          hint: 'The f before the quotes means “fill in the curly brackets”.',
          reteach: 'A form that says “Name: ____” gets filled in with your real name. An f-string fills in {pet} with what is inside pet.',
          explanation: 'Because of the f, Python replaces {pet} with the value of pet: My dog says woof.',
          concept: 'strings',
          difficulty: 2,
          easier: {
            id: 'm9-l3-q6e',
            kind: 'choice',
            prompt: 'Which letter goes right before the quotes to make an f-string?',
            options: ['f', 'p', 's'],
            answer: 0,
            hint: 'It is in the name: f-string.',
            explanation: 'An f-string starts with f, like f"Hi {name}".',
            concept: 'strings',
            difficulty: 1,
          },
        },
      ],
    },
  ],
  teachBack: {
    prompt: 'Can you explain to a friend what a string is, and show them some tricks you can do with strings?',
    keyIdeas: [
      {
        label: 'A string is text inside quotes',
        words: ['text', 'words', 'letters', 'quote', 'string', 'characters'],
      },
      {
        label: '+ glues strings together',
        words: ['glue', 'join', 'stick', 'plus', 'together', 'combine'],
      },
      {
        label: '* repeats a string',
        words: ['repeat', 'times', 'star', 'again', 'many times', 'multiply'],
      },
      {
        label: 'len() counts the characters',
        words: ['len', 'length', 'count', 'how many', 'how long'],
      },
      {
        label: '.upper() and .lower() change capitals',
        words: ['upper', 'lower', 'capital', 'big letters', 'small letters', 'shout', 'whisper'],
      },
      {
        label: 'str() and f-strings mix in numbers',
        words: ['f string', 'curly', 'brace', 'str', 'fill in', 'blank'],
      },
    ],
    minIdeas: 2,
    cards: [
      'A string is text inside quote marks, like "pizza".',
      'You can glue strings together with +.',
      'You can repeat a string with *, so "ha" * 3 is hahaha.',
      'To put a number into text, use str() or an f-string.',
    ],
    distractorCards: ['+ always adds a space between strings.', 'You can glue text and numbers with + without any help.'],
    guided: [
      {
        id: 'm9-l3-tb1',
        kind: 'choice',
        prompt: 'Which of these is a string?',
        options: ['"pizza"', 'pizza (without quotes)'],
        answer: 0,
        hint: 'Strings wear quote marks.',
        explanation: 'Text in quotes is a string. Without quotes, Python thinks pizza is a variable name.',
      },
      {
        id: 'm9-l3-tb2',
        kind: 'choice',
        prompt: 'What does "ha" * 3 give?',
        options: ['hahaha', 'ha3'],
        answer: 0,
        hint: '* repeats.',
        explanation: 'The string is repeated 3 times: hahaha.',
      },
      {
        id: 'm9-l3-tb3',
        kind: 'choice',
        prompt: 'How can you print "I am 11" when age = 11?',
        options: ['print(f"I am {age}")', 'print("I am " + age)'],
        answer: 0,
        hint: 'Which one avoids gluing text to a number?',
        explanation: 'The f-string fills in the number for you. The other one gives a TypeError.',
      },
    ],
    example:
      'A string is text inside quote marks, like "pizza". You can glue two strings together with a plus, and repeat a string with a star, so "ha" * 3 is hahaha. len counts how many letters it has, and upper makes it shout in capital letters. To put a number inside text, you use str or an f-string.',
  },
  guide: {
    objective:
      'By the end, your child can create strings, join them with +, repeat them with *, count characters with len(), change case with .upper() and .lower(), and mix text with numbers using str() or f-strings.',
    minutes: 40,
    materials: [
      'Paper strips or sticky notes for writing words',
      'Sticky tape (for “gluing” words together)',
      'Optional: beads and string to spell a word',
    ],
    parentNotes: [
      {
        term: 'String',
        meaning:
          'Programmer word for a piece of text, like "pizza" or "Hello!". It must be wrapped in quote marks – double " or single \', as long as both ends match.',
      },
      {
        term: 'Character',
        meaning: 'One single letter, digit, space or symbol inside a string. "Hi!" has 3 characters.',
      },
      {
        term: '+ with strings (“concatenation”)',
        meaning: 'Joining strings end to end: "ice" + "cream" is "icecream". No space is added automatically.',
      },
      {
        term: '* with strings',
        meaning: 'Repeats a string a number of times: "ha" * 3 is "hahaha".',
      },
      {
        term: 'len()',
        meaning: 'A built-in function that tells you how many characters are in a string (spaces included). len("ice cream") is 9.',
      },
      {
        term: '.upper() / .lower() (methods)',
        meaning:
          'Tricks that belong to strings, written after a dot. "hi".upper() gives "HI", "HI".lower() gives "hi". They make a new copy and do not change the original variable.',
      },
      {
        term: 'TypeError',
        meaning:
          'An error that appears when two different kinds of value are used together in a way Python can’t handle – for example gluing text to a number with +.',
      },
      {
        term: 'str()',
        meaning: 'Turns a value (such as the number 12) into a string ("12") so it can be glued to other text.',
      },
      {
        term: 'f-string',
        meaning:
          'A string with the letter f just before the opening quote. Anything inside {curly brackets} is replaced with its value: if name = "Mia", then f"Hi {name}" becomes "Hi Mia". Numbers work too, no str() needed.',
      },
      {
        term: 'Variable holding text',
        meaning: 'A variable can hold a string just like a number: word = "pizza". Then print(word) shows pizza.',
      },
    ],
    script: [
      '(Show beads on a string, or letters written on a paper strip.) If I thread letters on a string, I get a word: P-I-Z-Z-A. That is why programmers call text a STRING.',
      'In Python, a string always wears quote marks: "pizza". The quote marks are like a fence – they show where the text begins and ends.',
      'Now, string tricks! (Write “ice” and “cream” on two paper strips and tape them together.) Plus glues strings together. But look – there is no space! Python only adds a space if we put one inside the quotes.',
      'A star repeats a string: "ha" times 3 is hahaha. len counts how many characters there are – and a space counts as a character too.',
      'Strings have special tricks that we use with a dot: .upper() makes a shouting copy in capitals, and .lower() makes a whispering copy in small letters.',
      'Here is a puzzle: what if we try to glue "I am " to the number 11? Python shows a TypeError. Plus glues text and adds numbers, and it doesn’t know which job to do when you give it one of each.',
      'There are two fixes. str(11) turns the number into text. Or we use an f-string: put an f before the quotes and the variable in curly brackets, and Python fills in the blank, like a form.',
      'Let’s try the exercises. Read the task carefully, especially where spaces go. Press Run often and compare the output with the task.',
      'At the end, you will be the teacher and show me your favourite string tricks.',
    ],
    demonstrate: [
      'Tape two paper word strips together to show + gluing. Then tape them with a small blank strip in between to show adding a space.',
      'Run the first walkthrough and ask your child to predict each line before pressing Run.',
      'Type print("I am " + 11) and run it. Read the TypeError together. Then fix it with str(11), and again with f"I am {11}".',
      'Show print(len("ice cream")) and count the characters together on your fingers, including the space.',
      'Change the name in the second walkthrough to your child’s name and run it again.',
    ],
    questions: [
      {
        level: 'basic',
        q: 'What is a string?',
        answer: 'Text inside quote marks, like "pizza" or "Hello!".',
      },
      {
        level: 'basic',
        q: 'What does "ha" * 4 give?',
        answer: 'hahahaha – the string repeated 4 times.',
      },
      {
        level: 'thinking',
        q: 'Why does "ice" + "cream" give icecream with no space?',
        answer: 'Because + only glues the strings exactly as they are. To get a space, one string must contain it: "ice " + "cream".',
      },
      {
        level: 'thinking',
        q: 'Why does "I am " + 11 give an error?',
        answer: 'You can’t glue text and a number with +. You need str(11) or an f-string.',
      },
      {
        level: 'application',
        q: 'Write a line that prints your name in capital letters.',
        answer: 'For example print("sam".upper()), or name = "Sam" then print(name.upper()).',
      },
      {
        level: 'application',
        q: 'How would you print “Beep has 3 lives” using a variable lives = 3 and an f-string?',
        answer: 'print(f"Beep has {lives} lives")',
      },
      {
        level: 'challenge',
        q: 'How could you print a line of 20 dashes and then a title underneath, without typing 20 dashes?',
        answer: 'print("-" * 20) then print("My Title"). Any use of * to repeat is correct.',
      },
    ],
    mistakes: [
      {
        mistake: 'Forgetting the space when gluing ("Hi" + name gives HiSam).',
        why: 'People expect words to be separated automatically.',
        fix: 'Tape paper word strips together and show that there is no gap unless you add a blank strip. Put the space inside the quotes: "Hi " + name.',
      },
      {
        mistake: 'Gluing text and a number with + and getting a TypeError.',
        why: 'Numbers look like text on screen, so the difference is invisible.',
        fix: 'Explain that + has two jobs (glue text, add numbers) and needs both sides to be the same kind. Use str() or an f-string.',
      },
      {
        mistake: 'Forgetting the f in an f-string, so {name} is printed literally.',
        why: 'The f is tiny and easy to miss.',
        fix: 'Run it both ways and compare. Say “f for fill-in”.',
      },
      {
        mistake: 'Writing .upper without brackets (message.upper).',
        why: 'The brackets seem unnecessary when there is nothing inside them.',
        fix: 'Explain that the brackets mean “do it now!” – like pressing a button. Without them, Python just describes the button.',
      },
    ],
    offline: [
      'Word gluing: write words on paper strips. Your child “runs” code you say out loud, such as "sun" + "shine" or "ha" * 3, by taping strips together or writing them out.',
      'Shout and whisper game: you say a word; your child says it .upper() (loudly, standing tall) or .lower() (whispering, crouching).',
      'Fill-in forms: make a paper “f-string” like “Hello {name}, you are {age}!” and fill in the blanks for different family members.',
    ],
    exercises: [
      'Complete all 7 string exercises, predicting each output before pressing Run.',
      'In the birthday card exercise, fix the bug with str() first, then try fixing it again with an f-string.',
      'Change the superhero name maker to use your own favourite animal and power, and predict the length first.',
    ],
    homework: [
      'Write a program that prints a greeting card using an f-string with the name and age of a family member.',
      'Find the longest word you can think of and use len() to count its letters.',
      'Make a banner: print a line of stars with "*" * 30, then a message, then another line of stars.',
    ],
    checklist: [
      'Knows that a string is text inside quotes.',
      'Can glue strings with + and remembers to add spaces.',
      'Can repeat a string with * and count characters with len().',
      'Can use .upper() and .lower().',
      'Can mix numbers into text using str() or an f-string.',
    ],
    ifStuck:
      'Use fridge magnet letters (or Scrabble tiles): a string is a row of tiles. + pushes two rows together, * makes copies of a row, len counts the tiles, and .upper() swaps every tile for its capital version. An f-string is like a row with an empty slot where you drop in a name tile. Then go back to the screen.',
    extension:
      'Ask your child to write a “name pattern” program: print a name, then the name in capitals, then the name repeated three times with spaces, then how many letters it has – all with f-strings. Advanced: look up what .replace() does, e.g. "cat".replace("c", "b").',
  },
};

export default lesson;
