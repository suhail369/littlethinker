import type { Lesson } from '../../types';

/**
 * M9 L2 – NUMBERS & OPERATORS
 * + - * / // % **, order of operations, brackets, and using variables in sums.
 */
const lesson: Lesson = {
  id: 'm9-l2',
  moduleId: 'm9',
  title: 'Numbers & Operators',
  emoji: '➗',
  summary: 'Python is a super calculator! Add, share pizza fairly, find leftovers and make numbers grow super fast.',
  concepts: ['operators', 'python-basics', 'variables'],
  steps: [
    {
      type: 'story',
      title: 'Python, the super calculator',
      mascot: 'happy',
      picture: '🧮⚡',
      paragraphs: [
        'Beep has a problem: 14 pizza slices and 4 hungry friends. 🍕 How many slices does each friend get? Are any left over?',
        'Python can answer that in a blink! It is a super calculator that never gets tired and never makes a counting mistake.',
        'The maths signs in Python are called OPERATORS. Some look just like school maths. Some are a bit different – like a star for times.',
        'Today you will learn all of them – and how to use variables in your sums.',
      ],
    },
    {
      type: 'examples',
      title: 'Meet the operators',
      intro: 'Each operator is a tiny maths machine. Here they are with everyday examples.',
      cards: [
        {
          emoji: '➕',
          title: 'Add + and take away -',
          text: '3 + 2 apples is 5 apples. 10 - 4 sweets is 6 sweets. Just like school!',
        },
        {
          emoji: '✖️',
          title: 'Times *',
          text: 'Python uses a star for times. 3 bags with 4 sweets each: 3 * 4 is 12.',
        },
        {
          emoji: '🍕',
          title: 'Share exactly /',
          text: '7 / 2 is 3.5 – each friend gets three and a HALF pizzas. / always gives a decimal answer, like 3.5 or 4.0.',
        },
        {
          emoji: '🍪',
          title: 'Share whole pieces //',
          text: '7 // 2 is 3 – each friend gets 3 WHOLE cookies. Nobody breaks a cookie in half!',
        },
        {
          emoji: '🧦',
          title: 'Leftovers %',
          text: '7 % 2 is 1 – after sharing 7 cookies between 2 friends, 1 cookie is left over.',
        },
        {
          emoji: '🚀',
          title: 'Power **',
          text: '2 ** 3 means 2 × 2 × 2, which is 8. Numbers grow super fast with power!',
        },
      ],
    },
    {
      type: 'walkthrough',
      title: 'All the operators in action',
      intro: 'Each line uses a different operator. Guess each answer first, then press Run to check!',
      code: `print(8 + 2)
print(8 - 2)
print(8 * 2)
print(8 / 2)
print(7 // 2)
print(7 % 2)
print(2 ** 3)`,
      lines: [
        'Add: 8 + 2 shows 10.',
        'Take away: 8 - 2 shows 6.',
        'Times uses a star: 8 * 2 shows 16.',
        'Share exactly with one slash: 8 / 2 shows 4.0. The .0 is there because / always gives a decimal number.',
        'Share whole pieces with two slashes: 7 // 2 shows 3 (each friend gets 3 whole ones).',
        'Leftovers with %: 7 % 2 shows 1 (one is left over after sharing into 2).',
        'Power with two stars: 2 ** 3 means 2 × 2 × 2, so it shows 8.',
      ],
    },
    {
      type: 'story',
      title: 'Who goes first?',
      mascot: 'thinking',
      picture: '2 + 3 * 4 = ❓',
      paragraphs: [
        'What is 2 + 3 * 4? If you go left to right, you get 20. But Python says 14! 😮',
        'Python follows the maths rules: times and divide happen BEFORE plus and minus. So it does 3 * 4 = 12 first, then 2 + 12 = 14.',
        'Want the plus to happen first? Use brackets! (2 + 3) * 4 is 20. Brackets are like a “do me first!” sticker.',
        'Power ** is even stronger – it goes before times. When in doubt, add brackets to make it clear.',
      ],
    },
    {
      type: 'code',
      title: 'Calculator challenges',
      intro: 'Let Python do the maths. Never type the answer yourself – write the sum!',
      exercises: [
        {
          id: 'm9-l2-c1',
          title: 'Robot calculator',
          task: 'Print the answers to three sums, one per line: 15 + 27, then 100 - 45, then 6 * 7.',
          starter: `# Work out each sum with Python
print(15 + 27)`,
          solution: `# Work out each sum with Python
print(15 + 27)
print(100 - 45)
print(6 * 7)`,
          hints: [
            'The first sum is done. Add a new print line for each of the other two sums.',
            'Remember: Python uses * for times.',
            'Add these two lines: print(100 - 45) and print(6 * 7)',
          ],
          check: { expectedOutput: '42\n55\n42', codeIncludes: ['-', '*'] },
          explanation: 'Three sums, three lines! Did you notice that 15 + 27 and 6 * 7 both give 42?',
          concept: 'operators',
          difficulty: 1,
        },
        {
          id: 'm9-l2-c2',
          title: 'Brackets first',
          task: 'This program prints 14, because Python does the times first. Add brackets so Python does the + first and prints 20.',
          starter: 'print(2 + 3 * 4)',
          solution: 'print((2 + 3) * 4)',
          hints: [
            'Which part do you want Python to work out FIRST?',
            'Put brackets around 2 + 3.',
            'The line becomes: print((2 + 3) * 4) – notice there are two opening brackets now.',
          ],
          check: { expectedOutput: '20', codeIncludes: ['+', '*'] },
          explanation: 'Brackets go first: (2 + 3) is 5, and 5 * 4 is 20. Brackets let YOU decide the order.',
          concept: 'operators',
          difficulty: 1,
        },
        {
          id: 'm9-l2-c3',
          title: 'Pizza party',
          task: 'There are 14 pizza slices and 4 friends. Use // to work out how many WHOLE slices each friend gets, and % to work out how many are left over.',
          starter: `slices = 14
friends = 4
each = 0
left_over = 0
print("Each friend gets", each)
print("Left over:", left_over)`,
          solution: `slices = 14
friends = 4
each = slices // friends
left_over = slices % friends
print("Each friend gets", each)
print("Left over:", left_over)`,
          hints: [
            'Use the variables slices and friends in your sums, not the numbers.',
            'Whole slices each: slices // friends. Leftovers: slices % friends.',
            'Change the two zeros: each = slices // friends  and  left_over = slices % friends',
          ],
          check: {
            outputIncludes: ['Each friend gets 3', 'Left over: 2'],
            codeIncludes: ['//', '%'],
            testCode: 'assert each == 3, "each should be 3"\nassert left_over == 2, "left_over should be 2"',
          },
          explanation: '4 friends × 3 slices = 12 slices eaten, and 2 slices are left over (maybe for Beep! 🤖🍕).',
          concept: 'operators',
          difficulty: 2,
        },
      ],
    },
    {
      type: 'walkthrough',
      title: 'Sums with variables',
      intro: 'Variables can go inside sums! Python looks inside each box, uses the number, and does the maths.',
      code: `apples = 5
bananas = 3
fruit = apples + bananas
print(fruit)
apples = apples * 2
print(apples)
print(apples + bananas)`,
      lines: [
        'A box called apples holds 5.',
        'A box called bananas holds 3.',
        'Python looks inside both boxes: 5 + 3 is 8. The answer goes into a new box called fruit.',
        'Shows 8.',
        'Take what is in apples (5), times it by 2, and put the answer (10) back into apples.',
        'Shows 10 – apples has changed!',
        'Uses the NEW value of apples: 10 + 3 shows 13.',
      ],
    },
    {
      type: 'code',
      title: 'Number puzzles with variables',
      intro: 'Use the variables in your sums – that way the program still works if the numbers change!',
      exercises: [
        {
          id: 'm9-l2-c4',
          title: 'Pocket money',
          task: 'Beep gets 3 coins a week for 8 weeks. Work out saved using the variables. Then Beep buys a book for 5 coins – work out left.',
          starter: `per_week = 3
weeks = 8
book = 5
saved = 0
left = 0
print("Saved:", saved)
print("Left after buying the book:", left)`,
          solution: `per_week = 3
weeks = 8
book = 5
saved = per_week * weeks
left = saved - book
print("Saved:", saved)
print("Left after buying the book:", left)`,
          hints: [
            'Saved money = coins per week times the number of weeks.',
            'saved = per_week * weeks. Then left is what you saved minus the book.',
            'left = saved - book',
          ],
          check: {
            outputIncludes: ['Saved: 24', 'Left after buying the book: 19'],
            codeIncludes: ['*', '-'],
            testCode: 'assert saved == 24, "saved should be 24"\nassert left == 19, "left should be 19"',
          },
          explanation: '3 × 8 = 24 coins saved, and 24 − 5 = 19 left. Because you used variables, changing weeks to 10 would update everything!',
          concept: 'variables',
          difficulty: 2,
        },
        {
          id: 'm9-l2-c5',
          title: 'Magic beans',
          task: 'A magic bean plant doubles every day. After 10 days there are 2 ** 10 beans. Use ** with the days variable to work out beans.',
          starter: `days = 10
beans = 0
print("Beans after", days, "days:", beans)`,
          solution: `days = 10
beans = 2 ** days
print("Beans after", days, "days:", beans)`,
          hints: [
            'Doubling every day means 2 × 2 × 2 … once for each day. That is 2 to the power of days.',
            'Power uses two stars: **',
            'Change the second line to: beans = 2 ** days',
          ],
          check: {
            outputIncludes: ['Beans after 10 days: 1024'],
            codeIncludes: ['**'],
            testCode: 'assert beans == 1024, "beans should be 1024"',
          },
          explanation: '2 ** 10 is 1024 beans! Try changing days to 20 – you will get over a million. 🌱🌱🌱',
          concept: 'operators',
          difficulty: 2,
        },
        {
          id: 'm9-l2-c6',
          title: 'Seconds in a day',
          task: 'How many seconds are in one day? There are 24 hours, each hour has 60 minutes, and each minute has 60 seconds. Work out in_a_day using the variables.',
          starter: `hours = 24
minutes = 60
seconds = 60
in_a_day = 0
print("Seconds in a day:", in_a_day)`,
          solution: `hours = 24
minutes = 60
seconds = 60
in_a_day = hours * minutes * seconds
print("Seconds in a day:", in_a_day)`,
          hints: [
            'You need to times all three numbers together.',
            'You can times more than two things in one line: a * b * c',
            'in_a_day = hours * minutes * seconds',
          ],
          check: {
            outputIncludes: ['Seconds in a day: 86400'],
            codeIncludes: ['*'],
            testCode: 'assert in_a_day == 86400, "in_a_day should be 86400"',
          },
          explanation: '24 × 60 × 60 = 86,400 seconds every day. That is a LOT of seconds to have fun in!',
          concept: 'operators',
          difficulty: 2,
        },
        {
          id: 'm9-l2-c7',
          title: 'Minutes and seconds',
          task: 'A funny video lasts 200 seconds. Use // and % with 60 to turn it into minutes and seconds. It should print: 3 minutes and 20 seconds',
          starter: `total_seconds = 200
minutes = 0
seconds = 0
print(minutes, "minutes and", seconds, "seconds")`,
          solution: `total_seconds = 200
minutes = total_seconds // 60
seconds = total_seconds % 60
print(minutes, "minutes and", seconds, "seconds")`,
          hints: [
            'There are 60 seconds in a minute. How many WHOLE minutes fit into 200 seconds? That is a // job.',
            'The seconds that do not make a full minute are the leftovers. That is a % job.',
            'minutes = total_seconds // 60  and  seconds = total_seconds % 60',
          ],
          check: {
            outputIncludes: ['3 minutes and 20 seconds'],
            codeIncludes: ['//', '%'],
            testCode: 'assert minutes == 3, "minutes should be 3"\nassert seconds == 20, "seconds should be 20"',
          },
          explanation: '200 // 60 is 3 whole minutes (180 seconds), and 200 % 60 is the 20 seconds left over. // and % make a great team!',
          concept: 'operators',
          difficulty: 3,
        },
      ],
    },
    {
      type: 'quiz',
      title: 'Predict the number',
      intro: 'Work out what each program prints. Remember the order: brackets, power, times and divide, then plus and minus.',
      questions: [
        {
          id: 'm9-l2-q1',
          kind: 'number',
          prompt: 'What does this print?',
          code: 'print(10 - 4 * 2)',
          answer: 2,
          hint: 'Times goes BEFORE minus. Do 4 * 2 first.',
          reteach:
            'When you get dressed, socks go on before shoes – always, even if you say “shoes and socks”. In Python, times always goes before minus.',
          explanation: '4 * 2 is 8 first, then 10 - 8 is 2.',
          concept: 'operators',
          difficulty: 2,
          easier: {
            id: 'm9-l2-q1e',
            kind: 'number',
            prompt: 'What does this print?',
            code: 'print(3 + 2 * 2)',
            answer: 7,
            hint: 'Do the times first: 2 * 2.',
            explanation: '2 * 2 is 4, then 3 + 4 is 7.',
            concept: 'operators',
            difficulty: 1,
          },
          challenge: {
            id: 'm9-l2-q1c',
            kind: 'number',
            prompt: 'And with brackets?',
            code: 'print((10 - 4) * 2)',
            answer: 12,
            hint: 'Brackets go first!',
            explanation: '(10 - 4) is 6 first, then 6 * 2 is 12. Brackets changed the answer from 2 to 12!',
            concept: 'operators',
            difficulty: 2,
          },
        },
        {
          id: 'm9-l2-q2',
          kind: 'number',
          prompt: 'What does this print?',
          code: 'print(9 // 2)',
          answer: 4,
          hint: 'Share 9 cookies between 2 friends. How many WHOLE cookies does each friend get?',
          reteach:
            'If 9 children get into cars that hold 2 each, how many FULL cars are there? 4 full cars – one child is left waiting.',
          explanation: '9 // 2 gives the whole share: 4. (The 1 left over is ignored by //.)',
          concept: 'operators',
          difficulty: 1,
        },
        {
          id: 'm9-l2-q3',
          kind: 'number',
          prompt: 'What does this print?',
          code: 'print(9 % 2)',
          answer: 1,
          hint: '% gives the LEFTOVER after sharing into 2.',
          reteach: 'Pair up 9 shoes: you make 4 pairs and 1 shoe is left without a partner. 9 % 2 is that lonely shoe.',
          explanation: '9 shared into 2 is 4 each with 1 left over, so 9 % 2 is 1. Odd numbers always have 1 left over when shared into 2.',
          concept: 'operators',
          difficulty: 1,
          easier: {
            id: 'm9-l2-q3e',
            kind: 'number',
            prompt: 'You share 5 cookies between 2 friends, giving only whole cookies. How many cookies are left over?',
            picture: '🍪🍪🍪🍪🍪 ➜ 🧒 🧒',
            answer: 1,
            hint: 'Give one each, then one each again. How many are left?',
            explanation: 'Each friend gets 2, so 4 are given out and 1 is left over. In Python: 5 % 2 is 1.',
            concept: 'operators',
            difficulty: 1,
          },
        },
        {
          id: 'm9-l2-q4',
          kind: 'number',
          prompt: 'What does this print?',
          code: 'print(10 / 4)',
          answer: 2.5,
          hint: 'One slash shares EXACTLY, so halves are allowed.',
          reteach: '10 chocolate bars shared by 4 friends: each gets 2 whole bars, and the last 2 bars are cut in half. That is 2 and a half each.',
          explanation: '10 / 4 is 2.5. A single slash gives the exact answer, with a decimal point.',
          concept: 'operators',
          difficulty: 2,
        },
        {
          id: 'm9-l2-q5',
          kind: 'number',
          prompt: 'What does this print?',
          code: 'print(3 ** 2)',
          answer: 9,
          hint: '** means power: 3 times itself, 2 times.',
          reteach: 'A square with 3 tiles along each side has 3 × 3 tiles in total. That is 3 ** 2, or “3 squared”.',
          explanation: '3 ** 2 is 3 × 3, which is 9.',
          concept: 'operators',
          difficulty: 1,
        },
        {
          id: 'm9-l2-q6',
          kind: 'number',
          prompt: 'What does this print?',
          code: 'score = 10\nscore = score + 5\nprint(score * 2)',
          answer: 30,
          hint: 'First work out what is inside score after line 2.',
          reteach:
            'Your piggy bank has 10 coins. You add 5 – now it has 15. If someone doubles your money, you have 30.',
          explanation: 'score becomes 15 on line 2. Then 15 * 2 is 30.',
          concept: 'variables',
          difficulty: 2,
          challenge: {
            id: 'm9-l2-q6c',
            kind: 'number',
            prompt: 'Super tricky! What does this print?',
            code: 'print(2 + 3 ** 2)',
            answer: 11,
            hint: 'Power goes before plus.',
            explanation: '3 ** 2 is 9 first, then 2 + 9 is 11.',
            concept: 'operators',
            difficulty: 3,
          },
        },
      ],
    },
  ],
  teachBack: {
    prompt: 'Can you explain to a friend how Python shares a pizza fairly – and what the signs //, % and ** do?',
    keyIdeas: [
      {
        label: '// gives the whole share',
        words: ['double slash', 'two slashes', 'whole', 'each', 'share', 'divide'],
      },
      {
        label: '% gives the leftover',
        words: ['leftover', 'left over', 'remainder', 'percent', 'remaining', 'spare'],
      },
      {
        label: '** is power',
        words: ['power', 'double star', 'two stars', 'squared', 'times itself', 'by itself'],
      },
      {
        label: 'Times goes before plus; brackets go first',
        words: ['bracket', 'order', 'first', 'before', 'parenthes'],
      },
      {
        label: 'Python calculates sums',
        words: ['add', 'plus', 'minus', 'take away', 'times', 'multiply', 'calculat', 'maths', 'math', 'sum'],
      },
    ],
    minIdeas: 2,
    cards: [
      'There are 14 slices and 4 friends.',
      '14 // 4 gives 3, so each friend gets 3 whole slices.',
      '14 % 4 gives 2, so 2 slices are left over.',
      'If we want a different order, we use brackets to say “do this first”.',
    ],
    distractorCards: ['14 % 4 means 14 percent of 4.', 'Python always works from left to right, no matter what.'],
    guided: [
      {
        id: 'm9-l2-tb1',
        kind: 'choice',
        prompt: 'What does 14 // 4 tell you?',
        options: ['How many whole slices each friend gets', 'How many slices are left over'],
        answer: 0,
        hint: 'Two slashes = whole pieces.',
        explanation: '14 // 4 is 3 – the whole share for each friend.',
      },
      {
        id: 'm9-l2-tb2',
        kind: 'choice',
        prompt: 'What does 14 % 4 tell you?',
        options: ['The leftovers', '14 percent'],
        answer: 0,
        hint: 'In Python, % is not about percent!',
        explanation: '14 % 4 is 2 – the slices left over after sharing.',
      },
      {
        id: 'm9-l2-tb3',
        kind: 'choice',
        prompt: 'What is 2 ** 3?',
        options: ['8 (2 × 2 × 2)', '6 (2 × 3)'],
        answer: 0,
        hint: '** means power.',
        explanation: '2 ** 3 is 2 × 2 × 2 = 8.',
      },
    ],
    example:
      'If there are 14 slices and 4 friends, 14 // 4 gives 3, so each friend gets 3 whole slices. 14 % 4 gives the leftover, which is 2 slices. The double star is power, so 2 ** 3 is 2 times 2 times 2. And Python does times before plus, unless you use brackets.',
  },
  guide: {
    objective:
      'By the end, your child can use + - * / // % and ** in Python, predict answers using the order of operations, use brackets to change the order, and write sums that use variables.',
    minutes: 40,
    materials: [
      '14 small items to share (paper “pizza slices”, coins, raisins or Lego bricks)',
      'Four plates or cups (the “friends”)',
      'Paper and a pencil',
    ],
    parentNotes: [
      {
        term: 'Operator',
        meaning: 'A symbol that does a calculation, like + or *. In Python each one is typed with normal keyboard keys.',
      },
      {
        term: '* (asterisk)',
        meaning: 'Python’s “times” sign. The × sign is not on the keyboard, so programmers use a star instead.',
      },
      {
        term: '/ (single slash)',
        meaning:
          'Exact division. The answer always has a decimal point, so 8 / 2 shows 4.0 and 7 / 2 shows 3.5. A number with a decimal point is called a “float”.',
      },
      {
        term: '// (double slash, “floor division”)',
        meaning: 'Division that keeps only the whole number part: 7 // 2 is 3. Think “how many whole pieces each”.',
      },
      {
        term: '% (modulo, “remainder”)',
        meaning:
          'Gives what is left over after whole-number division: 7 % 2 is 1, 14 % 4 is 2. It has nothing to do with percentages in Python! A number is even when number % 2 is 0.',
      },
      {
        term: '** (power, “exponent”)',
        meaning: 'Repeated multiplication: 2 ** 3 is 2 × 2 × 2 = 8. 3 ** 2 is “3 squared” = 9.',
      },
      {
        term: 'Order of operations',
        meaning:
          'The rules for which part of a sum is done first. Python uses the same rules as school maths (often called BODMAS or PEMDAS): Brackets, then powers, then × and ÷, then + and −. So 2 + 3 * 4 is 14, not 20.',
      },
      {
        term: 'Integer and float',
        meaning: 'An integer is a whole number (like 4). A float is a number with a decimal point (like 4.0 or 2.5).',
      },
      {
        term: 'Variables in sums',
        meaning:
          'A variable is a named box holding a value. In a sum, Python uses whatever is in the box: if apples = 5, then apples + 1 is 6. apples = apples * 2 replaces the old value with the doubled value.',
      },
      {
        term: 'print("Saved:", saved)',
        meaning: 'print can show text and a variable’s value together, separated by a comma. Python adds a space between them.',
      },
    ],
    script: [
      '(Put 14 paper pizza slices and 4 plates on the table.) Beep has 14 pizza slices and 4 friends. Can you share them fairly, giving only whole slices? … How many does each friend get? How many are left over?',
      'Python can do this in a blink. It is a super calculator. The maths signs are called operators. Plus and minus look normal, but times is a star, because there is no × key on the keyboard.',
      'There are three ways to divide. One slash shares exactly – halves are allowed – so 7 / 2 is 3.5. Two slashes share whole pieces only: 7 // 2 is 3. And the percent sign gives the leftovers: 7 % 2 is 1.',
      'In Python, % has nothing to do with percent – it is the “leftover” sign. Let’s say it together: “percent means leftovers”.',
      'Two stars mean power. 2 ** 3 means 2 times 2 times 2. That is 8. Numbers grow super fast with power – like a magic bean plant that doubles every day.',
      'Now a puzzle: what is 2 + 3 * 4? … Python says 14, because times always goes before plus. If we want the plus first, we use brackets – a “do me first” sticker.',
      'We can also put variables into sums. If apples is 5, then apples + 3 is 8. Python looks inside the box and uses the number.',
      'In the exercises, always write the sum, not the answer. Let Python do the work! Before you press Run, guess the answer.',
      'At the end, you will be the teacher and explain how Python shares pizza fairly.',
    ],
    demonstrate: [
      'Share 14 items between 4 plates. Count how many each plate gets (3 – that is 14 // 4) and how many are left (2 – that is 14 % 4). Then type both into Python and compare.',
      'Run the walkthrough and pause after each line so your child can predict the answer first.',
      'Type print(2 + 3 * 4) and print((2 + 3) * 4) and run both. Talk about why they are different.',
      'Show print(8 / 2) giving 4.0 and print(8 // 2) giving 4, and explain the decimal point.',
      'In the pocket money exercise, change weeks to 10 after solving it and run again – show that the whole program updates automatically.',
    ],
    questions: [
      {
        level: 'basic',
        q: 'Which sign does Python use for times?',
        answer: 'The star, *. For example 3 * 4 is 12.',
      },
      {
        level: 'basic',
        q: 'What does % give you?',
        answer: 'The leftover after sharing. 7 % 2 is 1.',
      },
      {
        level: 'thinking',
        q: 'Why does 2 + 3 * 4 give 14 and not 20?',
        answer: 'Python does times before plus: 3 * 4 = 12, then 2 + 12 = 14. Brackets would change the order.',
      },
      {
        level: 'thinking',
        q: 'What is the difference between 7 / 2 and 7 // 2?',
        answer: '7 / 2 is 3.5 (exact share). 7 // 2 is 3 (whole pieces only).',
      },
      {
        level: 'application',
        q: '23 children go on a trip in cars that hold 4 children each. How would you work out the number of full cars and the children left over in Python?',
        answer: '23 // 4 gives 5 full cars; 23 % 4 gives 3 children left over (so they need a 6th car).',
      },
      {
        level: 'application',
        q: 'How could you use % to check if a number is even?',
        answer: 'If number % 2 is 0, the number is even. If it is 1, the number is odd.',
      },
      {
        level: 'challenge',
        q: 'How many minutes are in a week? Write it as one Python sum.',
        answer: '7 * 24 * 60, which is 10,080 minutes.',
      },
    ],
    mistakes: [
      {
        mistake: 'Thinking % means percent.',
        why: 'That is what % means everywhere else.',
        fix: 'Use the cookie-sharing demo and the phrase “percent means leftovers in Python”. Try 10 % 3 with real objects.',
      },
      {
        mistake: 'Expecting 8 / 2 to show 4 instead of 4.0.',
        why: 'In school maths, the answer is just 4.',
        fix: 'Explain that one slash always gives a decimal answer. If you want whole numbers, use //.',
      },
      {
        mistake: 'Working strictly left to right (2 + 3 * 4 = 20).',
        why: 'We read left to right, so it feels natural.',
        fix: 'Compare it to getting dressed: socks always before shoes. Times always before plus. Add brackets when you want a different order.',
      },
      {
        mistake: 'Typing the answer instead of the sum (print(42) instead of print(6 * 7)).',
        why: 'Children want to “get it right” quickly.',
        fix: 'Explain that the computer’s job is to calculate. Programs with sums still work when the numbers change.',
      },
      {
        mistake: 'Using x for times (print(3 x 4)).',
        why: 'That is the school sign.',
        fix: 'Show the SyntaxError and say: “Python only understands the star for times.”',
      },
    ],
    offline: [
      'Sharing station: with 20 raisins or coins, take turns choosing a number of “friends” (2 to 6). Share the items, then say the answer as Python would: “20 // 6 is 3, 20 % 6 is 2.”',
      'Bracket battle: write sums like 2 + 3 * 4 on paper. One person solves left to right, the other uses Python’s order. Discuss who matches Python – then add brackets to make both answers the same.',
      'Doubling beans: start with 1 bean (or grain of rice) and double it each “day” on a chessboard row. Count how quickly it grows and connect it to 2 ** days.',
    ],
    exercises: [
      'Complete all 7 calculator challenges, predicting each answer before pressing Run.',
      'After the pizza party, change the number of friends to 3 and then 5. Predict each answer first.',
      'In the magic beans exercise, find how many days it takes to get more than a million beans.',
    ],
    homework: [
      'Find 3 real sharing problems at home (biscuits in a packet, family members…) and write each as a // and a % sum.',
      'Write a program that works out how many hours are in a year (365 * 24).',
      'Write five sums with brackets for a family member and ask them to predict what Python would print.',
    ],
    checklist: [
      'Uses * for times and ** for power correctly.',
      'Explains the difference between /, // and % with a sharing example.',
      'Predicts that 2 + 3 * 4 is 14 and can use brackets to get 20.',
      'Writes sums using variables instead of typing the answers.',
      'Can turn seconds into minutes and seconds with // and %.',
    ],
    ifStuck:
      'Use a car park instead of pizza: cars arrive and are parked in rows of 4. // tells you how many FULL rows there are, and % tells you how many cars are in the last, unfinished row. Act it out with toy cars or Lego, then type the same numbers into Python.',
    extension:
      'Ask your child to write a “birthday calculator”: given an age in years in a variable, print roughly how many months, weeks, days and hours they have been alive. Or explore what happens with very big powers, like 2 ** 100 – Python can handle giant numbers!',
  },
};

export default lesson;
