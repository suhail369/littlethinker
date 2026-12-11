import type { Lesson } from '../../types';

/**
 * M6 · L1 – MAGIC MACHINES
 * What a function is (a machine that does one job whenever you ask) and why programmers make them.
 */
const lesson: Lesson = {
  id: 'm6-l1',
  moduleId: 'm6',
  title: 'Magic Machines',
  emoji: '⚙️',
  summary: 'A function is like a machine that does a job for you – every single time you ask!',
  concepts: ['functions', 'input-output'],
  steps: [
    {
      type: 'story',
      title: 'Beep’s machine room',
      mascot: 'wave',
      picture: '🤖⚙️',
      paragraphs: [
        'Hi, it’s Beep! Today I want to show you my favourite room: the machine room. 🏭',
        'In my house there is a washing machine. I don’t have to scrub my socks by hand. I just put them in, press a button, and the machine does the whole job!',
        'In programming we can build machines too. They are called FUNCTIONS.',
        'A function is like a machine that does one particular job whenever you ask it. You build it once, and then you can use it again and again.',
      ],
    },
    {
      type: 'examples',
      title: 'Machines are everywhere!',
      intro: 'Every one of these machines has ONE job. You just ask, and it does the job – every time. ✨',
      cards: [
        {
          emoji: '🧺',
          title: 'Washing machine',
          text: 'Put in dirty clothes, press the button – out come clean clothes. You don’t explain how to wash. The machine already knows!',
        },
        {
          emoji: '☕',
          title: 'Coffee machine',
          text: 'Press the button and it makes coffee. Press it tomorrow and it makes coffee again. Same job, every time.',
        },
        {
          emoji: '🧮',
          title: 'Calculator',
          text: 'Type in 7 + 5 and it gives you 12. It can add ANY two numbers you give it.',
        },
        {
          emoji: '🥪',
          title: 'Sandwich-making machine',
          text: 'Imagine a machine that makes sandwiches. You choose the filling – cheese, jam or ham – and it does all the steps for you!',
        },
        {
          emoji: '🍞',
          title: 'Toaster',
          text: 'Bread goes in, you push the lever, toast pops out. You never have to tell it how hot or how long. 🔥',
        },
      ],
    },
    {
      type: 'story',
      title: 'Why do programmers build machines?',
      mascot: 'thinking',
      picture: '📝 ➜ ⚙️',
      paragraphs: [
        'Imagine you make a sandwich for lunch every day. Each time you would have to say ALL the steps: get bread, open the butter, spread it, add cheese, put the lid on, cut it…',
        'Saying the same steps again and again is boring – and you might make a mistake! 😴',
        'So programmers write the steps ONCE, put them inside a machine, and give the machine a name, like make_sandwich.',
        'After that, they just say “make_sandwich” and the machine does every step. Programmers have a motto for this: Don’t Repeat Yourself!',
        'A good name also tells everyone what the job is. When you see a machine called double, you can guess it doubles numbers. 🏷️',
      ],
    },
    {
      type: 'function',
      title: 'Try the magic machines',
      intro:
        'Each machine has a name and a job. Put something in (if it has a slot), press the button, and see what comes out! The writing on the machine is Python – we will learn to read it in the next lesson.',
      tasks: [
        {
          id: 'm6-l1-f1',
          instruction: 'This machine’s job is saying hello. It needs nothing put in. Press the button to ask it to do its job!',
          machine: {
            name: 'say_hello',
            emoji: '👋',
            params: [],
            paramKinds: [],
            rule: { kind: 'template', template: 'Hello! 👋' },
            code: 'def say_hello():\n    print("Hello! 👋")',
          },
          mode: 'use',
          targetOutput: 'Hello! 👋',
          hint: 'There is no slot on this machine. Just press the button!',
          success: 'You asked the machine to do its job, and it did it. Press it again – it will say hello again, every time!',
        },
        {
          id: 'm6-l1-f2',
          instruction: 'This is a sandwich-making machine. Make a CHEESE sandwich: type cheese into the slot and press the button.',
          machine: {
            name: 'make_sandwich',
            emoji: '🥪',
            params: ['filling'],
            paramKinds: ['text'],
            rule: { kind: 'template', template: 'A {filling} sandwich! 🥪' },
            code: 'def make_sandwich(filling):\n    print("A " + filling + " sandwich! 🥪")',
          },
          mode: 'use',
          targetOutput: 'A cheese sandwich! 🥪',
          hint: 'The slot is called filling. Type the word cheese into it.',
          success: 'Yum! The same machine could make a jam sandwich or a ham sandwich too – you just put in something different.',
        },
        {
          id: 'm6-l1-f3',
          instruction: 'The double machine doubles any number you give it. What must you put in to get 10 out?',
          machine: {
            name: 'double',
            emoji: '✌️',
            params: ['n'],
            paramKinds: ['number'],
            rule: { kind: 'multiply', n: 2 },
            code: 'def double(n):\n    print(n * 2)',
          },
          mode: 'use',
          targetOutput: 10,
          hint: 'Doubling means “two lots of”. Which number, two times, makes 10?',
          success: '5 doubled is 10. You used the machine like a real programmer!',
        },
        {
          id: 'm6-l1-f4',
          instruction: 'The add_ten machine adds 10 to whatever you put in. Make it give out 25.',
          machine: {
            name: 'add_ten',
            emoji: '🔟',
            params: ['n'],
            paramKinds: ['number'],
            rule: { kind: 'add', n: 10 },
            code: 'def add_ten(n):\n    print(n + 10)',
          },
          mode: 'use',
          targetOutput: 25,
          hint: 'Think backwards: 10 is added, so you need a number that is 10 LESS than 25.',
          success: '15 + 10 = 25. Thinking backwards is a great programmer trick!',
        },
        {
          id: 'm6-l1-f5',
          instruction: 'This calculator machine has TWO slots and adds them together. Find two numbers that make 12.',
          machine: {
            name: 'add',
            emoji: '🧮',
            params: ['a', 'b'],
            paramKinds: ['number', 'number'],
            rule: { kind: 'sum' },
            code: 'def add(a, b):\n    print(a + b)',
          },
          mode: 'use',
          targetOutput: 12,
          hint: 'Lots of pairs work! Try 6 and 6, or 10 and 2.',
          success: 'There are many ways to make 12 – and the same machine adds them all. One machine, many jobs done!',
        },
      ],
    },
    {
      type: 'function',
      title: 'Mystery machines',
      intro:
        'Uh-oh, these machines have their writing covered up! 🕵️ Put in a few different things, watch what comes out, and work out each machine’s job.',
      tasks: [
        {
          id: 'm6-l1-f6',
          instruction: 'Test the mystery machine with a few numbers. What is its job?',
          machine: {
            name: 'mystery_machine',
            emoji: '❓',
            params: ['n'],
            paramKinds: ['number'],
            rule: { kind: 'add', n: 3 },
            code: 'def mystery_machine(n):\n    print(n + 3)',
          },
          mode: 'guess',
          question: {
            id: 'm6-l1-f6q',
            kind: 'choice',
            prompt: 'What does the mystery machine do to your number?',
            options: ['Adds 3 to it', 'Doubles it', 'Takes 3 away', 'Always gives back 3'],
            answer: 0,
            hint: 'Put in 1, then 2, then 10. How much bigger is the answer each time?',
            explanation: '1 ➜ 4, 2 ➜ 5, 10 ➜ 13. The answer is always 3 more, so the machine adds 3.',
            concept: 'functions',
            difficulty: 1,
          },
          hint: 'Try small numbers first, like 1 and 2. Compare what goes in with what comes out.',
          success: 'Detective work! You found the rule by testing, looking and comparing.',
        },
        {
          id: 'm6-l1-f7',
          instruction: 'This number zapper does something BIG. Test it, then tell Beep its job.',
          machine: {
            name: 'number_zapper',
            emoji: '⚡',
            params: ['n'],
            paramKinds: ['number'],
            rule: { kind: 'multiply', n: 10 },
            code: 'def number_zapper(n):\n    print(n * 10)',
          },
          mode: 'guess',
          question: {
            id: 'm6-l1-f7q',
            kind: 'choice',
            prompt: 'What does the number zapper do?',
            options: ['Adds 10', 'Multiplies by 10', 'Takes away 10'],
            answer: 1,
            hint: 'Put in 2. Does 12 come out (adding 10) or 20 (times 10)?',
            explanation: '2 ➜ 20 and 5 ➜ 50. Adding 10 would give 12 and 15, so it must multiply by 10.',
            concept: 'functions',
            difficulty: 2,
          },
          hint: 'Test more than one number. Try 2, then 5. Does the answer grow by 10 each time, or get 10 times bigger?',
          success: 'You tested more than once, so you didn’t get tricked. That’s careful thinking!',
        },
        {
          id: 'm6-l1-f8',
          instruction: 'This machine takes a word. Type in your name or a word like “pizza”. What does it do?',
          machine: {
            name: 'echo_machine',
            emoji: '🏔️',
            params: ['word'],
            paramKinds: ['text'],
            rule: { kind: 'template', template: '{word}… {word}… {word}!' },
            code: 'def echo_machine(word):\n    print(word + "… " + word + "… " + word + "!")',
          },
          mode: 'guess',
          question: {
            id: 'm6-l1-f8q',
            kind: 'choice',
            prompt: 'What does the echo machine do with your word?',
            options: ['Says it three times, like an echo in the mountains', 'Says it backwards', 'Turns it into a number'],
            answer: 0,
            hint: 'Count how many times your word comes out.',
            explanation: 'Whatever word goes in, it comes out three times – pizza… pizza… pizza!',
            concept: 'functions',
            difficulty: 1,
          },
          hint: 'Type a short word, press the button, and read the output out loud.',
          success: 'Machines can work with words too, not only numbers!',
        },
        {
          id: 'm6-l1-f9',
          instruction: 'Last mystery! Test this machine, then predict what it will do with a really big number.',
          machine: {
            name: 'mystery_minus',
            emoji: '🔻',
            params: ['n'],
            paramKinds: ['number'],
            rule: { kind: 'subtract', n: 1 },
            code: 'def mystery_minus(n):\n    print(n - 1)',
          },
          mode: 'guess',
          question: {
            id: 'm6-l1-f9q',
            kind: 'number',
            prompt: 'If you put 100 into this machine, what will come out?',
            answer: 99,
            hint: 'Find the rule with small numbers first. 5 ➜ 4, 8 ➜ 7… what is the machine doing?',
            explanation: 'The machine takes away 1 every time, so 100 ➜ 99. Once you know the rule, you can predict ANY answer!',
            concept: 'functions',
            difficulty: 2,
          },
          hint: 'Try 5, then 8. How much smaller is the answer?',
          success: 'You found the rule AND used it to predict. That is real programmer thinking!',
        },
      ],
    },
    {
      type: 'story',
      title: 'Three things every machine has',
      mascot: 'happy',
      picture: '🏷️ ⚙️ 🔘',
      paragraphs: [
        '1️⃣ A NAME, like make_sandwich or double. The name tells us the job.',
        '2️⃣ A JOB – the steps hidden inside, which the machine does for you.',
        '3️⃣ A BUTTON to ask it to work. In programming, pressing the button is called CALLING the function.',
        'Some machines also have slots for things to go in (like the sandwich filling), and they give something back out. We will build all of these ourselves soon! 🛠️',
      ],
    },
    {
      type: 'quiz',
      title: 'Machine check',
      questions: [
        {
          id: 'm6-l1-q1',
          kind: 'choice',
          prompt: 'What is a function?',
          options: [
            'A machine that does one job whenever you ask it',
            'A type of computer screen',
            'A mistake in a program',
            'A very long number',
          ],
          answer: 0,
          hint: 'Think about the washing machine and the coffee machine.',
          reteach:
            'A doorbell is like a function: every time you press it, it does the same job – ding dong! Nobody has to build a new bell each time a visitor comes.',
          explanation: 'A function is a named machine with one job. We can ask it to do that job as many times as we like.',
          concept: 'functions',
          difficulty: 1,
          easier: {
            id: 'm6-l1-q1e',
            kind: 'choice',
            prompt: 'A coffee machine makes coffee every time you press its button. In programming, a machine like this is called a…',
            picture: '☕🔘',
            options: ['function', 'banana', 'keyboard'],
            answer: 0,
            hint: 'It is the new word from today’s lesson!',
            explanation: 'A function – a machine that does its job whenever you ask.',
            concept: 'functions',
            difficulty: 1,
          },
        },
        {
          id: 'm6-l1-q2',
          kind: 'number',
          prompt:
            'You make a sandwich every day for 5 days. The sandwich steps are written inside a make_sandwich machine. How many times do you need to WRITE the steps?',
          picture: '🥪 × 5 days',
          answer: 1,
          hint: 'You build a machine once. After that you just press its button.',
          reteach:
            'When a singer records a song once, you can play it 100 times without the singer singing it again. A function is written once and used many times.',
          explanation: 'Just once! After that you only say make_sandwich each day. That is why programmers love functions: Don’t Repeat Yourself.',
          concept: 'functions',
          difficulty: 2,
          challenge: {
            id: 'm6-l1-q2c',
            kind: 'number',
            prompt:
              'Making a sandwich takes 6 steps. WITHOUT a machine, you write all 6 steps every day for 5 days. How many steps do you write altogether?',
            answer: 30,
            hint: '6 steps, 5 times. That’s 6 + 6 + 6 + 6 + 6.',
            explanation:
              '6 × 5 = 30 steps! With a machine you write the 6 steps once, then just say make_sandwich 5 times. Much less work – and fewer chances for mistakes.',
            concept: 'functions',
            difficulty: 3,
          },
        },
        {
          id: 'm6-l1-q3',
          kind: 'choice',
          prompt: 'Which of these is MOST like a function?',
          options: [
            'A toaster: bread goes in, you press the lever, toast comes out',
            'A rock sitting in the garden',
            'A picture hanging on the wall',
          ],
          answer: 0,
          hint: 'A function has a JOB it does when you ask.',
          reteach:
            'A function always does something when you use it. A rock just sits there – but a lift goes to your floor every time you press a button.',
          explanation: 'The toaster has one job (making toast) and does it every time you ask. That is exactly what a function does.',
          concept: 'functions',
          difficulty: 1,
        },
        {
          id: 'm6-l1-q4',
          kind: 'choice',
          prompt: 'Beep built a machine that doubles numbers. What is the BEST name for it?',
          options: ['double', 'thing', 'stuff2', 'banana'],
          answer: 0,
          hint: 'A good name tells you what the job is.',
          reteach:
            'Think of jars in the kitchen. A jar labelled “sugar” tells you what is inside. A jar labelled “thing” doesn’t help anyone!',
          explanation: '“double” tells everyone the job straight away. Good names make programs easy to read.',
          concept: 'functions',
          difficulty: 1,
        },
        {
          id: 'm6-l1-q5',
          kind: 'number',
          prompt: 'The add_five machine adds 5 to any number. You put in 3. What comes out?',
          picture: '3 ➜ ⚙️ add_five ➜ ❓',
          answer: 8,
          hint: 'The machine’s job is in its name: add five.',
          reteach:
            'It’s like a piggy bank where Grandma always adds 5 coins. If you had 3 coins, after Grandma’s visit you have 3 + 5.',
          explanation: '3 + 5 = 8. The machine always does the same job, so you can work out the answer before you press the button.',
          concept: 'input-output',
          difficulty: 1,
          easier: {
            id: 'm6-l1-q5e',
            kind: 'number',
            prompt: 'The add_one machine adds 1 to any number. You put in 4. What comes out?',
            picture: '4 ➜ ⚙️ add_one ➜ ❓',
            answer: 5,
            hint: 'What is one more than 4?',
            explanation: '4 + 1 = 5. The machine adds one, every time.',
            concept: 'input-output',
            difficulty: 1,
          },
          challenge: {
            id: 'm6-l1-q5c',
            kind: 'number',
            prompt: 'The double machine doubles numbers. 20 came OUT. What number went IN?',
            picture: '❓ ➜ ⚙️ double ➜ 20',
            answer: 10,
            hint: 'Think backwards: which number, doubled, makes 20?',
            explanation: '10 doubled is 20. Running a machine backwards in your head is a super-skill!',
            concept: 'input-output',
            difficulty: 3,
          },
        },
      ],
    },
  ],
  teachBack: {
    prompt: 'Can you explain what a function is to a friend who has never heard of programming?',
    keyIdeas: [
      {
        label: 'A function is like a machine with a job',
        words: ['machine', 'job', 'task', 'does something', 'does a thing', 'washing', 'coffee', 'toaster', 'calculator'],
      },
      {
        label: 'You can use it whenever you ask, again and again',
        words: ['whenever', 'again', 'over and over', 'many times', 'lots of times', 'every time', 'any time', 'reuse', 'repeat', 'ask'],
      },
      {
        label: 'It has a name that tells you the job',
        words: ['name', 'called', 'label'],
      },
      {
        label: 'It saves writing the same steps again',
        words: ['once', 'save', "don't have to", 'dont have to', "don't repeat", 'same steps', 'less work', 'quicker', 'faster', 'easier', 'lazy'],
      },
    ],
    minIdeas: 2,
    cards: [
      'A function is like a machine that does one job.',
      'We give the machine a name, like make_sandwich.',
      'We write its steps only once.',
      'Then we can ask it to do its job whenever we want, as many times as we like.',
    ],
    distractorCards: [
      'A function can only be used one time.',
      'You must write all the steps again every time you use it.',
    ],
    guided: [
      {
        id: 'm6-l1-tb1',
        kind: 'choice',
        prompt: 'A function is most like…',
        options: ['a machine that does a job when you ask', 'a sleepy cat'],
        answer: 0,
        hint: 'Remember the washing machine!',
        explanation: 'A function is a machine with a job.',
      },
      {
        id: 'm6-l1-tb2',
        kind: 'choice',
        prompt: 'How many times can you use a function?',
        options: ['Only once', 'As many times as you like'],
        answer: 1,
        hint: 'How many times can you press the coffee machine’s button?',
        explanation: 'As many times as you like – that’s what makes functions so useful.',
      },
      {
        id: 'm6-l1-tb3',
        kind: 'choice',
        prompt: 'Why do programmers build functions?',
        options: ['So they don’t have to write the same steps again and again', 'To make the computer slower'],
        answer: 0,
        hint: 'Think about writing the sandwich steps every single day.',
        explanation: 'Write the steps once, use them many times: Don’t Repeat Yourself!',
      },
    ],
    example:
      'A function is like a machine that does one job, like a coffee machine making coffee. You give it a name and write its steps once. Then you can ask it to do its job whenever you want, again and again, so you don’t have to write the same steps every time.',
  },
  guide: {
    objective:
      'By the end, your child can explain that a function is a named “machine” that does one job whenever we ask, give everyday examples of such machines, work out a mystery machine’s rule by testing it, and say why programmers build functions (so they don’t have to repeat the same steps).',
    minutes: 30,
    materials: [
      'A shoebox or cereal box to turn into a pretend “machine” (cut a slot in the top and a hole near the bottom)',
      'Small pieces of paper and a pen',
      'Some real machines to point at: a toaster, kettle, washing machine, or the calculator on a phone',
    ],
    parentNotes: [
      {
        term: 'Function',
        meaning:
          'A small, named block of instructions inside a program that does one job. You write it once and can use it again and again. We call it a “machine” with the children.',
      },
      {
        term: 'Calling a function',
        meaning:
          'Asking the function to do its job – like pressing the button on a machine. In Python you call a function by writing its name followed by round brackets, for example say_hello().',
      },
      {
        term: 'Input and output',
        meaning:
          'Input is what you put into the machine (a number or a word). Output is what comes out. Some functions need no input at all.',
      },
      {
        term: 'Parameter',
        meaning:
          'The name of an input slot on a function, such as filling on the sandwich machine. Your child will learn this word properly in Lesson 3; today it is just “the slot”.',
      },
      {
        term: 'def and print (seen on the machines)',
        meaning:
          'The machines show real Python code. def is short for “define”, which means “build a new function”. print means “show this on the screen”. Your child does not need to read the code yet – that is next lesson.',
      },
      {
        term: 'Don’t Repeat Yourself (DRY)',
        meaning:
          'A famous programmer motto. If you notice you are writing the same steps again and again, put them in a function and use the function instead.',
      },
      {
        term: 'Mystery machine / guess the rule',
        meaning:
          'A game where the instructions inside the machine are hidden. Your child tests inputs, looks at the outputs, and works out the rule. This trains careful testing and pattern spotting.',
      },
    ],
    script: [
      'Today we are going to meet some magic machines. But first, let’s look around our house. Can you find a machine that does a job for us? (Toaster, washing machine, kettle, microwave…)',
      'Look at the washing machine. When we use it, do we tell it how to wash every sock? No! We put the clothes in and press a button. The machine already knows the steps.',
      'Programmers build machines like this inside their programs. They are called FUNCTIONS. A function is a machine that does one particular job whenever you ask it.',
      'Why do they bother? Imagine telling me every single step of making a sandwich, every day for a whole year. Boring! And you might forget a step. So programmers write the steps ONCE, put them in a machine, and give the machine a name, like make_sandwich.',
      'After that, they only have to say the name, and the machine does all the steps. Programmers even have a motto: Don’t Repeat Yourself.',
      'The name is important too. If a machine is called double, we can guess it doubles numbers. A good name tells us the job.',
      'On the screen, you are going to use some machines. Some need you to put something in, like a number or a word. Then press the button and see what comes out.',
      'After that, some machines will have their writing covered up. You will be a detective: test them with different things, look at what comes out, and work out their secret job.',
      'At the end, you will be the teacher and explain to me what a function is.',
    ],
    demonstrate: [
      'Before the screen, make a shoebox “machine”. Write “double” on it. Your child writes a number on paper and posts it in the slot; you secretly write double that number and push it out of the bottom hole. Swap roles.',
      'On screen, open the first machine (say_hello) and press the button twice. Point out that it does the same job every time.',
      'On the sandwich machine, show that typing jam instead of cheese gives a different sandwich – the same machine, a different input.',
      'On the double machine, think out loud: “I need 10 to come out. What doubled makes 10? Let me try 5.”',
      'On the first mystery machine, model good testing: try 1, then 2, then 10, and say out loud what changes each time.',
    ],
    questions: [
      {
        level: 'basic',
        q: 'What is a function?',
        answer: 'A machine (a named set of instructions) that does one job whenever we ask it.',
      },
      {
        level: 'basic',
        q: 'Name three machines in our house that do one job when we ask.',
        answer: 'Any three, such as toaster (makes toast), kettle (boils water), washing machine (washes clothes), doorbell (rings).',
      },
      {
        level: 'thinking',
        q: 'Why do programmers put steps inside a function instead of writing them out every time?',
        answer:
          'So they only write the steps once. It saves time, keeps the program short, and means fewer mistakes. If the steps need changing, they only change them in one place.',
      },
      {
        level: 'thinking',
        q: 'Why is “double” a better name than “thing” for a machine that doubles numbers?',
        answer: 'Because the name tells you the job. Anyone reading the program knows what it does without looking inside.',
      },
      {
        level: 'application',
        q: 'The add_ten machine gave out 30. What number went in?',
        answer: '20, because 20 + 10 = 30. Encourage them to “think backwards”.',
      },
      {
        level: 'application',
        q: 'Invent a machine for our house. What is its name, what goes in, and what comes out?',
        answer:
          'Any sensible answer, for example: name “make_juice”, oranges go in, orange juice comes out. Check that the name matches the job.',
      },
      {
        level: 'challenge',
        q: 'A mystery machine turns 1 into 10. Can you be sure the rule is “times 10”?',
        answer:
          'No! It could also be “add 9”. You need to test more inputs (for example 2: times 10 gives 20, add 9 gives 11). One test is not enough to be sure.',
      },
    ],
    mistakes: [
      {
        mistake: 'Thinking a function can only be used once.',
        why: 'In real life some things get “used up”, like a match or a sweet.',
        fix: 'Press the say_hello button five times together and count the hellos. A machine is not used up – it works every time you ask.',
      },
      {
        mistake: 'Guessing a mystery machine’s rule after only one test.',
        why: 'One test often fits several rules (1 ➜ 10 could be “add 9” or “times 10”).',
        fix: 'Make a rule: always test at least three different inputs before you decide. Write them in a little table: IN | OUT.',
      },
      {
        mistake: 'Thinking the machine is clever and “knows” what you want.',
        why: 'Children imagine computers think like people.',
        fix: 'Remind them of Beep: a machine only does the steps someone put inside it. The double machine cannot suddenly add 3.',
      },
      {
        mistake: 'Giving machines silly or vague names like “thing” or “abc”.',
        why: 'Children don’t yet see that other people (and their future self) will read the name.',
        fix: 'Play “what does it do?”: you say a name, they guess the job. Show that “make_toast” is easy to guess and “xyz” is impossible.',
      },
    ],
    offline: [
      'Human Function Machine: one person is the machine and secretly picks a rule (for example “add 2”). The other posts numbers on paper into the shoebox slot and gets answers back, then guesses the rule. Swap roles.',
      'Machine Hunt: walk around the house and list every machine you find. For each, write its NAME, what goes IN, and what comes OUT (kettle: cold water in, hot water out).',
      'Word Machines: the “machine” changes words, for example adds “-y” (sun ➜ sunny) or says the word twice. The other person guesses the rule.',
    ],
    exercises: [
      'Complete all five “Try the magic machines” tasks on screen. For the double and add_ten machines, ask them to say their answer BEFORE pressing the button.',
      'Complete the four mystery machines. For each one, ask them to write a small IN | OUT table with at least three tests before choosing an answer.',
      'Ask: “Which machine on screen would you use to make 40 out of 4?” (the number zapper).',
    ],
    homework: [
      'Draw three machines you would like to have (for example a homework-checking machine). For each, write its name, what goes in and what comes out.',
      'Play Human Function Machine with another family member and try to stump them with a tricky rule.',
      'Find one machine at home and explain to someone why it is like a function.',
    ],
    checklist: [
      'Can explain in their own words that a function is a machine that does one job when asked.',
      'Can give at least three everyday examples of “machines”.',
      'Can say why programmers use functions (write once, use many times – Don’t Repeat Yourself).',
      'Can work out a mystery machine’s rule by testing several inputs.',
      'Can predict an output before pressing the button (for example, add_five with 3 gives 8).',
    ],
    ifStuck:
      'Use a TV remote. Each button is like a function: the “volume up” button does the same job every time you press it. Somebody built that job into the remote once, and now anyone can just press the button – they don’t need to know how it works inside. The button even has a label (a name!) that tells you its job. Then go back to the screen and point out that each machine is like one button on a remote.',
    extension:
      'Ask them to invent a tricky two-step machine, such as “double it, then add 1” (3 ➜ 7, 5 ➜ 11). Play guess-the-rule with it. Then ask: what would a good name for this machine be? (For example double_plus_one.)',
  },
};

export default lesson;
