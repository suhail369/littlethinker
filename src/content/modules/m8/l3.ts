import type { Lesson } from '../../types';

/**
 * M8 L3 – MINI PROGRAMS
 * Exercises that combine three or more ideas (functions + lists + loops + conditions + variables).
 * Strong focus on decomposition: plan in comments, build in small pieces, test each piece.
 */
const lesson: Lesson = {
  id: 'm8-l3',
  moduleId: 'm8',
  title: 'Mini Programs',
  emoji: '🛠️',
  summary: 'Plan it, build it piece by piece, test it! Let’s make real mini programs that use ALL our tools.',
  concepts: ['combining', 'decomposition', 'functions', 'return-values', 'lists', 'loops', 'conditions'],
  steps: [
    {
      type: 'story',
      title: 'Big builds, small bags',
      mascot: 'happy',
      picture: '🧱🧱🧱 ➜ 🏰',
      paragraphs: [
        'Have you ever built a big LEGO castle? 🏰 The box has numbered bags: bag 1, bag 2, bag 3. You never build the whole castle at once!',
        'Programs work the same way. First you make a PLAN: what are the small pieces?',
        'Then you build one piece, test it, and only then build the next one. If something breaks, you know exactly which piece to check.',
        'Today you will build mini programs: a times-table machine, a biggest-number finder, a medal checker and a star pyramid! ⭐',
      ],
    },
    {
      type: 'examples',
      title: 'Every mini program starts with a plan',
      intro: 'Here are the plans for today’s programs. Notice how each one is just a few small steps.',
      cards: [
        {
          emoji: '✖️',
          title: 'Times-table machine',
          text: 'Plan: 1) take a number n. 2) count from 1 to 10. 3) each time, print n times the count.',
        },
        {
          emoji: '🏔️',
          title: 'Biggest-number finder',
          text: 'Plan: 1) pretend the first number is the biggest. 2) look at each number. 3) if one is bigger, remember it instead.',
        },
        {
          emoji: '🥇',
          title: 'Medal checker',
          text: 'Plan: 1) 90 or more is Gold. 2) 70 or more is Silver. 3) 50 or more is Bronze. 4) anything else: try again.',
        },
        {
          emoji: '🔺',
          title: 'Star pyramid',
          text: 'Plan: 1) go row by row. 2) print some spaces. 3) then print some stars. The numbers follow a pattern!',
        },
      ],
    },
    {
      type: 'walkthrough',
      title: 'Worked example: a machine that adds up a list',
      intro:
        'This mini program uses a function, a list, a loop and a variable. The plan is at the top. Read each line, then press Run.',
      code: `# Plan: start at 0, add each number, give back the total
def add_up(numbers):
    total = 0
    for n in numbers:
        total = total + n
    return total

print(add_up([3, 5, 2]))
print(add_up([10, 20]))`,
      lines: [
        'The plan, as a comment. Three small steps. Python skips this line.',
        'def builds a machine (function) called add_up. Its input is a LIST, and inside the machine we call it numbers.',
        'Plan step 1: a variable called total starts at 0. It is pushed in 4 spaces because it is inside the function.',
        'Plan step 2: a loop visits each number in the list. Each time, that number is called n.',
        'Pushed in 8 spaces, so it is inside the loop: add n to the running total.',
        'Plan step 3: back to 4 spaces, so it runs AFTER the loop. return gives the total back to whoever used the machine.',
        'An empty line to keep things tidy.',
        'Use the machine with the list [3, 5, 2]. It gives back 10, and print shows it.',
        'Use the SAME machine with a different list. It gives back 30. Build once, use many times!',
      ],
    },
    {
      type: 'code',
      title: 'Mini programs: part 1',
      intro: 'Each starter has a plan in comments. Follow the plan, run your code, and check it!',
      exercises: [
        {
          id: 'm8-l3-c1',
          title: 'Times-table machine',
          task: 'Finish the times_table machine so it prints the times table of ANY number n, from n x 1 to n x 10. Right now it prints 0 for every answer – fix that!',
          starter: `# Plan:
# 1. Count i from 1 to 10
# 2. Each time, print: n x i = the answer
def times_table(n):
    for i in range(1, 11):
        print(n, "x", i, "=", 0)

times_table(3)`,
          solution: `# Plan:
# 1. Count i from 1 to 10
# 2. Each time, print: n x i = the answer
def times_table(n):
    for i in range(1, 11):
        print(n, "x", i, "=", n * i)

times_table(3)`,
          hints: [
            'Look at the print line. The very last thing it prints is 0. That should be the answer of the sum.',
            'In Python, “n times i” is written n * i (the star means times).',
            'Change the 0 at the end of the print line to n * i',
          ],
          check: {
            expectedOutput:
              '3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15\n3 x 6 = 18\n3 x 7 = 21\n3 x 8 = 24\n3 x 9 = 27\n3 x 10 = 30',
            codeIncludes: ['def times_table', 'for '],
            testCode: `import io, contextlib
buffer = io.StringIO()
with contextlib.redirect_stdout(buffer):
    times_table(7)
assert "7 x 10 = 70" in buffer.getvalue(), "times_table(7) should print 7 x 10 = 70 - use n, not the number 3"`,
          },
          explanation:
            'A function with an input, plus a loop inside it. Now times_table(7) or times_table(12) works too – one machine for every times table!',
          concept: 'functions',
          difficulty: 1,
        },
        {
          id: 'm8-l3-c2',
          title: 'Biggest-number finder',
          task: 'Finish biggest(numbers) so it gives back the BIGGEST number in the list. Follow the plan: start with the first number, then check every number with a loop and an if.',
          starter: `# Plan:
# 1. Pretend the first number is the biggest so far
# 2. Look at each number in the list
# 3. If it is bigger than the biggest so far, remember it instead
# 4. Give back the biggest
def biggest(numbers):
    best = numbers[0]
    return best

print(biggest([4, 9, 2, 7]))`,
          solution: `# Plan:
# 1. Pretend the first number is the biggest so far
# 2. Look at each number in the list
# 3. If it is bigger than the biggest so far, remember it instead
# 4. Give back the biggest
def biggest(numbers):
    best = numbers[0]
    for n in numbers:
        if n > best:
            best = n
    return best

print(biggest([4, 9, 2, 7]))`,
          hints: [
            'Plan steps 1 and 4 are done. You need steps 2 and 3, between best = numbers[0] and return best.',
            'Step 2 is a loop: for n in numbers:  Step 3 is an if inside it: if n > best:',
            'Inside the if, remember the new biggest: best = n. Keep return best at 4 spaces, AFTER the loop.',
          ],
          check: {
            outputIncludes: ['9'],
            codeIncludes: ['def biggest', 'for ', 'if ', 'return'],
            testCode: `assert biggest([4, 9, 2, 7]) == 9, "biggest([4, 9, 2, 7]) should give back 9"
assert biggest([12, 3, 8]) == 12, "biggest([12, 3, 8]) should give back 12"
assert biggest([1, 2, 30]) == 30, "biggest([1, 2, 30]) should give back 30 - is your return AFTER the loop?"
assert biggest([5]) == 5, "biggest([5]) should give back 5"`,
          },
          explanation:
            'Like a king-of-the-hill game: the first number is king, and any bigger number that comes along takes the crown. At the end, the king is the biggest!',
          concept: 'combining',
          difficulty: 2,
        },
        {
          id: 'm8-l3-c3',
          title: 'Average machine',
          task: 'add_up is already built. Build average(numbers) that USES add_up to get the total, then divides by how many numbers there are. len(numbers) tells you how many things are in the list.',
          starter: `def add_up(numbers):
    total = 0
    for n in numbers:
        total = total + n
    return total

# Plan for average:
# 1. Get the total by calling add_up
# 2. Get how many numbers there are with len
# 3. Give back the total divided by how many
def average(numbers):
    return 0

print(average([4, 8, 6]))`,
          solution: `def add_up(numbers):
    total = 0
    for n in numbers:
        total = total + n
    return total

# Plan for average:
# 1. Get the total by calling add_up
# 2. Get how many numbers there are with len
# 3. Give back the total divided by how many
def average(numbers):
    total = add_up(numbers)
    how_many = len(numbers)
    return total / how_many

print(average([4, 8, 6]))`,
          hints: [
            'Inside average, step 1 is: total = add_up(numbers)',
            'Step 2 is: how_many = len(numbers). For [4, 8, 6] that is 3.',
            'Step 3: change return 0 to return total / how_many',
          ],
          check: {
            outputIncludes: ['6.0'],
            codeIncludes: ['def average', 'len(', 'return'],
            testCode: `assert average([4, 8, 6]) == 6, "average([4, 8, 6]) should give back 6"
assert average([10, 20]) == 15, "average([10, 20]) should give back 15"
assert average([1, 2]) == 1.5, "average([1, 2]) should give back 1.5"`,
          },
          explanation:
            'One machine used another machine! (4 + 8 + 6) ÷ 3 = 6. Python shows 6.0 because dividing with / always gives a number with a decimal point.',
          concept: 'functions',
          difficulty: 2,
        },
      ],
    },
    {
      type: 'walkthrough',
      title: 'Worked example: a machine that decides',
      intro:
        'Some machines must choose between MORE than two answers. elif means “else if” – it is only checked when the checks above it were False. Read this ticket machine, then press Run.',
      code: `def ticket_price(age):
    if age < 4:
        return 0
    elif age < 16:
        return 5
    else:
        return 8

print("Baby:", ticket_price(2))
print("Child:", ticket_price(11))
print("Grown-up:", ticket_price(40))`,
      lines: [
        'Build a machine called ticket_price. Its input is an age.',
        'First check: is the age less than 4?',
        'If yes, the ticket is free: give back 0. return also STOPS the machine straight away.',
        'elif means “else if”. Python only asks this when the first check was False: is the age less than 16?',
        'If yes, give back 5.',
        'else: none of the checks above were True…',
        '…so give back 8, the grown-up price.',
        'An empty line to keep things tidy.',
        'A 2-year-old: 2 < 4 is True, so the machine gives back 0.',
        'An 11-year-old: not less than 4, but less than 16, so 5.',
        'A 40-year-old: both checks are False, so the else gives back 8.',
      ],
    },
    {
      type: 'code',
      title: 'Mini programs: part 2',
      intro: 'Now your machines must make decisions and build lists. Remember: plan, build, test!',
      exercises: [
        {
          id: 'm8-l3-c4',
          title: 'Medal checker',
          task: 'Finish grade(score): 90 or more gives "Gold", 70 or more gives "Silver", 50 or more gives "Bronze", and anything else gives "Try again". The loop at the bottom already prints a medal for every score.',
          starter: `# Plan:
# 1. Build grade(score) with if / elif / else
# 2. Loop through the scores and print each score with its medal
def grade(score):
    if score >= 90:
        return "Gold"
    else:
        return "Try again"

scores = [95, 72, 40, 88, 50]
for s in scores:
    print(s, grade(s))`,
          solution: `# Plan:
# 1. Build grade(score) with if / elif / else
# 2. Loop through the scores and print each score with its medal
def grade(score):
    if score >= 90:
        return "Gold"
    elif score >= 70:
        return "Silver"
    elif score >= 50:
        return "Bronze"
    else:
        return "Try again"

scores = [95, 72, 40, 88, 50]
for s in scores:
    print(s, grade(s))`,
          hints: [
            'You need two more checks between the Gold check and the else. Use elif for each one.',
            'Check from the BIGGEST medal down: first >= 90, then >= 70, then >= 50.',
            'Add:  elif score >= 70:  return "Silver"  and  elif score >= 50:  return "Bronze"  – each return pushed in 8 spaces.',
          ],
          check: {
            expectedOutput: '95 Gold\n72 Silver\n40 Try again\n88 Silver\n50 Bronze',
            codeIncludes: ['def grade', 'elif', 'return'],
            testCode: `assert grade(90) == "Gold", "grade(90) should be Gold - 90 counts as 90 or more"
assert grade(89) == "Silver", "grade(89) should be Silver"
assert grade(70) == "Silver", "grade(70) should be Silver"
assert grade(69) == "Bronze", "grade(69) should be Bronze"
assert grade(50) == "Bronze", "grade(50) should be Bronze"
assert grade(49) == "Try again", "grade(49) should be Try again"`,
          },
          explanation:
            'Function + if/elif/else + list + loop – four tools in one mini program! Checking the biggest medal first matters: a score of 95 is also “70 or more”, but it should get Gold.',
          concept: 'conditions',
          difficulty: 2,
        },
        {
          id: 'm8-l3-c5',
          title: 'Even-number collector',
          task: 'Build evens_only(numbers) so it gives back a NEW list with only the even numbers. Follow the plan in the comments.',
          starter: `# Plan:
# 1. Make an empty list called evens
# 2. Look at each number
# 3. If it is even, append it to evens
# 4. Give back evens
def evens_only(numbers):
    evens = []
    return evens

print(evens_only([1, 2, 3, 4, 5, 6]))`,
          solution: `# Plan:
# 1. Make an empty list called evens
# 2. Look at each number
# 3. If it is even, append it to evens
# 4. Give back evens
def evens_only(numbers):
    evens = []
    for n in numbers:
        if n % 2 == 0:
            evens.append(n)
    return evens

print(evens_only([1, 2, 3, 4, 5, 6]))`,
          hints: [
            'Steps 1 and 4 are done. Add a loop between them: for n in numbers:',
            'A number is even when n % 2 == 0 (nothing left over after sharing into 2).',
            'Inside the if, add the number to the new list: evens.append(n). Keep return evens AFTER the loop.',
          ],
          check: {
            outputIncludes: ['[2, 4, 6]'],
            codeIncludes: ['def evens_only', 'for ', 'if ', 'append', 'return'],
            testCode: `assert evens_only([1, 2, 3, 4, 5, 6]) == [2, 4, 6], "evens_only([1, 2, 3, 4, 5, 6]) should give back [2, 4, 6]"
assert evens_only([10, 15, 20]) == [10, 20], "evens_only([10, 15, 20]) should give back [10, 20]"
assert evens_only([7, 9]) == [], "evens_only([7, 9]) should give back an empty list []"`,
          },
          explanation:
            'Your machine takes a list IN and gives a brand-new list OUT. Five tools: a function, two lists, a loop, an if – and return!',
          concept: 'combining',
          difficulty: 3,
        },
      ],
    },
    {
      type: 'story',
      title: 'Text can be multiplied!',
      mascot: 'surprised',
      picture: '"⭐" * 3 ➜ ⭐⭐⭐',
      paragraphs: [
        'Here is a Python secret: you can multiply TEXT by a number. "*" * 3 gives ***. And " " * 2 gives two spaces.',
        'That is perfect for drawing with stars! Row 1 gets 1 star, row 2 gets 2 stars… “*” * row draws each row.',
        'A pyramid is harder: each row needs some SPACES first, to push the stars to the middle. Then the stars.',
        'Before coding, spot the pattern in a table: row 1 → 1 star, row 2 → 3 stars, row 3 → 5 stars. What is the rule? 🤔',
      ],
    },
    {
      type: 'code',
      title: 'Star builders',
      intro: 'Use a loop and text multiplication to draw with stars. Watch the spaces!',
      exercises: [
        {
          id: 'm8-l3-c6',
          title: 'Star staircase',
          task: 'Finish staircase(height) so row 1 has 1 star, row 2 has 2 stars, and so on up to height. Right now every row has just one star.',
          starter: `# Plan:
# 1. Count row from 1 up to height
# 2. On each row, print that many stars
def staircase(height):
    for row in range(1, height + 1):
        print("*")

staircase(4)`,
          solution: `# Plan:
# 1. Count row from 1 up to height
# 2. On each row, print that many stars
def staircase(height):
    for row in range(1, height + 1):
        print("*" * row)

staircase(4)`,
          hints: [
            'On row 3 you want 3 stars. Which variable already holds the row number?',
            'Remember: "*" * 3 gives ***. So "*" * row gives the right number of stars for each row.',
            'Change the print line to: print("*" * row)',
          ],
          check: {
            expectedOutput: '*\n**\n***\n****',
            codeIncludes: ['def staircase', 'for '],
            testCode: `import io, contextlib
buffer = io.StringIO()
with contextlib.redirect_stdout(buffer):
    staircase(6)
assert buffer.getvalue().split() == ["*", "**", "***", "****", "*****", "******"], "staircase(6) should print 6 rows, from 1 star to 6 stars"`,
          },
          explanation:
            'The loop variable row did two jobs: it counted the rows AND said how many stars to draw. Try staircase(10)!',
          concept: 'loops',
          difficulty: 2,
        },
        {
          id: 'm8-l3-c7',
          title: 'Star pyramid',
          task: 'Build a real pyramid! The spaces are already done. Fix the stars line so row 1 has 1 star, row 2 has 3, row 3 has 5 and row 4 has 7.',
          starter: `# Plan for each row (row goes 1, 2, 3, 4):
# 1. spaces: height - row      (3, 2, 1, 0)
# 2. stars:  row 1 -> 1, row 2 -> 3, row 3 -> 5, row 4 -> 7
# 3. print the spaces, then the stars
def pyramid(height):
    for row in range(1, height + 1):
        spaces = " " * (height - row)
        stars = "*"
        print(spaces + stars)

pyramid(4)`,
          solution: `# Plan for each row (row goes 1, 2, 3, 4):
# 1. spaces: height - row      (3, 2, 1, 0)
# 2. stars:  row 1 -> 1, row 2 -> 3, row 3 -> 5, row 4 -> 7
# 3. print the spaces, then the stars
def pyramid(height):
    for row in range(1, height + 1):
        spaces = " " * (height - row)
        stars = "*" * (row * 2 - 1)
        print(spaces + stars)

pyramid(4)`,
          hints: [
            'Look at the pattern 1, 3, 5, 7. Each row has 2 more stars than the one before. Is it close to row × 2?',
            'row × 2 gives 2, 4, 6, 8 – just one too many each time. So the rule is row * 2 - 1.',
            'Change the stars line to: stars = "*" * (row * 2 - 1)   (the brackets make Python work out the number first)',
          ],
          check: {
            expectedOutput: '   *\n  ***\n *****\n*******',
            codeIncludes: ['def pyramid', 'for '],
            testCode: `import io, contextlib
buffer = io.StringIO()
with contextlib.redirect_stdout(buffer):
    pyramid(2)
assert buffer.getvalue().splitlines() == [" *", "***"], "pyramid(2) should print ' *' and then '***'"`,
          },
          explanation:
            'You spotted a number pattern (1, 3, 5, 7 = row × 2 − 1) and turned it into code. Patterns + loops + functions = a pyramid fit for a pharaoh! 🔺',
          concept: 'patterns',
          difficulty: 3,
        },
      ],
    },
    {
      type: 'quiz',
      title: 'Mini program detective',
      intro: 'Read each mini program carefully. Follow it step by step, like a computer would.',
      questions: [
        {
          id: 'm8-l3-q1',
          kind: 'number',
          prompt: 'What does this program print?',
          code: 'def count_big(numbers):\n    count = 0\n    for n in numbers:\n        if n > 5:\n            count = count + 1\n    return count\n\nprint(count_big([2, 7, 9, 5]))',
          answer: 2,
          hint: 'Go through 2, 7, 9, 5 one at a time. Which ones are MORE than 5?',
          reteach:
            'Imagine a sieve that only keeps stones bigger than 5 cm. You pour in four stones and count how many stay in the sieve.',
          explanation: '7 and 9 are more than 5. 5 is NOT more than 5. So count ends at 2 and the function gives back 2.',
          concept: 'combining',
          difficulty: 2,
          easier: {
            id: 'm8-l3-q1e',
            kind: 'number',
            prompt: 'How many numbers in this list are MORE than 5?',
            picture: '2 · 7 · 9 · 1',
            answer: 2,
            hint: 'Point at each number and ask: bigger than 5?',
            explanation: '7 and 9 are bigger than 5. That makes 2.',
            concept: 'comparisons',
            difficulty: 1,
          },
        },
        {
          id: 'm8-l3-q2',
          kind: 'choice',
          prompt: 'You want to build a mini program. What should you do FIRST?',
          options: ['Write a plan in small steps', 'Type as fast as you can', 'Press Run lots of times and hope'],
          answer: 0,
          hint: 'Think about the LEGO bags. What do you do before building?',
          reteach: 'Before a trip, you plan the route: first the bus, then the train, then walk. Programs need a route too.',
          explanation: 'A plan breaks the big job into small pieces. Then you can code and test one piece at a time.',
          concept: 'decomposition',
          difficulty: 1,
        },
        {
          id: 'm8-l3-q3',
          kind: 'choice',
          prompt: 'What does ticket_price(16) give back?',
          code: 'def ticket_price(age):\n    if age < 4:\n        return 0\n    elif age < 16:\n        return 5\n    else:\n        return 8',
          options: ['0', '5', '8'],
          answer: 2,
          hint: 'Is 16 LESS than 16?',
          reteach:
            'A sign says “children under 16 swim free”. On your 16th birthday you are not under 16 any more – you pay the grown-up price.',
          explanation: '16 < 4 is False. 16 < 16 is also False (16 is not smaller than itself). So the else runs and gives back 8.',
          concept: 'conditions',
          difficulty: 2,
          challenge: {
            id: 'm8-l3-q3c',
            kind: 'number',
            prompt: 'What does this print? (Use the same ticket machine.)',
            code: 'total = 0\nfor age in [2, 10, 40]:\n    total = total + ticket_price(age)\nprint(total)',
            answer: 13,
            hint: 'Work out each ticket first: age 2, age 10, age 40. Then add them up.',
            explanation: 'Age 2 → 0, age 10 → 5, age 40 → 8. 0 + 5 + 8 = 13. A loop, a variable and a function together!',
            concept: 'combining',
            difficulty: 3,
          },
        },
        {
          id: 'm8-l3-q4',
          kind: 'choice',
          prompt: 'What does this line print?',
          code: 'print("*" * 3)',
          options: ['*3', '***', '3', '* * *'],
          answer: 1,
          hint: 'Multiplying text by a number repeats the text.',
          reteach: 'If you stamp a star stamp 3 times in a row on paper, you get three stars side by side with no gaps.',
          explanation: '"*" * 3 repeats the star 3 times: ***. No spaces are added.',
          concept: 'strings',
          difficulty: 1,
          easier: {
            id: 'm8-l3-q4e',
            kind: 'choice',
            prompt: 'What does print("ha" * 2) show?',
            code: 'print("ha" * 2)',
            options: ['haha', 'ha2', 'ha ha ha'],
            answer: 0,
            hint: 'Repeat “ha” two times.',
            explanation: '"ha" * 2 is "haha" – the text is repeated twice.',
            concept: 'strings',
            difficulty: 1,
          },
        },
        {
          id: 'm8-l3-q5',
          kind: 'number',
          prompt: 'What does this program print?',
          code: 'def biggest(numbers):\n    best = numbers[0]\n    for n in numbers:\n        if n > best:\n            best = n\n    return best\n\nprint(biggest([3, 11, 6]) + 1)',
          answer: 12,
          hint: 'First find what biggest([3, 11, 6]) gives back. Then add 1.',
          reteach:
            'If your friend tells you the tallest person in class is 150 cm, and you add 1 cm for their shoes, you get 151. Use the answer, then do the sum.',
          explanation: 'The machine gives back 11 (the biggest). Then 11 + 1 = 12 is printed.',
          concept: 'return-values',
          difficulty: 2,
        },
        {
          id: 'm8-l3-q6',
          kind: 'choice',
          prompt: 'Why is it smart to put each job of a program into its own function?',
          options: [
            'You can reuse it, and test each piece on its own',
            'It makes the computer run slower',
            'Python will not run without functions',
          ],
          answer: 0,
          hint: 'Think about times_table – how many times tables could it do?',
          reteach:
            'A kitchen has a toaster, a kettle and a fridge – each does one job. If the toast burns, you only need to check the toaster.',
          explanation: 'Small machines can be used again and again, and if one breaks you know exactly where to look.',
          concept: 'functions',
          difficulty: 2,
        },
      ],
    },
  ],
  teachBack: {
    prompt: 'Can you explain to a friend how you would build a mini program, like the medal checker, from start to finish?',
    keyIdeas: [
      {
        label: 'Plan first and break the job into small steps',
        words: ['plan', 'small steps', 'steps', 'break', 'pieces', 'comment', 'first', 'decompos'],
      },
      {
        label: 'Use functions for each job',
        words: ['function', 'machine', 'def', 'return', 'reuse', 'give back'],
      },
      {
        label: 'Combine tools like loops, ifs, lists and variables',
        words: ['loop', 'if', 'elif', 'list', 'variable', 'together', 'combine'],
      },
      {
        label: 'Test it and fix bugs',
        words: ['test', 'run', 'check', 'try', 'bug', 'fix', 'mistake'],
      },
    ],
    minIdeas: 2,
    cards: [
      'First, write a plan in small steps as comments.',
      'Build a function for one job, like grade(score).',
      'Use if, elif and else inside it to choose the medal.',
      'Use a loop to go through the list of scores.',
      'Run it to test, and fix any bugs you find.',
    ],
    distractorCards: ['Write the whole program at once without a plan.', 'Never press Run until everything is finished.'],
    guided: [
      {
        id: 'm8-l3-tb1',
        kind: 'choice',
        prompt: 'What is the first step when building a mini program?',
        options: ['Make a plan of small steps', 'Start typing anything'],
        answer: 0,
        hint: 'Remember the numbered LEGO bags.',
        explanation: 'A plan turns one big job into small, easy pieces.',
      },
      {
        id: 'm8-l3-tb2',
        kind: 'choice',
        prompt: 'In the medal checker, what does return do?',
        options: ['Gives the answer back to whoever used the machine', 'Deletes the function'],
        answer: 0,
        hint: 'grade(95) gives back…?',
        explanation: 'return hands the answer (like "Gold") back to the code that called the function.',
      },
      {
        id: 'm8-l3-tb3',
        kind: 'choice',
        prompt: 'Why test after building each piece?',
        options: ['So you know exactly which piece has the bug', 'Testing is only for grown-ups'],
        answer: 0,
        hint: 'If you test often, how big is the area you need to search for a bug?',
        explanation: 'Testing small pieces means bugs are easy to find and fix.',
      },
    ],
    example:
      'First I write a plan in small steps as comments. Then I build a function called grade that uses if and elif to decide the medal and return it. I use a loop to go through the list of scores. After each piece I run it to test it and fix any bugs.',
  },
  guide: {
    objective:
      'By the end, your child can plan a small program as a list of steps, then build it with functions that combine lists, loops, conditions and variables – for example a biggest-number finder, a medal checker and a star pyramid.',
    minutes: 50,
    materials: [
      'A small LEGO (or other building) set with instructions – or any step-by-step instruction leaflet',
      'Squared paper and a pencil for drawing star pyramids',
      'A few playing cards or number cards',
    ],
    parentNotes: [
      {
        term: 'Mini program',
        meaning: 'A small but complete program that does one useful thing, such as checking a score and giving a medal.',
      },
      {
        term: 'Decomposition',
        meaning: 'Breaking a big job into small steps. We write these steps as comments (lines starting with #) before writing the code.',
      },
      {
        term: 'Function, def, parameter',
        meaning:
          'A function is a named “machine” built with def. The name in brackets – like numbers in def add_up(numbers): – is a parameter: the input the machine receives.',
      },
      {
        term: 'return',
        meaning:
          'Sends an answer back out of a function to the code that used it, and stops the function immediately. print only SHOWS something on screen; return hands a value back so it can be used in more code.',
      },
      {
        term: 'Calling a function',
        meaning:
          'Using a function by writing its name with inputs in brackets, e.g. biggest([4, 9, 2]). One function can call another, like average calling add_up.',
      },
      {
        term: 'numbers[0]',
        meaning: 'The first item in a list. Lists count positions from 0.',
      },
      {
        term: 'len()',
        meaning: 'Tells you how many items are in a list (or letters in a piece of text). len([4, 8, 6]) is 3.',
      },
      {
        term: 'if / elif / else',
        meaning:
          'elif is short for “else if”. Python checks each condition from the top and runs only the FIRST one that is true. If none are true, the else part runs.',
      },
      {
        term: '/ (division) and 6.0',
        meaning: 'Dividing with / in Python always gives a decimal number, so 18 / 3 shows as 6.0. This is normal.',
      },
      {
        term: '"*" * 3',
        meaning: 'Multiplying text by a whole number repeats it: "*" * 3 is "***". We use it to draw rows of stars.',
      },
      {
        term: 'range(1, height + 1)',
        meaning: 'Counts from 1 up to and including height. We add 1 because range always stops just BEFORE its second number.',
      },
      {
        term: 'Testing',
        meaning: 'Running the program to check it works, ideally after every small piece. The automatic “Check” button also tries the function with other inputs.',
      },
    ],
    script: [
      '(Show the building set or instruction leaflet.) When you build a big LEGO model, do you tip out every brick and build it all at once? No – you follow bag 1, then bag 2, step by step.',
      'Programmers build programs the same way. They write a PLAN first – a list of small steps. Then they build one step, test it, and move on. This is called decomposition: breaking a big problem into small pieces.',
      'On screen, every program starts with its plan written as comments. Comments start with #, and Python skips them. They are notes for us.',
      'Let’s read the first worked example together: a machine that adds up a list. (Read each line and its explanation.) Notice how each line of code matches one step of the plan.',
      'Now you will build a times-table machine, a biggest-number finder and an average machine. Read the plan in the starter code first. Only change one small thing at a time, then press Run.',
      'Next we look at a ticket machine that chooses between three prices using if, elif and else. elif means “else if”. Python checks from the top and stops at the first check that is true.',
      'Then you build a medal checker. Think carefully about the ORDER of the checks – which medal should be checked first?',
      'Finally, a secret: Python can multiply text! "*" * 3 makes three stars. We will use that to draw a staircase and a pyramid. The pyramid needs a number pattern – let’s find it on squared paper first.',
      'At the end, you will be the teacher and explain how to build a mini program from start to finish.',
    ],
    demonstrate: [
      'With number cards, act out the biggest-number finder: hold the first card as “the champion”, then look at each other card and swap if it is bigger.',
      'On squared paper, draw a 4-row pyramid and write next to each row how many spaces and how many stars it has. Ask your child to find the rule for the stars (1, 3, 5, 7 → row × 2 − 1).',
      'In the medal checker, swap the order of the checks (put the 50 check first), run it, and show that 95 now gets Bronze. Then put it back. This shows why order matters.',
      'Show what happens if return is pushed in too far (inside the loop) in the biggest-number finder: the function gives back too early. Then fix it.',
      'Point out the plan comments in every starter and tick them off on paper as each step is coded.',
    ],
    questions: [
      {
        level: 'basic',
        q: 'What is a plan in programming, and where do we write it?',
        answer: 'A list of small steps for solving the problem. We write it as comments (lines starting with #) above the code.',
      },
      {
        level: 'basic',
        q: 'What does return do?',
        answer: 'It gives an answer back from a function to the code that used it, and stops the function.',
      },
      {
        level: 'thinking',
        q: 'In the biggest-number finder, why do we start with best = numbers[0] and not best = 0?',
        answer:
          'Starting with a real number from the list is always safe. (If all numbers were negative, starting at 0 would give a wrong answer.) Any answer showing they thought about it is great.',
      },
      {
        level: 'thinking',
        q: 'Why must the medal checker check 90 before 70?',
        answer: 'Because Python stops at the first true check. 95 is also “70 or more”, so if 70 came first, 95 would get Silver.',
      },
      {
        level: 'application',
        q: 'How would you change times_table so it goes up to 12 instead of 10?',
        answer: 'Change range(1, 11) to range(1, 13).',
      },
      {
        level: 'application',
        q: 'Plan (in steps) a function smallest(numbers) that gives back the smallest number.',
        answer: '1) Start with best = numbers[0]. 2) Look at each number. 3) If it is SMALLER than best, remember it. 4) Return best.',
      },
      {
        level: 'challenge',
        q: 'How would you draw an upside-down staircase (4 stars, then 3, 2, 1)?',
        answer: 'Use a loop that counts down, e.g. for row in range(4, 0, -1): print("*" * row), or print("*" * (height - row + 1)) with the normal loop.',
      },
    ],
    mistakes: [
      {
        mistake: 'Putting return inside the loop (pushed in too far).',
        why: 'Children don’t yet see that return stops the function immediately.',
        fix: 'Read the code aloud: “Look at the first number… return!” – the machine stops after one number. Move return back to 4 spaces, after the loop.',
      },
      {
        mistake: 'Checking the smallest condition first in if/elif (score >= 50 before score >= 90).',
        why: 'They write the checks in the order they think of them.',
        fix: 'Use a sorting game: “I check the Gold box first, then Silver, then Bronze.” Run the program with the wrong order to see the result.',
      },
      {
        mistake: 'Using print instead of return inside a function.',
        why: 'Both seem to “give the answer”.',
        fix: 'Explain: print shows it on screen for people; return hands it back to the program so it can be used, for example in biggest([3, 11, 6]) + 1.',
      },
      {
        mistake: 'Forgetting brackets: "*" * row * 2 - 1 instead of "*" * (row * 2 - 1).',
        why: 'Python tries to subtract 1 from a piece of text, which causes an error.',
        fix: 'Explain that brackets tell Python “work this number out first”. Read the error message together – it is a clue!',
      },
    ],
    offline: [
      'King of the hill: shuffle 10 number cards. Your child holds the first card as the “champion” and checks each other card, swapping when a bigger one comes along. Then do it for the smallest.',
      'Medal sorting: write 10 scores on paper slips. Your child sorts them into Gold, Silver, Bronze and Try again piles, saying the checks out loud in order.',
      'Pyramid on paper: draw star pyramids of height 3, 4 and 5 on squared paper and fill in a table of row number, spaces and stars. Find the rules.',
    ],
    exercises: [
      'Complete all 7 mini programs. For each, tick off the plan steps on paper as they are coded.',
      'After the biggest-number finder works, ask your child to change it into smallest() and test it.',
      'Change pyramid(4) to pyramid(8) and predict how wide the bottom row will be (15 stars) before running.',
    ],
    homework: [
      'Write a plan (as numbered steps) for a “pocket money tracker” that adds up money saved each week from a list.',
      'Turn the times-table machine into a “divide by” machine that prints 10 ÷ n, 20 ÷ n … up to 100 ÷ n.',
      'Draw a star diamond on paper (a pyramid and an upside-down pyramid) and write the plan for it.',
    ],
    checklist: [
      'Writes or reads a plan as comments before coding.',
      'Can build a function that uses a loop and gives back an answer with return.',
      'Explains why the order of if/elif checks matters.',
      'Can find a number pattern (like 1, 3, 5, 7) and turn it into a formula in code.',
      'Tests after each small change instead of at the very end.',
    ],
    ifStuck:
      'Use cooking: a recipe card has a plan (ingredients and numbered steps). “Make pancakes” is a function you can use every Sunday. “Flip each pancake” is a loop, and “if it is golden, take it out” is a condition. Write a tiny recipe together as numbered steps, then return to the screen and compare it to the plan comments.',
    extension:
      'Ask your child to build a “class report” mini program: a list of scores, a function that gives back the average, a function that gives back the biggest, and the medal checker – then print a small report. Or draw a diamond by printing a pyramid and then an upside-down pyramid.',
  },
};

export default lesson;
