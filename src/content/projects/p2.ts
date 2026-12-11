import type { Project } from '../types';

const project: Project = {
  id: 'p2',
  number: 2,
  title: 'Calculator',
  emoji: '🧮',
  whatWeBuild:
    'Your very own calculator! You type two numbers and a sign (+ − × ÷), and Beep works out the answer. It keeps going until you say you are finished.',
  whatItDoes: [
    'Asks for a first number, a sign and a second number.',
    'Can add (+), take away (-), times (*) and divide (/).',
    'Shows the whole sum, like 25 + 17 = 42.',
    'Says “Oops!” instead of crashing if you try to divide by zero.',
    'Tells you politely if it doesn’t know a sign.',
    'Asks “Another sum?” and keeps going until you type no.',
  ],
  concepts: ['python-input', 'operators', 'conditions', 'comparisons', 'loops', 'decomposition'],
  conceptsNeeded: [
    'input() and int() to ask for numbers and turn them into real numbers',
    'Maths signs in Python: + - * / (a star means times, a slash means divide)',
    'Boxes (variables) for the first number, the sign and the second number',
    'if / elif / else to choose the right sum for the sign',
    'An if inside an if to stop dividing by zero',
    'A while loop that keeps going while the answer is “yes”',
  ],
  plan: [
    'Say hello.',
    'Ask for the first number, the sign and the second number.',
    'Look at the sign and do the right sum.',
    'Show the whole sum on the screen.',
    'Catch the tricky cases: dividing by zero and unknown signs.',
    'Ask “Another sum?” and repeat while the answer is yes.',
    'Say goodbye.',
  ],
  steps: [
    {
      title: 'Say hello',
      explain:
        'Every good program says hello and tells the user what it does. Print a friendly welcome from Beep’s Calculator.',
      code: `print("🧮 Hi! I'm Beep's Calculator.")
print("Give me two numbers and a sign, and I'll do the maths!")`,
      hint: 'Use straight quotes " " around the words, and round brackets around everything inside print.',
    },
    {
      title: 'Ask for the numbers and the sign',
      explain:
        'We need three things from the user: a first number, a sign and a second number. Numbers need int() so Python can do maths with them. The sign stays as text, because + is not a number!',
      code: `first = int(input("First number: "))
sign = input("Sign (+ - * /): ")
second = int(input("Second number: "))`,
      hint: 'Why no int() around the sign? Try it and read the error. Python can’t turn "+" into a number.',
    },
    {
      title: 'Do an adding sum',
      explain:
        'Let’s start with just ONE sign. If the sign is "+", add the numbers. Two equals signs (==) mean “is it the same as?”. In print, the commas put spaces between the pieces, so the screen shows 25 + 17 = 42.',
      code: `if sign == "+":
    print(first, "+", second, "=", first + second)`,
      hint: 'Run it, type 25, then +, then 17. Do you see 25 + 17 = 42? If nothing appears, check you typed exactly + as the sign.',
    },
    {
      title: 'Add more signs with elif',
      explain:
        'elif means “else if”: if the first check was not true, try the next one. Computers use * for times and / for divide. Dividing gives an answer with a dot, like 9.0 – that is normal in Python.',
      code: `elif sign == "-":
    print(first, "-", second, "=", first - second)
elif sign == "*":
    print(first, "*", second, "=", first * second)
elif sign == "/":
    print(first, "/", second, "=", first / second)`,
      hint: 'Each elif must line up exactly under the if (no spaces in front), and the print under it is pushed in by 4 spaces.',
    },
    {
      title: 'Don’t divide by zero!',
      explain:
        'Try 5 / 0. Python stops with a ZeroDivisionError – nobody can share 5 sweets between 0 friends! Let’s catch it first: inside the "/" part, put another if. If the second number is 0, say oops. Otherwise do the dividing.',
      code: `elif sign == "/":
    if second == 0:
        print("Oops! Nobody can divide by zero. 🙈")
    else:
        print(first, "/", second, "=", first / second)`,
      hint: 'An if inside an if gets pushed in twice: 8 spaces for the print lines.',
    },
    {
      title: 'A sign Beep doesn’t know',
      explain:
        'What if somebody types ? as the sign? None of the checks match, so nothing happens and the user is confused. Add an else at the very end to say Beep doesn’t know that sign.',
      code: `else:
    print("Beep doesn't know the sign", sign, "🤔")`,
      hint: 'The else goes last, lined up with the if and the elifs. It has no condition – it catches everything else.',
    },
    {
      title: 'Again and again',
      explain:
        'A calculator that does one sum is a bit sad. Make a box called again with "yes" inside. Then: while again == "yes", do everything. At the very end of the loop, ask “Another sum?” and put the answer in again. When the user types no, the loop stops and we say goodbye.',
      code: `again = "yes"
while again == "yes":
    first = int(input("First number: "))
    # ... all the other lines, pushed in by 4 spaces ...
    again = input("Another sum? (yes/no) ")

print("Bye! Thanks for calculating with Beep! 👋")`,
      hint: 'Select the lines that should repeat and press Tab to push them all in at once. The goodbye is NOT pushed in.',
    },
    {
      title: 'Test every sign',
      explain:
        'Test like a detective: try +, -, *, /, a divide by zero and a strange sign like ?. Then type no and check you get the goodbye. When everything works, press “Check my project”.',
      hint: 'The automatic check does 25 + 17, 100 - 37, 12 * 11, 81 / 9, 5 / 0 and 3 ? 4, then types no.',
    },
  ],
  starter: `# 🧮 CALCULATOR
# Fill in the code under each comment. Press Run after every step!

# Step 1: Say hello - tell the user this is Beep's Calculator


# Step 2: Make a box called again and put "yes" inside


# Step 3: while again is "yes" (==), do everything below (pushed in by 4 spaces):
#     - ask for the first number (use int and input)
#     - ask for the sign: + - * or /
#     - ask for the second number
#     - if the sign is "+", print the whole sum, like: 25 + 17 = 42
#     - elif ... for "-", "*" and "/"
#     - for "/": if the second number is 0, print a message with the word zero
#     - else: say that Beep doesn't know that sign
#     - ask "Another sum? (yes/no)" and put the answer in again


# Step 4: After the loop (NOT pushed in), say goodbye
`,
  solution: `print("🧮 Hi! I'm Beep's Calculator.")
print("Give me two numbers and a sign, and I'll do the maths!")

again = "yes"
while again == "yes":
    first = int(input("First number: "))
    sign = input("Sign (+ - * /): ")
    second = int(input("Second number: "))

    if sign == "+":
        print(first, "+", second, "=", first + second)
    elif sign == "-":
        print(first, "-", second, "=", first - second)
    elif sign == "*":
        print(first, "*", second, "=", first * second)
    elif sign == "/":
        if second == 0:
            print("Oops! Nobody can divide by zero. 🙈")
        else:
            print(first, "/", second, "=", first / second)
    else:
        print("Beep doesn't know the sign", sign, "🤔")

    again = input("Another sum? (yes/no) ")

print("Bye! Thanks for calculating with Beep! 👋")
`,
  check: {
    inputs: [
      '25', '+', '17', 'yes',
      '100', '-', '37', 'yes',
      '12', '*', '11', 'yes',
      '81', '/', '9', 'yes',
      '5', '/', '0', 'yes',
      '3', '?', '4', 'no',
    ],
    outputIncludes: ['= 42', '= 63', '= 132', '= 9.0', 'zero'],
    codeIncludes: ['while ', 'elif ', 'int('],
  },
  challenges: [
    'Let people type x as well as * for times. (Tip: sign == "*" or sign == "x")',
    'Allow numbers with a dot, like 2.5. (Tip: use float() instead of int().)',
    'Add a new sign: ** for “to the power of”. 2 ** 3 means 2 × 2 × 2 = 8.',
    'Count how many sums were done and say “You did 4 sums today!” at the end.',
    'Make Beep remember the last answer, so the user can type ans instead of a first number.',
  ],
  guide: {
    objective:
      'By the end, your child can build a working calculator that reads numbers and a sign, chooses the right operation with if/elif/else, protects itself against dividing by zero, and repeats with a while loop until the user is finished.',
    minutes: 60,
    materials: [
      'A real calculator (or a phone calculator) to compare answers',
      'Paper and a pencil for the plan',
      '6 sweets, buttons or coins for the “sharing” (dividing) demonstration',
    ],
    parentNotes: [
      {
        term: 'Variable',
        meaning: 'A named box holding a value. Here first, sign, second and again are variables.',
      },
      {
        term: 'input() and int()',
        meaning:
          'input() asks a question and gives back whatever the user typed, always as text. int() turns number-text like "25" into the real number 25 so we can do maths. The sign stays as text because "+" is not a number.',
      },
      {
        term: 'Text (string)',
        meaning: 'Words or symbols in quotes, like "yes" or "+". Python treats "25" (text) and 25 (number) as different things.',
      },
      {
        term: 'Operators + - * /',
        meaning:
          'The maths signs Python understands. * means multiply (×) and / means divide (÷), because keyboards have no × or ÷ keys.',
      },
      {
        term: 'Decimal answers (9.0)',
        meaning:
          'Dividing with / always gives a number with a decimal point, even when it divides exactly. 81 / 9 shows 9.0. This is normal and correct.',
      },
      {
        term: '== (double equals)',
        meaning: 'Asks “are these the same?” and gives True or False. A single = means “put into a box” – a very common mix-up.',
      },
      {
        term: 'if / elif / else',
        meaning:
          'A chain of decisions: Python checks each condition from top to bottom and does only the FIRST one that is true. else catches everything that matched nothing.',
      },
      {
        term: 'Nested if',
        meaning: 'An if inside another if. Here: “if the sign is divide … and if the second number is zero …”.',
      },
      {
        term: 'while loop',
        meaning:
          'Repeats the pushed-in lines as long as a condition is true. while again == "yes" keeps the calculator running until the user types something other than yes.',
      },
      {
        term: 'ZeroDivisionError',
        meaning:
          'The error Python gives when asked to divide by zero, which is impossible in maths. Our program checks for 0 first so it never crashes.',
      },
      {
        term: 'Indentation',
        meaning: 'The spaces at the start of a line (4 per level). They show which lines are inside the loop or inside an if.',
      },
    ],
    script: [
      'Today we are building a calculator – a real one that you made yourself! Programmers love building tools like this.',
      'Let’s be a human calculator first. You tell me a number, a sign and another number, and I’ll tell you the answer. (Do two or three, then pretend to be confused by a sign like “banana”.)',
      'What did I need to know every time? A first number, a sign, and a second number. Those are the three boxes our program needs. Then I looked at the sign to decide what to do. Deciding means if, elif and else.',
      'Here is a funny thing: computers don’t have a × key or a ÷ key. So Python uses a star * for times and a slash / for divide. And when Python divides, it shows a dot, like 9.0. That is fine!',
      'Now a puzzle. Share these 6 sweets between 2 friends. Easy – 3 each. Now share 6 sweets between 0 friends. … You can’t! Computers can’t either. If we ask Python to divide by zero, it stops with an error. So our calculator will check for zero first and say “Oops!”.',
      'Finally, a calculator should not switch off after one sum. We will use a while loop: keep going while the answer to “Another sum?” is yes.',
      'We build it step by step and press Run after every step. When something goes wrong, read the red message out loud – it tells you the line number and what Python didn’t understand.',
      'When it all works, test every sign like a detective, then press “Check my project”. After that, challenge me with sums and we’ll check them on a real calculator!',
    ],
    demonstrate: [
      'Act out “human calculator” for a minute, including getting confused by an unknown sign – this introduces the else part.',
      'Show the sweets: share 6 between 2, then try to share 6 between 0. Then type print(6 / 0) on screen, run it and read ZeroDivisionError together.',
      'Show the difference between = and ==: sign = "+" PUTS a plus in the box; sign == "+" ASKS whether the box holds a plus.',
      'Show how print with commas adds spaces automatically: print(25, "+", 17, "=", 42) shows 25 + 17 = 42.',
      'Show how to push several lines in at once (select them, press Tab) when building the while loop.',
      'Coaching ladder when stuck (one rung at a time, don’t type for them): 1) “Read the error – which line?” 2) “What should this line do in your own words?” 3) “Let’s read the step’s hint.” 4) Write a tiny different example on paper, such as if food == "pizza": print("Yum"), and let them spot the pattern.',
    ],
    questions: [
      {
        level: 'basic',
        q: 'Which sign does Python use for times, and which for divide?',
        answer: '* (a star) means times, and / (a slash) means divide.',
      },
      {
        level: 'basic',
        q: 'Why don’t we put int() around the sign?',
        answer: 'Because the sign is a symbol like +, not a number. int() can only turn number-text into numbers.',
      },
      {
        level: 'thinking',
        q: 'What is the difference between sign = "+" and sign == "+"?',
        answer: 'One = puts a plus into the box called sign. Two == ask the question “is the sign a plus?” and give True or False.',
      },
      {
        level: 'thinking',
        q: 'Why do we check if second == 0 BEFORE dividing?',
        answer: 'Dividing by zero is impossible, and Python would stop with an error. Checking first lets us show a friendly message instead.',
      },
      {
        level: 'application',
        q: 'What does the calculator show for 81 / 9? Why is there a .0?',
        answer: '81 / 9 = 9.0. Dividing with / always gives a decimal number in Python, even when it divides exactly.',
      },
      {
        level: 'application',
        q: 'What happens if the user types ? as the sign?',
        answer: 'None of the if/elif checks match, so the else runs: “Beep doesn’t know the sign ?”.',
      },
      {
        level: 'challenge',
        q: 'What happens if the user types the word seven instead of 7? How could we protect against that?',
        answer:
          'int("seven") fails with a ValueError and the program stops. Advanced programmers check the text first (e.g. with .isdigit()) or use try/except – a great idea to explore later.',
      },
    ],
    mistakes: [
      {
        mistake: 'Writing if sign = "+" with one equals sign.',
        why: 'In maths one = means “equals”, but in Python it means “put into a box”.',
        fix: 'Read the SyntaxError together, then ask: “Are we putting something in a box, or asking a question?” Questions need ==.',
      },
      {
        mistake: 'Typing x for times and wondering why nothing happens.',
        why: 'The program only knows "*", so x falls through to the else.',
        fix: 'Celebrate: “Your else caught it!” Then offer the challenge of accepting x too.',
      },
      {
        mistake: 'The question “Another sum?” is outside the loop, so the calculator never stops (or never repeats).',
        why: 'The 4 spaces decide whether a line is inside the loop.',
        fix: 'Ask: “When should Beep ask this – once at the end of the program, or after every sum?” Then check the spaces together.',
      },
      {
        mistake: 'elif lines pushed in by accident, causing an IndentationError or SyntaxError.',
        why: 'if, elif and else must line up exactly with each other.',
        fix: 'Put a ruler (or finger) down the screen: the if, every elif and the else must start in the same column.',
      },
      {
        mistake: 'Forgetting int(), so 25 + 17 shows 2517.',
        why: 'Adding two pieces of text glues them together instead of doing maths.',
        fix: 'This is a brilliant bug to discuss! Ask: “What does "cat" + "dog" give?” (catdog). “So what does "25" + "17" give?” Then add int().',
      },
    ],
    offline: [
      'Human calculator: one person is the calculator and may only answer if the input is two numbers and a known sign; for anything else they must say “I don’t know that sign”. Swap roles.',
      'Sharing sweets: practise dividing real objects among friends, then try to share among zero friends and talk about why it is impossible.',
      'Draw the decision chain as a staircase: top step “is it +?”, next step “is it -?” and so on, with the bottom step labelled “else – I don’t know it”.',
    ],
    exercises: [
      'Build steps 1–4 and test +, -, * and / with numbers you check on a real calculator.',
      'Add the divide-by-zero protection and the unknown-sign message, and test both on purpose.',
      'Wrap everything in the while loop, do three sums in a row, then type no and press “Check my project”.',
    ],
    homework: [
      'Use your calculator to work out three real things: e.g. how many days are in 7 weeks, how many legs 9 spiders have, how to share 24 sweets among 4 people.',
      'Do one of the challenges (accept x for times, or allow decimal numbers) and show the family.',
      'Explain to a family member why a calculator must never divide by zero.',
    ],
    checklist: [
      'Can explain why numbers need int() but the sign does not.',
      'Knows that * means times and / means divide in Python.',
      'Uses == for questions and = for boxes correctly.',
      'Can explain what happens for an unknown sign (the else).',
      'Can point to the lines that repeat in the while loop.',
      'Tested every sign including dividing by zero.',
    ],
    ifStuck:
      'Use a vending machine as the example. You put in money (a number), press a button (the sign) and the machine decides what to give you: button A gives crisps, button B gives juice, any other button flashes “unknown”. That is exactly if / elif / else. And the machine stays switched on for the next customer – that is the while loop. Draw the vending machine with buttons +, -, *, / and act it out with your child as the machine.',
    extension:
      'Add more operations: ** (power), // (whole-number divide) and % (the remainder). Ask your child to predict 17 // 5 and 17 % 5 before running them, then build a “sharing sweets” mode: “17 sweets shared by 5 friends: 3 each, 2 left over”.',
  },
};

export default project;
