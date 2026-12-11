import type { Project } from '../types';

const project: Project = {
  id: 'p1',
  number: 1,
  title: 'Number Guessing Game',
  emoji: '🎯',
  whatWeBuild:
    'A game where Beep secretly picks a number from 1 to 20 and you try to guess it. After every guess Beep gives you a clue: “too low” or “too high”.',
  whatItDoes: [
    'Beep picks a secret number from 1 to 20 – a different one every game.',
    'You type a guess.',
    'Beep says “Too low!” or “Too high!” so your next guess can be smarter.',
    'Beep keeps asking until you find the number.',
    'When you get it, Beep celebrates and tells you how many tries you needed.',
  ],
  concepts: ['variables', 'python-input', 'loops', 'conditions', 'comparisons', 'decomposition'],
  conceptsNeeded: [
    'Variables (named boxes) to remember the secret number, the guess and the number of tries',
    'Python’s dice (random) to pick a surprise number',
    'input() to ask for a guess, and int() to turn it into a real number',
    'A while loop to keep asking again and again until the guess is right',
    'if / elif to decide which clue to give',
    'Comparing numbers with < (smaller), > (bigger) and != (not the same)',
  ],
  plan: [
    'Beep picks a secret number and hides it in a box.',
    'Say hello and explain the rules.',
    'Get two boxes ready: tries (starts at 0) and guess (starts at 0).',
    'Ask for a guess – and keep asking while the guess is wrong.',
    'After every guess, give a clue: too low or too high.',
    'Count every guess.',
    'When the guess is right, celebrate and show the number of tries.',
  ],
  steps: [
    {
      title: 'Beep picks a secret number',
      explain:
        'Beep needs a surprise number. Python has a dice for this called random. The line import random fetches the dice. Then random.randint(1, 20) rolls it and gives a whole number from 1 to 20. We keep that number in a box called secret. For now we also print it, so we can test our game. (Shh – we will remove that later!)',
      code: `import random

secret = random.randint(1, 20)
print(secret)`,
      hint: 'Press Run three times. Does the number change? It should! Both 1 and 20 can be picked.',
    },
    {
      title: 'Say hello',
      explain:
        'A good game tells the player what to do. Use print to show a friendly hello and the rules. Each message needs print, round brackets and quotation marks.',
      code: `print("🎯 Hi! I'm Beep. I'm thinking of a number from 1 to 20.")
print("Can you guess it?")`,
      hint: 'If you see a red error, check that every opening quote " has a closing quote " on the same line.',
    },
    {
      title: 'Ask for ONE guess',
      explain:
        'input() asks the player a question and waits for an answer. But input() always gives back TEXT, even if you type 7. Text can’t be compared with a number, so we wrap it in int() to turn it into a real number.',
      code: `guess = int(input("Your guess: "))`,
      hint: 'Think of int() as a machine: text "7" goes in, the number 7 comes out.',
    },
    {
      title: 'Give a clue',
      explain:
        'Now Beep must decide what to say. If the guess is smaller than the secret, it is too low. If it is bigger, it is too high. Otherwise it must be exactly right! Keep print(secret) in for now, so you can test all three on purpose.',
      code: `if guess < secret:
    print("Too low! Try a bigger number. ⬆️")
elif guess > secret:
    print("Too high! Try a smaller number. ⬇️")
else:
    print("🎉 You got it!")`,
      hint: 'Look at the secret number Beep printed. Type something smaller, then run again and type something bigger, then the exact number. You should see all three messages.',
    },
    {
      title: 'Keep asking with a while loop',
      explain:
        'Right now the game stops after one guess. We want: “keep asking WHILE the guess is not the secret”. In Python, != means “is not the same as”. The while line checks guess straight away, so guess must already exist: we start it at 0, because 0 is never the secret. The celebration moves AFTER the loop – it happens only once, when the loop is finished.',
      code: `guess = 0

while guess != secret:
    guess = int(input("Your guess: "))
    if guess < secret:
        print("Too low! Try a bigger number. ⬆️")
    elif guess > secret:
        print("Too high! Try a smaller number. ⬇️")

print("🎉 You got it! The number was", secret)`,
      hint: 'Every line that should repeat is pushed in by 4 spaces under the while line. The last print is NOT pushed in, so it waits until the loop is over.',
    },
    {
      title: 'Count the tries',
      explain:
        'Let’s count how many guesses the player needs. Make a box called tries that starts at 0 BEFORE the loop. Inside the loop, every time a guess is made, add 1 to it. After the loop, show it.',
      code: `tries = 0

# ... inside the loop, just after the input line:
    tries = tries + 1

# ... after the loop:
print("It took you", tries, "tries.")`,
      hint: 'Where must tries = 0 go – inside or outside the loop? If it is inside, it goes back to 0 after every single guess!',
    },
    {
      title: 'Test like a detective',
      explain:
        'Delete the print(secret) line (or put # in front of it) so the game is fair. Play a few games: try a guess that is too low, one that is too high, and then find the number. Then press “Check my project”. If something is not right yet, read the message – it is a clue, not a telling-off!',
      hint: 'The automatic check guesses 20 first, then 1, 2, 3 … so your loop must keep going until the right number comes.',
    },
  ],
  starter: `# 🎯 NUMBER GUESSING GAME
# Fill in the code under each comment. Press Run after every step!

import random

# Step 1: Beep picks a secret number from 1 to 20
#         and keeps it in a box called secret


# Step 2: Say hello and explain the game with print


# Step 3: Make a box called tries that starts at 0
#         and a box called guess that starts at 0


# Step 4: while the guess is not the secret (!=):
#     - ask for a guess with input() and turn it into a number with int()
#     - add 1 to tries
#     - if the guess is smaller than the secret, print "Too low!"
#     - elif the guess is bigger than the secret, print "Too high!"


# Step 5: After the loop (NOT pushed in!), print "You got it!"
#         and how many tries it took
`,
  solution: `import random

# Beep picks a secret number
secret = random.randint(1, 20)

print("🎯 Hi! I'm Beep. I'm thinking of a number from 1 to 20.")
print("Can you guess it?")

tries = 0
guess = 0

# Keep asking until the guess is right
while guess != secret:
    guess = int(input("Your guess: "))
    tries = tries + 1
    if guess < secret:
        print("Too low! Try a bigger number. ⬆️")
    elif guess > secret:
        print("Too high! Try a smaller number. ⬇️")

print("🎉 You got it! The number was", secret)
print("It took you", tries, "tries.")
if tries <= 5:
    print("Wow, super smart guessing! 🧠")
`,
  check: {
    inputs: ['20', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19'],
    outputIncludes: ['You got it'],
    codeIncludes: ['random.randint', 'while '],
    testCode: `assert "secret" in globals(), "Make a box called secret to hold Beep's secret number."
assert 1 <= secret <= 20, "The secret number should be from 1 to 20 – use random.randint(1, 20)."
if secret != 20:
    assert "Too high" in __output__, "When a guess is bigger than the secret, print Too high!"
if 1 < secret < 20:
    assert "Too low" in __output__, "When a guess is smaller than the secret, print Too low!"
assert "tries" in globals(), "Make a box called tries to count the guesses."
expected_tries = 1 if secret == 20 else secret + 1
assert tries == expected_tries, "The check made " + str(expected_tries) + " guesses, so tries should be " + str(expected_tries) + ". Add 1 to tries inside the loop, and start it at 0 before the loop."
`,
  },
  challenges: [
    'Make it harder: Beep picks from 1 to 100. Don’t forget to change the hello message too! How many tries do you need now?',
    'Give the player only 6 tries. If they run out, Beep says “Game over! The number was …”. (Tip: you can join two conditions in the while line with and.)',
    'Add a “so close” clue: if the guess is only 1 or 2 away from the secret, print “So close! 🔥” as well.',
    'At the end, ask “Play again? (yes/no)”. If the answer is yes, start a brand-new game with a new secret number.',
    'Super-brain challenge: find a guessing plan that ALWAYS finds the number in 5 tries or fewer. (Tip: always guess the middle of the numbers that are left.)',
  ],
  guide: {
    objective:
      'By the end, your child can build a complete guessing game that uses a random secret number, a while loop that repeats until the guess is right, if/elif clues and a counter – and can explain how these small pieces fit together into one program.',
    minutes: 60,
    materials: [
      'Paper and a pencil to write the plan',
      '20 small pieces of paper numbered 1 to 20 (or playing cards)',
      'A cup or a hat to pull a secret number from',
    ],
    parentNotes: [
      {
        term: 'Project',
        meaning:
          'A bigger program built from several small pieces, like a Lego model built from bags of bricks. Each “step” on the screen is one bag of bricks.',
      },
      {
        term: 'Decomposition',
        meaning:
          'Breaking a big problem into small, easy pieces. The “plan” on the project page is the decomposition of the game.',
      },
      {
        term: 'Variable',
        meaning:
          'A named box that holds a value, such as secret = 13. In this game the boxes are secret, guess and tries. The value inside can change.',
      },
      {
        term: 'import random / random.randint(1, 20)',
        meaning:
          '“import random” loads Python’s ready-made dice. random.randint(1, 20) rolls it and gives a whole number from 1 to 20 (both ends included). Every run gives a new surprise number.',
      },
      {
        term: 'input()',
        meaning:
          'Shows a question and waits for the player to type an answer and press Enter. Whatever is typed always comes back as text.',
      },
      {
        term: 'int()',
        meaning:
          'Turns text that looks like a number ("7") into a real number (7) so it can be compared or used in sums. Without it, Python complains that it cannot compare text with a number.',
      },
      {
        term: 'while loop',
        meaning:
          'Repeats the lines pushed in underneath it for as long as a condition is true. Here: “while guess != secret” means “keep going as long as the guess is wrong”.',
      },
      {
        term: '!= , < , >',
        meaning:
          'Comparisons. != means “is not equal to”, < means “is smaller than”, > means “is bigger than”. They give True or False.',
      },
      {
        term: 'if / elif / else',
        meaning:
          'A decision. Python checks the if; if it is false it checks the elif (“else if”); if that is false too, it does the else. Only ONE of them happens.',
      },
      {
        term: 'Indentation',
        meaning:
          'The 4 spaces at the start of a line. They show which lines belong “inside” a loop or an if. Wrong spaces change what the program does.',
      },
      {
        term: 'Counter',
        meaning:
          'A variable that counts things. tries = tries + 1 means “take what is in tries, add 1, put it back”.',
      },
      {
        term: 'Bug / debugging',
        meaning:
          'A bug is a mistake in a program. Debugging is finding and fixing it. Red error messages are clues that tell you the line and the kind of problem.',
      },
      {
        term: '“Check my project”',
        meaning:
          'A button that runs the program automatically with pretend guesses (20, then 1, 2, 3 …) and checks the results. It is not a test with marks – it is a friendly helper.',
      },
    ],
    script: [
      'Today is a special day: you are not doing a lesson, you are building a real game that you can play and share with the family. Programmers call this a PROJECT.',
      'Before we touch the computer, let’s play the game with paper. I will secretly pull a number from the cup. You guess, and I am only allowed to say “too low”, “too high” or “you got it”. I will also count your guesses with little lines on the paper.',
      'Now let’s think like programmers. What did I have to do as the game-master? I remembered a secret number. I listened to your guess. I compared it with the secret. I gave a clue. I kept going until you got it. And I counted. Each of those jobs is one small piece of our program. Breaking a big job into small pieces is called DECOMPOSITION – it is a programmer’s superpower.',
      'Beep can’t think of a number in its head, so Python gives us a dice called random. random.randint(1, 20) is like rolling a dice with 20 sides. We keep the result in a box called secret.',
      'The most important part of the game is the loop. Say it with me: “keep asking WHILE the guess is wrong”. That sentence is almost exactly the Python line: while guess != secret.',
      'We will build the game one step at a time, and we will press Run after EVERY step. Small steps mean small bugs, and small bugs are easy to catch.',
      'If something goes wrong, that’s great news – we found a bug, and the red message is a clue. I will not tell you the answer, but I will ask you detective questions to help you find it yourself.',
      'When your game works, press “Check my project”. Then we’ll invite someone in the family to play – and see who needs the fewest tries!',
    ],
    demonstrate: [
      'Play the paper version first (numbers in a cup). Say the clues out loud and draw a tally mark for each guess. Point out: “The tally marks are our tries box!”',
      'On screen, type step 1 with print(secret) and press Run three times so your child sees the number change each time.',
      'Show what happens if int() is missing: write guess = input("Your guess: ") and compare with secret. Run it and read the TypeError together. Say: “This red message is a clue – it says we are comparing text with a number.”',
      'Point at the 4 spaces under the while line and say: “These lines are inside the loop, they repeat. This line has no spaces, it happens once at the end.”',
      'Show the “Check my project” button and read a message together, including a failing one, so your child sees that messages are helpful clues.',
      'Coaching ladder when your child is stuck (use one rung at a time, never type for them): 1) “Read the error out loud – which line does it mention?” 2) “What do you want this line to do?” 3) “Let’s read the hint for this step.” 4) Show a tiny different example on paper (e.g. a loop that counts sweets) rather than their exact line.',
    ],
    questions: [
      {
        level: 'basic',
        q: 'What does random.randint(1, 20) do?',
        answer: 'It picks a surprise whole number from 1 to 20 – both 1 and 20 can be picked.',
      },
      {
        level: 'basic',
        q: 'Why do we put int() around input()?',
        answer: 'Because input() always gives back text. int() turns the text "7" into the number 7 so we can compare it with the secret number.',
      },
      {
        level: 'thinking',
        q: 'Why do we write guess = 0 before the loop?',
        answer:
          'The while line checks guess straight away, so the box must already exist. 0 is never the secret, so the loop always starts at least once.',
      },
      {
        level: 'thinking',
        q: 'Why does tries = 0 go BEFORE the loop and not inside it?',
        answer: 'If it were inside the loop, it would go back to 0 every time a guess is made, and it could never count higher than 1.',
      },
      {
        level: 'application',
        q: 'The secret is 13. What does Beep say if you guess 10? And if you guess 15?',
        answer: '10 → “Too low!” (10 is smaller than 13). 15 → “Too high!” (15 is bigger than 13).',
      },
      {
        level: 'application',
        q: 'What would you change to make the game go from 1 to 100?',
        answer: 'Change random.randint(1, 20) to random.randint(1, 100) and change the hello message to say 1 to 100.',
      },
      {
        level: 'challenge',
        q: 'What is the smartest way to guess? What is the most tries you should ever need for 1 to 20?',
        answer:
          'Always guess the middle of the numbers that are left (10, then 5 or 15, …). Each guess throws away half the numbers, so you never need more than 5 tries. Programmers call this “binary search”.',
      },
    ],
    mistakes: [
      {
        mistake: 'Forgetting int(), so the guess stays as text.',
        why: 'input() always gives back text, even when you type digits. Python then refuses to compare text with a number (TypeError).',
        fix: 'Read the error message together and ask: “Is "7" with quotes a number or a word?” Then let your child add int( … ) around the input.',
      },
      {
        mistake: 'Putting the “You got it!” message inside the loop (pushed in by 4 spaces).',
        why: 'Children often don’t yet see that the spaces decide which lines repeat.',
        fix: 'Ask: “How many times should Beep celebrate?” (Once!) “So should it be inside the repeating part or after it?” Let them move it.',
      },
      {
        mistake: 'Putting tries = 0 inside the loop, so the game always says 1 try.',
        why: 'The line runs every time round the loop and resets the counter.',
        fix: 'Act it out: each time they guess on paper, you wipe the tally clean. They will laugh and see the problem. Then ask where the reset should go.',
      },
      {
        mistake: 'The program never stops (“Your program ran for too long”).',
        why: 'Usually the input line is outside the loop, so guess never changes and the loop goes round forever.',
        fix: 'Ask: “Inside the loop, what changes each time round?” If nothing changes, the loop can never end. Move the input line inside the loop.',
      },
      {
        mistake: 'Leaving print(secret) in the finished game.',
        why: 'It was a test helper from step 1 and is easy to forget.',
        fix: 'Praise it as a smart testing trick, then show how to put # in front so it becomes a comment and is ignored.',
      },
    ],
    offline: [
      'Paper guessing game: take turns being the game-master with numbered papers in a cup. The game-master may ONLY say “too low”, “too high” or “you got it” – exactly like the program – and keeps a tally of tries.',
      'Draw the game as a flowchart: a box “pick a secret number”, a box “ask for a guess”, a diamond “is it right?” with a “no” arrow going back up to “ask for a guess” and a “yes” arrow going to “celebrate”. That arrow going back up is the loop!',
      'Guess the page: one person opens a book on a secret page between 1 and 100; the others guess with higher/lower clues. Who finds it in the fewest guesses?',
    ],
    exercises: [
      'Build steps 1–4 and test all three clues on purpose (too low, too high, just right) while print(secret) is still in the code.',
      'Add the while loop and the tries counter (steps 5–6), then play three games and write down the number of tries each time.',
      'Remove print(secret), press “Check my project” and read the result together.',
    ],
    homework: [
      'Play your game with two family members. Write down everyone’s number of tries. Who is the best guesser?',
      'Change the game to 1 to 50 and update the hello message to match. Does it still work?',
      'Draw the flowchart of the game from memory and explain it to someone.',
    ],
    checklist: [
      'Can explain what each box (secret, guess, tries) is for.',
      'Knows why int() is needed around input().',
      'Can point to the lines that repeat and the line that happens only once at the end.',
      'Can predict the clue Beep will give for a given secret and guess.',
      'Can find and fix at least one bug by reading the error message.',
      'Played the finished game with someone else.',
    ],
    ifStuck:
      'Play “hot and cold” with a hidden toy instead. You hide a toy; your child searches; you only say “warmer” or “colder” after each move, and you keep going until it is found. Ask: “What did I keep doing? When did I stop?” The answer – “keep giving clues while the toy is not found, then cheer” – is exactly our while loop, our if/elif clues and our celebration. Then go back to the screen and match each part of the game to a line of code.',
    extension:
      'Limit the player to 6 tries (while guess != secret and tries < 6), then show “Game over” if they run out. Then try the binary-search strategy: can your child prove that 1 to 100 never needs more than 7 guesses?',
  },
};

export default project;
