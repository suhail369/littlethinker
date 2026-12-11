import type { Project } from '../types';

const project: Project = {
  id: 'p6',
  number: 6,
  title: 'Shopping List',
  emoji: '🛒',
  whatWeBuild:
    'A shopping list helper with a menu. You can add things, remove things and show the whole list with numbers – just like a real list app on a phone.',
  whatItDoes: [
    'Shows a little menu: add, remove, show or quit.',
    'Adds new things to the end of the list.',
    'Removes things – and tells you kindly if something isn’t on the list.',
    'Shows the list with numbers: 1. apples, 2. bread …',
    'Says “Your list is empty” when there is nothing on it.',
    'Shows the final list when you quit.',
  ],
  concepts: ['lists', 'loops', 'functions', 'conditions', 'strings', 'decomposition', 'combining'],
  conceptsNeeded: [
    'A list that starts empty and changes while the program runs',
    '.append() to add and .remove() to take away',
    'in – to check whether something is on the list',
    'A menu inside a while True loop, with break for quit',
    'if / elif / else to do the right job for each menu choice',
    'A show_list function, because we show the list in more than one place',
    'A counter to number the items 1, 2, 3 …',
  ],
  plan: [
    'Make an empty shopping list.',
    'Build a menu that keeps asking “What next?” until quit.',
    'Add things to the list.',
    'Show the list with numbers (and a message if it is empty).',
    'Remove things – but only if they are on the list.',
    'Catch menu choices Beep doesn’t know.',
    'Show the final list and say goodbye.',
  ],
  steps: [
    {
      title: 'An empty list and a welcome',
      explain:
        'Our shopping list starts empty – a blank piece of paper. In Python that is []. Then say welcome.',
      code: `shopping = []
print("🛒 Welcome to Beep's Shopping List!")`,
      hint: 'Square brackets with nothing inside make an empty list.',
    },
    {
      title: 'The menu loop',
      explain:
        'A menu asks “What next?” again and again. while True repeats forever, and break jumps out when the user types quit. For now, every other choice just gets a “don’t know” message – we fill in the real jobs in the next steps.',
      code: `while True:
    choice = input("What next? (add / remove / show / quit) ").lower().strip()
    if choice == "quit":
        break
    else:
        print("Beep doesn't know that. Try add, remove, show or quit.")

print("Happy shopping! 👋")`,
      hint: 'Run it and type a few words, then quit. The goodbye only appears after the loop ends.',
    },
    {
      title: 'Add things',
      explain:
        'If the choice is add, ask WHAT to add and put it at the end of the list with .append(). Then tell the user it worked. Add this as an elif above the else.',
      code: `    elif choice == "add":
        item = input("What do you want to add? ").lower().strip()
        shopping.append(item)
        print("✅ Added", item)`,
      hint: 'Remember: if first, then any number of elif, and else at the very end. They all line up under each other.',
    },
    {
      title: 'Show the list – as a machine',
      explain:
        'We want to show the list when the user types show AND at the very end. Doing the same job in two places? Build a machine! show_list() numbers every item with a counter that starts at 1. str(number) turns the number into text, so we can glue it to ". " and the item.',
      code: `def show_list():
    print("🛒 Your shopping list:")
    number = 1
    for item in shopping:
        print(str(number) + ". " + item)
        number = number + 1`,
      hint: 'Put the machine near the top, under shopping = []. Then add elif choice == "show": with show_list() inside the loop.',
    },
    {
      title: 'An empty list',
      explain:
        'Type show before adding anything. The program prints a title and… nothing. Let’s be kinder: if the list has 0 items (len(shopping) == 0), say it is empty. Otherwise, show the items.',
      code: `def show_list():
    if len(shopping) == 0:
        print("🛒 Your list is empty.")
    else:
        print("🛒 Your shopping list:")
        number = 1
        for item in shopping:
            print(str(number) + ". " + item)
            number = number + 1`,
      hint: 'len(shopping) counts how many items are in the list.',
    },
    {
      title: 'Remove things',
      explain:
        'If the choice is remove, ask what to remove. But careful: .remove() crashes if the thing is not on the list! So first check with in. If it is in the list, remove it. Else, say it isn’t there.',
      code: `    elif choice == "remove":
        item = input("What do you want to remove? ").lower().strip()
        if item in shopping:
            shopping.remove(item)
            print("🗑️ Removed", item)
        else:
            print("Hmm,", item, "is not on the list.")`,
      hint: 'Try removing pizza when there is no pizza on the list. You should see a kind message, not a red error.',
    },
    {
      title: 'The final list and a test',
      explain:
        'After the loop, show the final list with show_list(), then say goodbye. Test it all: show an empty list, add three things, remove one, try to remove something that isn’t there, show the list, and quit. Then press “Check my project”.',
      code: `print("Here is your final list:")
show_list()
print("Happy shopping! 👋")`,
      hint: 'The check shows the empty list, adds apples, milk and bread, removes milk, tries to remove pizza, types dance, shows the list and quits. The list must end as apples, bread.',
    },
  ],
  starter: `# 🛒 SHOPPING LIST
# Follow the steps and press Run after every step!

shopping = []

# Step 4-5: The show_list machine
#   def show_list():
#       - if the list is empty (len is 0): say "Your list is empty."
#       - else: show every item with a number, like  1. apples


# Step 1: Say welcome


# Step 2: while True:
#     - ask: What next? (add / remove / show / quit)
#     - if "add": ask what to add, append it, say it was added
#     - elif "remove": if the item is in the list, remove it,
#                      else say it "is not on the list"
#     - elif "show": use show_list()
#     - elif "quit": break
#     - else: say Beep doesn't know that choice


# Step 7: After the loop: show the final list and say goodbye
`,
  solution: `shopping = []

def show_list():
    if len(shopping) == 0:
        print("🛒 Your list is empty.")
    else:
        print("🛒 Your shopping list:")
        number = 1
        for item in shopping:
            print(str(number) + ". " + item)
            number = number + 1

print("🛒 Welcome to Beep's Shopping List!")

while True:
    choice = input("What next? (add / remove / show / quit) ").lower().strip()
    if choice == "add":
        item = input("What do you want to add? ").lower().strip()
        shopping.append(item)
        print("✅ Added", item)
    elif choice == "remove":
        item = input("What do you want to remove? ").lower().strip()
        if item in shopping:
            shopping.remove(item)
            print("🗑️ Removed", item)
        else:
            print("Hmm,", item, "is not on the list.")
    elif choice == "show":
        show_list()
    elif choice == "quit":
        break
    else:
        print("Beep doesn't know that. Try add, remove, show or quit.")

print("Here is your final list:")
show_list()
print("Happy shopping! 👋")
`,
  check: {
    inputs: ['show', 'add', 'apples', 'add', 'milk', 'add', 'bread', 'show', 'remove', 'milk', 'remove', 'pizza', 'dance', 'show', 'quit'],
    outputIncludes: ['empty', '1. apples', '2. milk', '2. bread', 'not on the list'],
    codeIncludes: ['def ', '.append(', '.remove(', 'while '],
    testCode: `assert shopping == ["apples", "bread"], "The check added apples, milk and bread, then removed milk. The list should end as ['apples', 'bread'] but it is " + str(shopping)
`,
  },
  challenges: [
    'No doubles: if something is already on the list, say “apples is already on the list!” instead of adding it again.',
    'Add a “clear” choice that empties the whole list (Tip: shopping.clear()). Ask “Are you sure?” first!',
    'Let the user remove by number too: typing 2 removes the second item. (Remember, positions start at 0!)',
    'Show the list in ABC order with sorted(shopping).',
    'Add a “count” choice that says how many things are on the list.',
  ],
  guide: {
    objective:
      'By the end, your child can build a menu-driven program that changes a list while it runs (add, remove, show), protects itself with an in check, and uses a function to avoid repeating the same code.',
    minutes: 60,
    materials: [
      'A real shopping list on paper (or sticky notes)',
      'A pencil and a rubber (eraser)',
      'A few real items from the kitchen (an apple, a carton of milk, bread) for acting it out',
    ],
    parentNotes: [
      {
        term: 'List',
        meaning: 'An ordered collection of values under one name. shopping = [] starts with an empty list.',
      },
      {
        term: '.append(item) / .remove(item)',
        meaning:
          'append adds an item to the end of the list. remove deletes the first matching item – but stops the program with an error (ValueError) if the item is not there.',
      },
      {
        term: 'in',
        meaning: 'Asks “is this inside the list?” and gives True or False. We use it to check before removing.',
      },
      {
        term: 'Menu loop (while True / break)',
        meaning:
          'A loop that repeats forever, asking the user what to do next, until break is reached (when they type quit). Most apps work like this behind the scenes.',
      },
      {
        term: 'if / elif / else',
        meaning: 'A chain of choices: each menu word has its own elif. else catches words the program doesn’t know.',
      },
      {
        term: 'Function (def show_list)',
        meaning:
          'A named block of code we can run whenever we need it by writing show_list(). We use it twice: for the show command and at the end.',
      },
      {
        term: 'len()',
        meaning: 'Counts the items in a list. len(shopping) == 0 means the list is empty.',
      },
      {
        term: 'str() and joining text',
        meaning:
          'str(1) turns the number 1 into the text "1". Text can be glued together with +, so str(1) + ". " + "apples" becomes "1. apples".',
      },
      {
        term: '.lower().strip()',
        meaning: 'Make text all small letters and remove extra spaces, so “Milk ” and “milk” count as the same thing.',
      },
      {
        term: 'Crash / error',
        meaning: 'When Python meets something it cannot do, it stops and shows a red message. Good programs check first (like our in check) so they don’t crash.',
      },
    ],
    script: [
      'Today we’re building an app that real families use every week – a shopping list!',
      'Let’s make a paper shopping list together first. What do we need? (Write 3 things.) Oh, we already have milk – cross it out. What about pizza? It isn’t on the list, so we can’t cross it out!',
      'What did we just do? We ADDED things, we REMOVED things, we LOOKED at the list. Those are the three jobs of our program. Breaking the app into jobs like this is called decomposition.',
      'A program like this has a MENU. It keeps asking “What next?” and does the job you choose, again and again, until you say quit. That is a loop that only stops when we say break.',
      'Our list starts empty: two square brackets with nothing inside. append adds to the end, and remove takes something away.',
      'Here’s a trap: if you try to remove pizza and there is no pizza, Python crashes with a red error. A good programmer checks first: “Is pizza IN the list?” Only then do we remove it.',
      'We want to show the list in two places: when you ask, and at the very end. Instead of writing the same code twice, we build a machine called show_list.',
      'Remember our habits: one small step, press Run, test it. Bugs are clues. When everything works, press “Check my project” – and then let’s write next week’s real shopping list with it!',
    ],
    demonstrate: [
      'Write a real shopping list on paper, then cross an item off and try to cross off something that isn’t there. Say: “Our program must check first, too.”',
      'On screen, show what .remove() does when the item is missing: shopping = ["apples"] then shopping.remove("pizza") – read the ValueError together.',
      'Show in: print("apples" in ["apples", "bread"]) gives True, print("pizza" in ["apples", "bread"]) gives False.',
      'Show how the numbering counter works by running show_list() with three items and pointing at number going 1, 2, 3.',
      'Show how adding print(shopping) temporarily inside the loop lets you watch the list change – a great debugging trick.',
      'Coaching ladder when stuck (don’t type for them): 1) “Read the error message – which line, which kind?” 2) “Add print(shopping) to look inside the list.” 3) “Read the step’s hint together.” 4) Act it out with real kitchen items and a paper list.',
    ],
    questions: [
      {
        level: 'basic',
        q: 'What does shopping.append("milk") do?',
        answer: 'It adds "milk" to the end of the shopping list.',
      },
      {
        level: 'basic',
        q: 'Which word makes the menu loop stop?',
        answer: 'break – it runs when the user types quit.',
      },
      {
        level: 'thinking',
        q: 'Why do we check if item in shopping before removing it?',
        answer: '.remove() crashes with an error if the item isn’t on the list. Checking first lets us show a kind message instead.',
      },
      {
        level: 'thinking',
        q: 'Why did we make show_list a function?',
        answer: 'We need it in two places (the show choice and the end). A function means writing the code once and using it many times.',
      },
      {
        level: 'application',
        q: 'The list is ["apples", "milk", "bread"]. What does show_list() print? What about after removing milk?',
        answer: '1. apples, 2. milk, 3. bread. After removing milk: 1. apples, 2. bread – bread moves up to number 2.',
      },
      {
        level: 'application',
        q: 'How would you add a choice called “count” that says how many things are on the list?',
        answer: 'Add elif choice == "count": print("You have", len(shopping), "things on your list.") above the else.',
      },
      {
        level: 'challenge',
        q: 'Someone adds apples twice and removes apples once. What is left? How could we stop doubles?',
        answer:
          'One apples is still on the list (remove only takes away the first one). To stop doubles, check if item in shopping before appending and say “already on the list”.',
      },
    ],
    mistakes: [
      {
        mistake: 'ValueError: list.remove(x): x not in list.',
        why: 'The program tried to remove something that isn’t there.',
        fix: 'Ask: “What should happen if it isn’t on the list?” Guide them to wrap the remove in if item in shopping:.',
      },
      {
        mistake: 'shopping = [] written inside the loop, so the list is always empty.',
        why: 'Every time round the loop the list is replaced with a new empty one.',
        fix: 'Add print(shopping) after adding something and watch it vanish. Ask: “When should we get a new blank piece of paper – once, or every time?”',
      },
      {
        mistake: 'TypeError when joining the number and the item: number + ". " + item.',
        why: 'You can’t glue a number to text with +.',
        fix: 'Read the TypeError together and ask “Is number text or a number?” Then use str(number).',
      },
      {
        mistake: 'The numbers don’t go up (every item shows 1.).',
        why: 'number = number + 1 is missing or outside the for loop.',
        fix: 'Ask them to pretend to be the loop and count aloud: “1, apples… what changes before the next item?”',
      },
      {
        mistake: '“Milk” and “milk” are treated as different items.',
        why: 'Capital letters make different text.',
        fix: 'Show "Milk" == "milk" is False, then show .lower().',
      },
    ],
    offline: [
      'Paper list game: one person is the “program” with a paper list and may only do the 4 menu jobs (add, remove, show, quit) when asked. The other gives commands – including removing things that aren’t there!',
      'Real shopping: take the printed list from the program to the shop (or a pretend shop at home) and tick things off.',
      'Draw the menu as a flowchart: “What next?” in the middle with four arrows to add / remove / show / quit, and arrows going back to the middle (the loop).',
    ],
    exercises: [
      'Build the empty list and the menu loop with just quit, then add the add choice and test it.',
      'Add show_list() with numbering and the empty message, then remove with the in check.',
      'Run through the full test (empty show, add three, remove one, remove a missing one, show, quit) and press “Check my project”.',
    ],
    homework: [
      'Use your program to make the real family shopping list for this week.',
      'Do the “no doubles” challenge.',
      'Explain to a family member why the program checks with in before removing.',
    ],
    checklist: [
      'Can add and remove items in a list with append and remove.',
      'Can explain why we check with in before removing.',
      'Can explain how while True and break make a menu.',
      'Can explain why show_list is a function.',
      'Can read the numbered output and predict what it will show after a change.',
    ],
    ifStuck:
      'Use a school bag as the example. In the morning it is empty. You can put a book IN (append), take a book OUT (remove) – but only if it’s really in there – and you can look inside to see everything (show). Someone keeps asking “what next?” until it’s time to leave (quit). Pack a real bag together while your child narrates which program command each action is.',
    extension:
      'Turn the list into a list of [item, amount] pairs, e.g. [["apples", 6], ["milk", 2]], and show “1. apples × 6”. Or save the list as a dictionary of item → price and show the total cost of the shopping.',
  },
};

export default project;
