import type { Lesson } from '../../types';

/**
 * M6 · L3 – MACHINES WITH INPUTS
 * Parameters: greet(name), double(n), add(a, b).
 */
const lesson: Lesson = {
  id: 'm6-l3',
  moduleId: 'm6',
  title: 'Machines With Inputs',
  emoji: '🎰',
  summary: 'Give your machines a slot! Put something different in, and get something different out.',
  concepts: ['functions', 'parameters', 'input-output'],
  steps: [
    {
      type: 'story',
      title: 'Machines with slots',
      mascot: 'happy',
      picture: '🍊 ➜ ⚙️ ➜ 🥤',
      paragraphs: [
        'Our say_hello machine always says the same thing. That’s nice… but a bit boring. 😴',
        'Imagine a juice machine with a slot on top. Put in an orange 🍊 – out comes orange juice. Put in an apple 🍎 – out comes apple juice!',
        'It’s the SAME machine, but what you put in changes what comes out.',
        'In Python, the slot gets a name, like fruit or name or n. This slot name is called a PARAMETER.',
        'When you call the machine, you put the actual thing inside the brackets: make_juice("orange"). 🧃',
      ],
    },
    {
      type: 'examples',
      title: 'Machines that need something from you',
      intro: 'Each of these machines has a slot. What you put in changes the result! 🎯',
      cards: [
        {
          emoji: '🥤',
          title: 'Juice machine',
          text: 'Slot: fruit. Put in 🍓 and get strawberry juice. Put in 🍌 and get banana juice.',
        },
        {
          emoji: '🎂',
          title: 'Birthday card printer',
          text: 'Slot: name. Type “Leo” and it prints “Happy Birthday, Leo!”. One printer, a card for anyone.',
        },
        {
          emoji: '🍕',
          title: 'Pizza oven',
          text: 'Slot: topping. Mushroom, pepperoni or pineapple – the oven bakes whatever you choose.',
        },
        {
          emoji: '🧺',
          title: 'Washing machine',
          text: 'Slot: temperature. Choose 30 for colours or 60 for towels. Same machine, different setting.',
        },
        {
          emoji: '🧮',
          title: 'Calculator',
          text: 'TWO slots: the first number and the second number. 3 and 4 make 7. 10 and 5 make 15.',
        },
      ],
    },
    {
      type: 'walkthrough',
      title: 'A machine with a slot: greet',
      intro: 'This greet machine has a slot called name. Watch how ONE machine says hello to two different friends.',
      code: 'def greet(name):\n    print("Hello, " + name + "! 👋")\n\ngreet("Mia")\ngreet("Leo")',
      lines: [
        'Build a machine called greet. This time the brackets are NOT empty: name is a slot (a parameter). Whatever we put in will be kept in a box called name while the machine works.',
        'The job: glue together “Hello, ”, whatever is in name, and “! 👋”, then print it. The + sign sticks pieces of text together.',
        'An empty line to keep things tidy.',
        'Call greet and put "Mia" in the slot. Inside the machine, name now holds "Mia", so the screen shows: Hello, Mia! 👋',
        'Call the SAME machine again with "Leo". Now name holds "Leo", and the screen shows: Hello, Leo! 👋',
      ],
    },
    {
      type: 'function',
      title: 'Feed the machines',
      intro: 'Each machine has one slot. Type something into the slot and press the button. Can you make each machine give the right answer?',
      tasks: [
        {
          id: 'm6-l3-f1',
          instruction: 'Make the greet machine say hello to Sam.',
          machine: {
            name: 'greet',
            emoji: '👋',
            params: ['name'],
            paramKinds: ['text'],
            rule: { kind: 'template', template: 'Hello, {name}! 👋' },
            code: 'def greet(name):\n    print("Hello, " + name + "! 👋")',
          },
          mode: 'use',
          targetOutput: 'Hello, Sam! 👋',
          hint: 'The slot is called name. Type Sam into it.',
          success: 'The slot called name held “Sam” for this call. Try another name – the same machine works for everyone!',
        },
        {
          id: 'm6-l3-f2',
          instruction: 'Beep is thirsty. Use the juice machine to make mango juice.',
          machine: {
            name: 'make_juice',
            emoji: '🥤',
            params: ['fruit'],
            paramKinds: ['text'],
            rule: { kind: 'template', template: '{fruit} juice, coming up! 🥤' },
            code: 'def make_juice(fruit):\n    print(fruit + " juice, coming up! 🥤")',
          },
          mode: 'use',
          targetOutput: 'mango juice, coming up! 🥤',
          hint: 'Which fruit does Beep want? Type that word (in small letters) into the fruit slot.',
          success: 'Mango juice! Put in a different fruit and you get a different juice. That’s the power of a parameter.',
        },
        {
          id: 'm6-l3-f3',
          instruction: 'The triple machine makes a number three times bigger. Make it print 21.',
          machine: {
            name: 'triple',
            emoji: '🥉',
            params: ['n'],
            paramKinds: ['number'],
            rule: { kind: 'multiply', n: 3 },
            code: 'def triple(n):\n    print(n * 3)',
          },
          mode: 'use',
          targetOutput: 21,
          hint: 'Three lots of which number make 21? Think of your 3 times table.',
          success: '7 × 3 = 21. The slot called n held 7 this time.',
        },
        {
          id: 'm6-l3-f4',
          instruction: 'The birthday machine adds one year to an age. Beep wants it to print 12. Which age must go in?',
          machine: {
            name: 'birthday',
            emoji: '🎂',
            params: ['age'],
            paramKinds: ['number'],
            rule: { kind: 'add', n: 1 },
            code: 'def birthday(age):\n    print(age + 1)',
          },
          mode: 'use',
          targetOutput: 12,
          hint: 'After a birthday you are one year older. So before the birthday you were…?',
          success: 'Happy birthday! 11 + 1 = 12. Thinking backwards solved it.',
        },
      ],
    },
    {
      type: 'walkthrough',
      title: 'Two slots: add(a, b)',
      intro: 'A machine can have more than one slot. We separate the slots with a comma. The first thing you put in goes into the first slot!',
      code: 'def add(a, b):\n    print(a + b)\n\nadd(2, 3)\nadd(10, 5)',
      lines: [
        'Build a machine called add with TWO slots: a and b. A comma separates them.',
        'The job: add whatever is in a to whatever is in b, and print the answer.',
        'An empty line to keep things tidy.',
        'Call add with 2 and 3. The first value goes into the first slot (a = 2), the second into the second slot (b = 3). The screen shows 5.',
        'Call it again with 10 and 5. Now a = 10 and b = 5, so the screen shows 15. Same machine, new numbers!',
      ],
    },
    {
      type: 'function',
      title: 'Two-slot machines',
      intro: 'These machines have two slots. Remember: the first thing goes in the first slot, the second thing in the second slot.',
      tasks: [
        {
          id: 'm6-l3-f5',
          instruction: 'Use the add machine to make 20. Can you find two different ways?',
          machine: {
            name: 'add',
            emoji: '➕',
            params: ['a', 'b'],
            paramKinds: ['number', 'number'],
            rule: { kind: 'sum' },
            code: 'def add(a, b):\n    print(a + b)',
          },
          mode: 'use',
          targetOutput: 20,
          hint: 'Try 10 and 10. Then try 15 and 5!',
          success: 'Lots of pairs make 20. The machine adds whatever you give it.',
        },
        {
          id: 'm6-l3-f6',
          instruction: 'This machine has a name slot and an age slot. Make it say: Ali is 11 years old.',
          machine: {
            name: 'introduce',
            emoji: '🙋',
            params: ['name', 'age'],
            paramKinds: ['text', 'number'],
            rule: { kind: 'template', template: '{name} is {age} years old.' },
            code: 'def introduce(name, age):\n    print(name, "is", age, "years old.")',
          },
          mode: 'use',
          targetOutput: 'Ali is 11 years old.',
          hint: 'Put Ali in the name slot and 11 in the age slot. Order matters!',
          success: 'Each value went into its own slot. If you swapped them, the machine would say “11 is Ali years old.” – silly!',
        },
        {
          id: 'm6-l3-f7',
          instruction: 'This team-name machine has its code hidden. Try a colour and an animal (like red and tiger). Then answer Beep’s question.',
          machine: {
            name: 'team_name',
            emoji: '🏆',
            params: ['colour', 'animal'],
            paramKinds: ['text', 'text'],
            rule: { kind: 'template', template: 'The {colour} {animal}s! 🏆' },
            code: 'def team_name(colour, animal):\n    print("The " + colour + " " + animal + "s! 🏆")',
          },
          mode: 'guess',
          question: {
            id: 'm6-l3-f7q',
            kind: 'choice',
            prompt: 'What will team_name("blue", "shark") print?',
            options: ['The blue sharks! 🏆', 'The shark blues! 🏆', 'The blue! 🏆'],
            answer: 0,
            hint: '"blue" goes into the first slot (colour) and "shark" into the second slot (animal).',
            explanation: 'The colour comes first, then the animal with an s added: The blue sharks! 🏆',
            concept: 'parameters',
            difficulty: 2,
          },
          hint: 'Type a colour in the first slot and an animal in the second. Then swap them and see what happens!',
          success: 'You worked out that each slot has its own place in the result. Order matters!',
        },
      ],
    },
    {
      type: 'code',
      title: 'Machines with inputs in Python',
      intro: 'Time to write machines with slots! Put the slot names inside the brackets when you build, and the values inside the brackets when you call.',
      exercises: [
        {
          id: 'm6-l3-c1',
          title: 'Hello, you!',
          task: 'The greet machine is built. Call it with YOUR name (or any name) inside the brackets, in quotes.',
          starter: 'def greet(name):\n    print("Hello, " + name + "!")\n\n# Call greet with a name:\n',
          solution: 'def greet(name):\n    print("Hello, " + name + "!")\n\n# Call greet with a name:\ngreet("Zara")\n',
          hints: [
            'Calling looks like greet( ... ) with something inside the brackets.',
            'Names are text, so they need quotes: greet("Zara")',
          ],
          check: {
            testCode:
              'assert callable(globals().get("greet")), "Keep the greet machine"\nassert __output__.startswith("Hello, "), "Call greet with a name in quotes inside the brackets, like greet(\\"Zara\\")"\nassert __output__.strip() != "Hello, !", "Put a name between the quotes"',
          },
          explanation: 'You put a value into the slot! While the machine worked, name held the name you chose.',
          concept: 'parameters',
          difficulty: 1,
        },
        {
          id: 'm6-l3-c2',
          title: 'Two friends',
          task: 'Call greet TWICE, with two DIFFERENT names, so it says hello to two friends.',
          starter: 'def greet(name):\n    print("Hello, " + name + "!")\n\n# Say hello to two different friends:\n',
          solution: 'def greet(name):\n    print("Hello, " + name + "!")\n\n# Say hello to two different friends:\ngreet("Mia")\ngreet("Leo")\n',
          hints: [
            'You need two lines, each one calling greet.',
            'Put a different name in each call, like greet("Mia") and greet("Leo").',
          ],
          check: {
            testCode:
              '_lines = [l for l in __output__.strip().split("\\n") if l.strip()]\nassert len(_lines) == 2, "greet should be called exactly two times"\nassert _lines[0] != _lines[1], "Use two DIFFERENT names"\nassert all(l.startswith("Hello, ") for l in _lines), "Use the greet machine for both hellos"',
          },
          explanation: 'One machine, two different results. You didn’t need a separate machine for each friend!',
          concept: 'parameters',
          difficulty: 1,
        },
        {
          id: 'm6-l3-c3',
          title: 'Build double(n)',
          task: 'Build a machine called double with one slot called n. Its job: print n * 2. Then call double(4) and double(21).',
          starter: '# Build the double machine here:\n\n\n# Call it with 4 and then with 21:\n',
          solution: '# Build the double machine here:\ndef double(n):\n    print(n * 2)\n\n# Call it with 4 and then with 21:\ndouble(4)\ndouble(21)\n',
          hints: [
            'Start with def double(n): – the slot name goes in the brackets.',
            'Inside (4 spaces in): print(n * 2). In Python, * means times.',
            'At the bottom: double(4) on one line and double(21) on the next. Numbers don’t need quotes.',
          ],
          check: {
            expectedOutput: '8\n42',
            codeIncludes: ['def double('],
          },
          explanation: '4 doubled is 8, and 21 doubled is 42. The slot n held a different number for each call.',
          concept: 'parameters',
          difficulty: 2,
        },
        {
          id: 'm6-l3-c4',
          title: 'Build add(a, b)',
          task: 'Build a machine called add with TWO slots, a and b. Its job: print a + b. Then call add(7, 5) and add(100, 23).',
          starter: '# Build the add machine with two slots:\n\n\n# Call it twice:\n',
          solution: '# Build the add machine with two slots:\ndef add(a, b):\n    print(a + b)\n\n# Call it twice:\nadd(7, 5)\nadd(100, 23)\n',
          hints: [
            'Two slots go in the brackets with a comma between them: def add(a, b):',
            'The job, pushed in by 4 spaces: print(a + b)',
            'When calling, put two numbers with a comma between: add(7, 5)',
          ],
          check: {
            expectedOutput: '12\n123',
            codeIncludes: ['def add('],
          },
          explanation: 'The first number went into a and the second into b. Your machine adds any two numbers!',
          concept: 'parameters',
          difficulty: 2,
        },
        {
          id: 'm6-l3-c5',
          title: 'Sandwich machine',
          task: 'Build make_sandwich(filling) that prints Here is your ___ sandwich! with the filling in the gap. Call it with "cheese" and then "jam".',
          starter: '# Build make_sandwich here:\n\n\n# Make a cheese sandwich and a jam sandwich:\n',
          solution:
            '# Build make_sandwich here:\ndef make_sandwich(filling):\n    print("Here is your " + filling + " sandwich!")\n\n# Make a cheese sandwich and a jam sandwich:\nmake_sandwich("cheese")\nmake_sandwich("jam")\n',
          hints: [
            'Start with def make_sandwich(filling):',
            'Glue the text together with +: "Here is your " + filling + " sandwich!" – watch the spaces inside the quotes!',
            'Call it twice: make_sandwich("cheese") and make_sandwich("jam")',
          ],
          check: {
            expectedOutput: 'Here is your cheese sandwich!\nHere is your jam sandwich!',
            codeIncludes: ['def make_sandwich('],
          },
          explanation: 'Your sandwich machine can make ANY sandwich now. Yum! 🥪',
          concept: 'parameters',
          difficulty: 2,
        },
        {
          id: 'm6-l3-c6',
          title: 'Super cheerleader',
          task: 'Build cheer_for(name, times) that prints Go ___! (with the name) as many times as the times slot says. Use a for loop inside. Then call cheer_for("Mia", 3).',
          starter: '# Build cheer_for with two slots: name and times\n\n\n\n# Cheer for Mia 3 times:\n',
          solution:
            '# Build cheer_for with two slots: name and times\ndef cheer_for(name, times):\n    for i in range(times):\n        print("Go " + name + "!")\n\n# Cheer for Mia 3 times:\ncheer_for("Mia", 3)\n',
          hints: [
            'Start with def cheer_for(name, times):',
            'Inside the machine, use a loop: for i in range(times):',
            'Inside the loop (8 spaces in), print("Go " + name + "!"). Then call cheer_for("Mia", 3).',
          ],
          check: {
            expectedOutput: 'Go Mia!\nGo Mia!\nGo Mia!',
            codeIncludes: ['for '],
            testCode:
              'import io, contextlib\nassert callable(globals().get("cheer_for")), "Build a machine called cheer_for"\n_buf = io.StringIO()\nwith contextlib.redirect_stdout(_buf):\n    cheer_for("Leo", 2)\nassert _buf.getvalue() == "Go Leo!\\nGo Leo!\\n", "cheer_for(\\"Leo\\", 2) should print Go Leo! two times"',
          },
          explanation: 'You mixed a function AND a loop! The times slot decides how many times the loop goes round.',
          concept: 'parameters',
          difficulty: 3,
        },
      ],
    },
    {
      type: 'quiz',
      title: 'Slot quiz',
      questions: [
        {
          id: 'm6-l3-q1',
          kind: 'choice',
          prompt: 'What does this program print?',
          code: 'def greet(name):\n    print("Hello, " + name + "!")\n\ngreet("Ravi")',
          options: ['Hello, Ravi!', 'Hello, name!', 'Ravi', 'Hello!'],
          answer: 0,
          hint: 'During this call, the slot called name holds "Ravi".',
          reteach:
            'Think of a name-badge maker. The badge always says “Hi, I’m ___”, and whatever name you whisper fills the gap. The slot name is just the label for the gap.',
          explanation: 'name holds "Ravi", so the pieces glue together into Hello, Ravi!',
          concept: 'parameters',
          difficulty: 1,
          easier: {
            id: 'm6-l3-q1e',
            kind: 'choice',
            prompt: 'The juice machine makes juice from whatever fruit you put in. You put in a strawberry. What comes out?',
            picture: '🍓 ➜ ⚙️ ➜ ❓',
            options: ['Strawberry juice', 'Orange juice'],
            answer: 0,
            hint: 'What did you put in the slot?',
            explanation: 'Strawberry in, strawberry juice out. The input decides the output.',
            concept: 'parameters',
            difficulty: 1,
          },
        },
        {
          id: 'm6-l3-q2',
          kind: 'number',
          prompt: 'What number does this program print?',
          code: 'def double(n):\n    print(n * 2)\n\ndouble(6)',
          answer: 12,
          hint: 'In this call, n holds 6. What is 6 × 2?',
          reteach:
            'A photocopier makes two copies of whatever you put in. Put in 6 stickers’ worth and you get 12 stickers. The slot n is what you put on the glass.',
          explanation: 'n is 6, and 6 × 2 = 12.',
          concept: 'parameters',
          difficulty: 1,
          easier: {
            id: 'm6-l3-q2e',
            kind: 'number',
            prompt: 'The double machine doubles whatever goes in. What does double(2) print?',
            picture: '2 ➜ ✌️ ➜ ❓',
            answer: 4,
            hint: 'Two lots of 2.',
            explanation: '2 × 2 = 4.',
            concept: 'parameters',
            difficulty: 1,
          },
        },
        {
          id: 'm6-l3-q3',
          kind: 'choice',
          prompt: 'In the line def make_juice(fruit):, what is fruit?',
          options: ['A parameter – the name of the machine’s input slot', 'The name of the machine', 'An error'],
          answer: 0,
          hint: 'It is inside the brackets after the machine’s name.',
          reteach:
            'On a letterbox, the word “Letters” tells you what goes in the slot. fruit is the label on the juice machine’s slot.',
          explanation: 'fruit is a parameter. When we call make_juice("apple"), the slot fruit holds "apple" while the machine works.',
          concept: 'parameters',
          difficulty: 2,
        },
        {
          id: 'm6-l3-q4',
          kind: 'number',
          prompt: 'What does this program print?',
          code: 'def add(a, b):\n    print(a + b)\n\nadd(3, 4)',
          answer: 7,
          hint: 'The first value goes in a, the second in b.',
          reteach:
            'A scale with two pans: put 3 apples in one pan and 4 in the other, and the total is 7 apples. Two slots, one answer.',
          explanation: 'a = 3 and b = 4, so a + b = 7.',
          concept: 'parameters',
          difficulty: 1,
          challenge: {
            id: 'm6-l3-q4c',
            kind: 'choice',
            prompt: 'Look at this take_away machine. Which call prints 7?',
            code: 'def take_away(a, b):\n    print(a - b)',
            options: ['take_away(10, 3)', 'take_away(3, 10)'],
            answer: 0,
            hint: 'The first value goes into a. What is a - b each time?',
            explanation:
              'take_away(10, 3) means a = 10, b = 3, so 10 - 3 = 7. The other call gives 3 - 10 = -7. Order matters!',
            concept: 'parameters',
            difficulty: 3,
          },
        },
        {
          id: 'm6-l3-q5',
          kind: 'choice',
          prompt: 'Why is ONE greet(name) machine better than three machines called hello_mia(), hello_leo() and hello_sam()?',
          options: [
            'One machine works for ANY name, so we don’t repeat ourselves',
            'Because it makes the program longer',
            'Because greet only works for Mia',
          ],
          answer: 0,
          hint: 'What happens if a fourth friend comes to visit?',
          reteach:
            'One cookie cutter can cut cookies from any dough – chocolate, vanilla, ginger. You don’t need a different cutter for each dough!',
          explanation: 'With a name slot, the same machine greets anyone. Fewer machines, less repeating – Don’t Repeat Yourself!',
          concept: 'parameters',
          difficulty: 2,
        },
        {
          id: 'm6-l3-q6',
          kind: 'choice',
          prompt: 'The machine is def greet(name):. Which call is written correctly?',
          options: ['greet("Ana")', 'greet()', 'greet "Ana"'],
          answer: 0,
          hint: 'The machine has one slot. It must be filled, inside the brackets.',
          reteach:
            'A vending machine that needs a coin won’t work if you press the button without putting a coin in the slot. The coin goes IN the slot.',
          explanation:
            'greet("Ana") puts "Ana" in the slot. greet() leaves the slot empty, so Python shows an error, and greet "Ana" has no brackets at all.',
          concept: 'parameters',
          difficulty: 2,
        },
      ],
    },
  ],
  teachBack: {
    prompt: 'Can you explain to a friend what a parameter is and why it makes functions more useful?',
    keyIdeas: [
      {
        label: 'A parameter is an input slot',
        words: ['slot', 'input', 'put in', 'goes in', 'parameter', 'give it', 'feed', 'hole'],
      },
      {
        label: 'Different inputs give different results',
        words: ['different', 'change', 'any name', 'any number', 'whatever', 'depends', 'another'],
      },
      {
        label: 'The value goes inside the brackets when you call it',
        words: ['bracket', 'call', 'in the brackets', 'inside the brackets'],
      },
      {
        label: 'One machine can do lots of jobs',
        words: ['one machine', 'same machine', 'lots of machines', 'many machines', 'instead of', "don't need", 'dont need', 'reuse', 'anyone'],
      },
    ],
    minIdeas: 2,
    cards: [
      'A parameter is like a slot on a machine.',
      'When we build it, we give the slot a name, like def greet(name):',
      'When we call it, we put a value inside the brackets, like greet("Mia").',
      'Put in something different and you get something different out – one machine for everyone!',
    ],
    distractorCards: ['A parameter makes the machine do exactly the same thing every time.', 'You need a new machine for every friend’s name.'],
    guided: [
      {
        id: 'm6-l3-tb1',
        kind: 'choice',
        prompt: 'A parameter is like…',
        options: ['a slot where you put something into the machine', 'the machine’s on/off switch'],
        answer: 0,
        hint: 'Think of the juice machine’s fruit slot.',
        explanation: 'A parameter is an input slot.',
      },
      {
        id: 'm6-l3-tb2',
        kind: 'choice',
        prompt: 'Where do you put the value when you call greet?',
        options: ['Inside the brackets: greet("Mia")', 'After the colon'],
        answer: 0,
        hint: 'Calling uses brackets…',
        explanation: 'The value goes inside the brackets.',
      },
      {
        id: 'm6-l3-tb3',
        kind: 'choice',
        prompt: 'What happens if you put a different value in?',
        options: ['You get a different result', 'Nothing changes'],
        answer: 0,
        hint: 'Apple in gives apple juice; orange in gives…?',
        explanation: 'Different input, different output.',
      },
    ],
    example:
      'A parameter is like a slot on a machine where you put something in. When you call the function, you put the value inside the brackets, like greet("Mia"). If you put in something different, you get a different result, so one machine works for any name instead of making lots of machines.',
  },
  guide: {
    objective:
      'By the end, your child can build a Python function with one or two parameters (input slots), call it with different values, predict the output, and explain why parameters let one function do many jobs.',
    minutes: 40,
    materials: [
      'The shoebox machine (or any box) with a slot cut in it',
      'Small pieces of paper for writing inputs',
      'A few pieces of fruit or toy food (optional, for a pretend juice machine)',
    ],
    parentNotes: [
      {
        term: 'Parameter',
        meaning:
          'A named input slot in a function. In def greet(name):, the word name is the parameter. While the function runs, name holds whatever value was put in.',
      },
      {
        term: 'Argument (value passed in)',
        meaning:
          'The actual value you put into the slot when calling the function, for example "Mia" in greet("Mia"). Programmers call it an argument; with children we just say “what you put in”.',
      },
      {
        term: 'Comma',
        meaning: 'Separates several parameters or values: def add(a, b): and add(2, 3). The first value goes into the first slot, the second into the second.',
      },
      {
        term: 'String (text)',
        meaning: 'Text in Python, always written inside quotes, like "Mia". Numbers such as 5 are written without quotes.',
      },
      {
        term: 'Joining text with +',
        meaning:
          'When + is used between pieces of text, it glues them together: "Hello, " + "Mia" gives "Hello, Mia". Spaces inside the quotes matter!',
      },
      {
        term: '* (star)',
        meaning: 'The multiplication sign in Python. n * 2 means n times 2.',
      },
      {
        term: 'TypeError: missing argument',
        meaning:
          'The error Python shows if you call a function without filling all its slots, such as greet() when greet needs a name. It is a helpful clue, not a disaster.',
      },
    ],
    script: [
      'Do you remember our say_hello machine? It always said exactly the same thing. Today we are going to make machines that can do DIFFERENT things depending on what we give them.',
      'Imagine a juice machine with a slot. If I put in an orange, what comes out? (Orange juice.) And if I put in an apple? (Apple juice.) Same machine – different result!',
      'In Python, we give the slot a name. We write it inside the brackets when we build the machine: def make_juice(fruit):. The word fruit is called a PARAMETER. It is just the name of the slot.',
      'When we call the machine, we put the real thing into the brackets: make_juice("orange"). While the machine is working, fruit holds "orange".',
      'Let’s look at greet. def greet(name): has a slot called name. When we call greet("Mia"), the machine prints Hello, Mia! When we call greet("Leo"), it prints Hello, Leo! We didn’t have to build a new machine for Leo.',
      'Machines can have two slots too, separated by a comma, like add(a, b). The first value goes into the first slot and the second into the second slot. add(2, 3) means a is 2 and b is 3.',
      'The order really matters. If a machine takes away b from a, then take_away(10, 3) gives 7 but take_away(3, 10) gives minus 7!',
      'On the screen you will feed lots of machines, build your own in Python, and solve a mystery two-slot machine.',
      'At the end, you will be the teacher and explain to me what a parameter is.',
    ],
    demonstrate: [
      'Label your shoebox machine “greet(name)”. Your child writes a name on paper and posts it in. You read it and say “Hello, (name)!” out loud. Do it with three names.',
      'On screen, use the greet machine with Sam, then with your child’s own name, to show the same machine giving different results.',
      'In the greet walkthrough, point to name on line 1 and say “this is the slot”. Then point to "Mia" on line 4 and say “this is what we put in the slot”.',
      'In the add walkthrough, use two hands: “left hand is a, right hand is b”. Hold up 2 fingers and 3 fingers, then show 5.',
      'In the two-slot machines, deliberately put the age in the name slot to show the silly result, then fix it.',
    ],
    questions: [
      {
        level: 'basic',
        q: 'In def greet(name):, what is the parameter?',
        answer: 'name – it is the name of the input slot.',
      },
      {
        level: 'basic',
        q: 'What does greet("Zoe") print if greet prints "Hello, " + name + "!"?',
        answer: 'Hello, Zoe!',
      },
      {
        level: 'thinking',
        q: 'Why is a function with a parameter more useful than one without?',
        answer: 'Because one function can work with many different values. You don’t need a separate function for every name or number.',
      },
      {
        level: 'thinking',
        q: 'In add(10, 5), which value goes into a and which into b?',
        answer: '10 goes into a (the first slot) and 5 goes into b (the second slot).',
      },
      {
        level: 'application',
        q: 'Write a function called shout(word) that prints the word followed by three exclamation marks. Call it with "wow".',
        answer: 'def shout(word):\n    print(word + "!!!")\n\nshout("wow")   → prints wow!!!',
      },
      {
        level: 'application',
        q: 'You call greet() with nothing in the brackets. What happens and why?',
        answer: 'Python shows a TypeError saying a required argument is missing, because the name slot was left empty.',
      },
      {
        level: 'challenge',
        q: 'Design a function with three parameters. What would it do?',
        answer:
          'Any sensible answer, for example make_pizza(base, sauce, topping) that prints “A thin pizza with tomato sauce and mushrooms”. Check that the values are used in the job and called in the right order.',
      },
    ],
    mistakes: [
      {
        mistake: 'Forgetting quotes around text when calling, for example greet(Mia).',
        why: 'Without quotes, Python thinks Mia is the name of a box (a variable) and can’t find it, so it shows a NameError.',
        fix: 'Remind them: words for people to read go in quotes, like "Mia". Numbers don’t need quotes.',
      },
      {
        mistake: 'Putting values in the wrong order for two-slot machines.',
        why: 'Children think Python will “work out” which value belongs where.',
        fix: 'Use the two-hands trick: first value in the left hand (first slot), second value in the right hand (second slot). Show the silly result when swapped.',
      },
      {
        mistake: 'Writing the actual value in the def line, such as def greet("Mia"):.',
        why: 'They mix up building the slot and filling the slot.',
        fix: 'Explain: when BUILDING, we only label the slot (name). When CALLING, we fill it ("Mia"). Use the shoebox: the label is written on the box; the paper goes in later.',
      },
      {
        mistake: 'Missing spaces when gluing text: "Hello," + name gives Hello,Mia.',
        why: 'The + sign glues text exactly, with no automatic spaces.',
        fix: 'Run it and look at the output together, then add a space inside the quotes: "Hello, ".',
      },
    ],
    offline: [
      'Slot Machine Game: write machine labels on cards, such as “double(n)”, “greet(name)”, “add(a, b)”. One person draws a card and posts values in; the other acts as the machine and says the result.',
      'Mad-Lib Machine: write a sentence with gaps on paper (“The ___ ate a ___”). Label the gaps animal and food. Fill them in with different words and read the funny results – each gap is a parameter!',
      'Order Matters: using take_away(a, b), take turns calling it with two numbers in both orders and seeing which answers are positive.',
    ],
    exercises: [
      'Complete the four “Feed the machines” tasks, saying the input out loud before typing it.',
      'Complete the two-slot machines, including the mystery team-name machine.',
      'Complete code exercises 1–5. Exercise 6 (cheer_for with a loop) is a bonus challenge.',
    ],
    homework: [
      'Write on paper a function birthday_card(name, age) and three different calls to it. Write what each call would print.',
      'Find three things at home that work like a machine with a slot (for example a toaster: bread goes in). Write the “function name” and the “parameter” for each.',
      'Teach a family member what a parameter is using the juice machine example.',
    ],
    checklist: [
      'Can point to the parameter in a def line.',
      'Can call a function with a value in the brackets (quotes for text, no quotes for numbers).',
      'Can predict the output of a call such as double(6) or greet("Ravi").',
      'Knows that the first value goes into the first slot.',
      'Can explain why one function with a parameter is better than many similar functions.',
    ],
    ifStuck:
      'Use a cookie cutter and play dough. The cookie cutter is the function – its shape (the job) never changes. The colour of the play dough is the parameter: put in red dough, get a red star; put in blue dough, get a blue star. Ask “Do we need a new cutter for each colour?” No! One cutter, any dough. Then show greet(name) on screen as “a cutter for hellos”.',
    extension:
      'Ask them to write a function price(apples, bananas) that prints the total cost if apples cost 2 coins each and bananas cost 1 coin each (print(apples * 2 + bananas)). Call it with different numbers and check the answers with a calculator.',
  },
};

export default lesson;
