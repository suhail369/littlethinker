import type { Project } from '../types';

const project: Project = {
  id: 'p3',
  number: 3,
  title: 'Quiz Game',
  emoji: '🧠',
  whatWeBuild:
    'A quiz show on your computer! Beep asks four questions, checks your answers, keeps your score and gives you a special message at the end.',
  whatItDoes: [
    'Asks for your name and wishes you good luck.',
    'Asks four questions, one after another.',
    'Says “Correct!” or tells you the right answer.',
    'Doesn’t care about big or small letters: Green, GREEN and green all count.',
    'Adds up your score and shows it at the end with a message that fits your score.',
  ],
  concepts: ['functions', 'parameters', 'return-values', 'conditions', 'strings', 'variables', 'decomposition'],
  conceptsNeeded: [
    'A score box (variable) that starts at 0 and grows',
    'input() to read the player’s answer',
    'if / else to check if the answer is right',
    'A function – our own “question machine” – so we don’t copy the same code four times',
    'Parameters: the question and the right answer we feed into the machine',
    'return: the machine gives back 1 point or 0 points',
    '.lower() to make big and small letters the same',
  ],
  plan: [
    'Say hello and ask for the player’s name.',
    'Make a score box that starts at 0.',
    'Ask one question and check the answer.',
    'Notice that every question works the same way – build a question machine!',
    'Use the machine for all four questions and add up the points.',
    'Make answers work with big or small letters.',
    'Show the score and a message that fits it.',
  ],
  steps: [
    {
      title: 'Welcome the player',
      explain:
        'A quiz show always starts with a welcome. Ask for the player’s name with input() and keep it in a box called name. Then greet them using their name.',
      code: `print("🧠 Welcome to Beep's Quiz!")
name = input("What's your name? ")
print("Good luck,", name + "! There are 4 questions.")`,
      hint: 'name + "!" glues the exclamation mark straight onto the name, with no space in between.',
    },
    {
      title: 'Ask ONE question the long way',
      explain:
        'Make a score box that starts at 0. Then ask the first question. If the reply is the same as the right answer, say Correct and add 1 to the score. Else, show the right answer.',
      code: `score = 0

reply = input("How many legs does a spider have? ")
if reply == "8":
    print("✅ Correct!")
    score = score + 1
else:
    print("❌ Not quite! The answer was 8")`,
      hint: 'The right answer "8" is in quotes because input() always gives back text, so we compare text with text.',
    },
    {
      title: 'Spot the pattern – build a question machine',
      explain:
        'Imagine copying those 6 lines for every question… boring, and easy to make mistakes! Every question works the SAME way: ask, compare, say something, give a point or not. Only the question and the answer change. So we build a machine (a function) called ask. We feed it a question and an answer, and it gives back (returns) 1 point or 0 points.',
      code: `def ask(question, answer):
    reply = input(question + " ")
    if reply == answer:
        print("✅ Correct!")
        return 1
    else:
        print("❌ Not quite! The answer was", answer)
        return 0`,
      hint: 'Put the machine at the TOP of your program. Python must build the machine before anyone can use it.',
    },
    {
      title: 'Use the machine four times',
      explain:
        'Now each question is just ONE line! The machine gives back 1 or 0, and we add that to the score. Delete your long-way question from step 2 – the machine does it now.',
      code: `score = 0
score = score + ask("How many legs does a spider have?", "8")
score = score + ask("What colour do you get if you mix blue and yellow?", "green")
score = score + ask("What is 7 x 6?", "42")
score = score + ask("Which planet do we live on?", "earth")`,
      hint: 'Write the right answers in small letters. You will see why in the next step!',
    },
    {
      title: 'Big letters, small letters',
      explain:
        'Try typing Green with a big G. Beep says “Not quite”! For a computer, "Green" and "green" are different. Fix it with .lower(), which turns every letter small. .strip() also removes extra spaces before or after the answer.',
      code: `    if reply.lower().strip() == answer:`,
      hint: 'Change only the if line inside your ask machine. Then test with GREEN, Green and green – all three should be correct.',
    },
    {
      title: 'The final score',
      explain:
        'Show the score, then give a message that fits: a trophy for a perfect score, a thumbs up for 2 or 3, and some encouragement for 0 or 1. Use if / elif / else.',
      code: `print(name + ", you scored", score, "out of 4!")
if score == 4:
    print("🏆 Perfect score! You're a quiz champion!")
elif score >= 2:
    print("👍 Well done! You know lots of things.")
else:
    print("💪 Good try! Play again and beat your score.")`,
      hint: 'Python checks from the top. If score is 4, it shows the trophy and skips the rest.',
    },
    {
      title: 'Test and check',
      explain:
        'Play your quiz three times: once getting everything right, once getting everything wrong, and once using BIG letters. Then press “Check my project”.',
      hint: 'The automatic check answers 8, Green, 40 and Earth. That is 3 right answers – if your score is not 3, check your .lower()!',
    },
  ],
  starter: `# 🧠 QUIZ GAME
# Follow the steps and press Run after every step!

# 🛠️ THE QUESTION MACHINE (you build it in step 3 - it must sit at the very top!)
#   def ask(question, answer):
#       - ask the question with input() and keep the reply
#       - if the reply (in small letters) is the same as the answer:
#             print "Correct!" and return 1
#       - else: show the right answer and return 0


# 👋 Step 1: Say hello, ask for the player's name and wish them good luck


# 🔢 Step 2: Make a box called score that starts at 0


# ❓ Step 4: Ask four questions with your machine, for example:
#   score = score + ask("How many legs does a spider have?", "8")


# 🏆 Step 6: Show the score "out of 4"
#            and a message that fits the score (if / elif / else)
`,
  solution: `def ask(question, answer):
    reply = input(question + " ")
    if reply.lower().strip() == answer:
        print("✅ Correct!")
        return 1
    else:
        print("❌ Not quite! The answer was", answer)
        return 0

print("🧠 Welcome to Beep's Quiz!")
name = input("What's your name? ")
print("Good luck,", name + "! There are 4 questions.")

score = 0
score = score + ask("How many legs does a spider have?", "8")
score = score + ask("What colour do you get if you mix blue and yellow?", "green")
score = score + ask("What is 7 x 6?", "42")
score = score + ask("Which planet do we live on?", "earth")

print(name + ", you scored", score, "out of 4!")
if score == 4:
    print("🏆 Perfect score! You're a quiz champion!")
elif score >= 2:
    print("👍 Well done! You know lots of things.")
else:
    print("💪 Good try! Play again and beat your score.")
`,
  check: {
    inputs: ['Ava', '8', 'Green', '40', 'Earth'],
    outputIncludes: ['Correct', 'Not quite', '3 out of 4'],
    codeIncludes: ['def ask', 'return '],
    testCode: `assert score == 3, "The check answered 8, Green, 40 and Earth, so the score should be 3. Did you use .lower() so that Green counts as green?"
input = lambda prompt="": "GREEN"
assert ask("What colour is grass?", "green") == 1, "ask() should give back 1 when the answer is right (even in BIG letters)."
input = lambda prompt="": "blue"
assert ask("What colour is grass?", "green") == 0, "ask() should give back 0 when the answer is wrong."
`,
  },
  challenges: [
    'Add two more questions of your own. Don’t forget to change “out of 4”!',
    'Some questions have two good answers (like “7” and “seven”). Change ask so it accepts a second answer too.',
    'Give the player a second chance: if the first reply is wrong, ask again and give 1 point if the second try is right.',
    'Show a percentage at the end: score / 4 * 100.',
    'Make a quiz about your favourite topic – football, dinosaurs, a book you love – and test it on your family.',
  ],
  guide: {
    objective:
      'By the end, your child can build a quiz game that keeps a score, and can explain why we turned repeated code into a function with parameters and a return value.',
    minutes: 60,
    materials: [
      'Index cards or paper slips to write quiz questions on',
      'A pen',
      'Optional: a small prize for the family quiz champion',
    ],
    parentNotes: [
      {
        term: 'Variable',
        meaning: 'A named box holding a value. score starts at 0 and grows by 1 for each right answer; name holds the player’s name.',
      },
      {
        term: 'input()',
        meaning: 'Shows a question, waits for the player to type, and gives back what they typed – always as text.',
      },
      {
        term: 'Function (def)',
        meaning:
          'A named “machine” made of instructions that we can use again and again. def ask(question, answer): builds a machine called ask. Using it later – ask("…", "8") – is called “calling” the function.',
      },
      {
        term: 'Parameters',
        meaning:
          'The inputs a function needs, written in its brackets. In ask(question, answer), question and answer are filled in with different values every time we call it.',
      },
      {
        term: 'return',
        meaning:
          'What the machine gives back to whoever used it. Our ask machine returns 1 for a right answer and 0 for a wrong one, which we add to the score.',
      },
      {
        term: 'Text (string) and == ',
        meaning:
          'Text is anything in quotes. == checks if two things are exactly the same. For a computer "Green" and "green" are NOT the same, because capital letters are different characters.',
      },
      {
        term: '.lower() and .strip()',
        meaning:
          'Tools that text has built in. .lower() turns all letters into small letters; .strip() removes spaces at the start and end. Together they make the quiz forgiving.',
      },
      {
        term: 'if / elif / else',
        meaning: 'A decision. Python checks from the top and does only the first part whose condition is true; else catches the rest.',
      },
      {
        term: 'Don’t Repeat Yourself',
        meaning:
          'A famous programmer rule: if you copy the same lines again and again, make a function instead. Fewer lines means fewer places for bugs to hide.',
      },
    ],
    script: [
      'Today you are going to build a quiz show, like on TV! Beep will be the quiz master, and YOU will write all its questions.',
      'First let’s play a quick quiz with cards. I ask, you answer, and I keep score with tally marks. (Play 3–4 questions.)',
      'Now let’s look at what I did as the quiz master. For every single question I did exactly the same four things: I asked, I listened, I checked, and I gave a point or not. Only the question and the answer were different.',
      'When we do the same thing again and again, programmers don’t copy and paste. They build a MACHINE – a function. Our machine is called ask. We feed it a question and an answer, and it gives back 1 point or 0 points. That “giving back” is called return.',
      'First we will write ONE question the long way, so you see all the pieces. Then we will put those pieces inside the machine. After that, each new question is just one line!',
      'Here is a funny computer thing: to a computer, “Green” with a big G and “green” are different words. We will teach Beep to ignore big and small letters with a tool called .lower().',
      'Remember: press Run after every step. If something breaks, we read the message like detectives. I won’t give you the answer, but I will ask you good questions.',
      'When it works, you’ll test it on me – and then on the whole family!',
    ],
    demonstrate: [
      'Play a short card quiz and keep score with tally marks. Then say: “I just ran the same four steps four times – that is a pattern!”',
      'On screen, write the long-way question from step 2, run it, and count the lines. Ask: “How many lines for 10 questions?” (60!) – this motivates the function.',
      'Write the ask machine and call it once. Point at the brackets: “question and answer are like empty slots on the machine; we fill them every time we use it.”',
      'Show the big-letter bug: answer Green, see “Not quite”, then add .lower() and try again.',
      'Run print("Green".lower()) and print("  hi  ".strip()) on their own so your child sees exactly what these tools do.',
      'Coaching ladder when stuck (never type for them): 1) “Read the error out loud.” 2) “What should this line do?” 3) “Let’s read the step’s hint.” 4) Act out the ask machine yourself: they hand you a question card and an answer card, you ask, you hand back 1 or 0 coins.',
    ],
    questions: [
      {
        level: 'basic',
        q: 'Why does score start at 0?',
        answer: 'Before the quiz starts, the player has no points yet. Each right answer adds 1.',
      },
      {
        level: 'basic',
        q: 'What does the ask machine give back for a right answer? And for a wrong one?',
        answer: '1 for a right answer and 0 for a wrong answer (return 1 / return 0).',
      },
      {
        level: 'thinking',
        q: 'Why is a function better than copying the same lines four times?',
        answer:
          'It is shorter, easier to read, and if you find a bug (like the big-letter bug) you fix it in ONE place instead of four.',
      },
      {
        level: 'thinking',
        q: 'Why do we write the right answers in small letters, like "green"?',
        answer: 'Because .lower() turns the player’s reply into small letters. Small letters must be compared with small letters.',
      },
      {
        level: 'application',
        q: 'Write the line to add a new question: “What is the capital of France?”',
        answer: 'score = score + ask("What is the capital of France?", "paris") – and change “out of 4” to “out of 5”.',
      },
      {
        level: 'application',
        q: 'A player scores 2. Which message do they see?',
        answer: '“Well done! You know lots of things.” – because score == 4 is false, but score >= 2 is true.',
      },
      {
        level: 'challenge',
        q: 'How could you make the program count the questions by itself, so you never have to change “out of 4” by hand?',
        answer:
          'Keep a second counter (questions = questions + 1 each time ask runs), or put all questions in a list and use len(). This is exactly what the Quiz Scoreboard project does later.',
      },
    ],
    mistakes: [
      {
        mistake: 'Calling ask before the def is written (NameError: name \'ask\' is not defined).',
        why: 'Python reads from top to bottom; the machine must be built before it is used.',
        fix: 'Ask: “Can you use a toaster before it has been made?” Then move the def to the top.',
      },
      {
        mistake: 'Forgetting return, so the score becomes None or an error appears when adding.',
        why: 'Without return the machine gives back nothing (Python calls “nothing” None), and you can’t add nothing to a number.',
        fix: 'Act it out: you hand them a question card but don’t give back a coin. “What do you add to your score now?” Then add return 1 / return 0.',
      },
      {
        mistake: 'Writing the answer as 8 instead of "8".',
        why: 'input() gives back text "8", and text is never equal to the number 8.',
        fix: 'Run print("8" == 8) together – it says False. Ask why, then put quotes around the answer.',
      },
      {
        mistake: 'Right answers marked wrong because of capital letters.',
        why: 'Computers compare letters exactly; G and g are different.',
        fix: 'Let them discover it by typing Green, then show .lower() on its own before adding it to the code.',
      },
    ],
    offline: [
      'Family card quiz: everyone writes three questions on cards with the answer on the back. One person is “the ask machine” – they must follow exactly the same steps for every card.',
      'Draw the ask machine as a box with two slots on top (“question” and “answer”) and a chute at the bottom that drops out 1 or 0 coins. Feed it cards and coins.',
      'Spot the copy: write the same instructions four times on paper (e.g. “take a cup, pour milk, add cereal, eat”) and ask your child to rewrite them as one named recipe used four times.',
    ],
    exercises: [
      'Build the long-way question (steps 1–2) and run it with a right and a wrong answer.',
      'Build the ask function and replace the long way with four one-line questions.',
      'Add .lower(), test with BIG letters, then press “Check my project”.',
    ],
    homework: [
      'Write a 5-question quiz about a topic you love and test it on a family member.',
      'Change the final messages so there is a different message for every possible score (0, 1, 2, 3, 4).',
      'Explain to someone what “return” means, using the ask machine as the example.',
    ],
    checklist: [
      'Can explain why we built the ask function instead of copying code.',
      'Can name the two parameters of ask and say what they hold.',
      'Knows that ask returns 1 or 0 and that this is added to score.',
      'Can explain why .lower() is needed.',
      'Can add a new question in one line without help.',
    ],
    ifStuck:
      'Use a juice machine as the example. You put in an orange and press the button: juice comes out. You put in an apple: apple juice comes out. The machine does the same steps every time; only what you put IN changes, and it gives something BACK. Our ask machine is the same: you put in a question and an answer, it does the same steps, and it gives back 1 or 0 points. Draw the juice machine next to the code and label “put in” (parameters) and “gives back” (return).',
    extension:
      'Put the questions and answers into two lists and use a for loop to ask them all, so adding a question means adding one item to each list. Then show “out of” with len(questions) so it is never wrong.',
  },
};

export default project;
