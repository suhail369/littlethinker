import type { Project } from '../types';

const project: Project = {
  id: 'p10',
  number: 10,
  title: 'Maths Games Collection',
  emoji: '🎲',
  whatWeBuild:
    'Your own games console for maths! A menu lets you pick one of three mini-games – Speedy Sums, Times Tables and Odd or Even. Every game uses surprise numbers, and you collect stars for every right answer.',
  whatItDoes: [
    'Shows a menu with three games, and keeps coming back to it until you type quit.',
    'Speedy Sums: three adding questions with surprise numbers.',
    'Times Tables: three times-table questions.',
    'Odd or Even: is the surprise number odd or even?',
    'Says “Correct!” or shows the right answer after every question.',
    'Collects ⭐ stars across all the games and shows your total at the end.',
  ],
  concepts: ['functions', 'parameters', 'return-values', 'loops', 'conditions', 'operators', 'strings', 'decomposition', 'combining'],
  conceptsNeeded: [
    'Decomposition: one big program made of small game functions',
    'One shared ask helper that every game uses (don’t repeat yourself!)',
    'random.randint to make surprise numbers',
    'for loops to ask exactly three questions',
    'return to give back the points from each game',
    '% (remainder) to find out if a number is odd or even',
    'str() to build questions out of numbers and words',
    'A menu loop with if / elif / else and break',
  ],
  plan: [
    'Plan the collection: a menu plus three games, each in its own function.',
    'Build one ask helper that checks any answer and gives back 1 or 0.',
    'Build Speedy Sums.',
    'Build Times Tables (copy the pattern, change the maths).',
    'Build Odd or Even.',
    'Build the menu that runs the games and collects stars.',
    'Test every game, then check the whole collection.',
  ],
  steps: [
    {
      title: 'Plan the collection',
      explain:
        'This is our biggest program, so we break it into small pieces first. Each game is its own function that plays 3 questions and gives back the points. A menu at the bottom chooses which game to run. One helper, ask, checks answers for ALL the games.',
      code: `# 🧩 THE PLAN
# ask(question, answer)  -> asks one question, gives back 1 or 0
# speedy_sums()          -> 3 adding questions, gives back points
# times_tables()         -> 3 times questions, gives back points
# odd_or_even()          -> 3 odd/even questions, gives back points
# menu loop              -> picks a game, adds up the stars`,
      hint: 'Copy this plan into the top of your program as comments. Tick off each part as you finish it.',
    },
    {
      title: 'The ask helper',
      explain:
        'Every game asks a question and checks the reply. Instead of writing that in every game, we build ONE helper. The answer might be a number (12) or a word ("odd"), so we turn it into text with str() before comparing – because input() always gives back text.',
      code: `def ask(question, answer):
    reply = input(question + " ").lower().strip()
    if reply == str(answer):
        print("✅ Correct!")
        return 1
    else:
        print("❌ Not quite! It was", answer)
        return 0

print(ask("What is 7 + 5?", 12))   # test: type 12, then try again with 13`,
      hint: 'If 12 is marked wrong, check the str(answer). Delete the test line when it works.',
    },
    {
      title: 'Game 1: Speedy Sums',
      explain:
        'The game asks 3 questions with a for loop. Each time, random.randint picks two surprise numbers. We build the question by gluing text and numbers together – the numbers need str() to become text. The right answer is a + b. Every point that ask gives back is added up and returned at the end.',
      code: `import random

def speedy_sums():
    print("➕ SPEEDY SUMS: 3 questions!")
    points = 0
    for turn in range(3):
        a = random.randint(1, 20)
        b = random.randint(1, 20)
        points = points + ask("What is " + str(a) + " + " + str(b) + "?", a + b)
    return points

print("You got", speedy_sums(), "points")   # test`,
      hint: 'import random goes on the very first line of your program. The return points line is NOT inside the for loop – it waits until all 3 questions are done.',
    },
    {
      title: 'Game 2: Times Tables',
      explain:
        'Look how similar this is to Speedy Sums! Copy it, rename it, and change three things: the title, the question (x instead of +) and the right answer (a * b). Spotting a pattern like this makes new games super quick to build.',
      code: `def times_tables():
    print("✖️ TIMES TABLES: 3 questions!")
    points = 0
    for turn in range(3):
        a = random.randint(2, 12)
        b = random.randint(2, 12)
        points = points + ask("What is " + str(a) + " x " + str(b) + "?", a * b)
    return points`,
      hint: 'In the question we write x so it looks nice, but in the maths Python needs * for times.',
    },
    {
      title: 'Game 3: Odd or Even',
      explain:
        'Pick a surprise number from 1 to 100. How do we know if it is even? Share it between 2: if nothing is left over, it’s even. In Python, % gives the remainder (what is left over). So if number % 2 == 0, it is even; otherwise it is odd.',
      code: `def odd_or_even():
    print("🔢 ODD OR EVEN: 3 questions!")
    points = 0
    for turn in range(3):
        number = random.randint(1, 100)
        if number % 2 == 0:
            answer = "even"
        else:
            answer = "odd"
        points = points + ask("Is " + str(number) + " odd or even?", answer)
    return points`,
      hint: 'Try print(7 % 2) and print(8 % 2) on their own. 7 shared by 2 leaves 1, 8 shared by 2 leaves 0.',
    },
    {
      title: 'The menu',
      explain:
        'Now the console part! A stars box starts at 0. In a while True loop, show the menu and ask which game to play. Run the right game and add the points it gives back to stars. quit breaks out. Anything else is not on the menu.',
      code: `stars = 0
print("🎲 Welcome to Beep's Maths Games!")
while True:
    print()
    print("1 = Speedy Sums   2 = Times Tables   3 = Odd or Even")
    choice = input("Pick a game (1, 2, 3) or quit: ").lower().strip()
    if choice == "1":
        stars = stars + speedy_sums()
    elif choice == "2":
        stars = stars + times_tables()
    elif choice == "3":
        stars = stars + odd_or_even()
    elif choice == "quit":
        break
    else:
        print("That game is not on the menu! 🤔")
    print("⭐ Total stars:", stars)

print("Thanks for playing! You collected", stars, "stars! 👋")`,
      hint: 'The choice is compared with "1" in quotes, because input() gives back text. Put the menu at the very bottom, under all the game functions.',
    },
    {
      title: 'Test every game',
      explain:
        'Remove your test lines. Play each game once, type something that is not on the menu, then quit. Then press “Check my project”. The check pretends to be a perfect player and makes sure every game asks 3 questions with the right answers!',
      hint: 'The check plays all three games with wrong answers (so it doesn’t need to know the surprise numbers), types 7, then quit. Then it tests ask() and each game function on their own.',
    },
  ],
  starter: `# 🎲 MATHS GAMES COLLECTION
# Follow the steps and press Run after every step!

import random

# Step 2: def ask(question, answer):
#     - reply = input(...) in small letters
#     - if reply == str(answer): say Correct and return 1
#     - else: show the answer and return 0


# Step 3: def speedy_sums():
#     - points = 0
#     - for turn in range(3): two random numbers a and b,
#       points = points + ask("What is " + str(a) + " + " + str(b) + "?", a + b)
#     - return points


# Step 4: def times_tables():   (like speedy_sums, but with a * b)


# Step 5: def odd_or_even():
#     - a random number from 1 to 100
#     - if number % 2 == 0 the answer is "even", else "odd"


# Step 6: The menu - stars = 0, then while True:
#     - show the menu and ask for 1, 2, 3 or quit
#     - run the game and add its points to stars
#     - quit: break      anything else: "That game is not on the menu!"
#     - after the loop: thank the player and show the stars
`,
  solution: `import random

def ask(question, answer):
    reply = input(question + " ").lower().strip()
    if reply == str(answer):
        print("✅ Correct!")
        return 1
    else:
        print("❌ Not quite! It was", answer)
        return 0

def speedy_sums():
    print("➕ SPEEDY SUMS: 3 questions!")
    points = 0
    for turn in range(3):
        a = random.randint(1, 20)
        b = random.randint(1, 20)
        points = points + ask("What is " + str(a) + " + " + str(b) + "?", a + b)
    return points

def times_tables():
    print("✖️ TIMES TABLES: 3 questions!")
    points = 0
    for turn in range(3):
        a = random.randint(2, 12)
        b = random.randint(2, 12)
        points = points + ask("What is " + str(a) + " x " + str(b) + "?", a * b)
    return points

def odd_or_even():
    print("🔢 ODD OR EVEN: 3 questions!")
    points = 0
    for turn in range(3):
        number = random.randint(1, 100)
        if number % 2 == 0:
            answer = "even"
        else:
            answer = "odd"
        points = points + ask("Is " + str(number) + " odd or even?", answer)
    return points

stars = 0
print("🎲 Welcome to Beep's Maths Games!")
while True:
    print()
    print("1 = Speedy Sums   2 = Times Tables   3 = Odd or Even")
    choice = input("Pick a game (1, 2, 3) or quit: ").lower().strip()
    if choice == "1":
        stars = stars + speedy_sums()
    elif choice == "2":
        stars = stars + times_tables()
    elif choice == "3":
        stars = stars + odd_or_even()
    elif choice == "quit":
        break
    else:
        print("That game is not on the menu! 🤔")
    print("⭐ Total stars:", stars)

print("Thanks for playing! You collected", stars, "stars! 👋")
`,
  check: {
    inputs: ['1', '0', '0', '0', '2', '0', '0', '0', '3', 'maybe', 'maybe', 'maybe', '7', 'quit'],
    outputIncludes: ['Not quite', 'not on the menu', 'Thanks for playing'],
    codeIncludes: ['def ask', 'def speedy_sums', 'def times_tables', 'def odd_or_even', 'random.randint', '%'],
    testCode: `import re

def numbers_in(text):
    return [int(n) for n in re.findall("[0-9]+", text)]

assert stars == 0, "The check answered every question wrongly, so stars should still be 0."

real_ask = ask
input = lambda prompt="": "12"
assert real_ask("What is 7 + 5?", 12) == 1, "ask() should give back 1 when the answer is right (remember str(answer))."
assert real_ask("What is 7 + 6?", 13) == 0, "ask() should give back 0 when the answer is wrong."
input = lambda prompt="": "Odd"
assert real_ask("Is 7 odd or even?", "odd") == 1, "ask() should accept Odd with a capital letter - use .lower()."

asked = []
def perfect_player(question, answer):
    asked.append([question, answer])
    return 1
ask = perfect_player

assert speedy_sums() == 3, "speedy_sums() should ask 3 questions and give back the points (3 for a perfect player)."
for question, answer in asked:
    found = numbers_in(question)
    assert len(found) >= 2, "Speedy Sums questions should show both numbers, like: What is 7 + 5?"
    assert answer == found[-2] + found[-1], "In Speedy Sums the answer to '" + question + "' should be " + str(found[-2] + found[-1])

asked.clear()
assert times_tables() == 3, "times_tables() should ask 3 questions and give back the points (3 for a perfect player)."
for question, answer in asked:
    found = numbers_in(question)
    assert len(found) >= 2, "Times Tables questions should show both numbers, like: What is 6 x 7?"
    assert answer == found[-2] * found[-1], "In Times Tables the answer to '" + question + "' should be " + str(found[-2] * found[-1])

asked.clear()
assert odd_or_even() == 3, "odd_or_even() should ask 3 questions and give back the points (3 for a perfect player)."
for question, answer in asked:
    found = numbers_in(question)
    assert len(found) >= 1, "Odd or Even questions should show the number, like: Is 7 odd or even?"
    right = "even" if found[-1] % 2 == 0 else "odd"
    assert answer == right, "In Odd or Even the answer to '" + question + "' should be " + right
`,
  },
  challenges: [
    'Add a fourth game: Take Away Time, with subtraction questions where the answer is never below 0. (Tip: make sure a is bigger than b.)',
    'Let the player choose how many questions each game asks, and pass that number into the game as a parameter: speedy_sums(5).',
    'Add levels: easy uses numbers up to 10, hard uses numbers up to 100.',
    'Give a bonus star for a perfect game (3 out of 3).',
    'Add a Missing Number game: “7 + ? = 12”. What is the right answer, and how do you work it out in code?',
  ],
  guide: {
    objective:
      'By the end, your child can plan and build a larger program out of several functions, reuse one helper function in many places, use random numbers, the remainder operator % and a menu loop – and can explain how decomposition made the big project manageable.',
    minutes: 90,
    materials: [
      'Paper and coloured pens to draw the plan (menu + three game boxes)',
      'Two dice for making surprise sums offline',
      '10 coins or counters for the odd/even demonstration',
    ],
    parentNotes: [
      {
        term: 'Decomposition',
        meaning:
          'Breaking a big problem into small parts. Our collection is split into one helper (ask), three games and a menu – each part is small enough to build and test on its own.',
      },
      {
        term: 'Helper function',
        meaning:
          'A small function used by other functions. ask(question, answer) checks one answer and returns 1 or 0; all three games use it, so the checking code is written only once.',
      },
      {
        term: 'Parameters and return',
        meaning:
          'Parameters are the inputs of a function (question and answer for ask). return is what it gives back – 1 or 0 from ask, the points from each game.',
      },
      {
        term: 'random.randint(a, b)',
        meaning: 'Gives a surprise whole number from a to b (both included). Like rolling a dice with more sides.',
      },
      {
        term: 'str()',
        meaning:
          'Turns a number into text so it can be glued into a sentence: "What is " + str(7) + "?". Also used in ask so that the number 12 and the typed text "12" can be compared.',
      },
      {
        term: '% (remainder / modulo)',
        meaning:
          'Gives what is left over after dividing. 7 % 2 is 1 (odd), 8 % 2 is 0 (even). Programmers use it all the time to test for even numbers.',
      },
      {
        term: 'for turn in range(3)',
        meaning: 'Repeats the indented lines exactly 3 times – one for each question.',
      },
      {
        term: 'Menu loop (while True / break)',
        meaning: 'Keeps showing the menu and running games until the player types quit.',
      },
      {
        term: 'Accumulator',
        meaning: 'A variable that collects a running total, like stars = stars + speedy_sums().',
      },
      {
        term: 'Automatic check with a “perfect player”',
        meaning:
          'Because the numbers are random, the check can’t know the answers in advance. So it first plays with wrong answers, then swaps ask for a pretend perfect player and checks that every game asks 3 questions with the correct answers.',
      },
    ],
    script: [
      'This is the last project of the course – and the biggest! You are going to build a games console with three maths games inside it.',
      'A big program can feel scary. So what do programmers do with a big problem? (Break it into small pieces!) Let’s draw it: a menu at the top, three boxes for the three games, and one little helper box called ask that all games share.',
      'Look at the games: they all ask a question, check the answer and give a point. Only the question and the right answer change. That shared part becomes the ask helper. We write it once and use it everywhere.',
      'For surprise numbers we use random.randint, our old friend from the guessing game. To put a number inside a sentence, we turn it into text with str().',
      'Odd or Even needs a new maths trick: the remainder. Let’s share 7 coins between 2 people… 3 each and 1 left over. That leftover is the remainder. Python writes it with % – and if the remainder is 0, the number is even.',
      'Once Speedy Sums works, Times Tables is nearly free: copy it, change the sign and the answer. Spotting patterns saves programmers loads of time.',
      'Finally, the menu glues everything together and collects your stars. Build one piece at a time, test each game on its own, and then press “Check my project”.',
      'You have learned so much: variables, decisions, loops, functions, lists and now putting big programs together. I’m really proud of you – let’s play your games together!',
    ],
    demonstrate: [
      'Draw the plan on paper: menu at the top with arrows to three game boxes, and every game box with an arrow to the shared “ask” box.',
      'Roll two dice to make a surprise sum – that is what random.randint does in Speedy Sums.',
      'Share 7 coins and then 8 coins between two piles to show remainders; then run print(7 % 2, 8 % 2) on screen.',
      'Show why str() is needed: run print("What is " + 7) and read the TypeError together, then fix it with str(7).',
      'Test a single game alone with print(speedy_sums()) before building the menu.',
      'Coaching ladder when stuck (don’t type for them): 1) “Read the error – which function is it in?” 2) “Test that one function on its own.” 3) “Look at the paper plan – which box are we building?” 4) Compare with a game that already works – what is different?',
    ],
    questions: [
      {
        level: 'basic',
        q: 'What does ask give back for a right answer and for a wrong answer?',
        answer: '1 for right, 0 for wrong.',
      },
      {
        level: 'basic',
        q: 'What is 9 % 2? Is 9 odd or even?',
        answer: '9 % 2 is 1 (9 shared by 2 leaves 1 over), so 9 is odd.',
      },
      {
        level: 'thinking',
        q: 'Why did we make one ask helper instead of checking answers inside each game?',
        answer: 'All three games check answers the same way. One helper means less code and only one place to fix bugs or add features.',
      },
      {
        level: 'thinking',
        q: 'Why does ask compare reply with str(answer)?',
        answer: 'input() gives back text like "12", but the answer can be the number 12. Turning the answer into text makes both the same kind of thing so they can be compared.',
      },
      {
        level: 'application',
        q: 'How would you change Speedy Sums to ask 5 questions instead of 3?',
        answer: 'Change range(3) to range(5) (and the title). Even better: give the function a parameter, speedy_sums(how_many), and use range(how_many).',
      },
      {
        level: 'application',
        q: 'The player plays Speedy Sums (2 right) and Odd or Even (3 right). How many stars do they have?',
        answer: '5 stars – each game returns its points and the menu adds them to stars.',
      },
      {
        level: 'challenge',
        q: 'How would you build a subtraction game that never has an answer below 0?',
        answer:
          'Pick two numbers and make sure the first is the bigger one, e.g. if b > a, swap them (a, b = b, a), or pick b with random.randint(1, a). Then the answer a - b is never negative.',
      },
    ],
    mistakes: [
      {
        mistake: 'TypeError: can only concatenate str (not "int") to str.',
        why: 'Gluing a number into a sentence with + without turning it into text first.',
        fix: 'Read the error together and ask: “Which piece of this sentence is a number?” Then wrap it in str().',
      },
      {
        mistake: 'Right answers are marked wrong in Speedy Sums.',
        why: 'The reply is text "12" but the answer is the number 12, and "12" == 12 is False.',
        fix: 'Run print("12" == 12) in the console and ask why. Then compare with str(answer).',
      },
      {
        mistake: 'return points inside the for loop, so every game only asks one question.',
        why: 'return ends the function immediately.',
        fix: 'Ask: “When should the game hand over the points – after one question or after all three?” Then look at the spaces.',
      },
      {
        mistake: 'Menu choice 1 does nothing.',
        why: 'Comparing choice == 1 (a number) instead of "1" (text).',
        fix: 'Ask: “What kind of thing does input() give back?” Then add the quotes.',
      },
      {
        mistake: 'NameError: name \'speedy_sums\' is not defined.',
        why: 'The menu loop is above the game functions, so Python reaches it before the games exist.',
        fix: 'Ask: “Where is the menu in your program?” Move it to the very bottom.',
      },
    ],
    offline: [
      'Dice maths: roll two dice and race to add them (Speedy Sums) or multiply them (Times Tables). Keep stars on paper.',
      'Odd or Even with coins: grab a handful of coins, guess odd or even, then pair them up to check – the leftover coin is the remainder.',
      'Design your own mini-game on paper: write its name, what question it asks, how the right answer is worked out, and how many points it gives.',
    ],
    exercises: [
      'Draw the plan, then build the ask helper and test it with a right and a wrong answer.',
      'Build Speedy Sums and test it on its own; then copy-and-change it into Times Tables; then build Odd or Even.',
      'Build the menu, play all three games, type something that is not on the menu, quit, and press “Check my project”.',
    ],
    homework: [
      'Challenge every family member to get the most stars in one round of all three games.',
      'Build the fourth game, Take Away Time, using the same pattern.',
      'Explain to someone how the program is split into pieces, using your paper plan.',
    ],
    checklist: [
      'Can draw the plan of the program and name each function’s job.',
      'Can explain why ask is shared by all games.',
      'Can explain what % does and how it decides odd or even.',
      'Can explain why str() is needed in the questions and in ask.',
      'Can add or change a game without breaking the others.',
      'Can explain what decomposition means using this project.',
    ],
    ifStuck:
      'Use a fun fair as the example. The fair has several rides (the games). At the entrance there is a map (the menu) where you choose a ride. Every ride uses the same ticket checker at its gate (the ask helper) instead of each ride inventing its own. You collect prize tokens from each ride (the stars) and count them when you go home (quit). Draw the fair and let your child match each part to a function in the code.',
    extension:
      'Give every game a how_many parameter and a level (easy/hard), and keep a high-score dictionary for different players like in the Quiz Scoreboard project. Then add a timer with the time module that shows how many seconds a game took.',
  },
};

export default project;
