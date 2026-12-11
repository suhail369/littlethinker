import type { Project } from '../types';

const project: Project = {
  id: 'p5',
  number: 5,
  title: 'Student Marks Calculator',
  emoji: '📚',
  whatWeBuild:
    'A program that a teacher could use! You type a student’s marks for four subjects, and Beep makes a report card: every grade, the total, the average, the highest and lowest mark, and the best subject.',
  whatItDoes: [
    'Asks for the student’s name.',
    'Asks for a mark (0 to 100) for Maths, English, Science and Art.',
    'Refuses impossible marks like 150 and asks again.',
    'Gives every mark a grade: A, B, C, D or E.',
    'Works out the total, the average, the highest and the lowest mark.',
    'Finds the best subject and prints a neat report card.',
  ],
  concepts: ['lists', 'indexes', 'loops', 'functions', 'return-values', 'conditions', 'boolean-logic', 'operators', 'combining'],
  conceptsNeeded: [
    'A list of subjects and a list of marks',
    'A for loop to ask for every subject without writing the question four times',
    '.append() to add each mark to the marks list',
    'A while loop with or to refuse marks below 0 or above 100',
    'A grade machine (function) that turns a mark into a letter',
    'sum(), len(), max() and min() – Python’s ready-made list helpers',
    'Positions (indexes) to match each mark with its subject',
  ],
  plan: [
    'Write the subjects in a list and make an empty list for the marks.',
    'Build a grade machine: mark in, letter out.',
    'Ask for the student’s name.',
    'Ask for a mark for every subject and add it to the marks list.',
    'Refuse marks that are impossible.',
    'Do the maths: total, average, highest, lowest.',
    'Find the best subject.',
    'Print the report card.',
  ],
  steps: [
    {
      title: 'Two lists',
      explain:
        'We need to remember four subjects. Instead of four boxes, we use ONE list. We also make an empty list called marks – it is like an empty egg box that we will fill one mark at a time.',
      code: `subjects = ["Maths", "English", "Science", "Art"]
marks = []
print("📚 Welcome to Beep's Marks Calculator!")`,
      hint: 'A list uses square brackets [ ], and commas between the items. [] with nothing inside is an empty list.',
    },
    {
      title: 'The grade machine',
      explain:
        'Build a function called grade. A mark goes in, a letter comes out: 90 or more is A, 80 or more is B, 70 or more is C, 60 or more is D, anything lower is E. Python checks from the top, so the biggest number must be checked first.',
      code: `def grade(mark):
    if mark >= 90:
        return "A"
    elif mark >= 80:
        return "B"
    elif mark >= 70:
        return "C"
    elif mark >= 60:
        return "D"
    else:
        return "E"

print(grade(95), grade(80), grade(42))   # test: should show A B E`,
      hint: 'If grade(95) gives B, your checks are in the wrong order! Put >= 90 first. Delete the test line when it works.',
    },
    {
      title: 'Ask for every mark with a for loop',
      explain:
        'Ask for the student’s name. Then, for each subject in the list, ask for its mark and append it to the marks list. The loop asks four questions, but we only write the question once!',
      code: `name = input("What is the student's name? ")

for subject in subjects:
    mark = int(input("Mark for " + subject + " (0-100): "))
    marks.append(mark)

print(marks)`,
      hint: 'After the loop, print(marks) should show all four marks in order, like [85, 92, 78, 65].',
    },
    {
      title: 'No impossible marks!',
      explain:
        'What if someone types 150 by mistake? Marks only go from 0 to 100. Inside the for loop, add a while loop: while the mark is smaller than 0 OR bigger than 100, say oops and ask again. or means “at least one of these is true”.',
      code: `    while mark < 0 or mark > 100:
        print("Oops! A mark must be from 0 to 100. Try again.")
        mark = int(input("Mark for " + subject + " (0-100): "))`,
      hint: 'This while goes between the input line and the append line, pushed in by 4 spaces (its own lines by 8). Then only good marks reach the list.',
    },
    {
      title: 'Do the maths',
      explain:
        'Python has helpers for lists: sum() adds them all up, len() counts how many there are, max() finds the biggest and min() the smallest. The average is the total shared equally: total divided by how many marks.',
      code: `total = sum(marks)
average = total / len(marks)
print("Total:", total)
print("Average:", average)
print("Highest mark:", max(marks))
print("Lowest mark:", min(marks))`,
      hint: 'If the marks are 85, 92, 78 and 65, the total is 320 and the average is 320 / 4 = 80.0.',
    },
    {
      title: 'Find the best subject',
      explain:
        'The two lists line up like a table: position 0 in subjects (Maths) goes with position 0 in marks. marks.index(max(marks)) tells us the POSITION of the highest mark. We then look in subjects at that same position.',
      code: `best = subjects[marks.index(max(marks))]
print("Best subject:", best)`,
      hint: 'Read it from the inside out: max(marks) is 92. marks.index(92) is 1. subjects[1] is "English". Remember – Python counts from 0!',
    },
    {
      title: 'The report card',
      explain:
        'Now make it look like a real report card: one line for each subject with its mark and grade, then the total, average, highest, lowest, best subject and overall grade. We loop over the positions 0, 1, 2, 3 with range(len(subjects)), so we can use the same position in both lists.',
      code: `print("📝 REPORT CARD FOR", name.upper())
for number in range(len(subjects)):
    print(subjects[number] + ":", marks[number], "- grade", grade(marks[number]))
print("Overall grade:", grade(average))`,
      hint: 'name.upper() shows the name in CAPITAL letters, just for fun. Press “Check my project” when your report card is finished.',
    },
  ],
  starter: `# 📚 STUDENT MARKS CALCULATOR
# Follow the steps and press Run after every step!

subjects = ["Maths", "English", "Science", "Art"]
marks = []

# Step 2: The grade machine
#   def grade(mark): give back "A" (90+), "B" (80+), "C" (70+), "D" (60+) or "E"


# Step 3: Ask for the student's name


# Step 3-4: for each subject in subjects:
#     - ask for its mark (int + input)
#     - while the mark is below 0 or above 100: say oops and ask again
#     - append the mark to the marks list


# Step 5: Work out total (sum) and average (total / len)


# Step 6: Find the best subject with marks.index(max(marks))


# Step 7: Print the report card. Use exactly these labels:
#   Total: ...   Average: ...   Highest mark: ...   Lowest mark: ...
#   Best subject: ...   Overall grade: ...
`,
  solution: `subjects = ["Maths", "English", "Science", "Art"]
marks = []

def grade(mark):
    if mark >= 90:
        return "A"
    elif mark >= 80:
        return "B"
    elif mark >= 70:
        return "C"
    elif mark >= 60:
        return "D"
    else:
        return "E"

print("📚 Welcome to Beep's Marks Calculator!")
name = input("What is the student's name? ")

for subject in subjects:
    mark = int(input("Mark for " + subject + " (0-100): "))
    while mark < 0 or mark > 100:
        print("Oops! A mark must be from 0 to 100. Try again.")
        mark = int(input("Mark for " + subject + " (0-100): "))
    marks.append(mark)

total = sum(marks)
average = total / len(marks)
best = subjects[marks.index(max(marks))]

print()
print("📝 REPORT CARD FOR", name.upper())
for number in range(len(subjects)):
    print(subjects[number] + ":", marks[number], "- grade", grade(marks[number]))
print("Total:", total)
print("Average:", average)
print("Highest mark:", max(marks))
print("Lowest mark:", min(marks))
print("Best subject:", best)
print("Overall grade:", grade(average))
if average >= 80:
    print("🌟 Brilliant work,", name + "!")
else:
    print("💪 Keep going,", name + "! Every mark can grow.")
`,
  check: {
    inputs: ['Sam', '85', '92', '150', '78', '65'],
    outputIncludes: ['Total: 320', 'Average: 80.0', 'Best subject: English', 'Overall grade: B'],
    codeIncludes: ['def grade', 'for ', '.append('],
    testCode: `assert marks == [85, 92, 78, 65], "The check typed 85, 92, 150, 78, 65. 150 is impossible, so it must be refused and asked again. marks should be [85, 92, 78, 65]."
assert grade(95) == "A", "grade(95) should be A"
assert grade(90) == "A", "grade(90) should be A (90 or more)"
assert grade(89) == "B", "grade(89) should be B"
assert grade(80) == "B", "grade(80) should be B (80 or more)"
assert grade(75) == "C", "grade(75) should be C"
assert grade(60) == "D", "grade(60) should be D (60 or more)"
assert grade(59) == "E", "grade(59) should be E"
assert grade(0) == "E", "grade(0) should be E"
`,
  },
  challenges: [
    'Add a fifth subject (like Music). Does everything still work without changing anything else? Why?',
    'Round the average to 1 decimal place with round(average, 1).',
    'Find the WORST subject too, so the student knows what to practise.',
    'Show a star bar for every subject: one ⭐ for every 10 marks (Tip: "⭐" * (mark // 10)).',
    'Let the teacher type marks for several students, one after another, and say which student had the best average.',
  ],
  guide: {
    objective:
      'By the end, your child can store data in lists, fill a list with a for loop, check input with a while loop, turn numbers into grades with a function, and use sum, len, max, min and list positions to build a report card.',
    minutes: 75,
    materials: [
      'An old school report or a made-up one on paper',
      'An egg box (or a muffin tray) and some small paper slips',
      'A calculator to check the total and the average',
    ],
    parentNotes: [
      {
        term: 'List',
        meaning:
          'Many values stored in order under one name, in square brackets: subjects = ["Maths", "English", "Science", "Art"]. marks = [] is an empty list waiting to be filled.',
      },
      {
        term: '.append()',
        meaning: 'Adds one item to the END of a list. marks.append(85) puts 85 into the next empty “egg cup”.',
      },
      {
        term: 'for loop',
        meaning:
          '“For each item in this list, do these lines.” for subject in subjects: runs the indented lines four times, with subject being "Maths", then "English", and so on.',
      },
      {
        term: 'while loop (for checking input)',
        meaning:
          'Repeats while something is true. while mark < 0 or mark > 100: keeps asking until the mark is possible. This is called input validation.',
      },
      {
        term: 'or',
        meaning: 'Joins two conditions; the whole is true if AT LEAST ONE part is true. A mark is wrong if it is below 0 OR above 100.',
      },
      {
        term: 'Function / return',
        meaning: 'grade(mark) is a machine: a mark goes in, the function returns (gives back) a letter.',
      },
      {
        term: 'sum(), len(), max(), min()',
        meaning: 'Built-in Python helpers: add up a list, count its items, find the biggest, find the smallest.',
      },
      {
        term: 'Average',
        meaning: 'The total shared out equally: total divided by how many numbers. 320 marks over 4 subjects is 80 per subject. Python shows it as 80.0 because dividing gives a decimal.',
      },
      {
        term: 'Index (position)',
        meaning:
          'The position of an item in a list. Python counts from 0, so subjects[0] is "Maths" and subjects[1] is "English". marks.index(92) answers “at which position is 92?”.',
      },
      {
        term: 'range(len(subjects))',
        meaning: 'Makes the positions 0, 1, 2, 3 – one for each subject – so we can look at the same position in both lists.',
      },
    ],
    script: [
      'Today you are going to build something teachers really use: a marks calculator that makes a report card!',
      'Let’s look at this report card together. What information does it have? Subjects, marks, grades, maybe an average. Our program will make all of that.',
      'We have four subjects. Instead of making four separate boxes, we make one LIST – like this egg box. Each cup holds one thing, and the cups are in order. The marks list starts empty, and we fill one cup at a time with append.',
      'To ask for four marks, we don’t write four questions. We write ONE question inside a for loop: “for each subject in the list, ask for its mark”. The computer does the repeating for us.',
      'Teachers sometimes make typing mistakes. What if someone types 150? Marks only go up to 100. So we add a guard – a while loop that keeps asking until the mark makes sense.',
      'Then we need letters: A, B, C, D, E. We build a grade machine. A mark goes in, a letter comes out. The order of our checks is important – I’ll ask you why!',
      'Python has helpers for lists: sum adds them, len counts them, max finds the biggest, min finds the smallest. With those, the total and average are just one line each.',
      'The cleverest bit is finding the best subject. The subject list and the marks list line up like two rows of a table. If the best mark is in position 1, the best subject is ALSO in position 1. And remember, Python starts counting at 0!',
      'Build it step by step, run after every step, and check the maths with a real calculator. Then press “Check my project”.',
    ],
    demonstrate: [
      'Use an egg box: write “Maths”, “English”, “Science”, “Art” on slips in the lid, and put mark slips into the cups one by one. Say “append” each time you add one at the end.',
      'Point at the cups and number them 0, 1, 2, 3 out loud. Ask: “Which cup is English in?” (1).',
      'On screen, run print(sum([85, 92, 78, 65]), len([85, 92, 78, 65]), max([85, 92, 78, 65])) so your child sees the helpers working.',
      'Run the grade machine with the checks in the WRONG order (>= 60 first) and show that 95 becomes D. Ask why.',
      'Type 150 as a mark and show how the while loop refuses it.',
      'Coaching ladder when stuck (don’t type for them): 1) “Read the error – which line?” 2) “Add print(marks) to see what is in the list right now.” 3) “Let’s read the step’s hint.” 4) Use the egg box to act out what the code should do.',
    ],
    questions: [
      {
        level: 'basic',
        q: 'What does marks.append(85) do?',
        answer: 'It adds 85 to the end of the marks list.',
      },
      {
        level: 'basic',
        q: 'What do sum, len, max and min do?',
        answer: 'sum adds up all numbers in a list, len counts the items, max finds the biggest and min finds the smallest.',
      },
      {
        level: 'thinking',
        q: 'Why must the grade machine check >= 90 BEFORE >= 80?',
        answer:
          'Python stops at the first check that is true. 95 is also >= 80, so if >= 80 came first, 95 would wrongly get a B.',
      },
      {
        level: 'thinking',
        q: 'Why do we use or (not and) in while mark < 0 or mark > 100?',
        answer: 'A mark is wrong if it is too small OR too big. It can never be both at once, so and would never be true.',
      },
      {
        level: 'application',
        q: 'The marks are 70, 80, 90, 100. What are the total, the average and the best subject?',
        answer: 'Total 340, average 85.0, and the best subject is Art (100, at position 3).',
      },
      {
        level: 'application',
        q: 'What is subjects[2]?',
        answer: '"Science" – counting from 0: Maths is 0, English is 1, Science is 2.',
      },
      {
        level: 'challenge',
        q: 'If you add "Music" to the subjects list, what else needs to change in the program?',
        answer:
          'Nothing! The for loop, len(), sum() and range(len(subjects)) all adapt to the length of the list automatically. That is the power of lists and loops.',
      },
    ],
    mistakes: [
      {
        mistake: 'The grade checks are in the wrong order, so top marks get low grades.',
        why: 'Python takes the first true check and ignores the rest.',
        fix: 'Test grade(95) together. Ask: “Which check is true first?” Let them reorder from biggest to smallest.',
      },
      {
        mistake: 'Writing marks = [] inside the for loop.',
        why: 'The list is emptied every time round, so only the last mark survives.',
        fix: 'Add print(marks) inside the loop to watch it. Ask: “Why does the list keep going back to empty?”',
      },
      {
        mistake: 'Using and instead of or in the mark check, so 150 is accepted.',
        why: 'In everyday speech we say “below 0 and above 100” to describe both kinds of wrong marks.',
        fix: 'Ask: “Can a number be smaller than 0 AND bigger than 100 at the same time?” Then try or.',
      },
      {
        mistake: 'IndexError: list index out of range.',
        why: 'Asking for a position that doesn’t exist, e.g. subjects[4] when the last position is 3.',
        fix: 'Count the egg cups together from 0. The last position is always len(list) - 1.',
      },
      {
        mistake: 'Calculating the average as total / 4 and forgetting to change it after adding a subject.',
        why: 'Typing the number by hand is quicker the first time.',
        fix: 'Praise the working program, then ask: “What happens if we add Music?” Lead them to len(marks).',
      },
    ],
    offline: [
      'Egg-box lists: label the cups 0–5 and play “fetch position 3!”, “append a slip!”, “which position is the biggest number?”.',
      'Human grade machine: one person calls out marks, the other answers with the letter as fast as possible using the A–E rules.',
      'Real-life averages: measure everyone’s height or count steps for 4 days, then work out total and average on paper.',
    ],
    exercises: [
      'Build the lists and the grade machine, then test grade() with 95, 90, 85, 60 and 12.',
      'Add the for loop and the while guard; type 150 on purpose and check that it is refused.',
      'Finish the report card and compare the total and average with a real calculator, then press “Check my project”.',
    ],
    homework: [
      'Make a report card for a pretend student (or a pet!) with your program and read it out to the family.',
      'Add a fifth subject and check that nothing else needs to change.',
      'Do the “worst subject” challenge.',
    ],
    checklist: [
      'Can create a list and add to it with append.',
      'Can explain what the for loop does with each subject.',
      'Can explain why the grade checks go from biggest to smallest.',
      'Can work out a total and average by hand and match the program.',
      'Understands that list positions start at 0.',
      'Can explain how the best subject is found using positions.',
    ],
    ifStuck:
      'Think about a train with numbered carriages: carriage 0 carries Maths, carriage 1 carries English, and so on. A second train runs right next to it carrying the marks, in the same order. If you want to know which subject got the highest mark, you find the carriage with the biggest number on the marks train, read its carriage number, and look at the same carriage on the subjects train. Draw the two trains on paper and let your child “walk” along them with a finger.',
    extension:
      'Let the teacher enter several students in a loop and keep every average in a dictionary ({"Sam": 80.0, "Ali": 91.5}). At the end, show the class average and the top student – a sneak peek at the Quiz Scoreboard project.',
  },
};

export default project;
