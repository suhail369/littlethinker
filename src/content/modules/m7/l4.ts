import type { Lesson } from '../../types';

/**
 * M7 · L4 – LOOPING THROUGH LISTS
 * for item in list: – print each item, count, total, find the biggest.
 */
const lesson: Lesson = {
  id: 'm7-l4',
  moduleId: 'm7',
  title: 'Looping Through Lists',
  emoji: '🔁',
  summary: 'Visit every item in a list, one at a time – to greet them, count them, add them up or find the biggest!',
  concepts: ['lists', 'loops', 'combining'],
  steps: [
    {
      type: 'story',
      title: 'Hello to everyone!',
      mascot: 'wave',
      picture: '📋 ➜ 🔁 ➜ 👋👋👋',
      paragraphs: [
        'Beep wants to say hello to every friend in the friends list. 👋',
        'Beep could write print(friends[0]), print(friends[1]), print(friends[2])… But what if there were 100 friends? That’s 100 lines! 😵',
        'Remember loops from Module 5? A loop repeats something. A for loop can walk along a list and visit EACH item, one at a time, from the first to the last.',
        'In Python we write: for friend in friends: – which means “for each friend in my friends list, do this…”',
      ],
    },
    {
      type: 'examples',
      title: 'Going through a list, one by one',
      intro: 'In real life we often go through a list from start to end, doing the same thing for each item. 🔁',
      cards: [
        {
          emoji: '🏫',
          title: 'Class register',
          text: 'The teacher reads each name on the list, one by one, and ticks who is here.',
        },
        {
          emoji: '📮',
          title: 'Postal worker',
          text: 'Walks along the street and delivers to EACH house on the list, in order.',
        },
        {
          emoji: '🎉',
          title: 'Party bags',
          text: 'At the end of a party, you hand a party bag to each guest on the guest list.',
        },
        {
          emoji: '🛒',
          title: 'Shopping trip',
          text: 'Go down the shopping list and put each item in the trolley.',
        },
        {
          emoji: '🎵',
          title: 'Playlist',
          text: 'The music player plays each song in the list, one after another, until the end.',
        },
      ],
    },
    {
      type: 'walkthrough',
      title: 'for friend in friends:',
      intro: 'This loop says hello to every friend in the list. Watch the box called friend – it holds a different name each time round!',
      code: 'friends = ["Ali", "Mia", "Sam"]\n\nfor friend in friends:\n    print("Hello, " + friend + "! 👋")\n\nprint("I said hello to everyone!")',
      lines: [
        'Make a list called friends with three names.',
        'An empty line to keep things tidy.',
        'Start a for loop. It means: “take each item in friends, one at a time, and put it in a box called friend”. The colon says the job comes next.',
        'The job, pushed in by 4 spaces so it’s inside the loop. 1st time round friend is "Ali", 2nd time "Mia", 3rd time "Sam". So it prints three hellos!',
        'An empty line to keep things tidy.',
        'This line is NOT pushed in, so it’s outside the loop. It runs only once, after the loop has visited every friend.',
      ],
    },
    {
      type: 'list',
      title: 'Be the loop!',
      intro:
        'A loop visits the items in the order they are in the list – from index 0 to the end. Get the lists ready for Beep’s loops, and act like a loop yourself!',
      tasks: [
        {
          id: 'm7-l4-t1',
          instruction: 'A loop will play each song in the list, in order. Build the playlist so it plays 🎸 first, then 🥁, then 🎹.',
          listName: 'playlist',
          start: [],
          goal: ['🎸', '🥁', '🎹'],
          palette: ['🎸', '🥁', '🎹', '🎺'],
          ops: ['append'],
          hint: 'The loop starts at index 0, so the first song you add plays first.',
          success: 'for song in playlist: would play 🎸, then 🥁, then 🎹 – the same order as the list!',
        },
        {
          id: 'm7-l4-t2',
          instruction: 'Max went home and Leo just arrived. Fix the list so Beep’s hello-loop greets Ali, Mia and then Leo.',
          listName: 'guests',
          start: ['Ali', 'Max', 'Mia'],
          goal: ['Ali', 'Mia', 'Leo'],
          palette: ['Leo'],
          ops: ['append', 'remove'],
          hint: 'Remove Max, then append Leo.',
          success: 'Now the loop greets exactly the right people. Change the list, and the loop follows!',
        },
        {
          id: 'm7-l4-t3',
          instruction: 'Beep’s loop printed Zoe, Ali, Mia – in that order. Rearrange the list so it matches.',
          listName: 'line_up',
          start: ['Ali', 'Mia', 'Zoe'],
          goal: ['Zoe', 'Ali', 'Mia'],
          palette: ['Zoe'],
          ops: ['remove', 'insert'],
          hint: 'Zoe was printed first, so she must be at index 0. Remove her, then insert her at index 0.',
          success: 'The loop always follows the list’s order. Zoe at index 0 is printed first.',
        },
        {
          id: 'm7-l4-t4',
          instruction:
            'Be the loop! Look at each score ONE at a time and remember the biggest so far. Then tap the biggest score.',
          listName: 'scores',
          start: ['7', '3', '12', '5'],
          goal: ['7', '3', '12', '5'],
          palette: [],
          ops: ['find'],
          findItem: '12',
          hint: 'Start with 7 as “biggest so far”. Is 3 bigger? Is 12 bigger? Is 5 bigger?',
          success: '12 is the biggest, at index 2. You did what a “find the biggest” loop does: compare each item with the biggest so far.',
        },
        {
          id: 'm7-l4-t5',
          instruction: 'Now find the COLDEST day (the smallest temperature). Check each number in turn, then tap it.',
          listName: 'temperatures',
          start: ['8', '6', '9', '2', '4'],
          goal: ['8', '6', '9', '2', '4'],
          palette: [],
          ops: ['find'],
          findItem: '2',
          hint: 'Keep the “smallest so far” in your head: 8… then 6… keep going to the end before you decide!',
          success: '2 is the smallest, at index 3. A loop must check EVERY item – the smallest might be near the end!',
        },
      ],
    },
    {
      type: 'story',
      title: 'Four loop recipes',
      mascot: 'thinking',
      picture: '🍳📋',
      paragraphs: [
        '1️⃣ DO SOMETHING WITH EACH ITEM: for friend in friends: print(friend). Easy!',
        '2️⃣ COUNT: start a counter at 0 before the loop. Inside the loop, add 1 each time round. Like clicking a counter at a door for each person who walks in. 🔢',
        '3️⃣ TOTAL: start total at 0. Inside the loop, add each number to it. Like dropping each coin into a piggy bank and keeping track of the money. 🐷',
        '4️⃣ BIGGEST SO FAR: hold the first item. For each item after it, ask “Is this one bigger?” If yes, hold that one instead. Like a “king of the hill” game – the biggest stays on top! 👑',
      ],
    },
    {
      type: 'walkthrough',
      title: 'Adding up a list',
      intro: 'This program uses the TOTAL recipe. Follow the total box each time round the loop!',
      code: 'scores = [5, 3, 8]\ntotal = 0\n\nfor score in scores:\n    total = total + score\n\nprint(total)',
      lines: [
        'Make a list called scores with three numbers.',
        'Make a box called total and start it at 0 – the piggy bank is empty.',
        'An empty line to keep things tidy.',
        'Start a loop. Each time round, score holds the next number from the list: first 5, then 3, then 8.',
        'Add the current score to total. Round 1: 0 + 5 = 5. Round 2: 5 + 3 = 8. Round 3: 8 + 8 = 16.',
        'An empty line to keep things tidy.',
        'After the loop has finished, print the total: 16.',
      ],
    },
    {
      type: 'code',
      title: 'Loop through lists in Python',
      intro: 'Use for item in list: to visit every item. Remember the recipes: each item, count, total, biggest so far!',
      exercises: [
        {
          id: 'm7-l4-c1',
          title: 'Print every animal',
          task: 'Use a for loop to print each animal in the list, one per line.',
          starter: 'animals = ["cat", "dog", "owl", "frog"]\n\n# Print each animal using a for loop:\n',
          solution: 'animals = ["cat", "dog", "owl", "frog"]\n\n# Print each animal using a for loop:\nfor animal in animals:\n    print(animal)\n',
          hints: [
            'Start with for animal in animals: – don’t forget the colon!',
            'Inside the loop (4 spaces in): print(animal)',
          ],
          check: {
            expectedOutput: 'cat\ndog\nowl\nfrog',
            codeIncludes: ['for ', ' in '],
          },
          explanation: 'The loop visited each item: animal held "cat", then "dog", then "owl", then "frog".',
          concept: 'lists',
          difficulty: 1,
        },
        {
          id: 'm7-l4-c2',
          title: 'Count the sweets',
          task: 'Use the COUNT recipe: add 1 to count each time round the loop. (Don’t use len this time!) Then print count.',
          starter: 'sweets = ["lolly", "toffee", "jelly", "mint", "fudge"]\ncount = 0\n\n# Loop through sweets and add 1 to count each time:\n\n\nprint(count)\n',
          solution:
            'sweets = ["lolly", "toffee", "jelly", "mint", "fudge"]\ncount = 0\n\n# Loop through sweets and add 1 to count each time:\nfor sweet in sweets:\n    count = count + 1\n\nprint(count)\n',
          hints: [
            'Start with for sweet in sweets:',
            'Inside the loop: count = count + 1',
            'The print(count) line stays outside the loop (no spaces in front), so it runs once at the end.',
          ],
          check: {
            expectedOutput: '5',
            codeIncludes: ['for '],
            testCode: 'assert count == 5, "count should end up as 5"',
          },
          explanation: 'Each time round, count went up by 1: 1, 2, 3, 4, 5. That’s how len works on the inside!',
          concept: 'loops',
          difficulty: 2,
        },
        {
          id: 'm7-l4-c3',
          title: 'Piggy bank total',
          task: 'Use the TOTAL recipe to add up all the coins. Print the total.',
          starter: 'coins = [2, 5, 1, 10]\ntotal = 0\n\n# Add each coin to total:\n\n\nprint(total)\n',
          solution: 'coins = [2, 5, 1, 10]\ntotal = 0\n\n# Add each coin to total:\nfor coin in coins:\n    total = total + coin\n\nprint(total)\n',
          hints: [
            'Loop with for coin in coins:',
            'Inside the loop, add the coin to the total: total = total + coin',
          ],
          check: {
            expectedOutput: '18',
            codeIncludes: ['for '],
            testCode: 'assert total == 18, "total should end up as 18"',
          },
          explanation: '0 + 2 = 2, + 5 = 7, + 1 = 8, + 10 = 18. Your loop added every coin into the piggy bank! 🐷',
          concept: 'loops',
          difficulty: 2,
        },
        {
          id: 'm7-l4-c4',
          title: 'The tallest child',
          task: 'Use the BIGGEST SO FAR recipe to find the tallest height (in cm). biggest starts as the first height. Print biggest at the end.',
          starter: 'heights = [120, 135, 128, 142, 131]\nbiggest = heights[0]\n\n# Check each height. If it is bigger than biggest, keep it:\n\n\n\nprint(biggest)\n',
          solution:
            'heights = [120, 135, 128, 142, 131]\nbiggest = heights[0]\n\n# Check each height. If it is bigger than biggest, keep it:\nfor height in heights:\n    if height > biggest:\n        biggest = height\n\nprint(biggest)\n',
          hints: [
            'Loop with for height in heights:',
            'Inside the loop, ask: if height > biggest:',
            'If it is bigger, keep it: biggest = height (this line is 8 spaces in).',
          ],
          check: {
            expectedOutput: '142',
            codeIncludes: ['for ', 'if '],
            testCode: 'assert biggest == 142, "biggest should end up as 142"',
          },
          explanation: 'King of the hill! biggest went 120 ➜ 135 ➜ 142, and nobody after that was taller. 👑',
          concept: 'loops',
          difficulty: 3,
        },
        {
          id: 'm7-l4-c5',
          title: 'Big scores only',
          task: 'Count how many scores are 10 or more. Use a loop and an if. Store the answer in big_scores and print it.',
          starter: 'scores = [12, 7, 10, 3, 15]\nbig_scores = 0\n\n# Count the scores that are 10 or more:\n\n\n\nprint(big_scores)\n',
          solution:
            'scores = [12, 7, 10, 3, 15]\nbig_scores = 0\n\n# Count the scores that are 10 or more:\nfor score in scores:\n    if score >= 10:\n        big_scores = big_scores + 1\n\nprint(big_scores)\n',
          hints: [
            'It’s the COUNT recipe, but you only add 1 when the score is big enough.',
            'Inside the loop: if score >= 10:',
            'Inside the if (8 spaces in): big_scores = big_scores + 1',
          ],
          check: {
            expectedOutput: '3',
            codeIncludes: ['for ', 'if '],
            testCode: 'assert big_scores == 3, "There are 3 scores that are 10 or more (12, 10 and 15)"',
          },
          explanation: '12 ✔, 7 ✘, 10 ✔, 3 ✘, 15 ✔ – three big scores. You combined a loop, a condition and a counter!',
          concept: 'combining',
          difficulty: 3,
        },
        {
          id: 'm7-l4-c6',
          title: 'Loop + machine',
          task: 'The greet machine is built. Use a for loop to call greet for EACH friend in the list.',
          starter: 'def greet(name):\n    print("Hello, " + name + "!")\n\nfriends = ["Ali", "Mia", "Sam"]\n\n# Call greet for each friend:\n',
          solution:
            'def greet(name):\n    print("Hello, " + name + "!")\n\nfriends = ["Ali", "Mia", "Sam"]\n\n# Call greet for each friend:\nfor friend in friends:\n    greet(friend)\n',
          hints: [
            'Start with for friend in friends:',
            'Inside the loop, call the machine with the current friend: greet(friend)',
          ],
          check: {
            expectedOutput: 'Hello, Ali!\nHello, Mia!\nHello, Sam!',
            codeIncludes: ['for '],
          },
          explanation: 'Functions + lists + loops working together! Each time round, friend went into greet’s name slot.',
          concept: 'combining',
          difficulty: 2,
        },
      ],
    },
    {
      type: 'quiz',
      title: 'Loop-the-list quiz',
      questions: [
        {
          id: 'm7-l4-q1',
          kind: 'number',
          prompt: 'How many lines does this program print?',
          code: 'friends = ["Ali", "Mia", "Sam", "Zoe"]\n\nfor friend in friends:\n    print(friend)',
          answer: 4,
          hint: 'The loop goes round once for each item in the list.',
          reteach:
            'A postal worker with 4 houses on the list makes 4 deliveries – one for each house. The loop does its job once for each item.',
          explanation: 'There are 4 friends, so the loop goes round 4 times and prints 4 lines.',
          concept: 'loops',
          difficulty: 1,
          easier: {
            id: 'm7-l4-q1e',
            kind: 'number',
            prompt: 'A loop goes through a list of 3 items. How many times does it go round?',
            answer: 3,
            hint: 'Once for each item.',
            explanation: 'One time for each item: 3 times.',
            concept: 'loops',
            difficulty: 1,
          },
        },
        {
          id: 'm7-l4-q2',
          kind: 'choice',
          prompt: 'In for friend in friends:, what is friend?',
          options: [
            'A box that holds a different item from the list each time round',
            'The whole list at once',
            'A function',
          ],
          answer: 0,
          hint: 'In the hello program, what was friend the first time? The second time?',
          reteach:
            'When a teacher reads the register, “the child I’m calling now” changes with every name. friend is “the item we’re visiting now”.',
          explanation: 'friend is a loop variable. First it holds "Ali", then "Mia", and so on until the list ends.',
          concept: 'loops',
          difficulty: 2,
          easier: {
            id: 'm7-l4-q2e',
            kind: 'choice',
            prompt: 'Each time round the loop, friend holds…',
            options: ['one name from the list', 'all the names at once'],
            answer: 0,
            hint: 'The loop visits the items one at a time.',
            explanation: 'One name at a time, in order.',
            concept: 'loops',
            difficulty: 1,
          },
        },
        {
          id: 'm7-l4-q3',
          kind: 'number',
          prompt: 'What does this program print?',
          code: 'numbers = [2, 4, 6]\ntotal = 0\n\nfor n in numbers:\n    total = total + n\n\nprint(total)',
          answer: 12,
          hint: 'Follow total: it starts at 0, then each number is added.',
          reteach:
            'Drop coins into an empty piggy bank one at a time: 2 coins, then 4, then 6. How many coins are inside at the end?',
          explanation: '0 + 2 = 2, 2 + 4 = 6, 6 + 6 = 12.',
          concept: 'loops',
          difficulty: 2,
          challenge: {
            id: 'm7-l4-q3c',
            kind: 'number',
            prompt: 'What does this program print?',
            code: 'count = 0\n\nfor n in [3, 8, 1, 9, 6]:\n    if n > 5:\n        count = count + 1\n\nprint(count)',
            answer: 3,
            hint: 'Only add 1 when the number is bigger than 5.',
            explanation: '8, 9 and 6 are bigger than 5, so count ends up as 3.',
            concept: 'combining',
            difficulty: 3,
          },
        },
        {
          id: 'm7-l4-q4',
          kind: 'choice',
          prompt: 'What is printed FIRST?',
          code: 'for fruit in ["🍎", "🍌", "🍇"]:\n    print(fruit)',
          options: ['🍎', '🍇', 'All three fruits on one line'],
          answer: 0,
          hint: 'A loop starts at index 0.',
          reteach: 'A playlist always starts with the first song in the list, then plays the rest in order.',
          explanation: 'The loop visits items in list order, starting at index 0, so 🍎 is printed first.',
          concept: 'loops',
          difficulty: 1,
        },
        {
          id: 'm7-l4-q5',
          kind: 'number',
          prompt: 'What does this program print?',
          code: 'nums = [4, 9, 2, 7]\nbiggest = nums[0]\n\nfor n in nums:\n    if n > biggest:\n        biggest = n\n\nprint(biggest)',
          answer: 9,
          hint: 'biggest starts as 4. Check each number: is it bigger than biggest?',
          reteach:
            'In “king of the hill”, the strongest player stays on top. 4 is king, then 9 knocks 4 off. Can 2 or 7 knock 9 off?',
          explanation: 'biggest: 4, then 9 (9 > 4), then stays 9 (2 and 7 are smaller). It prints 9.',
          concept: 'loops',
          difficulty: 3,
        },
        {
          id: 'm7-l4-q6',
          kind: 'choice',
          prompt: 'Why use a loop instead of writing print(friends[0]), print(friends[1]), print(friends[2])…?',
          options: [
            'The loop works for a list of ANY length – even 1,000 items – with just two lines',
            'Loops make the computer slower',
            'Loops only work for lists with 3 items',
          ],
          answer: 0,
          hint: 'What if a new friend is added to the list?',
          reteach:
            'A dishwasher washes however many plates you put in. You don’t need new instructions for each plate – the loop is the same idea.',
          explanation: 'Two lines of loop handle any number of items, and still work if the list grows. Don’t Repeat Yourself!',
          concept: 'loops',
          difficulty: 2,
        },
      ],
    },
  ],
  teachBack: {
    prompt: 'Can you explain to a friend how a for loop goes through a list, and what you can do with it?',
    keyIdeas: [
      {
        label: 'The loop visits each item, one at a time',
        words: ['each', 'every', 'one by one', 'one at a time', 'in turn', 'go through', 'goes through', 'all the items'],
      },
      {
        label: 'A loop variable holds the current item',
        words: ['holds', 'box', 'variable', 'friend', 'current', 'stands for', 'this time'],
      },
      {
        label: 'It goes in order, from the start to the end',
        words: ['order', 'first', 'start', 'end', 'next', 'last'],
      },
      {
        label: 'It works for any length, so you write less',
        words: ['any', 'how many', 'lots of lines', 'less code', 'save', 'without writing', 'two lines', 'short'],
      },
      {
        label: 'You can count, add up or find the biggest',
        words: ['count', 'total', 'add up', 'adds up', 'biggest', 'largest', 'smallest', 'tallest'],
      },
    ],
    minIdeas: 2,
    cards: [
      'A for loop goes through a list one item at a time.',
      'It starts at the first item and goes in order to the last.',
      'Each time round, a box like friend holds the current item.',
      'We can print each item, count them, add them up or find the biggest.',
    ],
    distractorCards: ['A for loop only looks at the first item.', 'You need a separate line of code for every item in the list.'],
    guided: [
      {
        id: 'm7-l4-tb1',
        kind: 'choice',
        prompt: 'How does a for loop go through a list?',
        options: ['One item at a time, in order', 'It picks random items'],
        answer: 0,
        hint: 'Think of the teacher reading the register.',
        explanation: 'One at a time, from first to last.',
      },
      {
        id: 'm7-l4-tb2',
        kind: 'choice',
        prompt: 'In for friend in friends:, what does friend hold?',
        options: ['The item we are visiting right now', 'Nothing'],
        answer: 0,
        hint: 'First time round it was "Ali"…',
        explanation: 'friend holds the current item.',
      },
      {
        id: 'm7-l4-tb3',
        kind: 'choice',
        prompt: 'How do you add up all the numbers in a list?',
        options: ['Start total at 0 and add each number in the loop', 'Print the list'],
        answer: 0,
        hint: 'Remember the piggy bank.',
        explanation: 'Start at 0, add each number as the loop visits it.',
      },
    ],
    example:
      'A for loop goes through a list one item at a time, in order from the first to the last. Each time round, a box like friend holds the current item, so you can print it, count it or add it to a total. It works for any length of list, so you don’t have to write lots of lines.',
  },
  guide: {
    objective:
      'By the end, your child can write a for loop that visits every item in a list, explain what the loop variable holds each time round, and use the four loop “recipes”: do something with each item, count, total, and find the biggest.',
    minutes: 50,
    materials: [
      'A handful of coins or buttons and a cup (a “piggy bank”)',
      'A row of 4–5 toys of different sizes',
      'Paper and pencil for tracking boxes (count, total, biggest) round by round',
    ],
    parentNotes: [
      {
        term: 'for loop over a list',
        meaning:
          'for friend in friends: tells Python to take each item from the list friends, one at a time, and run the indented lines once for each item.',
      },
      {
        term: 'Loop variable',
        meaning:
          'The name after for (here friend). It is a box that holds the current item. Its value changes every time round the loop. Any name works, but a singular word (friend for friends) makes code easy to read.',
      },
      {
        term: 'Each time round (iteration)',
        meaning: 'One pass through the indented lines of the loop. A list of 5 items gives 5 times round. Programmers call each pass an “iteration”.',
      },
      {
        term: 'Counter',
        meaning: 'A variable that starts at 0 and goes up by 1 each time something happens: count = count + 1.',
      },
      {
        term: 'Running total',
        meaning: 'A variable that starts at 0 and has each number added to it as the loop goes: total = total + score.',
      },
      {
        term: 'Biggest so far',
        meaning:
          'A variable that starts as the first item. Each new item is compared with it (using if); if the new item is bigger, it replaces the old one. At the end it holds the biggest item.',
      },
      {
        term: 'Inside vs outside the loop',
        meaning:
          'Lines pushed in by 4 spaces under the for line run every time round. Lines that are not pushed in run once, after the loop has finished.',
      },
    ],
    script: [
      'Today we are going to combine two things you already know: lists and loops. Together they are super powerful!',
      'Imagine you want to say hello to every friend in a list. You could write a line for each friend… but if you had 100 friends, that’s 100 lines! There’s a better way.',
      'A for loop can walk along a list and visit each item, one at a time, from the first to the last. Just like a teacher reading the class register, name by name.',
      'In Python we write: for friend in friends:. That means “for each friend in my friends list…”. The lines underneath, pushed in by 4 spaces, are what we do for each friend.',
      'The word friend is a box. The first time round, it holds the first name. The second time, the second name. And so on until the list ends.',
      'There are four handy loop recipes. One: do something with each item, like print it. Two: count – start a counter at 0 and add 1 each time. Three: total – start at 0 and add each number. Four: biggest so far – keep the biggest item you’ve seen, like king of the hill.',
      'We’ll practise being the loop ourselves on screen, then read two programs line by line, and then write our own loops.',
      'A great habit today: when you read a loop, write down what the boxes hold after each time round. That way you can never get lost.',
      'At the end, you will be the teacher and explain how a for loop goes through a list.',
    ],
    demonstrate: [
      'Line up 4 toys. Walk your finger along them saying “for toy in toys: say hello to toy” and say hello to each one in order.',
      'Play piggy bank: put coin values on paper in a row (2, 5, 1, 10). Start “total = 0”, then move along adding each one, writing the new total each time.',
      'Play king of the hill with toys of different sizes: hold the first toy, compare each next toy, swap if it is bigger.',
      'In the first walkthrough, ask “How many times will Hello be printed?” before pressing Run, and point out that the last line runs only once.',
      'In the total walkthrough, draw a small table with columns “round”, “score”, “total” and fill it in together.',
    ],
    questions: [
      {
        level: 'basic',
        q: 'How many times does for pet in pets: go round if pets has 6 items?',
        answer: '6 times – once for each item.',
      },
      {
        level: 'basic',
        q: 'In for colour in colours:, what does colour hold the first time round?',
        answer: 'The first item in the colours list (the one at index 0).',
      },
      {
        level: 'thinking',
        q: 'Why do we start total at 0 before the loop, and not inside it?',
        answer: 'If total = 0 were inside the loop, it would be reset to 0 every time round and the adding would be lost. It must start at 0 once, before the loop.',
      },
      {
        level: 'thinking',
        q: 'Why does the “find the biggest” loop need to check every item before deciding?',
        answer: 'Because the biggest item could be anywhere – even the very last one. Stopping early might miss it.',
      },
      {
        level: 'application',
        q: 'Write a loop that prints every number in [3, 6, 9] doubled.',
        answer: 'for n in [3, 6, 9]:\n    print(n * 2)   → prints 6, 12, 18.',
      },
      {
        level: 'application',
        q: 'How would you change the biggest-so-far recipe to find the SMALLEST item?',
        answer: 'Start smallest = list[0] and use if item < smallest: smallest = item (change > to <).',
      },
      {
        level: 'challenge',
        q: 'How could you work out the average (mean) of a list of scores using loops?',
        answer: 'Use a loop to get the total, use a counter (or len) to get how many scores there are, then divide: total / count.',
      },
    ],
    mistakes: [
      {
        mistake: 'Putting total = 0 (or count = 0) inside the loop.',
        why: 'Children put everything related to the loop inside it.',
        fix: 'Trace it on paper round by round: show that total keeps going back to 0. Then move the line above the loop and trace again.',
      },
      {
        mistake: 'Putting the final print inside the loop, so it prints after every item.',
        why: 'Indentation decides what is inside the loop, and the difference is just four spaces.',
        fix: 'Run both versions and compare. Say “pushed in = every time round; not pushed in = once at the end”.',
      },
      {
        mistake: 'Printing the whole list instead of the loop variable, like print(friends) inside the loop.',
        why: 'The list name and the loop variable look similar (friends vs friend).',
        fix: 'Read the for line aloud: “for each friend in friends”. Inside the loop, we talk about one friend, so use friend.',
      },
      {
        mistake: 'Forgetting the colon at the end of the for line.',
        why: 'It’s a small symbol and easy to miss.',
        fix: 'Use the same checklist as functions and if: “Does the line end with a colon? Is the next line pushed in?”',
      },
    ],
    offline: [
      'Register Game: write 5 names on a list. Your child is the loop: they read each name, one at a time, and do something for each (high-five, wave, say a fact about them).',
      'Piggy Bank Loop: line up coins. Start a total of 0 on paper. Visit each coin in order and update the total. Check the final total by counting all the coins at the end.',
      'King of the Hill: line up toys or books of different sizes. Walk along holding the “biggest so far”, swapping whenever you find a bigger one. Then try finding the smallest.',
    ],
    exercises: [
      'Complete all five “Be the loop!” tasks.',
      'In the total walkthrough, fill in a table (round, score, total) before pressing Run.',
      'Complete code exercises 1–3. Exercises 4–6 combine loops with if and functions – challenges for confident learners.',
    ],
    homework: [
      'Write a Python list of 5 test scores and a loop that adds them up and prints the total.',
      'On paper, trace the biggest-so-far loop for the list [6, 2, 11, 4, 9], writing what biggest holds after each round.',
      'Teach someone at home what a for loop does, using the class register or postal worker example.',
    ],
    checklist: [
      'Can write for item in list: with a colon and an indented line.',
      'Can say what the loop variable holds each time round.',
      'Can use a counter and a running total in a loop.',
      'Can find the biggest item using “biggest so far” and if.',
      'Knows the difference between lines inside the loop and lines after it.',
    ],
    ifStuck:
      'Use a conveyor belt at a supermarket checkout. The shopping (the list) goes along the belt one item at a time. The cashier (the loop) picks up each item, scans it, and adds its price to the total on the screen. The item in the cashier’s hand right now is the loop variable. When the belt is empty, the loop is finished and the total is shown – just like print(total) after the loop.',
    extension:
      'Ask them to write one program that, in a single loop, finds the total, the count, the biggest AND the smallest of a list of numbers, and then prints the average (total / count). Try it on [12, 7, 10, 3, 15].',
  },
};

export default lesson;
