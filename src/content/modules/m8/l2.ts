import type { Lesson } from '../../types';

/**
 * M8 L2 – MIX & MATCH CHALLENGES
 * Real Python exercises that combine TWO (sometimes three) ideas:
 * loop + if, variable + loop, list + loop + if, function + loop, while + variables.
 * Also introduces "plan first with comments" (decomposition).
 */
const lesson: Lesson = {
  id: 'm8-l2',
  moduleId: 'm8',
  title: 'Mix & Match Challenges',
  emoji: '🔀',
  summary: 'Two tools are better than one! Mix loops, ifs, variables and lists to solve real Python puzzles.',
  concepts: ['combining', 'loops', 'conditions', 'variables', 'lists', 'decomposition'],
  steps: [
    {
      type: 'story',
      title: 'Two tools are better than one',
      mascot: 'happy',
      picture: '🥜 + 🍓 = 🥪',
      paragraphs: [
        'Peanut butter is nice. Jam is nice. But peanut butter AND jam together? Amazing! 🥪',
        'Programming tools are the same. A loop on its own just repeats. An if on its own just decides once.',
        'Put an if INSIDE a loop, and suddenly you have a sorting machine: it looks at every single thing and decides about each one!',
        'Today you will write real Python that mixes two tools at a time. Let’s go! 🚀',
      ],
    },
    {
      type: 'examples',
      title: 'Famous tool teams',
      intro: 'You see these teams in everyday life all the time.',
      cards: [
        {
          emoji: '🔁🚦',
          title: 'Loop + if',
          text: 'A teacher looks at EVERY homework (loop) and gives a sticker only IF it is neat (if).',
        },
        {
          emoji: '📦🔁',
          title: 'Variable + loop',
          text: 'Every day you put 2 coins in your piggy bank. The total in the bank (a variable) grows each time round the loop.',
        },
        {
          emoji: '📋🔁🚦',
          title: 'List + loop + if',
          text: 'At the shop, you check each banana in the bunch (list + loop) and only take the yellow ones (if).',
        },
        {
          emoji: '⚙️🔁',
          title: 'Function + loop',
          text: 'A cheer machine called cheer() is switched on once for every player in the team.',
        },
        {
          emoji: '📦⏳',
          title: 'Variable + while',
          text: 'You keep buying sweets WHILE you still have enough money. The money variable decides when to stop.',
        },
      ],
    },
    {
      type: 'walkthrough',
      title: 'Worked example: loop + if',
      intro:
        'Let’s read a program that prints only the EVEN numbers from 1 to 10. Even numbers can be shared into 2 equal groups with nothing left over. Press Run to try it!',
      code: `# Plan: look at 1 to 10 and keep only the even numbers
for number in range(1, 11):
    if number % 2 == 0:
        print(number, "is even!")
print("All done!")`,
      lines: [
        'A comment – it starts with #, so Python skips it. It is our PLAN, written for humans to read.',
        'The LOOP: number becomes 1, then 2, then 3… up to 10. (11 is the stop sign, so it is not included.)',
        'The IF, inside the loop. % gives the LEFTOVER after sharing into 2. Even numbers have 0 left over, so number % 2 == 0 is True for 2, 4, 6, 8 and 10.',
        'This only runs when the if is True. It is pushed in twice: once because it is inside the loop, and again because it is inside the if.',
        'This line is not pushed in at all, so it is OUTSIDE the loop. It runs only once, right at the end.',
      ],
    },
    {
      type: 'code',
      title: 'Two tools at once',
      intro: 'Each challenge mixes two ideas. Read the task, change the code, press Run, then Check!',
      exercises: [
        {
          id: 'm8-l2-c1',
          title: 'Even numbers only',
          task: 'This loop prints every number from 1 to 20. Add an if inside the loop so it prints ONLY the even numbers: 2, 4, 6 … 20.',
          starter: `# Plan: go through 1 to 20, print only the even numbers
for number in range(1, 21):
    print(number)`,
          solution: `# Plan: go through 1 to 20, print only the even numbers
for number in range(1, 21):
    if number % 2 == 0:
        print(number)`,
          hints: [
            'An even number can be shared into 2 equal groups with nothing left over.',
            'number % 2 gives the leftover. For even numbers the leftover is 0, so the check is: if number % 2 == 0:',
            'Put if number % 2 == 0: on its own line inside the loop, then push print(number) in by 8 spaces so it sits inside the if.',
          ],
          check: {
            expectedOutput: '2\n4\n6\n8\n10\n12\n14\n16\n18\n20',
            codeIncludes: ['for ', 'if '],
          },
          explanation:
            'The loop visited every number, and the if let only the even ones through. Loop + if = a sorting machine!',
          concept: 'combining',
          difficulty: 1,
        },
        {
          id: 'm8-l2-c2',
          title: 'Piggy bank',
          task: 'Beep puts 5 coins in the piggy bank every day for 7 days. Change the loop so it adds 5 each day. The program should print Total: 35.',
          starter: `coins = 0
for day in range(7):
    coins = coins + 0
print("Total:", coins)`,
          solution: `coins = 0
for day in range(7):
    coins = coins + 5
print("Total:", coins)`,
          hints: [
            'Look at the line inside the loop. How many coins does it add each day right now?',
            'coins = coins + 5 means “take what is in the box, add 5, and put it back in the box”.',
            'Change the 0 at the end of the loop line to 5: coins = coins + 5',
          ],
          check: {
            outputIncludes: ['Total: 35'],
            codeIncludes: ['for '],
            testCode: 'assert coins == 35, "coins should be 35 at the end - 5 coins each day for 7 days"',
          },
          explanation:
            'This is called a RUNNING TOTAL: the variable starts at 0 and grows a little every time round the loop. 0, 5, 10, 15… 35!',
          concept: 'variables',
          difficulty: 1,
        },
        {
          id: 'm8-l2-c3',
          title: 'Count the big scores',
          task: 'Count how many points are MORE than 10. Replace the print inside the loop with an if that adds 1 to big. The program should print Big scores: 3.',
          starter: `points = [4, 15, 8, 22, 11, 3, 10]
big = 0
for p in points:
    print(p)
print("Big scores:", big)`,
          solution: `points = [4, 15, 8, 22, 11, 3, 10]
big = 0
for p in points:
    if p > 10:
        big = big + 1
print("Big scores:", big)`,
          hints: [
            'Inside the loop, p is one score at a time. You need to ask: is p more than 10?',
            'Write if p > 10: inside the loop. Under it (pushed in further), add 1 to big.',
            'The two lines inside the loop are: if p > 10:  and then, 8 spaces in:  big = big + 1',
          ],
          check: {
            outputIncludes: ['Big scores: 3'],
            codeIncludes: ['for ', 'if '],
            testCode: 'assert big == 3, "big should be 3 - only 15, 22 and 11 are more than 10"',
          },
          explanation:
            'Three tools working together: a list of points, a loop to visit each one, an if to check it, and a variable to count. Did you notice that 10 is NOT more than 10?',
          concept: 'combining',
          difficulty: 2,
        },
        {
          id: 'm8-l2-c4',
          title: 'Add up the shopping',
          task: 'Beep bought 4 things. Use the loop to add each price to total. The program should print Total cost: 17.',
          starter: `prices = [3, 7, 2, 5]
total = 0
for price in prices:
    total = total
print("Total cost:", total)`,
          solution: `prices = [3, 7, 2, 5]
total = 0
for price in prices:
    total = total + price
print("Total cost:", total)`,
          hints: [
            'Each time round the loop, price is the next price in the list: 3, then 7, then 2, then 5.',
            'You want total to grow by the price each time. What do you add to total?',
            'Change the line inside the loop to: total = total + price',
          ],
          check: {
            outputIncludes: ['Total cost: 17'],
            codeIncludes: ['for '],
            testCode: 'assert total == 17, "total should be 17 (3 + 7 + 2 + 5)"',
          },
          explanation:
            'total went 0 → 3 → 10 → 12 → 17. A running total again, but this time each step adds a different number from the list.',
          concept: 'combining',
          difficulty: 2,
        },
      ],
    },
    {
      type: 'story',
      title: 'Plan first, code second',
      mascot: 'thinking',
      picture: '📝 ➜ 💻',
      paragraphs: [
        'Before builders build a house, they draw a plan. 🏠 Programmers do the same!',
        'Beep writes the plan as COMMENTS – lines that start with #. Python skips them, but they help YOU think.',
        'Step 1: write the plan in small steps. Step 2: write a little bit of code under each step. Step 3: run it and check.',
        'Breaking a big job into small steps is called DECOMPOSITION. It is one of the biggest programmer superpowers. 💪',
      ],
    },
    {
      type: 'walkthrough',
      title: 'Worked example: a plan in comments',
      intro: 'Here the plan comes first, as comments. Then each step of the plan becomes a line of code.',
      code: `# Plan:
# 1. Make a list of temperatures
# 2. Look at each temperature
# 3. If it is 25 or more, it is a beach day
temperatures = [18, 26, 22, 30]
for temp in temperatures:
    if temp >= 25:
        print(temp, "degrees - beach day!")`,
      lines: [
        'The word Plan – a comment, so Python ignores it.',
        'Step 1 of the plan, written in normal words.',
        'Step 2 of the plan.',
        'Step 3 of the plan. Now we know exactly what code to write!',
        'Plan step 1 becomes code: a LIST of four temperatures.',
        'Plan step 2 becomes code: a LOOP. temp will be 18, then 26, then 22, then 30.',
        'Plan step 3 becomes code: an IF that checks “25 or more” using >=.',
        'Runs only for 26 and 30, so two beach days are printed. 🏖️',
      ],
    },
    {
      type: 'code',
      title: 'Mix & match challenges',
      intro: 'These are a little trickier. Read the plan comments – they tell you what to do!',
      exercises: [
        {
          id: 'm8-l2-c5',
          title: 'Cheer the team',
          task: 'The cheer machine is built, and the team is ready. Write a loop that calls cheer() once for every player in the team list.',
          starter: `def cheer(name):
    print("Go, " + name + "!")

team = ["Sam", "Mia", "Leo"]
# Plan: for each player in the team, call cheer with their name`,
          solution: `def cheer(name):
    print("Go, " + name + "!")

team = ["Sam", "Mia", "Leo"]
# Plan: for each player in the team, call cheer with their name
for player in team:
    cheer(player)`,
          hints: [
            'Start the loop with: for player in team:',
            'Inside the loop, call the machine and give it the player: cheer(player)',
            'Two lines: for player in team:  and then, pushed in by 4 spaces:  cheer(player)',
          ],
          check: {
            expectedOutput: 'Go, Sam!\nGo, Mia!\nGo, Leo!',
            codeIncludes: ['for '],
          },
          explanation:
            'The loop handed each name to the function, one by one. Function + loop: write the cheer once, use it for the whole team!',
          concept: 'functions',
          difficulty: 2,
        },
        {
          id: 'm8-l2-c6',
          title: 'The clap game',
          task: 'Count from 1 to 10, but every number that can be shared into 3 groups (3, 6 and 9) is replaced by CLAP! Use if and else inside the loop.',
          starter: `# Plan: for each number from 1 to 10
#   if it shares into 3 with nothing left over, print CLAP!
#   else print the number
for number in range(1, 11):
    print(number)`,
          solution: `# Plan: for each number from 1 to 10
#   if it shares into 3 with nothing left over, print CLAP!
#   else print the number
for number in range(1, 11):
    if number % 3 == 0:
        print("CLAP!")
    else:
        print(number)`,
          hints: [
            'number % 3 gives the leftover after sharing into 3. When is it 0?',
            'Inside the loop write if number % 3 == 0: with print("CLAP!") under it.',
            'Then add else: (lined up with the if) and put print(number) under the else.',
          ],
          check: {
            expectedOutput: '1\n2\nCLAP!\n4\n5\nCLAP!\n7\n8\nCLAP!\n10',
            codeIncludes: ['for ', 'if ', 'else'],
          },
          explanation:
            'For every number, the program chose ONE of two paths: CLAP! or the number. if + else inside a loop makes a choice every single time round.',
          concept: 'conditions',
          difficulty: 2,
        },
        {
          id: 'm8-l2-c7',
          title: 'The sweet shop',
          task: 'Beep has 20 coins and each sweet costs 3. Use a while loop to keep buying sweets while Beep has at least 3 coins. The program should end by printing Sweets: 6 and Money left: 2.',
          starter: `money = 20
sweets = 0
# Plan: while money is 3 or more:
#   take 3 away from money
#   add 1 to sweets

print("Sweets:", sweets)
print("Money left:", money)`,
          solution: `money = 20
sweets = 0
# Plan: while money is 3 or more:
#   take 3 away from money
#   add 1 to sweets
while money >= 3:
    money = money - 3
    sweets = sweets + 1
print("Sweets:", sweets)
print("Money left:", money)`,
          hints: [
            'The loop line is: while money >= 3:',
            'Inside the loop you need two lines: one that makes money smaller by 3, and one that makes sweets bigger by 1.',
            'while money >= 3:   then (pushed in)   money = money - 3   and   sweets = sweets + 1',
          ],
          check: {
            outputIncludes: ['Sweets: 6', 'Money left: 2'],
            codeIncludes: ['while '],
            testCode:
              'assert sweets == 6, "sweets should be 6"\nassert money == 2, "money should be 2 - Beep cannot afford a 7th sweet"',
          },
          explanation:
            'money went 20, 17, 14, 11, 8, 5, 2. With only 2 coins left, money >= 3 became False and the loop stopped. Two variables and a while loop working together!',
          concept: 'loops',
          difficulty: 3,
        },
        {
          id: 'm8-l2-c8',
          title: 'Who can ride?',
          task: 'The rollercoaster is for ages 10 and up. Make a NEW list called can_ride and append every age that is 10 or more. It should print Can ride: [12, 15, 10].',
          starter: `ages = [7, 12, 9, 15, 10]
can_ride = []
# Plan: for each age in ages
#   if the age is 10 or more, append it to can_ride

print("Can ride:", can_ride)`,
          solution: `ages = [7, 12, 9, 15, 10]
can_ride = []
# Plan: for each age in ages
#   if the age is 10 or more, append it to can_ride
for age in ages:
    if age >= 10:
        can_ride.append(age)
print("Can ride:", can_ride)`,
          hints: [
            'Start with a loop: for age in ages:',
            'Inside the loop, check the age: if age >= 10:',
            'Inside the if, add the age to the new list: can_ride.append(age)',
          ],
          check: {
            outputIncludes: ['Can ride: [12, 15, 10]'],
            codeIncludes: ['for ', 'if ', 'append'],
            testCode: 'assert can_ride == [12, 15, 10], "can_ride should be [12, 15, 10]"',
          },
          explanation:
            'You built a brand-new list by picking only the right items from another list. List + loop + if + append – that’s a real programmer move!',
          concept: 'lists',
          difficulty: 3,
        },
      ],
    },
    {
      type: 'quiz',
      title: 'Predict the output',
      intro: 'Read each little program and work out what it prints – BEFORE you run anything in your head!',
      questions: [
        {
          id: 'm8-l2-q1',
          kind: 'number',
          prompt: 'What does this program print?',
          code: 'total = 0\nfor i in range(4):\n    total = total + 2\nprint(total)',
          answer: 8,
          hint: 'The loop runs 4 times. Each time, total gets 2 bigger.',
          reteach:
            'If you put 2 marbles in a jar, 4 times, you count 2, 4, 6, 8. The jar is the variable and putting marbles in is the loop.',
          explanation: 'total goes 0 → 2 → 4 → 6 → 8. The print is outside the loop, so only 8 is printed.',
          concept: 'combining',
          difficulty: 1,
          easier: {
            id: 'm8-l2-q1e',
            kind: 'number',
            prompt: 'What does this program print?',
            code: 'total = 0\nfor i in range(2):\n    total = total + 5\nprint(total)',
            answer: 10,
            hint: 'The loop runs 2 times and adds 5 each time.',
            explanation: 'total goes 0 → 5 → 10.',
            concept: 'combining',
            difficulty: 1,
          },
        },
        {
          id: 'm8-l2-q2',
          kind: 'choice',
          prompt: 'What does this program print?',
          code: 'for n in [3, 8, 1, 12]:\n    if n > 5:\n        print(n)',
          options: ['8 and 12', '3, 8, 1 and 12', '3 and 1', 'Only 12'],
          answer: 0,
          hint: 'Check each number one at a time. Is it bigger than 5?',
          reteach:
            'Imagine a bouncer at a party who only lets in people taller than 5 blocks. Each person in the queue is checked, one by one.',
          explanation: 'The loop checks all four numbers. Only 8 and 12 are bigger than 5, so only they are printed.',
          concept: 'combining',
          difficulty: 1,
          challenge: {
            id: 'm8-l2-q2c',
            kind: 'choice',
            prompt: 'And now? (Look closely at the if.)',
            code: 'for n in [3, 8, 1, 12]:\n    if n > 5 and n < 10:\n        print(n)',
            options: ['8 and 12', 'Only 8', 'Only 12', 'Nothing'],
            answer: 1,
            hint: 'With “and”, BOTH checks must be True. Is 12 smaller than 10?',
            explanation: '8 is bigger than 5 AND smaller than 10. 12 is bigger than 5 but NOT smaller than 10, so only 8 is printed.',
            concept: 'boolean-logic',
            difficulty: 3,
          },
        },
        {
          id: 'm8-l2-q3',
          kind: 'number',
          prompt: 'What does print(7 % 2) show? (Remember: % gives the leftover.)',
          code: 'print(7 % 2)',
          answer: 1,
          hint: 'Share 7 sweets between 2 friends. How many are left over?',
          reteach: 'You have 9 socks and put them in pairs. You make 4 pairs and 1 sock is left alone. 9 % 2 is that lonely sock: 1.',
          explanation: '7 shared into 2 gives 3 each, with 1 left over. So 7 % 2 is 1 – and that tells us 7 is odd.',
          concept: 'operators',
          difficulty: 2,
          easier: {
            id: 'm8-l2-q3e',
            kind: 'number',
            prompt: 'What does print(4 % 2) show?',
            code: 'print(4 % 2)',
            answer: 0,
            hint: 'Share 4 sweets between 2 friends. Any left over?',
            explanation: '4 shares perfectly into 2 and 2, with 0 left over. 4 is even!',
            concept: 'operators',
            difficulty: 1,
          },
        },
        {
          id: 'm8-l2-q4',
          kind: 'choice',
          prompt: 'Beep wanted this program to print 10, but it prints 2. Why?',
          code: 'for day in range(5):\n    score = 0\n    score = score + 2\nprint(score)',
          options: [
            'score = 0 is inside the loop, so the score is reset every time',
            'range(5) only runs the loop once',
            'print should be inside the loop',
          ],
          answer: 0,
          hint: 'Follow the loop. What happens to score at the start of EVERY turn?',
          reteach:
            'If you wipe your whiteboard clean before writing each new tally mark, you will only ever see one mark. Wipe it once, at the start!',
          explanation: 'Every time round the loop, score is set back to 0 and then 2 is added. Move score = 0 above the loop to fix it.',
          concept: 'debugging',
          difficulty: 2,
        },
        {
          id: 'm8-l2-q5',
          kind: 'number',
          prompt: 'What does this program print?',
          code: 'animals = ["cat", "dog", "cat", "cow"]\ncats = 0\nfor a in animals:\n    if a == "cat":\n        cats = cats + 1\nprint(cats)',
          answer: 2,
          hint: 'Go through the list one animal at a time. Add 1 only for “cat”.',
          reteach: 'Counting the red cards in a pack: you flip each card and add one to your count only when it is red.',
          explanation: 'There are two cats in the list, so cats goes 0 → 1 → 1 → 2 → 2.',
          concept: 'combining',
          difficulty: 2,
        },
        {
          id: 'm8-l2-q6',
          kind: 'choice',
          prompt: 'What does this program print?',
          code: 'for n in range(1, 5):\n    if n % 2 == 0:\n        print("CLAP")\n    else:\n        print(n)',
          options: ['1 CLAP 3 CLAP', 'CLAP 2 CLAP 4', '1 2 3 4', 'CLAP CLAP CLAP CLAP'],
          answer: 0,
          hint: 'range(1, 5) gives 1, 2, 3, 4. Which of them are even?',
          reteach:
            'Walking up stairs and clapping on every second step: step 1, CLAP, step 3, CLAP.',
          explanation: '1 and 3 are odd, so they are printed. 2 and 4 are even (leftover 0), so they become CLAP.',
          concept: 'conditions',
          difficulty: 2,
        },
      ],
    },
  ],
  teachBack: {
    prompt:
      'Can you explain to a friend how a loop and an if work together – for example, to count only the big scores in a list?',
    keyIdeas: [
      {
        label: 'The loop looks at each item, one by one',
        words: ['loop', 'each', 'every', 'one by one', 'one at a time', 'go through', 'repeat', 'again'],
      },
      {
        label: 'The if checks each one and decides',
        words: ['if', 'check', 'decide', 'only', 'condition', 'true', 'bigger', 'more than'],
      },
      {
        label: 'A variable keeps the count or total',
        words: ['variable', 'count', 'total', 'add 1', 'add one', 'plus one', 'keep track', 'start at 0', 'zero'],
      },
      {
        label: 'Plan first in small steps',
        words: ['plan', 'steps', 'comment', 'first', 'small pieces', 'break'],
      },
    ],
    minIdeas: 2,
    cards: [
      'First, write a plan in small steps as comments.',
      'Make a variable called count and set it to 0 before the loop.',
      'The loop looks at every score, one by one.',
      'Inside the loop, an if checks if the score is big, and adds 1 to count.',
      'After the loop, print count.',
    ],
    distractorCards: ['Put count = 0 inside the loop.', 'The if goes after the loop has finished.'],
    guided: [
      {
        id: 'm8-l2-tb1',
        kind: 'choice',
        prompt: 'What does the loop do in the “count the big scores” program?',
        options: ['It looks at every score, one at a time', 'It decides if a score is big'],
        answer: 0,
        hint: 'Loops repeat. What do they repeat here?',
        explanation: 'The loop visits each score. The if is the part that decides.',
      },
      {
        id: 'm8-l2-tb2',
        kind: 'choice',
        prompt: 'Where should count = 0 go?',
        options: ['Before the loop', 'Inside the loop'],
        answer: 0,
        hint: 'Remember the forgetful star chart!',
        explanation: 'Before the loop, so it only starts at 0 once and can then grow.',
      },
      {
        id: 'm8-l2-tb3',
        kind: 'choice',
        prompt: 'Why do we write a plan in comments first?',
        options: ['To break the job into small steps we can turn into code', 'Because Python needs comments to run'],
        answer: 0,
        hint: 'Does Python read comments?',
        explanation: 'Python skips comments. They are for us – a plan that turns a big job into small steps.',
      },
    ],
    example:
      'First I write a plan. I make a variable called count and set it to 0 before the loop. The loop goes through every score one by one. Inside the loop, an if checks if the score is more than 10, and only then I add 1 to count. At the end I print count.',
  },
  guide: {
    objective:
      'By the end, your child can write short Python programs that combine two ideas – such as a loop with an if inside, or a loop that builds a running total – and can plan a program as comments before coding it.',
    minutes: 45,
    materials: [
      'A jar or cup and about 20 coins or buttons',
      'A pack of playing cards (or paper cards numbered 1–20)',
      'Paper and a pencil for writing plans',
    ],
    parentNotes: [
      {
        term: 'Combining',
        meaning: 'Using two or more programming ideas in the same program, like a loop with an if inside it.',
      },
      {
        term: 'Comment (#)',
        meaning:
          'Any text after a # symbol is a note for humans. Python ignores it completely. In this lesson we use comments to write the plan before the code.',
      },
      {
        term: 'Decomposition',
        meaning: 'Breaking a big problem into small steps. Writing the plan as comments is a way of doing this.',
      },
      {
        term: 'Loop (for / while)',
        meaning:
          '“for number in range(1, 11):” repeats the indented lines for number = 1, 2 … 10. “while money >= 3:” repeats as long as the check is true.',
      },
      {
        term: 'Indentation',
        meaning:
          'Pushing lines to the right with spaces (4 per level). Python uses this to know which lines are INSIDE a loop or an if. A line pushed in 8 spaces is inside an if that is itself inside a loop.',
      },
      {
        term: '% (modulo, or “leftover”)',
        meaning:
          'Gives the remainder after dividing. 7 % 2 is 1 (7 shared by 2 is 3 each, 1 left over). If number % 2 is 0, the number is even. This is explained again in Module 9.',
      },
      {
        term: '== versus =',
        meaning: 'One equals sign PUTS a value into a variable (score = 0). Two equals signs ASK “are these the same?” (if a == "cat":).',
      },
      {
        term: 'Running total / counter',
        meaning:
          'A variable that starts at 0 before a loop and grows inside it, e.g. total = total + price. A counter is the same but always adds 1.',
      },
      {
        term: 'else',
        meaning: 'The “otherwise” part of an if. If the check is false, the lines under else run instead.',
      },
      {
        term: 'append',
        meaning: 'Adds an item to the end of a list. can_ride.append(age) puts the age at the end of the list can_ride.',
      },
      {
        term: 'print("Total:", coins)',
        meaning: 'print can show several things separated by commas. Python puts a space between them, so this shows “Total: 35”.',
      },
    ],
    script: [
      'Do you like peanut butter? Do you like jam? What about together? Today we mix programming tools, because two tools together can do much more than one.',
      '(Spread out cards 1 to 10.) I want to find only the even numbers. I will touch each card – that is my loop. For each card I ask “can I split it into two equal piles?” – that is my if. Let’s do it together.',
      'In Python there is a special sign for “what is left over after sharing”: the percent sign, %. 7 % 2 means “share 7 into 2 and tell me what is left over”. The answer is 1. For even numbers, the leftover is 0.',
      'Let’s look at the first worked example on screen and read each line together. Notice how far each line is pushed in – that shows what is inside the loop and what is inside the if.',
      '(With the coin jar.) Now a running total. Every day I put 5 coins in the jar. Day 1: 5. Day 2: 10. The jar is a variable, and every day is one turn of the loop. What happens if I empty the jar at the start of every day? Exactly – I never save anything! That is a famous bug.',
      'Before writing a program, good programmers write a plan. On screen, the plan is written as comments starting with #. Python ignores them, but they help us. Breaking a big job into small steps is called decomposition.',
      'Now it is your turn. Each challenge mixes two tools. Read the task and the plan, change the code, press Run, and look at the output. If it is not right, that is fine – look at the hints and try again.',
      'When you finish, you will be the teacher and explain how a loop and an if work together.',
    ],
    demonstrate: [
      'With number cards 1–10, act out “loop + if”: touch each card in turn (loop) and put it in an “even” pile only if it splits into two equal piles (if).',
      'With coins and a jar, act out the running total: start at 0, add 5 per “day”, and say the new total aloud each time.',
      'Show the first walkthrough on screen. Press Run, then point at each line and read the explanation together.',
      'On a piece of paper, write a 3-line plan for “count the cats in a list” before looking at any code. Then compare it with the code in the quiz.',
      'Deliberately put the counter (big = 0) inside the loop in an exercise, run it, and show how the answer goes wrong. Then move it back.',
    ],
    questions: [
      {
        level: 'basic',
        q: 'What does % do in Python?',
        answer: 'It gives the leftover (remainder) after sharing. For example 7 % 2 is 1.',
      },
      {
        level: 'basic',
        q: 'In the piggy bank program, which variable grows each time round the loop?',
        answer: 'coins – it goes 0, 5, 10, 15 … 35.',
      },
      {
        level: 'thinking',
        q: 'Why is the print line pushed in twice in the even-numbers program?',
        answer: 'Because it is inside the if, which is itself inside the loop. Each level of “inside” adds 4 spaces.',
      },
      {
        level: 'thinking',
        q: 'In the sweet shop, why does the loop stop with 2 coins left?',
        answer: 'Because the check is money >= 3. With 2 coins, 2 >= 3 is false, so the loop ends.',
      },
      {
        level: 'application',
        q: 'How would you change the even-numbers program to print the ODD numbers instead?',
        answer: 'Change the check to if number % 2 == 1: (or != 0), because odd numbers have 1 left over.',
      },
      {
        level: 'application',
        q: 'Write a plan (in words) for adding up only the prices that are more than 5.',
        answer: 'Make total = 0. Go through each price. If the price is more than 5, add it to total. Print total at the end.',
      },
      {
        level: 'challenge',
        q: 'Can you change the clap game so it says CLAP for multiples of 3 and STOMP for multiples of 5?',
        answer:
          'Use if number % 3 == 0: print("CLAP"), then elif number % 5 == 0: print("STOMP"), else: print(number). (elif means “else if”.) Any working attempt deserves praise.',
      },
    ],
    mistakes: [
      {
        mistake: 'Wrong indentation – the print line is not pushed in far enough (or too far).',
        why: 'Children don’t yet see that spaces at the start of a line change the meaning.',
        fix: 'Draw boxes around the loop and the if on paper. Each line inside a box must be pushed in. Count the spaces together: 4 for inside the loop, 8 for inside the if.',
      },
      {
        mistake: 'Writing = instead of == in an if (if p = 10:).',
        why: 'In maths one equals sign means “is the same as”.',
        fix: 'Teach the rhyme: “One equals PUTS, two equals ASKS.” Python will show a SyntaxError – a friendly clue.',
      },
      {
        mistake: 'Putting the starting value (total = 0) inside the loop.',
        why: 'It seems like part of “the counting”.',
        fix: 'Act it out with the coin jar: empty the jar every day and see that you never save. Then move total = 0 above the loop.',
      },
      {
        mistake: 'Forgetting the colon (:) at the end of for, if, else and while lines.',
        why: 'It is a small symbol that is easy to miss.',
        fix: 'Say “colon means: here comes the inside part”. Check every for/if/else/while line together for its colon.',
      },
    ],
    offline: [
      'Card sorter: shuffle number cards 1–20. Your child is the computer: they go through each card (loop) and put it on the “even” pile only if it splits evenly in two (if). Then try “multiples of 3”.',
      'Coin jar running total: for 7 “days”, add 5 coins to a jar and write the running total on paper each day. Then try “spend 3 coins per sweet while you have at least 3” with real coins.',
      'Clap game: sit in a circle and count from 1 to 30, clapping instead of saying multiples of 3. Then add stomping for multiples of 5!',
    ],
    exercises: [
      'Complete all 8 Python challenges. Before pressing Run, ask your child to predict what will be printed.',
      'After each challenge, ask: “Which two tools did you combine?”',
      'Change the piggy bank to save 3 coins a day for 10 days, and predict the total before running.',
    ],
    homework: [
      'Write a plan (as numbered steps) for counting how many family members are taller than you. Then turn it into Python with a list of heights.',
      'Change the beach-day example so it also prints “too cold!” for temperatures under 20.',
      'Play the clap game with someone at home and explain how it is like an if inside a loop.',
    ],
    checklist: [
      'Can put an if inside a loop with the right indentation.',
      'Can make a running total or counter that starts at 0 BEFORE the loop.',
      'Can explain what % does with a sweet-sharing example.',
      'Can write a short plan as comments before coding.',
      'Can predict the output of a small loop + if program.',
    ],
    ifStuck:
      'Use a post office idea: the postman walks along the street visiting every house (loop). At each house he checks “is there a letter for this house?” (if). He keeps a count of letters delivered on his hand-held counter (variable). Act it out with a few paper letters and boxes, then return to the screen.',
    extension:
      'Challenge: write a program that goes through a list of test scores and prints both the number of scores above 50 AND the total of all scores. Then try FizzBuzz: count 1 to 30, printing Fizz for multiples of 3, Buzz for multiples of 5, and FizzBuzz for multiples of both (check 15 first!).',
  },
};

export default lesson;
