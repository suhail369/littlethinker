import type { Project } from '../types';

const project: Project = {
  id: 'p8',
  number: 8,
  title: 'Simple Text Adventure',
  emoji: '🏰',
  whatWeBuild:
    'A story game where YOU decide what happens! You explore Beep’s castle by typing where to go. There is a locked door in the garden… can you find the key and reach the hidden treasure?',
  whatItDoes: [
    'Tells you which room you are in and what you can see.',
    'Lets you choose where to go by typing a word.',
    'Has a hall, a kitchen and a garden to explore.',
    'Lets you pick up a key and keep it in your backpack.',
    'Only opens the garden door if the key is in your backpack.',
    'Celebrates when you find the treasure!',
  ],
  concepts: ['functions', 'return-values', 'variables', 'conditions', 'loops', 'lists', 'decomposition', 'combining'],
  conceptsNeeded: [
    'A map of the rooms, drawn on paper first (planning!)',
    'A box called room that remembers where you are',
    'One function for each room, which gives back the name of the next room',
    'A while loop that keeps the adventure going until you reach the treasure',
    'A backpack list to carry things, with .append() and in',
    'if / elif / else to react to the player’s choices',
  ],
  plan: [
    'Draw a map: which rooms are there and how are they connected?',
    'Make a box called room that says where the player is.',
    'Write a function for the hall that asks where to go next.',
    'Write the main loop that keeps sending the player to the right room.',
    'Write the kitchen, where the key can be picked up.',
    'Write the garden, with the locked door.',
    'Celebrate when the player reaches the treasure.',
  ],
  steps: [
    {
      title: 'Draw the map first',
      explain:
        'Every adventure starts with a map! Our castle has a HALL in the middle. From the hall you can go to the KITCHEN or the GARDEN. In the garden there is a locked door to the TREASURE. The key is in the kitchen. Draw this on paper with arrows. Programmers plan before they code!',
      code: `#      KITCHEN 🍳  <-->  HALL 🏰  <-->  GARDEN 🌳  --(🔑)-->  TREASURE 💎
#
# The key is in the kitchen. The garden door needs the key.`,
      hint: 'This step has no code to run – just comments. The # at the start of a line means “this is a note for humans”.',
    },
    {
      title: 'A room machine: the hall',
      explain:
        'Each room is a function. It describes the room, asks the player what to do, and gives back (returns) the name of the NEXT room. If the player types something strange, we stay in the hall by returning "hall".',
      code: `def hall():
    print()
    print("🏰 You are in the great hall. There are doors to the KITCHEN and the GARDEN.")
    choice = input("Where do you go? (kitchen/garden) ").lower().strip()
    if choice == "kitchen" or choice == "garden":
        return choice
    print("Beep doesn't understand. Try again! 🤔")
    return "hall"`,
      hint: 'return ends the function straight away. So if the player typed kitchen or garden, the last two lines never run.',
    },
    {
      title: 'The main loop – the game engine',
      explain:
        'The box room remembers where the player is. The loop keeps going while the player has not reached the treasure. Each time round, we run the function for the current room, and it tells us the next room. This little loop is the engine of the whole game!',
      code: `backpack = []
room = "hall"
print("✨ Welcome to Beep's Castle Adventure! Find the hidden treasure.")

while room != "treasure":
    if room == "hall":
        room = hall()
    elif room == "kitchen":
        room = kitchen()
    elif room == "garden":
        room = garden()`,
      hint: 'This loop uses kitchen() and garden(), which we build next. Put the main loop at the very BOTTOM of your program, under all the room functions.',
    },
    {
      title: 'The kitchen and the key',
      explain:
        'In the kitchen there is a key – but only if it is not already in the backpack! If the player says yes, we append "key" to the backpack list. Then the player walks back to the hall.',
      code: `def kitchen():
    print()
    print("🍳 You are in the kitchen. It smells of cookies!")
    if "key" not in backpack:
        print("A shiny 🔑 key is lying on the table.")
        answer = input("Pick it up? (yes/no) ").lower().strip()
        if answer == "yes":
            backpack.append("key")
            print("You put the key in your backpack. 🎒")
    print("You walk back to the hall.")
    return "hall"`,
      hint: 'Why check "key" not in backpack first? Go to the kitchen twice and see – a good game doesn’t offer a key you already have!',
    },
    {
      title: 'The garden and the locked door',
      explain:
        'In the garden, the player can open the door or go back. The door only opens if the key is in the backpack. If it opens, we return "treasure" – and the main loop stops, because room is now "treasure".',
      code: `def garden():
    print()
    print("🌳 You are in the garden. There is an old door with a big 🔒 lock.")
    choice = input("Open the door or go back? (open/back) ").lower().strip()
    if choice == "open":
        if "key" in backpack:
            print("The key fits! Click! 🔓")
            return "treasure"
        else:
            print("It's locked! Maybe there is a key somewhere... 🤔")
            return "garden"
    return "hall"`,
      hint: 'Notice the if inside an if: first “did they choose open?”, then “do they have the key?”.',
    },
    {
      title: 'Treasure!',
      explain:
        'When the loop ends, the player must be at the treasure. Add a big celebration AFTER the loop, not pushed in.',
      code: `print()
print("💎 You found the treasure! You win! 🎉")
print("In your backpack:", backpack)`,
      hint: 'This only runs once the while loop has finished – that is, when room is "treasure".',
    },
    {
      title: 'Play-test your adventure',
      explain:
        'Play the game like a tester: try the locked door first, take a wrong turn, type something silly, then find the key and open the door. Then press “Check my project”.',
      hint: 'The check plays: garden, open (locked!), back, kitchen, yes (takes the key), garden, open. That must end at the treasure with the key in the backpack.',
    },
  ],
  starter: `# 🏰 SIMPLE TEXT ADVENTURE
# Map:  KITCHEN 🍳 <--> HALL 🏰 <--> GARDEN 🌳 --(key)--> TREASURE 💎
# Follow the steps and press Run after every step!

backpack = []

# Step 2: def hall():
#     - describe the hall, ask "kitchen or garden?"
#     - if they chose kitchen or garden: return that room
#     - otherwise say "try again" and return "hall"


# Step 4: def kitchen():
#     - describe the kitchen
#     - if "key" is not in the backpack: offer the key,
#       and if they say yes, append "key" to the backpack
#     - return "hall"


# Step 5: def garden():
#     - describe the locked door, ask "open or back?"
#     - open + key in backpack: say the key fits, return "treasure"
#     - open + no key: say it's locked, return "garden"
#     - back: return "hall"


# Step 3: The game engine (keep it at the bottom!)
#   room = "hall"
#   while room != "treasure": run the function for the room you are in,
#                             e.g. room = hall()


# Step 6: After the loop: celebrate - "You found the treasure!"
`,
  solution: `def hall():
    print()
    print("🏰 You are in the great hall. There are doors to the KITCHEN and the GARDEN.")
    choice = input("Where do you go? (kitchen/garden) ").lower().strip()
    if choice == "kitchen" or choice == "garden":
        return choice
    print("Beep doesn't understand. Try again! 🤔")
    return "hall"

def kitchen():
    print()
    print("🍳 You are in the kitchen. It smells of cookies!")
    if "key" not in backpack:
        print("A shiny 🔑 key is lying on the table.")
        answer = input("Pick it up? (yes/no) ").lower().strip()
        if answer == "yes":
            backpack.append("key")
            print("You put the key in your backpack. 🎒")
    print("You walk back to the hall.")
    return "hall"

def garden():
    print()
    print("🌳 You are in the garden. There is an old door with a big 🔒 lock.")
    choice = input("Open the door or go back? (open/back) ").lower().strip()
    if choice == "open":
        if "key" in backpack:
            print("The key fits! Click! 🔓")
            return "treasure"
        else:
            print("It's locked! Maybe there is a key somewhere... 🤔")
            return "garden"
    return "hall"

backpack = []
room = "hall"
print("✨ Welcome to Beep's Castle Adventure! Find the hidden treasure.")

while room != "treasure":
    if room == "hall":
        room = hall()
    elif room == "kitchen":
        room = kitchen()
    elif room == "garden":
        room = garden()

print()
print("💎 You found the treasure! You win! 🎉")
print("In your backpack:", backpack)
`,
  check: {
    inputs: ['garden', 'open', 'back', 'kitchen', 'yes', 'garden', 'open'],
    outputIncludes: ['locked', 'key fits', 'You found the treasure'],
    codeIncludes: ['def ', 'while ', 'return '],
    testCode: `assert room == "treasure", "The adventure should end with room set to 'treasure'."
assert backpack == ["key"], "After picking up the key, the backpack should be ['key'] but it is " + str(backpack)
assert __output__.index("locked") < __output__.index("key fits"), "The door should be locked BEFORE the player has the key, and open after."
`,
  },
  challenges: [
    'Add a new room: a LIBRARY next to the hall with a secret book. Update your map first!',
    'Add a second item, like a torch 🔦, and a dark cellar that you can only enter with the torch.',
    'Count the moves: show “You found the treasure in 7 moves!” at the end.',
    'Add a danger: a sleeping dragon 🐉 in one room. If you type “shout”, the game ends with “Game over!”.',
    'Let the player type “backpack” in any room to see what they are carrying.',
  ],
  guide: {
    objective:
      'By the end, your child can plan a program with a map before coding, split it into one function per room, use a variable and a while loop as a “game engine”, and use a list as an inventory that changes what the player is allowed to do.',
    minutes: 75,
    materials: [
      'A big sheet of paper and coloured pens to draw the castle map',
      'A real key (or a paper key) and a small bag as the “backpack”',
      'Optional: a toy figure to move around the map',
    ],
    parentNotes: [
      {
        term: 'Text adventure',
        meaning: 'One of the oldest kinds of computer game: the game describes a place in words, and the player types what to do.',
      },
      {
        term: 'Variable room (game state)',
        meaning:
          'A box that remembers where the player is right now, e.g. "hall". Changing it moves the player. Programmers call this the “state” of the game.',
      },
      {
        term: 'Function per room',
        meaning:
          'Each room is its own small function (def hall():, def kitchen(): …). This is decomposition: a big game split into small, easy pieces.',
      },
      {
        term: 'return "kitchen"',
        meaning:
          'Each room function gives back the name of the next room. return also ends the function immediately – no lines after it run.',
      },
      {
        term: 'Game loop (while room != "treasure")',
        meaning:
          'The engine of the game. It keeps running the function for the current room until the player reaches the treasure. != means “is not equal to”.',
      },
      {
        term: 'Inventory (backpack list)',
        meaning: 'A list of things the player carries. backpack.append("key") adds the key; "key" in backpack checks if they have it.',
      },
      {
        term: 'not in',
        meaning: '"key" not in backpack is True when the key is NOT in the backpack yet.',
      },
      {
        term: 'Nested if',
        meaning: 'An if inside another if: “if they chose open, then if they have the key …”.',
      },
      {
        term: 'Comment (#)',
        meaning: 'A line starting with # is a note for humans. Python ignores it. We use comments to draw the map inside the code.',
      },
      {
        term: 'Play-testing',
        meaning: 'Playing your own game on purpose in strange ways (wrong turns, silly words) to find bugs before others play it.',
      },
    ],
    script: [
      'Today you are a game designer! We are making a story game where the player decides what happens, called a text adventure.',
      'Every adventure needs a map. Let’s draw Beep’s castle together: a hall in the middle, a kitchen on one side, a garden on the other – and in the garden, a locked door to the treasure. Where shall we hide the key? (In the kitchen.)',
      'Let’s play it on paper first. Put the toy in the hall. Where do you want to go? … The door is locked! What do we need? … Notice: I always had to remember WHERE you were, and WHAT was in your backpack.',
      'In our program, a box called room remembers where you are. A list called backpack remembers what you carry.',
      'Each room will be its own function. A room function does three things: describe the room, ask what to do, and give back the name of the next room. Small pieces are easier to build and to fix.',
      'Then we need an engine: a loop that keeps going until you reach the treasure. Each time round, it asks the current room what happens next. That tiny loop runs the whole game!',
      'Build one room at a time, and play-test after every room. If something goes wrong, check the map – is the program doing what the map says?',
      'When it works, play it like a tester: try silly words, go the wrong way, try the door without the key. Then press “Check my project” – and give it to someone else to play!',
    ],
    demonstrate: [
      'Draw the map together with arrows between rooms. Write the room names exactly as the player will type them.',
      'Act the game out with a toy figure, a paper key and a bag as the backpack. You are “the game”: describe each room and ask what to do.',
      'On screen, build hall() and call it once with print(hall()) to show that it returns the next room’s name.',
      'Show how the room variable changes by adding print("DEBUG: room is", room) at the top of the while loop – then remove it.',
      'Show that return ends a function immediately: put a print after a return and see that it never appears.',
      'Coaching ladder when stuck (don’t type for them): 1) “Read the error – which line and which room?” 2) “Follow your map with your finger: what should happen here?” 3) “Add a print to see what room is right now.” 4) Read the step’s hint together.',
    ],
    questions: [
      {
        level: 'basic',
        q: 'What does the room variable remember?',
        answer: 'Where the player is right now, e.g. "hall", "kitchen" or "garden".',
      },
      {
        level: 'basic',
        q: 'What does each room function give back?',
        answer: 'The name of the next room the player goes to.',
      },
      {
        level: 'thinking',
        q: 'Why does the while loop stop when the player opens the door with the key?',
        answer: 'garden() returns "treasure", so room becomes "treasure", and the loop only runs while room != "treasure".',
      },
      {
        level: 'thinking',
        q: 'Why does the kitchen check "key" not in backpack before offering the key?',
        answer: 'So the key is only offered once. Without the check, you could pick up the same key again and again.',
      },
      {
        level: 'application',
        q: 'The player types: kitchen, no, garden, open. What happens?',
        answer: 'They go to the kitchen, don’t take the key, walk back to the hall, go to the garden, and the door is locked – they stay in the garden.',
      },
      {
        level: 'application',
        q: 'How would you add a library next to the hall?',
        answer: 'Write def library(): … that returns "hall" when the player leaves, let hall() return "library" too, and add elif room == "library": room = library() to the game loop.',
      },
      {
        level: 'challenge',
        q: 'Why is it a good idea to make each room its own function instead of one giant if/elif inside the loop?',
        answer:
          'Each function is small and easy to read, test and change. You can add a new room without touching the others. This is decomposition – the same idea as splitting a big job into small tasks.',
      },
    ],
    mistakes: [
      {
        mistake: 'NameError: name \'kitchen\' is not defined.',
        why: 'The game loop runs before the kitchen function has been written (Python reads top to bottom).',
        fix: 'Ask: “Where is the engine in your program – above or below the rooms?” Move the main loop to the bottom.',
      },
      {
        mistake: 'Forgetting return, so room becomes None and the game freezes or stops.',
        why: 'A function without return gives back nothing (None), and there is no room called None.',
        fix: 'Add print("room is", room) in the loop to see None appear. Ask: “What did the garden give back?”',
      },
      {
        mistake: 'Typing Kitchen with a capital letter and nothing happens.',
        why: '"Kitchen" and "kitchen" are different texts.',
        fix: 'Show .lower() on its own, then let them add it to the input lines.',
      },
      {
        mistake: 'The door opens even without the key.',
        why: 'The key check is missing, or the if/else is pushed in wrongly.',
        fix: 'Play-test without visiting the kitchen first. Ask: “Which line should stop the player?” Follow the spaces together.',
      },
      {
        mistake: 'Writing room == hall() instead of room = hall().',
        why: '== asks a question; = puts the answer into the box.',
        fix: 'Ask: “Are we asking where we are, or moving to a new room?” Moving means putting a new value into room, so one =.',
      },
    ],
    offline: [
      'Living-room adventure: label real rooms of the house as castle rooms, hide a paper key, and let your child be “the game” that describes each room and reacts to your choices exactly as the program would.',
      'Design a new map on paper with at least 5 rooms, 2 items and 1 locked door. Write for each room: what you see, what you can do, where you can go.',
      'Choose-your-own-story: write a short story on cards where every card ends with a choice (“go left → card 4, go right → card 7”).',
    ],
    exercises: [
      'Draw the map, then build hall() and the game loop with only the hall working (other rooms can return "hall" for now).',
      'Add the kitchen with the key, then the garden with the locked door, play-testing after each room.',
      'Play the full test route (garden, open, back, kitchen, yes, garden, open) and press “Check my project”.',
    ],
    homework: [
      'Add a new room to your game and let a family member play it without telling them the map.',
      'Draw the map of your improved castle and stick it next to the computer.',
      'Do the “count the moves” challenge.',
    ],
    checklist: [
      'Can draw the map of the game and explain how the rooms connect.',
      'Can explain what the room variable does.',
      'Can explain that each room function returns the next room.',
      'Can explain how the backpack list changes what the player can do.',
      'Can add a new room by writing a function and adding it to the game loop.',
    ],
    ifStuck:
      'Use a board game like Snakes and Ladders. Your counter is on a square (that’s the room variable). Each turn, the square you are on tells you where to go next (that’s the room function returning the next room). The game keeps going until someone reaches the last square (the while loop). Play one round and keep saying: “Where am I? What does this square say? Where do I go next?” Then compare it to the code.',
    extension:
      'Store the rooms in a dictionary such as exits = {"hall": ["kitchen", "garden"], "kitchen": ["hall"]} and write ONE general move function that uses it. Then add a “score” for each item found and a time limit of 15 moves.',
  },
};

export default project;
