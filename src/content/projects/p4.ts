import type { Project } from '../types';

const project: Project = {
  id: 'p4',
  number: 4,
  title: 'Rock-Paper-Scissors',
  emoji: '✊',
  whatWeBuild:
    'The famous hand game – against Beep! You choose rock, paper or scissors, Beep chooses too, and a little “referee machine” decides who wins. Beep keeps the score until you type quit.',
  whatItDoes: [
    'Asks you for rock, paper or scissors.',
    'Beep makes a surprise choice of its own.',
    'A referee machine decides: you win, Beep wins, or it’s a draw.',
    'Keeps the score for you and for Beep.',
    'Says “try again” if you type something strange, like banana.',
    'Shows the final score and the champion when you type quit.',
  ],
  concepts: ['functions', 'parameters', 'return-values', 'boolean-logic', 'conditions', 'loops', 'lists', 'combining'],
  conceptsNeeded: [
    'A list of the three choices, and random.choice to let Beep pick one',
    'input() and .lower() to read your choice',
    'A function (the referee machine) with two inputs: your choice and Beep’s choice',
    'and – to check two things at once (“I picked rock AND Beep picked scissors”)',
    'return – the referee gives back who won',
    'Two score boxes that grow by 1',
    'A while loop that keeps playing until you type quit, and break to stop it',
  ],
  plan: [
    'Write down the rules: who beats who?',
    'Let Beep pick rock, paper or scissors by surprise.',
    'Ask the player for their choice.',
    'Build a referee machine that decides the winner.',
    'Tell the player who won the round.',
    'Keep score for both players.',
    'Play again and again until the player types quit, then show the champion.',
  ],
  steps: [
    {
      title: 'Beep makes a surprise choice',
      explain:
        'Put the three choices in a list. random.choice picks one item from a list – like pulling a card out of a hat without looking. That is Beep’s choice.',
      code: `import random

choices = ["rock", "paper", "scissors"]
computer = random.choice(choices)
print("Beep chose", computer)`,
      hint: 'Run it a few times. Beep’s choice should change. The names must be in quotes because they are words.',
    },
    {
      title: 'Ask the player',
      explain:
        'Ask the player for their choice. Add .lower() so that Rock, ROCK and rock all become rock. .strip() removes extra spaces.',
      code: `player = input("rock, paper or scissors? ").lower().strip()
print("You chose", player)`,
      hint: 'Put this line BEFORE Beep chooses – it’s only fair that Beep doesn’t peek!',
    },
    {
      title: 'Build the referee machine',
      explain:
        'Who wins? Rock blunts scissors. Paper wraps rock. Scissors cut paper. If both choose the same, it’s a draw. We build a machine called winner. It gets two inputs – the player’s choice and Beep’s choice – and gives back "player", "computer" or "draw". The word and means BOTH things must be true.',
      code: `def winner(player, computer):
    if player == computer:
        return "draw"
    elif player == "rock" and computer == "scissors":
        return "player"
    elif player == "paper" and computer == "rock":
        return "player"
    elif player == "scissors" and computer == "paper":
        return "player"
    else:
        return "computer"`,
      hint: 'Why is “computer” in the else? If it’s not a draw and the player didn’t win… who is left?',
    },
    {
      title: 'Test the referee on its own',
      explain:
        'Before we use the machine in the game, let’s test it with choices WE pick, so we know the answer. Print a few results and check them with the rules.',
      code: `print(winner("rock", "scissors"))   # should say player
print(winner("rock", "paper"))      # should say computer
print(winner("paper", "paper"))     # should say draw`,
      hint: 'If one is wrong, look at that line in your machine. Testing one small part at a time is how real programmers find bugs. Delete these test lines when you are happy.',
    },
    {
      title: 'Announce the winner and keep score',
      explain:
        'Make two score boxes that start at 0. Ask the referee who won, keep the answer in a box called result, and give 1 point to the winner.',
      code: `player_points = 0
beep_points = 0

result = winner(player, computer)
if result == "draw":
    print("It's a draw! 🤝")
elif result == "player":
    print("You win this round! 🎉")
    player_points = player_points + 1
else:
    print("Beep wins this round! 🤖")
    beep_points = beep_points + 1
print("Score: You", player_points, "- Beep", beep_points)`,
      hint: 'The score boxes must be made only ONCE at the start of the game – not every round!',
    },
    {
      title: 'Play again and again',
      explain:
        'while True: means “repeat forever” – until we say break. If the player types quit, we break out of the loop. If they type something that is not in our list (like banana), we say try again. Otherwise we play a round. not in checks that something is NOT in a list.',
      code: `while True:
    player = input("rock, paper or scissors? (or quit) ").lower().strip()
    if player == "quit":
        break
    elif player not in choices:
        print("Hmm, Beep doesn't know", player, "- try again! 🤔")
    else:
        computer = random.choice(choices)
        print("You chose", player, "and Beep chose", computer)
        # ... the referee and the score go here (pushed in 8 spaces) ...`,
      hint: 'The round only happens in the else part, so everything for the round is pushed in by 8 spaces.',
    },
    {
      title: 'The champion',
      explain:
        'After the loop, show the final score and who is the champion – or if it’s a tie. Then test: play a few rounds, type banana, type quit. Finally press “Check my project”.',
      code: `print("Final score: You", player_points, "- Beep", beep_points)
if player_points > beep_points:
    print("🏆 You are the champion!")
elif beep_points > player_points:
    print("🤖 Beep wins this time. Rematch?")
else:
    print("🤝 It's a tie!")`,
      hint: 'The check plays rock, Paper, banana, scissors and then quit. That is 3 real rounds. It also tests your referee machine with all 9 possible pairs.',
    },
  ],
  starter: `# ✊✋✌️ ROCK, PAPER, SCISSORS
# Follow the steps and press Run after every step!

import random

choices = ["rock", "paper", "scissors"]

# 🧑‍⚖️ THE REFEREE MACHINE (step 3):
#   def winner(player, computer):
#       - same choice? return "draw"
#       - rock beats scissors, paper beats rock, scissors beats paper: return "player"
#       - otherwise: return "computer"


# 🔢 Make two score boxes: player_points and beep_points, both 0


# 🔁 while True:
#     - ask for rock, paper or scissors (or quit) - use .lower()
#     - if it is "quit": break
#     - elif it is not in choices: say "try again"
#     - else:
#         - Beep picks with random.choice(choices) and you show both choices
#         - ask the referee: result = winner(player, computer)
#         - say who won and add 1 point to the winner
#         - show the score


# 🏆 After the loop: show the final score and the champion
`,
  solution: `import random

choices = ["rock", "paper", "scissors"]

def winner(player, computer):
    if player == computer:
        return "draw"
    elif player == "rock" and computer == "scissors":
        return "player"
    elif player == "paper" and computer == "rock":
        return "player"
    elif player == "scissors" and computer == "paper":
        return "player"
    else:
        return "computer"

player_points = 0
beep_points = 0
print("✊✋✌️ Let's play Rock, Paper, Scissors!")

while True:
    player = input("rock, paper or scissors? (or quit) ").lower().strip()
    if player == "quit":
        break
    elif player not in choices:
        print("Hmm, Beep doesn't know", player, "- try again! 🤔")
    else:
        computer = random.choice(choices)
        print("You chose", player, "and Beep chose", computer)
        result = winner(player, computer)
        if result == "draw":
            print("It's a draw! 🤝")
        elif result == "player":
            print("You win this round! 🎉")
            player_points = player_points + 1
        else:
            print("Beep wins this round! 🤖")
            beep_points = beep_points + 1
        print("Score: You", player_points, "- Beep", beep_points)

print("Final score: You", player_points, "- Beep", beep_points)
if player_points > beep_points:
    print("🏆 You are the champion!")
elif beep_points > player_points:
    print("🤖 Beep wins this time. Rematch?")
else:
    print("🤝 It's a tie!")
print("Thanks for playing! 👋")
`,
  check: {
    inputs: ['rock', 'Paper', 'banana', 'scissors', 'quit'],
    outputIncludes: ['Beep chose', 'Final score'],
    codeIncludes: ['def winner', 'random.choice', 'while '],
    testCode: `assert winner("rock", "scissors") == "player", "Rock beats scissors: winner('rock', 'scissors') should give back 'player'."
assert winner("paper", "rock") == "player", "Paper beats rock: winner('paper', 'rock') should give back 'player'."
assert winner("scissors", "paper") == "player", "Scissors beat paper: winner('scissors', 'paper') should give back 'player'."
assert winner("scissors", "rock") == "computer", "Rock beats scissors: winner('scissors', 'rock') should give back 'computer'."
assert winner("rock", "paper") == "computer", "Paper beats rock: winner('rock', 'paper') should give back 'computer'."
assert winner("paper", "scissors") == "computer", "Scissors beat paper: winner('paper', 'scissors') should give back 'computer'."
for same in ["rock", "paper", "scissors"]:
    assert winner(same, same) == "draw", "The same choice should be a draw: winner('" + same + "', '" + same + "') should give back 'draw'."
assert __output__.count("Beep chose") == 3, "The check typed rock, Paper, banana and scissors. That should be exactly 3 rounds: banana is not allowed, and Paper must count too (use .lower())."
assert player_points + beep_points <= 3, "Only 3 rounds were played, so there can't be more than 3 points altogether."
`,
  },
  challenges: [
    'Best of 5: stop the game automatically when someone reaches 3 points.',
    'Add emoji pictures: show 🪨 for rock, 📄 for paper and ✂️ for scissors when the choices are shown.',
    'Let the player type just r, p or s as a shortcut.',
    'Count the draws as well and show them in the final score.',
    'Big challenge: Rock-Paper-Scissors-Lizard-Spock! Add lizard and spock to the list and to the referee machine (look up the rules with a grown-up).',
  ],
  guide: {
    objective:
      'By the end, your child can build a complete game that combines a list, a random choice, a referee function with two parameters and a return value, and/elif logic, score counters and a game loop that stops with break.',
    minutes: 75,
    materials: [
      'Your hands (to play the real game!)',
      'Paper and pencil to draw the “who beats who” table',
      'Three paper slips saying rock, paper and scissors in a cup (Beep’s random choice)',
    ],
    parentNotes: [
      {
        term: 'List',
        meaning: 'Several values kept together under one name, in square brackets: choices = ["rock", "paper", "scissors"].',
      },
      {
        term: 'random.choice',
        meaning: 'Picks one item from a list by chance, like pulling a slip from a cup without looking.',
      },
      {
        term: 'Function / def',
        meaning: 'A named machine of instructions. def winner(player, computer): builds the referee machine; winner("rock", "paper") uses (“calls”) it.',
      },
      {
        term: 'Parameters',
        meaning: 'The inputs a function needs. The referee needs two: what the player chose and what Beep chose.',
      },
      {
        term: 'return',
        meaning: 'What the function gives back. The referee gives back one of three words: "player", "computer" or "draw".',
      },
      {
        term: 'and',
        meaning: 'Joins two conditions; the whole thing is true only if BOTH parts are true. “player is rock AND Beep is scissors”.',
      },
      {
        term: 'not in',
        meaning: 'Checks that something is NOT inside a list. player not in choices is true for banana.',
      },
      {
        term: 'while True / break',
        meaning:
          'while True repeats forever. break jumps out of the loop immediately. Together they mean “keep playing until the player types quit”.',
      },
      {
        term: 'Counter / score',
        meaning: 'A variable that starts at 0 and grows: player_points = player_points + 1.',
      },
      {
        term: 'Testing a function on its own',
        meaning:
          'Calling a function with values where you already know the right answer, to make sure it works before using it in the big program. Professional programmers do this all the time (“unit testing”).',
      },
    ],
    script: [
      'Let’s play Rock, Paper, Scissors – for real, with our hands! Best of five. (Play, and make a big deal of announcing each winner.)',
      'Now, how did we know who won each round? We used rules. Let’s write them down: rock beats scissors, paper beats rock, scissors beat paper. And if we both pick the same thing – a draw.',
      'Today Beep will play against you. But Beep has no hands, so it pulls a slip from a cup without looking. In Python, that is random.choice.',
      'The cleverest part of our program is a REFEREE. The referee is a machine – a function. It gets two things: your choice and Beep’s choice. It looks at the rules and gives back one word: “player”, “computer” or “draw”.',
      'The referee uses a little word: AND. “If you picked rock AND Beep picked scissors, you win.” Both parts must be true.',
      'Before we trust the referee in a real game, we test it on its own with choices we pick ourselves. If it says rock beats paper, we’ve found a bug before anyone played!',
      'Finally, we wrap the game in a loop that goes round and round until you type quit. We keep score with two boxes, one for you and one for Beep.',
      'Remember: one step at a time, press Run often, and treat every red message as a clue. Let’s build it – and then I challenge you to a match!',
    ],
    demonstrate: [
      'Play the real hand game for a few rounds and say each rule out loud.',
      'Draw a 3×3 table on paper: your choice down the side, Beep’s across the top. Fill in “you”, “Beep” or “draw” in each square. Point out there are 9 possibilities: 3 draws, 3 wins, 3 losses.',
      'Pull slips from a cup to show what random.choice does.',
      'On screen, show the referee test lines (step 4) and compare each printed answer with the paper table.',
      'Show what break does: a while True loop that prints “hi” and breaks when you type stop.',
      'Coaching ladder when stuck (don’t type for them): 1) “Read the error out loud – which line?” 2) “What should that line do?” 3) “Let’s check the 3×3 table – what should the referee say?” 4) Act out the referee yourself with the slips and let them spot where the code is different.',
    ],
    questions: [
      {
        level: 'basic',
        q: 'What does random.choice(choices) do?',
        answer: 'It picks one item from the list by chance – that is Beep’s choice.',
      },
      {
        level: 'basic',
        q: 'What are the three things the referee function can give back?',
        answer: '"player", "computer" or "draw".',
      },
      {
        level: 'thinking',
        q: 'Why does the referee check for a draw FIRST?',
        answer:
          'If both choices are the same, nobody wins. Checking it first means the other checks only have to think about different choices, and the else can safely say Beep won.',
      },
      {
        level: 'thinking',
        q: 'Why do we need and in elif player == "rock" and computer == "scissors"?',
        answer: 'Because the player only wins with rock if Beep chose scissors. Both things must be true at the same time.',
      },
      {
        level: 'application',
        q: 'What does winner("scissors", "rock") give back? Why?',
        answer: '"computer" – rock blunts scissors, so Beep wins. None of the “player wins” checks match, so the else runs.',
      },
      {
        level: 'application',
        q: 'What happens if the player types banana?',
        answer: 'banana is not in the choices list, so Beep says “try again” and no round is played.',
      },
      {
        level: 'challenge',
        q: 'How many rounds does it take, at least, for someone to win “best of 5”? And at most?',
        answer: 'At least 3 rounds (3–0). At most 5 rounds if there are no draws (3–2) – but with draws it can take longer, so a while loop is better than a for loop here.',
      },
    ],
    mistakes: [
      {
        mistake: 'Making the score boxes inside the loop, so the score is always 0 or 1.',
        why: 'Every time round the loop, the line player_points = 0 runs again and wipes the score.',
        fix: 'Ask: “When do we write 0–0 on the scoreboard – before the match, or before every round?” Move the lines above the loop.',
      },
      {
        mistake: 'Writing elif player == "rock" and "scissors".',
        why: 'It sounds right in English, but Python needs the full comparison on both sides of and.',
        fix: 'Read it aloud the Python way: “player is rock, and … scissors is what?” Then write computer == "scissors".',
      },
      {
        mistake: 'Getting a rule backwards (e.g. scissors beat rock).',
        why: 'It’s easy to mix up who beats who when writing many similar lines.',
        fix: 'Use the 3×3 paper table and the test lines from step 4 to compare, line by line.',
      },
      {
        mistake: 'The game never stops even after typing quit.',
        why: 'break is missing, or quit is compared with a capital letter before .lower().',
        fix: 'Ask: “What line tells the loop to stop?” Add a print("quitting!") before break to check that the if is reached.',
      },
      {
        mistake: 'Beep picks once before the loop, so it always chooses the same thing.',
        why: 'random.choice runs only once if it is outside the loop.',
        fix: 'Play a few rounds and ask: “Have you noticed Beep always picks the same?” Let them find where the choice is made and move it inside.',
      },
    ],
    offline: [
      'Play a real best-of-5 tournament with the family. One person is the “referee function”: they are only allowed to say “player”, “computer” or “draw”.',
      'Make the 3×3 “who beats who” table on paper and colour the wins green, losses red and draws yellow. Notice the pattern on the diagonal (all draws).',
      'Invent a new version with three new things (e.g. cat, mouse, cheese) and write its rules as if/elif lines on paper before coding them.',
    ],
    exercises: [
      'Build steps 1–4 and check the referee against the paper table with at least 5 test lines.',
      'Add the score and the game loop, play 5 rounds, type banana once and then quit.',
      'Press “Check my project”, then do one challenge (emoji pictures or best of 5).',
    ],
    homework: [
      'Play your game against 3 family members and write down the final scores. Does Beep win more often than people? (Explain that Beep picks completely at random.)',
      'Add the shortcuts r, p and s.',
      'Draw the program as a flowchart: ask → quit? → valid? → Beep picks → referee → score → back to ask.',
    ],
    checklist: [
      'Can explain what random.choice does.',
      'Can explain what the referee function gets in (parameters) and gives back (return).',
      'Can explain why and is needed in the referee’s checks.',
      'Knows where the score boxes must be created and why.',
      'Tested the referee on its own before using it.',
      'Can explain what break does.',
    ],
    ifStuck:
      'Think of a football referee. Two teams play; the referee watches both and blows the whistle: “goal for the home team”, “goal for the away team” or “no goal”. The referee doesn’t play, doesn’t keep the score board – it only DECIDES. Our winner function is the same: it receives two choices, decides, and gives back one word. Act it out: your child is the referee, you and a sibling show hands, and the referee may only say “player”, “computer” or “draw”.',
    extension:
      'Replace the three elif lines in the referee with a dictionary: beats = {"rock": "scissors", "paper": "rock", "scissors": "paper"} and the single check if beats[player] == computer. Then add lizard and spock (a value can be a list of two things it beats).',
  },
};

export default project;
