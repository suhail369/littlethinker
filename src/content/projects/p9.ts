import type { Project } from '../types';

const project: Project = {
  id: 'p9',
  number: 9,
  title: 'Quiz Scoreboard',
  emoji: '🏆',
  whatWeBuild:
    'A quiz party for the whole family! Several players take turns answering the same questions. Beep remembers every player’s score, then shows a scoreboard with stars and announces the winner.',
  whatItDoes: [
    'Asks for the next player’s name – again and again until someone types done.',
    'Gives every player the same three questions.',
    'Remembers each player’s score next to their name.',
    'Shows a scoreboard with a ⭐ for every point.',
    'Finds the player with the highest score and announces the winner.',
    'No passwords, no accounts – just names and scores.',
  ],
  concepts: ['lists', 'indexes', 'functions', 'parameters', 'return-values', 'loops', 'conditions', 'combining', 'decomposition'],
  conceptsNeeded: [
    'Two lists that line up: one for the questions and one for the answers',
    'Positions (indexes) so question 0 goes with answer 0',
    'A play_quiz function that gives back one player’s score',
    'A dictionary – like a list with name tags – to remember each player’s score',
    'A while loop for “next player, please!” that stops when someone types done',
    'The “best so far” trick to find the winner',
  ],
  plan: [
    'Put the questions and the answers in two lists that line up.',
    'Build a play_quiz machine: one player answers all questions and gets a score.',
    'Make an empty scoreboard dictionary.',
    'Keep asking for players until someone types done, and save each score.',
    'Show the scoreboard with stars.',
    'Find the winner with the “best so far” trick.',
    'Announce the winner (or say nobody played).',
  ],
  steps: [
    {
      title: 'Questions and answers in two lists',
      explain:
        'Put the questions in one list and the right answers in another, in the SAME order. Position 0 of questions goes with position 0 of answers, position 1 with position 1, and so on – like two rows of a table.',
      code: `questions = ["What is 6 x 7?", "How many days are in a week?", "What colour is a banana?"]
answers = ["42", "7", "yellow"]

print(questions[1], "->", answers[1])`,
      hint: 'The test print should show: How many days are in a week? -> 7. Remember, Python counts from 0!',
    },
    {
      title: 'The play_quiz machine',
      explain:
        'Build a function that plays the whole quiz for ONE player. It gets the player’s name, goes through every position with range(len(questions)), asks the question at that position and compares the reply with the answer at the SAME position. It gives back the score.',
      code: `def play_quiz(name):
    print()
    print("🎤 Your turn,", name + "!")
    score = 0
    for number in range(len(questions)):
        reply = input(questions[number] + " ").lower().strip()
        if reply == answers[number]:
            print("✅ Correct!")
            score = score + 1
        else:
            print("❌ Not quite, it was", answers[number])
    print(name, "got", score, "out of", len(questions))
    return score

print(play_quiz("Test"))`,
      hint: 'range(len(questions)) gives the positions 0, 1, 2. Delete the test line when it works.',
    },
    {
      title: 'A dictionary: a list with name tags',
      explain:
        'We must remember a score for EACH player. A dictionary is perfect: instead of positions 0, 1, 2 it uses name tags (called keys). scores["Mia"] = 3 sticks the score 3 on the tag "Mia". Curly brackets {} make an empty dictionary.',
      code: `scores = {}
scores["Mia"] = 3
scores["Leo"] = 1
print(scores)          # {'Mia': 3, 'Leo': 1}
print(scores["Mia"])   # 3`,
      hint: 'Try it on its own first, then delete the test lines and keep only scores = {}.',
    },
    {
      title: 'Next player, please!',
      explain:
        'Ask for a player’s name again and again with while True. If someone types done, break. Otherwise, let that player play the quiz and save the score they get under their name.',
      code: `scores = {}
print("🎮 Welcome to Beep's Quiz Party!")
while True:
    name = input("Next player's name (or done): ").strip()
    if name.lower() == "done":
        break
    scores[name] = play_quiz(name)`,
      hint: 'scores[name] = play_quiz(name) does two things: the player plays, and the score they get is stored on their name tag.',
    },
    {
      title: 'The scoreboard',
      explain:
        'Build a show_scoreboard function. A for loop over a dictionary gives you each name tag. scores[name] looks up that player’s score. "⭐" * 3 makes ⭐⭐⭐ – text can be multiplied!',
      code: `def show_scoreboard():
    print()
    print("🏆 SCOREBOARD 🏆")
    for name in scores:
        print(name + ":", scores[name], "⭐" * scores[name])`,
      hint: 'Each line should look like: Mia: 3 ⭐⭐⭐',
    },
    {
      title: 'Find the winner – the “best so far” trick',
      explain:
        'How do YOU find the tallest person in a room? You look at each person and remember the tallest one so far. We do the same: start with best_score = -1 (lower than any real score), then for each player, if their score is bigger than the best so far, they become the new best.',
      code: `def find_winner():
    best_name = ""
    best_score = -1
    for name in scores:
        if scores[name] > best_score:
            best_name = name
            best_score = scores[name]
    return best_name`,
      hint: 'Why -1 and not 0? If everyone scored 0, nobody would be bigger than 0 and there would be no winner at all!',
    },
    {
      title: 'Announce the winner',
      explain:
        'After the loop: if at least one person played, show the scoreboard and announce the winner. If nobody played, say so kindly. Then play with your family and press “Check my project”.',
      code: `if len(scores) > 0:
    show_scoreboard()
    print("🥇 The winner is", find_winner() + "!")
else:
    print("Nobody played. Maybe next time! 👋")`,
      hint: 'The check plays with Mia (3 right), Leo (1 right) and Zara (2 right, typing Yellow with a capital Y), then types done. Mia must win.',
    },
  ],
  starter: `# 🏆 QUIZ SCOREBOARD
# Follow the steps and press Run after every step!

questions = ["What is 6 x 7?", "How many days are in a week?", "What colour is a banana?"]
answers = ["42", "7", "yellow"]

# Step 2: def play_quiz(name):
#     - score starts at 0
#     - for number in range(len(questions)):
#         ask questions[number], compare (small letters!) with answers[number],
#         add 1 to score if right
#     - return score


# Step 5: def show_scoreboard():
#     - for each name in scores, print a line like:  Mia: 3 ⭐⭐⭐


# Step 6: def find_winner():
#     - best_name = "" and best_score = -1
#     - for each name: if their score is bigger than best_score, remember them
#     - return best_name


# Step 3-4: scores = {}  then  while True:
#     - ask "Next player's name (or done)"
#     - done: break
#     - otherwise: scores[name] = play_quiz(name)


# Step 7: If anyone played: show the scoreboard and print "The winner is ..."
#         else: say nobody played
`,
  solution: `questions = ["What is 6 x 7?", "How many days are in a week?", "What colour is a banana?"]
answers = ["42", "7", "yellow"]
scores = {}

def play_quiz(name):
    print()
    print("🎤 Your turn,", name + "!")
    score = 0
    for number in range(len(questions)):
        reply = input(questions[number] + " ").lower().strip()
        if reply == answers[number]:
            print("✅ Correct!")
            score = score + 1
        else:
            print("❌ Not quite, it was", answers[number])
    print(name, "got", score, "out of", len(questions))
    return score

def show_scoreboard():
    print()
    print("🏆 SCOREBOARD 🏆")
    for name in scores:
        print(name + ":", scores[name], "⭐" * scores[name])

def find_winner():
    best_name = ""
    best_score = -1
    for name in scores:
        if scores[name] > best_score:
            best_name = name
            best_score = scores[name]
    return best_name

print("🎮 Welcome to Beep's Quiz Party!")
while True:
    name = input("Next player's name (or done): ").strip()
    if name.lower() == "done":
        break
    scores[name] = play_quiz(name)

if len(scores) > 0:
    show_scoreboard()
    print("🥇 The winner is", find_winner() + "!")
else:
    print("Nobody played. Maybe next time! 👋")
`,
  check: {
    inputs: ['Mia', '42', '7', 'yellow', 'Leo', '40', '7', 'red', 'Zara', '42', '8', 'Yellow', 'done'],
    outputIncludes: ['Mia: 3', 'Leo: 1', 'Zara: 2', 'winner is Mia'],
    codeIncludes: ['def play_quiz', 'def find_winner', 'return '],
    testCode: `assert scores == {"Mia": 3, "Leo": 1, "Zara": 2}, "The scores should be Mia 3, Leo 1 and Zara 2 (Zara typed Yellow - use .lower()). Your scores are " + str(scores)
scores = {"Ana": 1, "Ben": 5, "Cat": 2}
assert find_winner() == "Ben", "With scores Ana 1, Ben 5 and Cat 2, find_winner() should give back Ben."
scores = {"Dev": 0, "Eli": 0}
assert find_winner() != "", "Even if everyone scores 0, find_winner() should give back a name (start best_score at -1)."
`,
  },
  challenges: [
    'Sort the scoreboard from highest to lowest score. (Tip: sorted(scores, key=scores.get, reverse=True) gives the names in order.)',
    'Handle a draw: if two players have the same top score, say “It’s a draw between Mia and Zara!”.',
    'If a name is already on the scoreboard, say “You already played!” instead of letting them play again.',
    'Add two more questions. Does anything else need to change? Why not?',
    'Give medals: 🥇 for first place, 🥈 for second and 🥉 for third.',
  ],
  guide: {
    objective:
      'By the end, your child can build a multi-player quiz that stores questions and answers in matching lists, plays them with a function, remembers each player’s score in a dictionary, and finds the winner with the “best so far” pattern.',
    minutes: 75,
    materials: [
      'Sticky notes or name tags',
      'A sheet of paper to draw a scoreboard',
      'Family members to be players (2–4 people is perfect)',
    ],
    parentNotes: [
      {
        term: 'Matching lists',
        meaning:
          'Two lists in the same order, so the item at position 0 of questions belongs to the item at position 0 of answers. Like two columns of a table.',
      },
      {
        term: 'Index (position) and range(len(...))',
        meaning:
          'Positions in a list start at 0. len(questions) is 3, so range(len(questions)) gives 0, 1, 2 – exactly the positions we need.',
      },
      {
        term: 'Function with a parameter and return',
        meaning:
          'play_quiz(name) runs the whole quiz for one player (the name is its input) and returns (gives back) that player’s score.',
      },
      {
        term: 'Dictionary',
        meaning:
          'A collection that stores values under name tags (“keys”) instead of positions. scores = {} is empty; scores["Mia"] = 3 stores 3 under "Mia"; scores["Mia"] reads it back. Written like {"Mia": 3, "Leo": 1}.',
      },
      {
        term: 'Looping over a dictionary',
        meaning: 'for name in scores: goes through every key (every player’s name), in the order they were added.',
      },
      {
        term: 'Text multiplication',
        meaning: '"⭐" * 3 repeats the text three times: ⭐⭐⭐. A fun way to draw bar charts with text.',
      },
      {
        term: '“Best so far” pattern',
        meaning:
          'A classic way to find the biggest value: remember the best you have seen, look at each item, and replace the best when you find a better one.',
      },
      {
        term: 'while True / break',
        meaning: 'Repeat forever until break. Here it keeps asking for new players until someone types done.',
      },
      {
        term: 'len(scores) > 0',
        meaning: 'Checks that at least one player is stored, so we don’t announce a winner when nobody played.',
      },
      {
        term: 'No passwords',
        meaning:
          'This scoreboard only stores first names and scores while the program runs. Nothing is saved or sent anywhere, and no passwords are needed – a good habit for children’s programs.',
      },
    ],
    script: [
      'Today we are throwing a quiz party! Several players will answer the same questions, and the computer will keep the scoreboard.',
      'Let’s think about what a quiz master needs. A list of questions. The right answers. And a scoreboard with every player’s name and points. Let’s draw the scoreboard on paper.',
      'The questions and answers go into two lists in the same order. Question number 0 goes with answer number 0 – remember, Python starts counting at 0!',
      'We build a machine called play_quiz. It plays the whole quiz for ONE player and gives back their score. Because it is a machine, we can use it for as many players as we like.',
      'Now the new idea: a DICTIONARY. A list uses positions 0, 1, 2. A dictionary uses name tags. It’s like sticky notes: on the note “Mia” we write 3, on the note “Leo” we write 1. That is perfect for a scoreboard.',
      'Finding the winner is like finding the tallest person in a room. You look at each person, one at a time, and remember the tallest so far. When you’ve seen everybody, the one you remember is the winner.',
      'Build it step by step, testing each machine on its own. Then invite the family for a real quiz party and press “Check my project”.',
    ],
    demonstrate: [
      'Draw a paper scoreboard with sticky notes as name tags. Write each player’s score on their note – that’s a dictionary!',
      'On screen, run the dictionary test from step 3 and show how scores["Mia"] reads the value back.',
      'Act out “best so far”: line up 3–4 toys of different sizes, walk along holding the biggest-so-far in your hand, swapping when you meet a bigger one.',
      'Show print("⭐" * 5) to explain the star bars.',
      'Run play_quiz("Test") alone (step 2) to show that a function can be tested before it’s used in the big program.',
      'Coaching ladder when stuck (don’t type for them): 1) “Read the error – which line?” 2) “Add print(scores) to look inside the scoreboard.” 3) “Let’s act it out with the sticky notes.” 4) Read the step’s hint together.',
    ],
    questions: [
      {
        level: 'basic',
        q: 'What is the answer to questions[2]? Where do you find it?',
        answer: 'answers[2], which is "yellow" – the same position in the answers list.',
      },
      {
        level: 'basic',
        q: 'What does scores["Leo"] = 1 do?',
        answer: 'It stores the score 1 under the name tag "Leo" in the scores dictionary.',
      },
      {
        level: 'thinking',
        q: 'Why is a dictionary better than a list for the scoreboard?',
        answer: 'Because we want to find a score by a player’s NAME, not by a position number. A dictionary stores values under names.',
      },
      {
        level: 'thinking',
        q: 'Why does best_score start at -1 instead of 0?',
        answer: 'Every real score is 0 or more, so the first player is always bigger than -1 and becomes the “best so far”. With 0, a game where everyone scored 0 would have no winner.',
      },
      {
        level: 'application',
        q: 'Scores are {"Ana": 2, "Ben": 3, "Cat": 1}. Walk through find_winner. Who wins?',
        answer: 'Ana (2 > -1, best is Ana), Ben (3 > 2, best is Ben), Cat (1 is not > 3). Ben wins.',
      },
      {
        level: 'application',
        q: 'What does the scoreboard line for Zara look like if she scored 2?',
        answer: 'Zara: 2 ⭐⭐',
      },
      {
        level: 'challenge',
        q: 'Mia and Zara both score 3. Who does find_winner choose, and why? How could you show a draw?',
        answer:
          'Mia, because she played first and Zara’s 3 is not BIGGER than 3. To show a draw, first find the best score, then collect every name with that score in a list and print them all.',
      },
    ],
    mistakes: [
      {
        mistake: 'Writing scores = {} inside the while loop, so only the last player is on the scoreboard.',
        why: 'The dictionary is replaced with an empty one for every new player.',
        fix: 'Add print(scores) at the end of the loop and watch it. Ask: “When do we get a fresh scoreboard – once, or every player?”',
      },
      {
        mistake: 'Comparing reply with the wrong answer position (e.g. answers[0] every time).',
        why: 'Using a fixed number instead of the loop’s position variable.',
        fix: 'Ask: “Which answer belongs to question number 1?” Then point at number in the loop.',
      },
      {
        mistake: 'KeyError: \'Mia\'.',
        why: 'Reading a name tag that was never stored, e.g. a typo or a capital letter difference.',
        fix: 'Print the dictionary to see exactly which names are in it and how they are spelled.',
      },
      {
        mistake: 'TypeError when printing the winner: find_winner() + "!" fails.',
        why: 'find_winner forgot to return the name, so it gives back None.',
        fix: 'Ask: “What does the machine give back?” Look for return best_name at the end (not inside the for loop).',
      },
      {
        mistake: 'Putting return best_name inside the for loop.',
        why: 'Then the function stops after looking at the first player only.',
        fix: 'Act it out: “I look at the first toy and immediately shout ‘this is the biggest!’” – then ask where the return should go.',
      },
    ],
    offline: [
      'Sticky-note scoreboard: play a spoken quiz with the family and keep the scores on sticky notes with names – then find the winner with the “best so far” walk.',
      'Tallest-toy hunt: line up toys and find the tallest by walking along and swapping, saying “best so far” aloud each time.',
      'Make a quiz on cards: questions on the front, answers on the back, numbered from 0. Practise finding “answer number 2”.',
    ],
    exercises: [
      'Build the lists and play_quiz, and test it on its own with play_quiz("Test").',
      'Add the scores dictionary and the “next player” loop; print the dictionary after two players.',
      'Add the scoreboard and find_winner, play with 3 people (or play 3 times yourself), and press “Check my project”.',
    ],
    homework: [
      'Host a real quiz party with your program for the family and save a photo of the scoreboard.',
      'Change the questions to a topic you love, and add two more.',
      'Do the draw challenge or the medals challenge.',
    ],
    checklist: [
      'Can explain why question 0 goes with answer 0.',
      'Can explain what a dictionary is using the name-tag idea.',
      'Can store and read a value in a dictionary.',
      'Can explain the “best so far” pattern step by step.',
      'Can explain what play_quiz gets in and gives back.',
    ],
    ifStuck:
      'Use coat hooks at school: each hook has a child’s name above it, and you hang that child’s coat on their hook. You don’t say “hook number 7” – you say “Mia’s hook”. A dictionary is a row of named hooks, and the score is what hangs on each hook. For the winner, imagine the teacher walking along the hooks holding up the biggest coat seen so far, swapping whenever a bigger one appears.',
    extension:
      'Sort the scoreboard from highest to lowest and add medals 🥇🥈🥉. Then store questions as a list of [question, answer] pairs and pick 3 random questions from a bigger list for each player with random.sample.',
  },
};

export default project;
