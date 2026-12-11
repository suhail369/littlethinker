import type { Lesson } from '../../types';

/**
 * M9 L1 – HELLO, PYTHON!
 * print(), running code, text in quotes vs numbers, comments with #, and reading errors as friendly clues.
 */
const lesson: Lesson = {
  id: 'm9-l1',
  moduleId: 'm9',
  title: 'Hello, Python!',
  emoji: '🐍',
  summary: 'Write real Python, press Run, and make the computer talk. Errors? They are just friendly clues!',
  concepts: ['python-basics', 'debugging'],
  steps: [
    {
      type: 'story',
      title: 'Meet Python',
      mascot: 'wave',
      picture: '🐍💻',
      paragraphs: [
        'Python is a language for talking to computers. Millions of people use it – to make games, websites, and even to fly helicopters on Mars! 🚁',
        'Fun fact: Python is NOT named after the snake. It is named after a funny TV show the inventor liked. 😄',
        'You have already seen bits of Python. Now you get your very own editor: you type code, press ▶ Run, and the answer appears in the output panel.',
        'Our first magic word is print. It tells Python: “show this on the screen!”',
      ],
    },
    {
      type: 'examples',
      title: 'Your first Python words',
      intro: 'These few ideas are all you need today.',
      cards: [
        {
          emoji: '📢',
          title: 'print( ) shows things',
          text: 'print("Hi!") makes Hi! appear in the output panel. Whatever is inside the brackets gets shown.',
        },
        {
          emoji: '💬',
          title: 'Words go in quotes',
          text: 'Text needs quote marks around it: "pizza". The quotes are like a speech bubble – they show where the words start and stop.',
        },
        {
          emoji: '🔢',
          title: 'Numbers don’t need quotes',
          text: 'print(7) shows 7. print(2 + 3) does the maths first and shows 5.',
        },
        {
          emoji: '📝',
          title: '# is a note for humans',
          text: 'A line starting with # is a COMMENT. Python skips it. It is like a sticky note for you and your friends.',
        },
        {
          emoji: '🕵️',
          title: 'Errors are clues',
          text: 'If something is wrong, Python tells you WHAT went wrong and on WHICH line. That is a clue, not a telling-off!',
        },
      ],
    },
    {
      type: 'walkthrough',
      title: 'Your first program, line by line',
      intro: 'Read each line and its explanation. Then press Run and compare the output with what you expected!',
      code: `# My first Python program
print("Hello, world!")
print("My name is Beep")
print(7)
print(3 + 4)
print("3 + 4")`,
      lines: [
        'A comment. It starts with #, so Python skips it. Comments are notes for humans.',
        'print shows what is inside the brackets. The words are inside quotes, so Python shows them exactly: Hello, world!',
        'Another print. Every print starts on a NEW line in the output.',
        'A number does not need quotes. This shows 7.',
        'No quotes, so Python CALCULATES first: 3 + 4 is 7. It shows 7.',
        'This time there ARE quotes, so it is text. Python shows it exactly as written – 3 + 4 – and does no maths!',
      ],
    },
    {
      type: 'code',
      title: 'Make Python talk',
      intro: 'Type your code in the editor, press ▶ Run to see what happens, then press Check.',
      exercises: [
        {
          id: 'm9-l1-c1',
          title: 'Say hello',
          task: 'Change the program so it prints exactly: Hello, Python!',
          starter: 'print("Hello")',
          solution: 'print("Hello, Python!")',
          hints: [
            'The words you want to show go between the two quote marks.',
            'Add a comma and the word Python and an exclamation mark after Hello – all INSIDE the quotes.',
            'The full line is: print("Hello, Python!")',
          ],
          check: { expectedOutput: 'Hello, Python!', codeIncludes: ['print('] },
          explanation: 'You just wrote your first line of real Python! print shows the text inside the quotes, exactly as you typed it.',
          concept: 'python-basics',
          difficulty: 1,
        },
        {
          id: 'm9-l1-c2',
          title: 'All about me',
          task: 'Print THREE lines about yourself: your name, your favourite food, and your favourite animal. Use one print for each line.',
          starter: `# Line 1: your name
print("My name is ...")`,
          solution: `# Line 1: your name
print("My name is Beep")
# Line 2: your favourite food
print("My favourite food is pizza")
# Line 3: your favourite animal
print("My favourite animal is a cat")`,
          hints: [
            'Replace the ... with your own name. Then add two more print lines underneath.',
            'Each print goes on its own line, and each one needs quotes around the words.',
            'For example: print("My favourite food is pizza") and print("My favourite animal is a cat")',
          ],
          check: {
            codeIncludes: ['print('],
            testCode: `lines = [line for line in __output__.splitlines() if line.strip()]
assert len(lines) == 3, "Your program should print exactly 3 lines - use one print for each"
assert "..." not in __output__, "Replace the ... with your own words"`,
          },
          explanation: 'Three prints, three lines! Python runs your code from top to bottom, one line at a time.',
          concept: 'python-basics',
          difficulty: 1,
        },
        {
          id: 'm9-l1-c3',
          title: 'Text or number?',
          task: 'Make Python show the WORDS 5 + 5 on the first line, and the ANSWER of 5 + 5 on the second line.',
          starter: 'print("5 + 5")',
          solution: `print("5 + 5")
print(5 + 5)`,
          hints: [
            'The first line is already done – it uses quotes, so it shows the words.',
            'For the second line, leave the quotes OUT so Python does the maths.',
            'Add a second line: print(5 + 5)',
          ],
          check: { expectedOutput: '5 + 5\n10' },
          explanation: 'Quotes mean “show these characters exactly”. No quotes means “work it out”. That tiny difference matters a lot!',
          concept: 'python-basics',
          difficulty: 1,
        },
        {
          id: 'm9-l1-c4',
          title: 'Python calculator',
          task: 'Let Python do the hard sums! Print the answer of 123 + 456 on one line, and 1000 - 1 on the next. Do NOT type the answers yourself.',
          starter: `# Put the first sum inside the brackets
print()`,
          solution: `# Put the first sum inside the brackets
print(123 + 456)
print(1000 - 1)`,
          hints: [
            'Put the sum inside the brackets, with no quotes: print(123 + 456)',
            'Add a second print line for the second sum.',
            'The second line is: print(1000 - 1)',
          ],
          check: {
            expectedOutput: '579\n999',
            codeIncludes: ['123', '456', '1000', '+', '-'],
          },
          explanation: 'Python is a super-fast calculator. You write the sum and Python works out 579 and 999 in a blink.',
          concept: 'python-basics',
          difficulty: 1,
        },
      ],
    },
    {
      type: 'story',
      title: 'Errors are friendly clues',
      mascot: 'thinking',
      picture: '🔍 ⚠️',
      paragraphs: [
        'Sometimes you press Run and get an ERROR message instead. Don’t worry! Every programmer in the world sees errors every day. They are clues. 🕵️',
        'SyntaxError means “I can’t read this”. Maybe a quote mark or a bracket is missing. print("Hi) has no closing quote.',
        'NameError means “I don’t know that word”. Python is very fussy about spelling: Print with a big P is not the same as print.',
        'The error tells you the LINE number. Go to that line, look closely, fix ONE thing, and press Run again.',
        'Bonus trick: put # at the start of a line to turn it into a comment. Python skips it – a handy way to switch a line OFF!',
      ],
    },
    {
      type: 'code',
      title: 'Comment and debug',
      intro: 'Now use comments to switch lines off, and read the error clues to fix broken code.',
      exercises: [
        {
          id: 'm9-l1-c5',
          title: 'Switch a line off',
          task: 'One line in this program is silly. Put a # at the start of that line to turn it into a comment, so Python skips it.',
          starter: `print("Beep is a robot")
print("Beep is a banana")
print("Beep loves Python")`,
          solution: `print("Beep is a robot")
# print("Beep is a banana")
print("Beep loves Python")`,
          hints: [
            'Which line is not true? Beep is not a fruit!',
            'A # at the very start of a line makes Python skip the whole line.',
            'Change the middle line to: # print("Beep is a banana")',
          ],
          check: { expectedOutput: 'Beep is a robot\nBeep loves Python' },
          explanation:
            'The line is still there for you to read, but Python ignores it. Programmers use this trick all the time to test ideas.',
          concept: 'python-basics',
          difficulty: 1,
        },
        {
          id: 'm9-l1-c6',
          title: 'Bug hunt',
          task: 'This program has 3 bugs! Press Run, read the error clue, fix ONE bug, and run again. Keep going until it prints all three lines.',
          starter: `print("Good morning!)
Print("Time for school!")
print("See you later!"`,
          solution: `print("Good morning!")
print("Time for school!")
print("See you later!")`,
          hints: [
            'Press Run and read the error. Which line number does it point to?',
            'Line 1 is missing a closing quote mark ". Line 3 is missing a closing bracket ).',
            'Line 2 has a capital P. Python only knows print with a small p.',
          ],
          check: { expectedOutput: 'Good morning!\nTime for school!\nSee you later!' },
          explanation:
            'You fixed a missing quote, a missing bracket and a spelling bug – by reading clues! That is exactly what real programmers do.',
          concept: 'debugging',
          difficulty: 2,
        },
      ],
    },
    {
      type: 'quiz',
      title: 'Predict the output',
      intro: 'Look at each program and decide what Python will do. Think first, then answer!',
      questions: [
        {
          id: 'm9-l1-q1',
          kind: 'choice',
          prompt: 'What does this program show?',
          code: 'print("Hi there!")',
          options: ['Hi there!', '"Hi there!"', 'print Hi there!', 'Nothing'],
          answer: 0,
          hint: 'print shows what is INSIDE the quotes – are the quotes themselves shown?',
          reteach:
            'In a comic, the speech bubble shows what a character says, but you never read the bubble’s outline out loud. Quotes are like the bubble.',
          explanation: 'The quotes only mark where the text starts and stops. Python shows Hi there! without them.',
          concept: 'python-basics',
          difficulty: 1,
          easier: {
            id: 'm9-l1-q1e',
            kind: 'choice',
            prompt: 'Which word tells Python to show something on the screen?',
            options: ['print', 'show', 'speak'],
            answer: 0,
            hint: 'We used it in every program today.',
            explanation: 'print is Python’s word for “show this on the screen”.',
            concept: 'python-basics',
            difficulty: 1,
          },
        },
        {
          id: 'm9-l1-q2',
          kind: 'choice',
          prompt: 'What does this program show?',
          code: 'print("2 + 3")',
          options: ['5', '2 + 3', 'An error'],
          answer: 1,
          hint: 'Look carefully: are there quotes?',
          reteach:
            'If you write “2 + 3” on a birthday card, the card does not do maths – it just shows what you wrote. Text in quotes is like that.',
          explanation: 'Because of the quotes, 2 + 3 is TEXT. Python shows it exactly and does no maths.',
          concept: 'python-basics',
          difficulty: 1,
          easier: {
            id: 'm9-l1-q2e',
            kind: 'number',
            prompt: 'What number does this show? (No quotes this time!)',
            code: 'print(2 + 3)',
            answer: 5,
            hint: 'Without quotes, Python works out the sum.',
            explanation: 'No quotes, so Python calculates 2 + 3 = 5.',
            concept: 'python-basics',
            difficulty: 1,
          },
          challenge: {
            id: 'm9-l1-q2c',
            kind: 'choice',
            prompt: 'Tricky one! What does this show?',
            code: 'print("2" + "3")',
            options: ['5', '23', '2 + 3'],
            answer: 1,
            hint: '"2" and "3" are in quotes, so they are both TEXT, not numbers.',
            explanation: 'Adding two pieces of text glues them together: "2" + "3" is "23". We will play with this in the strings lesson!',
            concept: 'strings',
            difficulty: 3,
          },
        },
        {
          id: 'm9-l1-q3',
          kind: 'number',
          prompt: 'How many lines does this program print?',
          code: '# print("one")\nprint("two")\nprint("three")\n# print("four")',
          answer: 2,
          hint: 'Which lines start with #? Python skips those.',
          reteach:
            'Imagine a to-do list where some items are crossed out. You only do the items that are NOT crossed out. # crosses a line out.',
          explanation: 'Lines 1 and 4 are comments, so Python skips them. Only two and three are printed: 2 lines.',
          concept: 'python-basics',
          difficulty: 2,
        },
        {
          id: 'm9-l1-q4',
          kind: 'choice',
          prompt: 'This program gives a SyntaxError. What is wrong?',
          code: 'print("Hello)',
          options: ['A closing quote mark is missing', 'print is spelled wrong', 'Nothing is wrong'],
          answer: 0,
          hint: 'Count the quote marks. Text needs one at the start AND one at the end.',
          reteach: 'Brackets in maths come in pairs: ( and ). Quote marks in Python come in pairs too – an opening one and a closing one.',
          explanation: 'There is an opening " but no closing ". Python can’t tell where the text ends. Fix: print("Hello")',
          concept: 'debugging',
          difficulty: 2,
        },
        {
          id: 'm9-l1-q5',
          kind: 'choice',
          prompt: 'This program gives a NameError. Why?',
          code: 'Print("Hi")',
          options: [
            'Python doesn’t know Print with a capital P – it must be print',
            'The quotes are wrong',
            'You can’t print the word Hi',
          ],
          answer: 0,
          hint: 'Python is fussy about big and small letters.',
          reteach: 'A password like “cat” won’t work if you type “Cat”. Python checks capitals exactly like a password does.',
          explanation: 'Python only knows print with a small p. To Python, Print is a completely different, unknown name.',
          concept: 'debugging',
          difficulty: 2,
        },
        {
          id: 'm9-l1-q6',
          kind: 'choice',
          prompt: 'What does an error message tell you?',
          options: [
            'A clue about what went wrong and on which line',
            'That you are bad at programming',
            'That the computer is broken',
          ],
          answer: 0,
          hint: 'Think of a detective. What do detectives look for?',
          explanation: 'Errors are clues! They name the problem and point to the line, so you can find it and fix it.',
          concept: 'debugging',
          difficulty: 1,
        },
      ],
    },
  ],
  teachBack: {
    prompt: 'Can you explain to a friend how to make Python show a message on the screen – and what to do when you get an error?',
    keyIdeas: [
      {
        label: 'print shows things on the screen',
        words: ['print', 'show', 'screen', 'display', 'output', 'appear'],
      },
      {
        label: 'Text goes inside quotes',
        words: ['quote', 'quotation', 'speech mark', 'inverted comma', 'text', 'words'],
      },
      {
        label: 'Press Run to start the program',
        words: ['run', 'button', 'press', 'click', 'play'],
      },
      {
        label: 'Comments with # are notes Python skips',
        words: ['comment', 'hashtag', 'hash', 'note', 'skip', 'ignore'],
      },
      {
        label: 'Errors are clues to find and fix',
        words: ['error', 'clue', 'mistake', 'fix', 'bug', 'line number', 'wrong'],
      },
    ],
    minIdeas: 2,
    cards: [
      'Type print and open a bracket.',
      'Put your message inside quote marks.',
      'Close the bracket and press Run.',
      'If you see an error, read the clue, find the line, and fix it.',
    ],
    distractorCards: ['Print with a capital P works too.', 'Errors mean you should give up.'],
    guided: [
      {
        id: 'm9-l1-tb1',
        kind: 'choice',
        prompt: 'Which line shows the word Hello?',
        options: ['print("Hello")', 'print(Hello"'],
        answer: 0,
        hint: 'Quotes and brackets both come in pairs.',
        explanation: 'print("Hello") has both quotes and both brackets.',
      },
      {
        id: 'm9-l1-tb2',
        kind: 'choice',
        prompt: 'What does Python do with a line that starts with #?',
        options: ['Skips it – it is a comment', 'Shows it in big letters'],
        answer: 0,
        hint: 'Comments are notes for humans.',
        explanation: 'Python ignores comments completely.',
      },
      {
        id: 'm9-l1-tb3',
        kind: 'choice',
        prompt: 'You get an error. What do you do first?',
        options: ['Read it and look at the line number it gives', 'Delete all the code'],
        answer: 0,
        hint: 'Errors are clues…',
        explanation: 'Read the clue, go to the line, fix one thing, run again.',
      },
    ],
    example:
      'You write print and put your message inside the brackets with quote marks, like print("Hello"). Then you press Run and it shows on the screen. If you get an error, it is a clue: read it, look at the line number, fix the mistake and run again.',
  },
  guide: {
    objective:
      'By the end, your child can write and run simple Python programs using print, knows that text goes in quotes and numbers do not, can use # comments, and can read an error message as a clue to fix a bug.',
    minutes: 40,
    materials: [
      'The computer or tablet with the lesson open',
      'Paper and a pencil',
      'A few sticky notes (to make “comment” notes)',
    ],
    parentNotes: [
      {
        term: 'Python',
        meaning:
          'A real programming language used by professional programmers all over the world. It is popular for beginners because it reads almost like English.',
      },
      {
        term: 'Code / program',
        meaning: 'Code is the text you type in a programming language. A program is a complete set of code that does something.',
      },
      {
        term: 'Editor',
        meaning: 'The box on screen where your child types the code. It is like a notepad for programs.',
      },
      {
        term: 'Run',
        meaning:
          'Pressing ▶ Run makes the computer actually carry out the code, from the top line to the bottom. Nothing happens until you press it.',
      },
      {
        term: 'Output',
        meaning: 'What the program shows as a result. It appears in the output panel below or beside the editor.',
      },
      {
        term: 'print()',
        meaning:
          'Python’s instruction for “show this on the screen”. Whatever is between the round brackets is shown. Each print starts a new line.',
      },
      {
        term: 'String (text) and quotes',
        meaning:
          'Text in Python is called a “string” and must be wrapped in quote marks: "Hello". The quotes are not shown – they only mark where the text starts and ends. Without quotes, Python treats things as numbers, sums or names.',
      },
      {
        term: 'Comment (#)',
        meaning:
          'Anything after a # on a line is a comment – a note for people. Python completely ignores it. Putting # in front of a line “switches it off”.',
      },
      {
        term: 'Error / error message',
        meaning:
          'When Python cannot follow the code, it stops and shows a message saying what kind of problem it found and on which line. The app also shows a child-friendly explanation.',
      },
      {
        term: 'SyntaxError',
        meaning:
          '“Syntax” means the grammar rules of the language. A SyntaxError means the code breaks a grammar rule – usually a missing quote mark, bracket or colon.',
      },
      {
        term: 'NameError',
        meaning:
          'Python met a word it doesn’t know. Usually a spelling mistake or wrong capital letter (Print instead of print). Python is “case-sensitive”: capital and small letters count as different.',
      },
      {
        term: 'Bug / debugging',
        meaning: 'A bug is a mistake in code; debugging is finding and fixing it. It is completely normal and happens to every programmer.',
      },
    ],
    script: [
      'Today is a big day: you are going to write REAL Python, the same language that grown-up programmers use to build apps and games – and even to fly a helicopter on Mars!',
      'Python is not named after the snake – the person who invented it named it after a funny TV show. But the snake makes a good mascot.',
      'Python has a magic word: print. It means “show this on the screen”. Whatever you put inside the brackets appears in the output panel when you press Run.',
      'If you want to show words, you put them in quote marks, like a speech bubble: print("Hello"). If you want Python to do maths, you leave the quotes out: print(3 + 4) shows 7. But print("3 + 4") shows 3 + 4, because the quotes say “just show these characters”.',
      'Let’s read the first program together, line by line, and then press Run. Before we press it, tell me what you think will appear.',
      'There is also a special symbol: #. When a line starts with #, Python skips it. That line is a comment – a note for people. We can use it to write plans, or to switch a line off.',
      'Sometimes Python shows an error. That is NOT a telling-off. It is a clue. It tells you what kind of problem it is and which line it is on. We read the clue, go to that line, fix one thing and try again.',
      'Python is very fussy. It wants every quote and bracket to have a partner, and it wants print with a small p. Computers can’t guess what we meant – remember Beep?',
      'At the end, you will be the teacher and explain how to make Python show a message.',
    ],
    demonstrate: [
      'Type print("Hello, world!") together, letter by letter, then press Run. Point to where the output appears.',
      'Show print(3 + 4) and print("3 + 4") one after the other, and ask your child to predict each output before running.',
      'Put # in front of a line, run it, and show that the line has been skipped. Remove the # and run again.',
      'Deliberately delete a closing quote mark, run, and read the error message together. Find the line number, fix it, run again.',
      'Change print to Print, run, and read the NameError together.',
    ],
    questions: [
      {
        level: 'basic',
        q: 'What does print do?',
        answer: 'It shows whatever is inside the brackets on the screen (in the output panel).',
      },
      {
        level: 'basic',
        q: 'Why do words need quote marks?',
        answer: 'Quotes tell Python “this is text – show it exactly as written”. Without them Python thinks the words are names or instructions.',
      },
      {
        level: 'thinking',
        q: 'What is the difference between print(5 + 5) and print("5 + 5")?',
        answer: 'The first does the maths and shows 10. The second is text, so it shows 5 + 5 exactly.',
      },
      {
        level: 'thinking',
        q: 'Why might a programmer put # in front of a line instead of deleting it?',
        answer: 'To switch it off for now while keeping it, so they can switch it back on later by removing the #.',
      },
      {
        level: 'application',
        q: 'Write a program that prints your name on one line and your age on the next.',
        answer: 'For example: print("My name is Sam") and print(11) (or print("I am 11")).',
      },
      {
        level: 'application',
        q: 'You get “SyntaxError on line 2”. What do you do?',
        answer: 'Look at line 2 carefully for a missing quote, bracket or other typing mistake. Fix one thing and run again.',
      },
      {
        level: 'challenge',
        q: 'Can you make Python draw a small picture, like a face or a house, using several print lines?',
        answer: 'Yes – for example print("+-----+"), print("| o o |"), print("|  ^  |"), print("+-----+"). Any multi-line drawing is great.',
      },
    ],
    mistakes: [
      {
        mistake: 'Forgetting a closing quote mark or bracket.',
        why: 'Children focus on the words and forget the “wrapping”.',
        fix: 'Teach “everything comes in pairs”: for every ( there is a ), for every opening " there is a closing ". Point at each pair with two fingers.',
      },
      {
        mistake: 'Typing Print or PRINT instead of print.',
        why: 'In normal writing, capital letters don’t change the meaning.',
        fix: 'Explain that Python is like a password checker – capitals matter. Read the NameError together.',
      },
      {
        mistake: 'Putting quotes around a sum and expecting an answer.',
        why: 'The difference between text and numbers is new.',
        fix: 'Run both versions side by side: print(2 + 2) and print("2 + 2"). Ask which one did maths, and why.',
      },
      {
        mistake: 'Feeling upset or “stupid” when an error appears.',
        why: 'Red messages look like failure.',
        fix: 'Celebrate it: “A clue! Let’s solve it.” Mention that professional programmers see errors many times every single day.',
      },
    ],
    offline: [
      'Speech-bubble game: write sentences on paper, some with quote marks and some sums without. Your child says what Python would show for each card – the exact words, or the answer.',
      'Human Python: your child writes 4 “print” instructions on paper for you to read out. If they forget a quote or use a capital P, you say in a robot voice “SyntaxError!” or “NameError!” and they fix it.',
      'Sticky-note comments: put sticky notes on things around the house with a # in front (“# this is the fridge”). Explain that, just like Python comments, they are notes for people and don’t change anything.',
    ],
    exercises: [
      'Complete all 6 Python exercises. Before each Run, ask your child to predict the output.',
      'In the Bug hunt exercise, fix only ONE bug per Run and read the new clue each time.',
      'Ask your child to add a comment at the top of one of their programs that says what the program does.',
    ],
    homework: [
      'Write a program (or write it on paper) that prints a 4-line poem or joke.',
      'Draw Beep’s face with 4 or 5 print lines using characters like + - | o and ^.',
      'Write down three rules for Python that you learned today (for example: “text needs quotes”).',
    ],
    checklist: [
      'Can write a print line with text in quotes and run it.',
      'Knows the difference between print(3 + 4) and print("3 + 4").',
      'Can turn a line into a comment with # and explain what that does.',
      'Can read an error message, find the line, and fix a missing quote, bracket or capital letter.',
      'Stays calm and curious when an error appears.',
    ],
    ifStuck:
      'Try a “walkie-talkie” idea: print is like pressing the talk button – whatever you say in quotes comes out of the other walkie-talkie exactly. If you forget to let go of the button (the closing quote), the message never ends and the other person is confused. Practise with toy walkie-talkies or two cups, then go back to the editor.',
    extension:
      'Challenge your child to print a big banner made of characters, such as their name in large letters built from # symbols (in quotes!). Or ask them to find what print("Ha" * 5) shows, as a sneak peek at the strings lesson.',
  },
};

export default lesson;
