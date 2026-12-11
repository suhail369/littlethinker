import type { Lesson } from '../../types';

/**
 * M5 L4 – LOOPS IN PYTHON
 * for / range and while in real Python: read first (walkthroughs), then write (code exercises).
 */
const lesson: Lesson = {
  id: 'm5-l4',
  moduleId: 'm5',
  title: 'Loops in Python',
  emoji: '🐍',
  summary: 'Write real for loops and while loops in Python – and make the computer do the repeating!',
  concepts: ['loops', 'python-basics'],
  steps: [
    {
      type: 'story',
      title: 'Real loops in real Python',
      mascot: 'happy',
      picture: '🐍 🔁',
      paragraphs: [
        'You have clapped, counted and jumped with loops. Now let’s write them in real Python! 🐍',
        'Python has two kinds of loop: the for loop (for repeating a set number of times, or counting) and the while loop (for “keep going while…”).',
        'Both loops follow the same golden rules you learned with if: a colon : at the end of the first line, and the repeated lines pushed in by 4 spaces.',
        'First we will READ some loops line by line. Then you will WRITE your own!',
      ],
    },
    {
      type: 'walkthrough',
      title: 'A for loop, line by line',
      intro: 'Read each explanation, then press ▶ Run to see the loop in action.',
      code: ['for i in range(3):', '    print("Clap! 👏")', 'print("All done!")'].join('\n'),
      lines: [
        'for i in range(3): means “do the pushed-in lines 3 times”. i is a counter box that holds 0, then 1, then 2. The colon : says “here is what to repeat”.',
        'Pushed in by 4 spaces, so it is INSIDE the loop. It runs 3 times: Clap! Clap! Clap!',
        'NOT pushed in, so it is AFTER the loop. It runs only once, when the loop has finished.',
      ],
    },
    {
      type: 'walkthrough',
      title: 'Counting sheep',
      intro: 'This time the loop USES its counter box. Can you guess what it prints before you press ▶ Run?',
      code: ['for number in range(1, 6):', '    print(number, "sheep 🐑")', 'print("Zzz… 😴")'].join('\n'),
      lines: [
        'Count with a box called number: it starts at 1 and stops BEFORE 6, so number will be 1, 2, 3, 4, 5.',
        'Inside the loop: print the number in the box, then the word sheep. Each turn the box holds the next number, so it prints 1 sheep, 2 sheep … 5 sheep.',
        'After the loop (not pushed in): Beep falls asleep. This line runs once, at the very end.',
      ],
    },
    {
      type: 'code',
      title: 'Your turn: for loops',
      intro: 'Change and write for loops. Press ▶ Run to test, then Check when you are happy.',
      exercises: [
        {
          id: 'm5-l4-c1',
          title: 'Clap 5 times',
          task: 'This loop makes Beep clap 2 times. Change ONE number so Beep claps 5 times.',
          starter: ['for i in range(2):', '    print("Clap!")'].join('\n'),
          solution: ['for i in range(5):', '    print("Clap!")'].join('\n'),
          hints: [
            'The number inside range( ) says how many times the loop repeats.',
            'Change range(2) to range(5) and press Run.',
          ],
          check: {
            expectedOutput: 'Clap!\nClap!\nClap!\nClap!\nClap!',
            codeIncludes: ['for ', 'range('],
          },
          explanation: 'range(5) makes the loop run 5 times. You changed ONE number and got 5 claps – try 100 if you like!',
          concept: 'loops',
          difficulty: 1,
        },
        {
          id: 'm5-l4-c2',
          title: 'Count to 10',
          task: 'This loop counts 1, 2, 3. Change it so it counts from 1 all the way to 10.',
          starter: ['for number in range(1, 4):', '    print(number)'].join('\n'),
          solution: ['for number in range(1, 11):', '    print(number)'].join('\n'),
          hints: [
            'range stops BEFORE the stop number. To print 10, the stop number must be one more.',
            'Change range(1, 4) to range(1, 11).',
          ],
          check: {
            expectedOutput: '1\n2\n3\n4\n5\n6\n7\n8\n9\n10',
            codeIncludes: ['for ', 'range('],
          },
          explanation: 'range(1, 11) starts at 1 and stops before 11, so it prints 1 to 10. The finish line is never printed!',
          concept: 'loops',
          difficulty: 1,
        },
        {
          id: 'm5-l4-c3',
          title: 'Counting in twos',
          task: 'Right now this prints 1, 2, 3, 4, 5. Make it print 2, 4, 6, 8, 10 instead. Tip: what happens if you print number * 2?',
          starter: ['for number in range(1, 6):', '    print(number)'].join('\n'),
          solution: ['for number in range(1, 6):', '    print(number * 2)'].join('\n'),
          hints: [
            'Each number you want is double the number you have: 1 ➜ 2, 2 ➜ 4, 3 ➜ 6 …',
            'Change print(number) to print(number * 2). (* means “times” in Python.)',
            'Another way: range(2, 11, 2) jumps by 2 – start at 2, stop before 11.',
          ],
          check: {
            expectedOutput: '2\n4\n6\n8\n10',
            codeIncludes: ['for '],
          },
          explanation:
            'The loop still counts 1 to 5, but you printed each number times 2. Programmers often use the counter box to make new numbers like this.',
          concept: 'loops',
          difficulty: 2,
        },
        {
          id: 'm5-l4-c4',
          title: 'Piggy bank',
          task: 'Beep saves £2 every week for 6 weeks. Add ONE line INSIDE the loop that adds 2 to money. The total at the end should be 12.',
          starter: ['money = 0', 'for week in range(1, 7):', '    print("Week", week)', 'print("Total:", money)'].join('\n'),
          solution: [
            'money = 0',
            'for week in range(1, 7):',
            '    print("Week", week)',
            '    money = money + 2',
            'print("Total:", money)',
          ].join('\n'),
          hints: [
            'To add 2 to a box, write: money = money + 2',
            'The new line must be pushed in by 4 spaces so it is INSIDE the loop and happens every week.',
            'Put     money = money + 2   (with 4 spaces in front) just under print("Week", week).',
          ],
          check: {
            outputIncludes: ['Total: 12'],
            codeIncludes: ['for ', 'money + 2'],
            testCode: 'assert money == 12, "money should be 12 after saving £2 for 6 weeks"',
          },
          explanation:
            'Because the line is pushed in, it runs every week: 2, 4, 6, 8, 10, 12. If it was NOT pushed in, it would only run once after the loop!',
          concept: 'loops',
          difficulty: 2,
        },
      ],
    },
    {
      type: 'walkthrough',
      title: 'A while loop, line by line',
      intro: 'Now a while loop. Watch the energy box change on every turn. Press ▶ Run when you have read it.',
      code: [
        'energy = 3',
        'while energy > 0:',
        '    print("Jump! Energy left:", energy)',
        '    energy = energy - 1',
        'print("Beep is tired. Time to rest! 😴")',
      ].join('\n'),
      lines: [
        'Make a box called energy and put 3 inside.',
        'The loop condition: keep going WHILE energy is greater than 0. Python checks this question before every turn. Note the colon!',
        'Inside the loop (pushed in): print a jump and how much energy is left.',
        'Also inside the loop: take 1 away from energy. This is the CHANGE that makes the loop stop in the end – without it, Beep would jump forever!',
        'After the loop (not pushed in): when energy is 0, energy > 0 is False, the loop ends and this line runs once.',
      ],
    },
    {
      type: 'code',
      title: 'Your turn: while loops',
      intro: 'Write and change while loops. Remember: something inside the loop must change!',
      exercises: [
        {
          id: 'm5-l4-c5',
          title: 'Rocket countdown',
          task: 'Write a while loop that prints 5, 4, 3, 2, 1. After the loop, print “Blast off! 🚀”.',
          starter: ['countdown = 5', '# Write your while loop below', ''].join('\n'),
          solution: [
            'countdown = 5',
            'while countdown > 0:',
            '    print(countdown)',
            '    countdown = countdown - 1',
            'print("Blast off! 🚀")',
          ].join('\n'),
          hints: [
            'Start with:  while countdown > 0:',
            'Inside the loop (4 spaces in): print(countdown), then take 1 away with countdown = countdown - 1.',
            'Put print("Blast off! 🚀") at the end with NO spaces in front, so it runs once after the loop.',
          ],
          check: {
            outputIncludes: ['5\n4\n3\n2\n1\nBlast off!'],
            codeIncludes: ['while '],
            testCode: 'assert countdown == 0, "countdown should go down to 0 – did you take 1 away inside the loop?"',
          },
          explanation:
            'Each turn printed the number and made it 1 smaller. When countdown reached 0, countdown > 0 became False, the loop stopped, and the rocket launched! 🚀',
          concept: 'loops',
          difficulty: 2,
        },
        {
          id: 'm5-l4-c6',
          title: 'Cookie jar',
          task: 'Beep eats 1 cookie at a time and says “Yum!” 10 times. Change ONE line so Beep eats 2 cookies at a time. How many times does Beep say “Yum!” now?',
          starter: [
            'cookies = 10',
            'while cookies > 0:',
            '    print("Yum! Cookies left:", cookies)',
            '    cookies = cookies - 1',
          ].join('\n'),
          solution: [
            'cookies = 10',
            'while cookies > 0:',
            '    print("Yum! Cookies left:", cookies)',
            '    cookies = cookies - 2',
          ].join('\n'),
          hints: [
            'Which line makes the number of cookies go down?',
            'Change cookies = cookies - 1 to cookies = cookies - 2.',
          ],
          check: {
            codeIncludes: ['while ', '- 2'],
            testCode: 'assert __output__.count("Yum!") == 5, "Beep should say Yum! 5 times when eating 2 cookies at a time"',
          },
          explanation: 'Eating 2 at a time: 10, 8, 6, 4, 2 – five Yums, then cookies is 0 and the loop stops. Half as many turns!',
          concept: 'loops',
          difficulty: 2,
        },
      ],
    },
    {
      type: 'quiz',
      title: 'Read the loop',
      intro: 'Be the computer: work out what each loop does before you answer.',
      questions: [
        {
          id: 'm5-l4-q1',
          kind: 'number',
          prompt: 'How many times does this print “Hi”?',
          code: 'for i in range(4):\n    print("Hi")',
          answer: 4,
          hint: 'The number in range( ) is how many times the loop runs.',
          reteach:
            'If your teacher says “do 4 laps”, you run round 4 times. range(4) is the computer’s “4 laps”.',
          explanation: 'range(4) gives 0, 1, 2, 3 – four turns – so “Hi” is printed 4 times.',
          concept: 'loops',
          difficulty: 1,
          easier: {
            id: 'm5-l4-q1e',
            kind: 'number',
            prompt: 'How many times does this print “Hi”?',
            code: 'for i in range(2):\n    print("Hi")',
            answer: 2,
            hint: 'Look at the number inside range( ).',
            explanation: 'range(2) runs the loop 2 times.',
            concept: 'loops',
            difficulty: 1,
          },
        },
        {
          id: 'm5-l4-q2',
          kind: 'choice',
          prompt: 'What does this program print?',
          code: 'for n in range(1, 4):\n    print(n)\nprint("Done")',
          options: ['1 2 3 Done', '1 Done 2 Done 3 Done', '1 2 3 4 Done'],
          answer: 0,
          hint: 'Is print("Done") pushed in or not?',
          reteach:
            'At a party you play 3 rounds of musical chairs, THEN have cake once. The cake is not part of each round – it comes after.',
          explanation: 'The loop prints 1, 2, 3 (it stops before 4). print("Done") is not pushed in, so it runs once after the loop.',
          concept: 'loops',
          difficulty: 2,
        },
        {
          id: 'm5-l4-q3',
          kind: 'choice',
          prompt: 'Why are the lines inside a loop pushed in by 4 spaces?',
          options: ['To show Python which lines to repeat', 'To make the code look pretty', 'To make the loop run faster'],
          answer: 0,
          hint: 'Think about what happened to “Done” in the last question.',
          reteach:
            'In a recipe, “Repeat 3 times:” is followed by the steps to repeat, written a little to the right. The indent shows which steps belong to the repeat.',
          explanation: 'Python uses the indent to know which lines are inside the loop (repeated) and which come after it (run once).',
          concept: 'python-basics',
          difficulty: 1,
        },
        {
          id: 'm5-l4-q4',
          kind: 'number',
          prompt: 'How many numbers does this loop print?',
          code: 'x = 10\nwhile x > 0:\n    print(x)\n    x = x - 5',
          answer: 2,
          hint: 'Write down x on each turn: 10, then …',
          reteach:
            'If you have £10 and spend £5 each time while you still have money, you can shop twice before your purse is empty.',
          explanation: 'x is 10 (print), then 5 (print), then 0. 0 > 0 is False, so the loop stops after printing 2 numbers.',
          concept: 'loops',
          difficulty: 2,
          challenge: {
            id: 'm5-l4-q4c',
            kind: 'number',
            prompt: 'What number does this program print at the end?',
            code: 'total = 0\nfor n in range(1, 5):\n    total = total + n\nprint(total)',
            answer: 10,
            hint: 'n will be 1, 2, 3, 4. Add each one to total.',
            explanation: 'total goes 0 + 1 = 1, then 1 + 2 = 3, then 3 + 3 = 6, then 6 + 4 = 10. The print is after the loop, so it shows 10.',
            concept: 'loops',
            difficulty: 3,
          },
        },
        {
          id: 'm5-l4-q5',
          kind: 'choice',
          prompt: 'Which loop would you use to keep asking “Are we there yet?” until the car arrives?',
          options: ['A while loop', 'A for loop with range(10)'],
          answer: 0,
          hint: 'Do you know how many times you will need to ask?',
          reteach:
            'Waiting for toast: you keep checking WHILE it is not brown yet. You don’t know in advance if it will take 3 checks or 6.',
          explanation: 'We don’t know how many times we will ask, so a while loop (keep going while we are not there) fits best.',
          concept: 'loops',
          difficulty: 2,
        },
        {
          id: 'm5-l4-q6',
          kind: 'choice',
          prompt: 'What is wrong with this loop?',
          code: 'energy = 3\nwhile energy > 0:\n    print("Jump!")',
          options: [
            'energy never changes, so it never stops',
            'It should say for instead of while',
            'Nothing – Beep jumps 3 times',
          ],
          answer: 0,
          hint: 'Is there a line inside the loop that makes energy smaller?',
          reteach:
            'A bath with the plug in and the tap running will never empty. Something has to change – pull the plug! – before it can end.',
          explanation: 'Nothing inside the loop changes energy, so energy > 0 is always True: an infinite loop. Add energy = energy - 1 inside the loop.',
          concept: 'debugging',
          difficulty: 2,
          easier: {
            id: 'm5-l4-q6e',
            kind: 'choice',
            prompt: 'A loop says: keep jumping while energy > 0. But energy NEVER goes down. When does Beep stop?',
            options: ['Never – it is an infinite loop', 'After 3 jumps'],
            answer: 0,
            hint: 'If energy stays the same, does the answer to energy > 0 ever change?',
            explanation: 'If energy never changes, the condition stays True forever. That is an infinite loop.',
            concept: 'loops',
            difficulty: 1,
          },
        },
      ],
    },
  ],
  teachBack: {
    prompt: 'Can you explain to a friend how to write a for loop and a while loop in Python?',
    keyIdeas: [
      {
        label: 'for loops repeat a set number of times with range',
        words: ['for', 'range', 'times', 'count', 'number of times'],
      },
      {
        label: 'while loops repeat while a condition is True',
        words: ['while', 'as long as', 'condition', 'true', 'until'],
      },
      {
        label: 'A colon and a 4-space indent show what to repeat',
        words: ['colon', 'spaces', 'indent', 'pushed in', 'push it in', 'inside', 'tab'],
      },
      {
        label: 'Something must change in a while loop',
        words: ['change', 'minus', 'take away', 'goes down', 'forever', 'infinite', 'never stop'],
      },
    ],
    minIdeas: 2,
    cards: [
      'A for loop with range repeats a set number of times.',
      'A while loop repeats while its condition is True.',
      'The first line ends with a colon, and the repeated lines are pushed in by 4 spaces.',
      'In a while loop something must change, or it goes on forever.',
    ],
    distractorCards: ['range(5) counts 1, 2, 3, 4, 5, 6.', 'Lines after the loop that are not pushed in are repeated too.'],
    guided: [
      {
        id: 'm5-l4-tb1',
        kind: 'choice',
        prompt: 'Which loop is best for “clap 5 times”?',
        options: ['for i in range(5):', 'while energy > 0:'],
        answer: 0,
        hint: 'We know the exact number of claps.',
        explanation: 'When we know how many times, a for loop with range is perfect.',
      },
      {
        id: 'm5-l4-tb2',
        kind: 'choice',
        prompt: 'How does Python know which lines to repeat?',
        options: ['They are pushed in by 4 spaces under the loop line', 'They are written in capital letters'],
        answer: 0,
        hint: 'Look at the gap in front of print("Clap!").',
        explanation: 'The indented lines under the loop line are the ones that repeat.',
      },
      {
        id: 'm5-l4-tb3',
        kind: 'choice',
        prompt: 'What must happen inside a while loop?',
        options: ['Something must change so the condition can become False', 'Nothing special'],
        answer: 0,
        hint: 'Think about energy = energy - 1.',
        explanation: 'Something must change, or the loop runs forever.',
      },
    ],
    example:
      'In Python, a for loop with range repeats a set number of times, like for i in range(5) to clap 5 times. A while loop keeps going as long as a condition is True. You put a colon at the end of the first line and push the repeated lines in by 4 spaces. In a while loop something must change, or it goes on forever.',
  },
  guide: {
    objective:
      'By the end, your child can read and explain simple for loops (with range) and while loops line by line, write their own loops in Python with a colon and 4-space indent, and predict how many times a loop runs.',
    minutes: 45,
    materials: [
      'The computer or tablet with the lesson open',
      'Paper and pencil for “being the computer” (tracking numbers)',
      'A few counters or coins to act out the loops',
    ],
    parentNotes: [
      {
        term: 'for loop',
        meaning:
          'A Python loop that repeats a set number of times: for i in range(5): runs the indented lines 5 times. The name after for (i, number, week…) is a counter box that changes every turn.',
      },
      {
        term: 'range()',
        meaning:
          'Makes a run of numbers for a for loop. range(5) gives 0–4; range(1, 6) gives 1–5 (the stop number is never included); range(2, 11, 2) gives 2, 4, 6, 8, 10.',
      },
      {
        term: 'while loop',
        meaning:
          'A Python loop that repeats while a condition is True: while energy > 0:. Something inside must change (energy = energy - 1) or it never stops.',
      },
      {
        term: 'Indentation',
        meaning:
          'The 4 spaces in front of a line. Lines indented under the loop line are repeated; lines that are not indented run once, after the loop. It changes how the program behaves – it is not just tidiness.',
      },
      {
        term: 'Colon ( : )',
        meaning: 'Ends the first line of every loop (and every if). It tells Python an indented block follows.',
      },
      {
        term: 'Infinite loop',
        meaning:
          'A loop that never ends. In this app, a program that runs too long is stopped automatically with a friendly message, so nothing breaks.',
      },
      {
        term: '* (asterisk)',
        meaning: 'Python’s multiplication sign. number * 2 means “number times 2”.',
      },
    ],
    script: [
      'You already know what loops are: doing something again and again. Today you are going to write them in real Python.',
      'Python has two loops. The for loop is for when you know how many times: “clap 5 times”. The while loop is for “keep going while something is true”: “jump while you have energy”.',
      'Let’s read the first one. for i in range(3): – this says “do the next lines 3 times”. See the colon at the end? Just like with if, it means “here is what to repeat”.',
      'The line under it is pushed in by 4 spaces. That means it is INSIDE the loop and gets repeated. The last line is not pushed in, so it only happens once, after the loop has finished.',
      'The counter box is useful too. In the sheep program, the box number holds 1, then 2, then 3, then 4, then 5 – so we can print it and count sheep!',
      'Now it’s your turn. In the first exercises you only change one number – that is how easy loops make things. Then you will add a line inside a loop.',
      'Next we read a while loop. It has a question at the top – while energy > 0 – and a line inside that makes the energy go down. Without that line, the loop would go on forever!',
      'Then you will write a rocket countdown yourself. If the program never stops, don’t worry – the app stops it for you. It just means something isn’t changing inside your loop.',
      'Last, you will be the computer: read loops and work out what they print. Programmers do this all the time to find bugs.',
    ],
    demonstrate: [
      'In the first walkthrough, press ▶ Run, then change range(3) to range(6) in your head and ask your child how many claps there would be.',
      'Write the sheep program on paper and make a little table: turn 1 – number is 1, turn 2 – number is 2 … to show the counter box changing.',
      'In the piggy-bank exercise, first put the new line WITHOUT spaces (after the loop) and run it: the total is only 2. Then push it in and run again: 12. This shows why the indent matters.',
      'In the while walkthrough, use 3 coins as “energy” and remove one each time you read the print line aloud.',
      'Before each quiz question, “be the computer” on paper: write the variable’s value after every turn.',
    ],
    questions: [
      { level: 'basic', q: 'How many times does for i in range(7): repeat?', answer: '7 times.' },
      {
        level: 'basic',
        q: 'Which lines are repeated in a loop?',
        answer: 'The lines pushed in by 4 spaces under the loop line.',
      },
      {
        level: 'thinking',
        q: 'Why does the while loop need energy = energy - 1?',
        answer: 'So that energy gets smaller and energy > 0 eventually becomes False. Without it the loop never ends.',
      },
      {
        level: 'thinking',
        q: 'What is the difference between a line inside the loop and a line after it?',
        answer: 'The line inside (indented) runs every turn. The line after (not indented) runs once, when the loop has finished.',
      },
      {
        level: 'application',
        q: 'Write a for loop that prints “Happy birthday!” 3 times.',
        answer: 'for i in range(3):  then, 4 spaces in, print("Happy birthday!").',
      },
      {
        level: 'application',
        q: 'Write a while loop that counts down from 3 to 1 using a box called seconds.',
        answer: 'seconds = 3, then while seconds > 0:, then (indented) print(seconds) and seconds = seconds - 1.',
      },
      {
        level: 'challenge',
        q: 'Write a for loop that prints the 5 times table: 5, 10, 15 … 50.',
        answer: 'for n in range(1, 11): with print(n * 5) indented – or for n in range(5, 51, 5): with print(n).',
      },
    ],
    mistakes: [
      {
        mistake: 'Forgetting to indent the lines that should repeat (or indenting a line that should run once).',
        why: 'The meaning of indentation is still new.',
        fix: 'Do the piggy-bank demonstration: the same line indented or not gives a different total. Colour repeated lines in one colour on paper.',
      },
      {
        mistake: 'Expecting range(1, 10) to include 10.',
        why: '“1 to 10” in everyday speech includes 10.',
        fix: 'Remind them of the finish line: range stops BEFORE the stop number. Use range(1, 11) to reach 10.',
      },
      {
        mistake: 'Writing a while loop without changing the variable (infinite loop).',
        why: 'They focus on what to print and forget what changes.',
        fix: 'After writing any while loop, ask “What changes each time round?” before pressing Run.',
      },
      {
        mistake: 'Forgetting the colon at the end of the for or while line.',
        why: 'It is easy to miss a small symbol.',
        fix: 'Make “colon!” a habit to say aloud at the end of every loop and if line. Read SyntaxError messages together as clues.',
      },
    ],
    offline: [
      'Be the Computer: write a short loop on paper (e.g. for n in range(1, 4): print(n * 10)). Your child “runs” it by writing each output line, keeping track of n in a little table.',
      'Indent Hopscotch: write loop lines on paper strips. Put the repeated lines one step to the right on the floor. Walk the program: jump right into the loop, repeat the lines, then jump back out.',
      'Coin Countdown: use coins as energy and act out a while loop, removing one coin each turn and checking “are there still coins?” before every jump.',
    ],
    exercises: [
      'Read all three walkthroughs and press ▶ Run on each. Predict the output first.',
      'Complete the four for-loop exercises and the two while-loop exercises.',
      'After each exercise works, change a number (e.g. range(5) to range(8), or - 2 to - 3) and predict what will happen before running it again.',
    ],
    homework: [
      'Write a program that prints your name 10 times using a for loop.',
      'Write a while loop for a “cookie jar” with 20 cookies where Beep eats 4 at a time. Predict how many times “Yum!” is printed, then check.',
    ],
    checklist: [
      'Can read a for loop with range and say how many times it runs.',
      'Can read a while loop and say when it stops.',
      'Writes loop lines that end with a colon and indents the repeated lines.',
      'Knows the difference between a line inside a loop and a line after it.',
      'Can spot and fix a while loop that never ends.',
      'Can choose a for loop or a while loop for a task.',
    ],
    ifStuck:
      'Use a washing machine as the example. A for loop is like a programme that always spins exactly 10 times. A while loop is like a machine that keeps rinsing while the water is still soapy – it checks each time and stops when the water is clear. Then write those two “programs” together on paper in Python style (for spin in range(10): … and while soapy > 0: …) before going back to the screen.',
    extension:
      'Ask your child to combine a loop with an if: for n in range(1, 11), print the number, and if n == 5 also print “Halfway there!”. Then try a while loop that stops a game when lives reach 0 but prints “Last life!” when lives == 1.',
  },
};

export default lesson;
