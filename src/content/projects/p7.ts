import type { Project } from '../types';

const project: Project = {
  id: 'p7',
  number: 7,
  title: 'Number Counter',
  emoji: '🔢',
  whatWeBuild:
    'A counting machine! You tell Beep where to start, where to stop and how big each jump is, and Beep counts up or down for you: 2 4 6 8 10 … or 20 15 10 5 0. It also tells you how many numbers it counted and what they add up to.',
  whatItDoes: [
    'Asks: count up, count down, or quit?',
    'Asks where to start, where to stop and how big each jump is.',
    'Counts up (like 2 4 6 8 10) or down (like 20 15 10 5 0) – always including the stop number if it lands on it.',
    'Says how many numbers it counted and what they add up to.',
    'Refuses a jump of 0, so Beep never gets stuck counting forever.',
    'Keeps going until you type quit.',
  ],
  concepts: ['loops', 'functions', 'parameters', 'return-values', 'lists', 'patterns', 'comparisons', 'debugging'],
  conceptsNeeded: [
    'Skip-counting patterns like 2, 4, 6, 8 (jumps of the same size)',
    'A for loop with range(start, stop, jump) to count up',
    'A while loop to count down',
    'Functions with three inputs (start, end, step) that give back a list of numbers',
    'A show function that prints the numbers in a row',
    'A menu loop with up / down / quit',
    'A safety check so the jump is never 0',
  ],
  plan: [
    'Learn how range counts – and its sneaky “stops one early” rule.',
    'Build a count_up machine that gives back a list of numbers.',
    'Build a show machine that prints the numbers in a row, how many, and their total.',
    'Build a count_down machine with a while loop.',
    'Ask the user for start, stop and jump.',
    'Make a menu: up, down or quit.',
    'Stop impossible jumps, then test everything.',
  ],
  steps: [
    {
      title: 'How range counts',
      explain:
        'range(start, stop, jump) makes counting numbers. But it has a sneaky rule: it stops BEFORE the stop number! range(2, 10, 2) gives 2 4 6 8 – no 10. To include 10, we stop at 10 + 1. This “one too few” bug is so common that programmers call it an off-by-one error.',
      code: `for number in range(2, 10, 2):
    print(number)

print("Now with + 1:")
for number in range(2, 10 + 1, 2):
    print(number)`,
      hint: 'Run it and compare the two lists. Which one includes 10?',
    },
    {
      title: 'The count_up machine',
      explain:
        'Let’s build a machine. It gets three inputs: start, end and step (the jump). It collects every number in a list and gives the list back with return. A machine that gives back a list is useful: we can print it, count it or add it up.',
      code: `def count_up(start, end, step):
    numbers = []
    for number in range(start, end + 1, step):
        numbers.append(number)
    return numbers

print(count_up(2, 10, 2))   # test: [2, 4, 6, 8, 10]`,
      hint: 'If your test shows [2, 4, 6, 8] without 10, check the + 1.',
    },
    {
      title: 'Show the numbers in a row',
      explain:
        'Lists look a bit messy with brackets. Let’s build a show machine. print(number, end=" ") prints a number and then a space instead of jumping to a new line, so the numbers stand in a row. An empty print() finishes the line. Then we say how many numbers (len) and their total (sum).',
      code: `def show(numbers):
    if len(numbers) == 0:
        print("No numbers to count! Check your start and stop. 🤔")
    else:
        for number in numbers:
            print(number, end=" ")
        print()
        print("That's", len(numbers), "numbers. Together they add up to", sum(numbers))

show(count_up(2, 10, 2))`,
      hint: 'You should see 2 4 6 8 10 on one line, and then “That’s 5 numbers. Together they add up to 30”.',
    },
    {
      title: 'The count_down machine',
      explain:
        'Counting down uses a while loop: start at the start number, and while it is still bigger than or equal to the end, put it in the list and take away the jump.',
      code: `def count_down(start, end, step):
    numbers = []
    number = start
    while number >= end:
        numbers.append(number)
        number = number - step
    return numbers

show(count_down(20, 0, 5))   # test: 20 15 10 5 0`,
      hint: 'Use >= (bigger than OR equal), not >, or the last number (0) will be missing.',
    },
    {
      title: 'The menu',
      explain:
        'Now let the user choose. In a while True loop, ask: up, down or quit? For up or down, ask for the start, the stop and the jump, then use the right machine. quit breaks out of the loop. Anything else gets a friendly message.',
      code: `print("🔢 Welcome to Beep's Number Counter!")
while True:
    way = input("Count up, down, or quit? ").lower().strip()
    if way == "quit":
        break
    elif way == "up" or way == "down":
        start = int(input("Start at: "))
        end = int(input("Stop at: "))
        step = int(input("Jump by: "))
        if way == "up":
            show(count_up(start, end, step))
        else:
            show(count_down(start, end, step))
    else:
        print("Please type up, down or quit.")

print("Bye! Beep loves counting with you! 👋")`,
      hint: 'The three number questions are only asked for up or down, so they are inside that elif (pushed in by 8 spaces).',
    },
    {
      title: 'Bug hunt: a jump of 0',
      explain:
        'Try it: count up from 1 to 5 with a jump of 0. Python stops with an error, because range can’t jump by 0. And counting DOWN by 0 is even worse: the number never changes, so the while loop would run forever! Add a safety check: if the jump is smaller than 1, say so and don’t count.',
      code: `        if step < 1:
            print("The jump must be 1 or more, or Beep would count forever! 😵")
        elif way == "up":
            show(count_up(start, end, step))
        else:
            show(count_down(start, end, step))`,
      hint: 'This replaces the if/else from the previous step. Now there are three choices: bad jump, up, or down.',
    },
    {
      title: 'Test the patterns',
      explain:
        'Test like a pattern detective: count up 2 to 10 by 2, down 20 to 0 by 5, up 1 to 10 by 3 (what happens to 10?), and a jump of 0. Then press “Check my project”.',
      hint: 'The check counts up 2→10 by 2, down 20→0 by 5, types sideways, tries a jump of 0, then quits. It also tests your machines with other numbers.',
    },
  ],
  starter: `# 🔢 NUMBER COUNTER
# Follow the steps and press Run after every step!

# Step 2: def count_up(start, end, step):
#     - make an empty list called numbers
#     - for every number in range(start, end + 1, step): append it
#     - return numbers


# Step 3: def show(numbers):
#     - if the list is empty, say so
#     - else print the numbers in a row (print(number, end=" "))
#       and say how many there are (len) and their total (sum)


# Step 4: def count_down(start, end, step):
#     - start at start, and while number >= end:
#       append it and take away step
#     - return numbers


# Step 5-6: The menu - while True:
#     - ask: up, down or quit?
#     - quit: break
#     - up or down: ask start, stop and jump
#         - if the jump is smaller than 1: say it must be 1 or more
#         - elif up: show(count_up(...))   else: show(count_down(...))
#     - anything else: say "Please type up, down or quit."
`,
  solution: `def count_up(start, end, step):
    numbers = []
    for number in range(start, end + 1, step):
        numbers.append(number)
    return numbers

def count_down(start, end, step):
    numbers = []
    number = start
    while number >= end:
        numbers.append(number)
        number = number - step
    return numbers

def show(numbers):
    if len(numbers) == 0:
        print("No numbers to count! Check your start and stop. 🤔")
    else:
        for number in numbers:
            print(number, end=" ")
        print()
        print("That's", len(numbers), "numbers. Together they add up to", sum(numbers))

print("🔢 Welcome to Beep's Number Counter!")
while True:
    way = input("Count up, down, or quit? ").lower().strip()
    if way == "quit":
        break
    elif way == "up" or way == "down":
        start = int(input("Start at: "))
        end = int(input("Stop at: "))
        step = int(input("Jump by: "))
        if step < 1:
            print("The jump must be 1 or more, or Beep would count forever! 😵")
        elif way == "up":
            show(count_up(start, end, step))
        else:
            show(count_down(start, end, step))
    else:
        print("Please type up, down or quit.")

print("Bye! Beep loves counting with you! 👋")
`,
  check: {
    inputs: ['up', '2', '10', '2', 'down', '20', '0', '5', 'sideways', 'up', '1', '5', '0', 'quit'],
    outputIncludes: ['2 4 6 8 10', '20 15 10 5 0'],
    codeIncludes: ['def count_up', 'def count_down', 'return '],
    testCode: `assert count_up(1, 5, 1) == [1, 2, 3, 4, 5], "count_up(1, 5, 1) should give back [1, 2, 3, 4, 5]. Does it include the stop number? (range stops one early!)"
assert count_up(3, 15, 3) == [3, 6, 9, 12, 15], "count_up(3, 15, 3) should give back [3, 6, 9, 12, 15]"
assert count_up(1, 10, 4) == [1, 5, 9], "count_up(1, 10, 4) should give back [1, 5, 9] - 13 would be past the stop"
assert count_down(10, 1, 3) == [10, 7, 4, 1], "count_down(10, 1, 3) should give back [10, 7, 4, 1]"
assert count_down(5, 5, 1) == [5], "count_down(5, 5, 1) should give back [5] - use >= so the stop number counts"
assert count_down(10, 0, 5) == [10, 5, 0], "count_down(10, 0, 5) should give back [10, 5, 0]"
`,
  },
  challenges: [
    'Add a “times table” choice: ask for a number and show its table, like 7 14 21 … 70. (Tip: count_up(7, 70, 7)!)',
    'Also tell the user how many of the numbers are even. (Tip: number % 2 == 0)',
    'Make the counter print the numbers with commas: 2, 4, 6, 8, 10 – without a comma after the last one.',
    'Add a “double” choice that starts at 1 and keeps doubling up to the stop: 1 2 4 8 16 32 …',
    'Let the user type the jump as a negative number for counting down, and make count_up handle both directions.',
  ],
  guide: {
    objective:
      'By the end, your child can build counting functions with three parameters that return lists, explain the “range stops one early” (off-by-one) rule, use both a for loop and a while loop, and protect a program against a loop that would never end.',
    minutes: 60,
    materials: [
      'A number line from 0 to 30 drawn on paper (or a long ruler)',
      'A small toy or coin to “jump” along the number line',
      'Paper and pencil to write patterns',
    ],
    parentNotes: [
      {
        term: 'Pattern / skip counting',
        meaning: 'Counting in equal jumps, like 2, 4, 6, 8 (jumps of 2) or 20, 15, 10 (jumps of 5 backwards).',
      },
      {
        term: 'range(start, stop, step)',
        meaning:
          'A Python tool that produces counting numbers. Important: it stops BEFORE the stop number. range(2, 10, 2) gives 2, 4, 6, 8 (no 10). That’s why we write end + 1.',
      },
      {
        term: 'Off-by-one error',
        meaning:
          'A very common bug where something happens one time too many or one time too few – e.g. the last number is missing. Even professional programmers make it all the time.',
      },
      {
        term: 'for loop / while loop',
        meaning:
          'Two ways of repeating. for goes through a known set of numbers (good with range). while keeps going as long as a condition is true (we use it for counting down).',
      },
      {
        term: 'Function with parameters',
        meaning:
          'count_up(start, end, step) is a machine with three “slots”. count_up(2, 10, 2) fills start = 2, end = 10, step = 2.',
      },
      {
        term: 'return a list',
        meaning: 'The machine collects the numbers in a list and gives the whole list back, e.g. [2, 4, 6, 8, 10].',
      },
      {
        term: 'print(…, end=" ")',
        meaning: 'Normally print jumps to a new line afterwards. end=" " tells it to put a space instead, so numbers appear side by side.',
      },
      {
        term: 'len() and sum()',
        meaning: 'len counts how many items a list has; sum adds them all together.',
      },
      {
        term: 'Infinite loop',
        meaning:
          'A loop that never stops because its condition never becomes false (e.g. counting down by 0). The app stops it after a few seconds and says the program ran too long.',
      },
      {
        term: '>= (bigger than or equal to)',
        meaning: 'True if the left number is bigger OR the same. 5 >= 5 is True, but 5 > 5 is False.',
      },
    ],
    script: [
      'Let’s count together – but in jumps! 2, 4, 6, 8, … What comes next? And 20, 15, 10, … ? These are PATTERNS, and today we will build a machine that makes them.',
      'Here is a number line. I put the toy on 2 and jump by 2 each time, until I reach 10. Count the jumps with me. How many numbers did we land on? (5: 2, 4, 6, 8, 10.)',
      'Python has a counting tool called range. But it has a sneaky rule: it stops BEFORE the stop number. If we ask for 2 to 10, it gives 2, 4, 6, 8 – and forgets 10! Programmers call this an off-by-one bug. We fix it by stopping at 10 plus 1.',
      'We will build counting MACHINES – functions. count_up gets three things: where to start, where to stop and how big each jump is. It gives back a list of all the numbers.',
      'Counting down is a bit different. We use a while loop: “while the number is still not below the stop, write it down and jump back.”',
      'Then a menu lets the user choose: up, down or quit.',
      'Now a mystery: what happens if the jump is 0? Let’s try on the number line: stand on 20 and jump 0… still on 20… still on 20… forever! A computer would do that too. So our program must refuse a jump of 0. Thinking about the strange cases is what great programmers do.',
      'Build it one machine at a time and test each one with numbers you can check on the number line. Then press “Check my project”.',
    ],
    demonstrate: [
      'Jump a toy along a paper number line: 2 → 4 → 6 → 8 → 10. Then backwards from 20 by 5.',
      'On screen, run for n in range(2, 10, 2): print(n) and let your child notice 10 is missing before you explain the + 1.',
      'Show print(count_up(2, 10, 2)) to see the returned list with brackets, then show(…) to see it in a row.',
      'Show print("a", end=" ") followed by print("b") to explain end=" ".',
      'Try a jump of 0 on purpose (before adding the safety check) and read the error, or see the “ran for too long” message for counting down.',
      'Coaching ladder when stuck (don’t type for them): 1) “Read the error – which line?” 2) “Use the number line: where should the toy land next?” 3) “Add a print inside the loop to see each number.” 4) Read the step’s hint together.',
    ],
    questions: [
      {
        level: 'basic',
        q: 'What numbers does range(1, 5) give?',
        answer: '1, 2, 3, 4 – it stops before 5.',
      },
      {
        level: 'basic',
        q: 'What do the three parameters of count_up mean?',
        answer: 'start is where counting begins, end is where it stops, and step is how big each jump is.',
      },
      {
        level: 'thinking',
        q: 'Why do we write range(start, end + 1, step) and not range(start, end, step)?',
        answer: 'Because range stops one before the stop number. Adding 1 makes sure the end number is included when we land on it.',
      },
      {
        level: 'thinking',
        q: 'Why would counting down with a jump of 0 never end?',
        answer: 'The number would never get smaller, so number >= end would stay true forever – an infinite loop.',
      },
      {
        level: 'application',
        q: 'What does count_up(1, 10, 3) give back? And count_up(1, 10, 4)?',
        answer:
          'count_up(1, 10, 3) gives [1, 4, 7, 10] – we land exactly on 10, so it is included. count_up(1, 10, 4) gives [1, 5, 9], because the next jump would be 13, which is past the stop.',
      },
      {
        level: 'application',
        q: 'What does show(count_down(20, 0, 5)) print?',
        answer: '20 15 10 5 0 and then “That’s 5 numbers. Together they add up to 50”.',
      },
      {
        level: 'challenge',
        q: 'How could you use count_up to show the 7 times table?',
        answer: 'count_up(7, 70, 7) gives 7, 14, 21, … 70. Any times table is skip counting from the number, by the number.',
      },
    ],
    mistakes: [
      {
        mistake: 'Forgetting the + 1, so the last number is missing.',
        why: 'range stops before the stop number – an off-by-one error.',
        fix: 'Don’t explain straight away. Ask: “Which number is missing? Is it always the last one?” Then look at range’s rule together.',
      },
      {
        mistake: 'Using > instead of >= in count_down, so the stop number is missing.',
        why: '0 > 0 is False, so 0 is never added.',
        fix: 'Ask: “Is 0 bigger than 0? Is it bigger than OR equal to 0?” Try both in the console.',
      },
      {
        mistake: '“Your program ran for too long” when counting down.',
        why: 'number = number - step is missing or the jump is 0, so the loop never ends.',
        fix: 'Ask: “Inside the loop, what changes each time? If nothing changes, can the loop ever stop?”',
      },
      {
        mistake: 'Putting return numbers inside the for loop.',
        why: 'return stops the machine immediately, so the list only has one number.',
        fix: 'Point at the spaces: “Is return inside the loop or after it? When should the machine hand over the list?”',
      },
      {
        mistake: 'Making numbers = [] outside the function.',
        why: 'The same list is reused and keeps growing every time the machine runs.',
        fix: 'Run count_up twice and print both results; ask why the second one is so long. Each machine run needs its own empty list.',
      },
    ],
    offline: [
      'Number line jumping: draw 0–30 on the floor with chalk or paper. Call out “start 3, stop 15, jump 3” and let your child hop it, saying each number.',
      'Pattern detectives: write the first numbers of a pattern (5, 10, 15, …) and guess the start, the jump and the next three numbers.',
      'Countdown rocket: count down from 20 by 4 and “launch” at the end. What happens if you start at 21?',
    ],
    exercises: [
      'Build count_up and show; test 2→10 by 2, 1→10 by 3 and 5→50 by 5 and check each on the number line.',
      'Build count_down and the menu; try a jump of 0 before adding the safety check and read what happens.',
      'Add the safety check, run the full test and press “Check my project”.',
    ],
    homework: [
      'Use your counter to make the 3, 4 and 9 times tables. Do you notice any patterns in the totals?',
      'Find three different (start, stop, jump) combinations that all give exactly 5 numbers.',
      'Do the “even numbers” challenge.',
    ],
    checklist: [
      'Can explain why range needs end + 1.',
      'Can predict the output of count_up and count_down for given numbers.',
      'Knows the difference between a for loop and a while loop in this project.',
      'Can explain why a jump of 0 is dangerous.',
      'Can explain what the functions return.',
    ],
    ifStuck:
      'Use stairs. Stand at the bottom step and say “start at 2, stop at 10, climb 2 steps at a time”. Walk it, saying each number. Then explain range as a shy helper that always stops one step before the top – so we tell it to go to the top plus one. For counting down, walk back down the stairs while you are not yet below the stop step. And if you “jump 0 steps”, you never move – which is why the program must refuse it.',
    extension:
      'Write one function count(start, end, step) that works both ways: if step is negative, use range(start, end - 1, step). Then build a “pattern guesser” that shows the first 4 numbers of a random pattern and asks the user for the next one.',
  },
};

export default project;
