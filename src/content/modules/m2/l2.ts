import type { Lesson } from '../../types';

/**
 * MODULE 2 · LESSON 2 – WHAT GOES IN, WHAT COMES OUT
 * Input ➡️ Process ➡️ Output: toasters, juicers, washing machines, calculators… and computers.
 */
const lesson: Lesson = {
  id: 'm2-l2',
  moduleId: 'm2',
  title: 'What Goes In, What Comes Out',
  emoji: '🍞',
  summary: 'Every machine takes something IN, follows its steps, and gives something OUT. Computers too!',
  concepts: ['input-output', 'algorithms', 'sequencing'],
  steps: [
    {
      type: 'story',
      title: 'Beep’s toaster surprise',
      mascot: 'surprised',
      picture: '🍞 ➡️ 🔥 ➡️ 🥪',
      paragraphs: [
        'Beep found a toaster in the kitchen. Beep puts in soft bread… and out pops crunchy toast! 🍞',
        'What goes IN is called the INPUT. Here, the input is the bread.',
        'What the machine DOES is called the PROCESS. The toaster heats the bread. The process is the machine’s algorithm – its list of steps.',
        'What comes OUT is called the OUTPUT. Here, the output is toast!',
        'INPUT ➡️ PROCESS ➡️ OUTPUT. Once you know this pattern, you will see it everywhere.',
      ],
    },
    {
      type: 'examples',
      title: 'In ➡️ Process ➡️ Out',
      intro: 'Every one of these machines has an input, a process and an output.',
      cards: [
        { emoji: '🍞', title: 'Toaster', text: 'IN: bread. PROCESS: heat it up. OUT: toast.' },
        { emoji: '🍊', title: 'Juicer', text: 'IN: oranges. PROCESS: squeeze them. OUT: orange juice.' },
        {
          emoji: '🧺',
          title: 'Washing machine',
          text: 'IN: dirty clothes and soap. PROCESS: wash, rinse, spin. OUT: clean (but wet!) clothes.',
        },
        { emoji: '🧮', title: 'Calculator', text: 'IN: 2, +, 3. PROCESS: add the numbers. OUT: 5 on the screen.' },
        { emoji: '🥤', title: 'Blender', text: 'IN: banana, strawberries and milk. PROCESS: whizz them up. OUT: a smoothie.' },
        {
          emoji: '🎮',
          title: 'Game controller',
          text: 'IN: you press the jump button. PROCESS: the game works out the jump. OUT: your character jumps on the screen.',
        },
      ],
    },
    {
      type: 'quiz',
      title: 'Input, process or output?',
      intro: 'Look at each machine. What goes in? What does it do? What comes out?',
      questions: [
        {
          id: 'm2-l2-q1',
          kind: 'choice',
          prompt: 'In a juicer, what is the INPUT?',
          picture: '🍊🍊 ➡️ ⚙️ ➡️ 🧃',
          options: ['The juice', 'The oranges', 'The squeezing'],
          answer: 1,
          hint: 'The input is what you put in at the very start.',
          reteach:
            'In a pencil sharpener, the blunt pencil goes IN and the sharp pencil comes OUT. The input is always what you put in first.',
          explanation: 'The oranges go in first, so they are the input. Squeezing is the process, and juice is the output.',
          concept: 'input-output',
          difficulty: 1,
          easier: {
            id: 'm2-l2-q1e',
            kind: 'choice',
            prompt: 'You drop a coin INTO a piggy bank. Is the coin an input or an output?',
            picture: '🪙 ➡️ 🐷',
            options: ['Input', 'Output'],
            answer: 0,
            hint: 'Is the coin going in or coming out?',
            explanation: 'The coin goes IN, so it is an input.',
            concept: 'input-output',
            difficulty: 1,
          },
        },
        {
          id: 'm2-l2-q2',
          kind: 'choice',
          prompt: 'In a washing machine, what is the OUTPUT?',
          picture: '👕🧦 ➡️ 🧺 ➡️ ❓',
          options: ['Dirty clothes', 'Soap', 'Clean clothes', 'Spinning'],
          answer: 2,
          hint: 'What do you take out at the very end?',
          reteach:
            'A dishwasher takes dirty plates in and gives clean plates out. The output is what you get back at the end.',
          explanation:
            'Clean clothes come out at the end – that’s the output. Dirty clothes and soap are inputs, and spinning is part of the process.',
          concept: 'input-output',
          difficulty: 1,
        },
        {
          id: 'm2-l2-q3',
          kind: 'number',
          prompt: 'You type 7 + 5 into a calculator. What number is the OUTPUT?',
          picture: '7 ➕ 5 = ❓',
          answer: 12,
          hint: 'The calculator’s process is adding. Add the two inputs together.',
          reteach:
            'If you have 7 marbles and a friend gives you 5 more, you count them all together. The total is what “comes out”.',
          explanation: 'The inputs are 7 and 5, the process is adding, and the output is 12.',
          concept: 'input-output',
          difficulty: 1,
        },
        {
          id: 'm2-l2-q4',
          kind: 'choice',
          prompt: 'In a toaster, which part is the PROCESS?',
          picture: '🍞 ➡️ 🔥 ➡️ 🥪',
          options: ['The bread', 'Heating the bread', 'The toast'],
          answer: 1,
          hint: 'The process is what the machine DOES. It is an action.',
          reteach:
            'In a hairdryer, wet hair goes in and dry hair comes out. The process in the middle is blowing warm air.',
          explanation: 'Heating is what the toaster does to the bread. Bread is the input and toast is the output.',
          concept: 'input-output',
          difficulty: 1,
        },
      ],
    },
    {
      type: 'story',
      title: 'Computers work the same way!',
      mascot: 'happy',
      picture: '⌨️🖱️🎤 ➡️ 💻 ➡️ 🖥️🔊🖨️',
      paragraphs: [
        'A computer is a machine too. It has inputs and outputs, just like a toaster.',
        'INPUTS come from things like the keyboard, the mouse, a touch screen or a microphone. 🎤',
        'OUTPUTS go to things like the screen, the speakers or a printer. 🖨️',
        'In the middle is the PROCESS: the algorithm a programmer wrote. Same input + same algorithm = the same output, every time.',
        'When you write programs, you will always ask three questions: What goes in? What steps happen? What comes out?',
      ],
    },
    {
      type: 'order',
      title: 'Inside the machine',
      intro: 'Each machine follows an algorithm. Put the steps in order: input first, then the process, then the output!',
      tasks: [
        {
          id: 'm2-l2-o1',
          title: 'The toaster',
          emoji: '🍞',
          steps: [
            'Put a slice of bread in the toaster',
            'Push the lever down',
            'The toaster heats the bread',
            'The toast pops up',
            'Spread butter on the toast',
          ],
          distractors: ['Put the butter in the toaster'],
          hint: 'The bread (the input) must go in before anything can happen.',
          explanation:
            'Input: bread goes in. Process: lever down, the toaster heats it. Output: toast pops up – and THEN you can butter it.',
        },
        {
          id: 'm2-l2-o2',
          title: 'The calculator',
          emoji: '🧮',
          steps: [
            'Type the number 8',
            'Press the + button',
            'Type the number 4',
            'Press the = button',
            'The calculator adds 8 and 4',
            'The screen shows 12',
          ],
          hint: 'Type the sum the way you would say it out loud: “8 plus 4 equals…”.',
          explanation:
            'The inputs (8, +, 4, =) go in first. Pressing = starts the process (adding). The output, 12, appears on the screen last.',
        },
        {
          id: 'm2-l2-o3',
          title: 'The washing machine',
          emoji: '🧺',
          steps: [
            'Put the dirty clothes in the drum',
            'Close the door and press Start',
            'Wash: swish the clothes in soapy water',
            'Rinse: wash the soap away with clean water',
            'Spin: whizz round fast to squeeze out the water',
            'Take out the clean clothes',
          ],
          distractors: ['Add a chocolate bar to the drum'],
          hint: 'The process has three parts: wash, rinse, spin. Which one gets rid of the soap? Which one gets rid of the water?',
          explanation:
            'Clothes go in (input). The process is wash, then rinse away the soap, then spin out the water. Clean clothes come out (output).',
        },
        {
          id: 'm2-l2-o4',
          title: 'The juicer',
          emoji: '🍊',
          steps: [
            'Wash the oranges',
            'Cut each orange in half',
            'Press the orange halves onto the juicer',
            'The juicer squeezes out the juice',
            'Pour the juice into a glass',
            'Drink it! 😋',
          ],
          distractors: ['Squeeze the glass'],
          hint: 'You wash fruit before you cut it, and you need juice before you can pour it.',
          explanation:
            'Prepare the input (wash and cut), feed it in, the machine squeezes (process), and juice comes out (output) for you to pour and drink.',
        },
      ],
    },
    {
      type: 'story',
      title: 'Mystery machines',
      mascot: 'thinking',
      picture: '2 ➡️ ❓📦 ➡️ 4',
      paragraphs: [
        'Sometimes you can’t see inside a machine. It is a mystery box! 📦',
        'But you can still be a detective. Put something in, and look at what comes out.',
        'Beep tries a mystery machine: 2 goes in, 4 comes out. 5 goes in, 10 comes out. 🤔',
        'Aha! Each output is double the input. The machine’s secret algorithm is “double the number”. We worked it out just from the inputs and outputs!',
      ],
    },
    {
      type: 'quiz',
      title: 'Machine detective',
      intro: 'Use what you know about inputs, processes and outputs to solve these.',
      questions: [
        {
          id: 'm2-l2-q5',
          kind: 'number',
          prompt: 'Mystery machine: 1 ➡️ 3, 2 ➡️ 4, 5 ➡️ 7. What comes OUT if you put 10 IN?',
          picture: '1➡️3   2➡️4   5➡️7   10➡️❓',
          answer: 12,
          hint: 'Compare each input with its output. How much bigger is the output every time?',
          reteach:
            'A lift that always goes up 2 floors: get in on floor 1, get out on floor 3. Get in on floor 5, get out on floor 7. The rule never changes.',
          explanation: 'Every output is the input plus 2. So 10 + 2 = 12.',
          concept: 'input-output',
          difficulty: 2,
          easier: {
            id: 'm2-l2-q5e',
            kind: 'number',
            prompt: 'Mystery machine: 1 ➡️ 2, 3 ➡️ 4, 6 ➡️ 7. What comes OUT if you put 8 IN?',
            picture: '1➡️2   3➡️4   6➡️7   8➡️❓',
            answer: 9,
            hint: 'Each output is just a tiny bit bigger than its input.',
            explanation: 'The machine adds 1 every time. 8 + 1 = 9.',
            concept: 'input-output',
            difficulty: 1,
          },
          challenge: {
            id: 'm2-l2-q5c',
            kind: 'number',
            prompt: 'Super mystery machine: 1 ➡️ 1, 2 ➡️ 4, 3 ➡️ 9, 4 ➡️ 16. What comes OUT if you put 5 IN?',
            picture: '1➡️1   2➡️4   3➡️9   4➡️16   5➡️❓',
            answer: 25,
            hint: 'It is not adding the same amount each time. Try multiplying the input by something…',
            explanation: 'The machine multiplies the number by itself: 2×2=4, 3×3=9, 4×4=16, so 5×5=25.',
            concept: 'input-output',
            difficulty: 3,
          },
        },
        {
          id: 'm2-l2-q6',
          kind: 'choice',
          prompt: 'Which of these is an INPUT for a computer?',
          options: ['The screen showing a picture', 'Typing on the keyboard', 'Music from the speakers', 'A printed page'],
          answer: 1,
          hint: 'An input is something YOU give to the computer.',
          reteach:
            'When you talk to a friend, your words go INTO their ears (input), and their answer comes OUT of their mouth (output).',
          explanation: 'Typing sends letters INTO the computer, so the keyboard is an input. The others come OUT of the computer.',
          concept: 'input-output',
          difficulty: 1,
          easier: {
            id: 'm2-l2-q6e',
            kind: 'choice',
            prompt: 'You speak into a microphone 🎤 and the computer hears you. Is your voice an input or an output?',
            options: ['Input', 'Output'],
            answer: 0,
            hint: 'Is your voice going into the computer or coming out of it?',
            explanation: 'Your voice goes INTO the computer, so it is an input.',
            concept: 'input-output',
            difficulty: 1,
          },
        },
        {
          id: 'm2-l2-q7',
          kind: 'choice',
          prompt: 'Which of these is an OUTPUT from a computer?',
          options: ['Clicking the mouse', 'Speaking into the microphone', 'Sound coming out of the speakers', 'Tapping the touch screen'],
          answer: 2,
          hint: 'An output is something the computer gives back to you.',
          reteach:
            'A doorbell: you press the button (input) and it goes ding-dong (output). The sound is what comes out.',
          explanation: 'Sound comes OUT of the speakers, so it is an output. The others are things you put IN.',
          concept: 'input-output',
          difficulty: 1,
        },
        {
          id: 'm2-l2-q8',
          kind: 'choice',
          prompt: 'Beep puts two slices of the same bread into the same toaster on the same setting, one after the other. What happens?',
          picture: '🍞 ➡️ 🔥 ➡️ ❓   🍞 ➡️ 🔥 ➡️ ❓',
          options: [
            'Both come out as the same kind of toast',
            'The second one turns into a pizza',
            'The second one comes out as plain bread',
          ],
          answer: 0,
          hint: 'Same input, same process…',
          reteach:
            'If you press 2 + 2 on a calculator today and again tomorrow, you get 4 both times. Machines don’t change their minds!',
          explanation:
            'Same input + same algorithm = same output. That is why we can trust machines and computers to do a job again and again.',
          concept: 'algorithms',
          difficulty: 2,
        },
        {
          id: 'm2-l2-q9',
          kind: 'choice',
          prompt:
            'A sandwich robot gives you a sandwich with NO cheese inside, even though you asked for cheese. The bread and butter are fine. What might be wrong?',
          picture: '🍞🧈❓🧀',
          options: [
            'No cheese went in (input), or the step that adds cheese is missing (process)',
            'The sandwich is too tasty',
            'Sandwich robots can never use cheese',
          ],
          answer: 0,
          hint: 'If something is missing from the output, check what went IN and what steps were followed.',
          reteach:
            'If your smoothie has no banana taste, either nobody put a banana in the blender, or the banana was left on the side. Check the input and the steps!',
          explanation:
            'When an output is wrong, a programmer checks the input AND the process. Either the cheese never went in, or the algorithm forgot the “add cheese” step.',
          concept: 'debugging',
          difficulty: 2,
        },
      ],
    },
  ],
  teachBack: {
    prompt: 'Can you explain INPUT, PROCESS and OUTPUT to a friend, using a machine from your house?',
    keyIdeas: [
      {
        label: 'Input is what goes in',
        words: ['input', 'goes in', 'go in', 'put in', 'puts in', 'going in', 'you give', 'in goes'],
      },
      {
        label: 'Process is what the machine does (its steps)',
        words: ['process', 'does something', 'changes', 'steps', 'algorithm', 'works on', 'heats', 'mixes', 'squeezes', 'adds', 'washes'],
      },
      {
        label: 'Output is what comes out',
        words: ['output', 'comes out', 'come out', 'coming out', 'get out', 'gives back', 'result', 'pops out', 'answer'],
      },
    ],
    minIdeas: 2,
    cards: [
      'The input is what goes into the machine.',
      'The process is what the machine does to it – its algorithm.',
      'The output is what comes out at the end.',
      'For a toaster: bread goes in, it gets heated, and toast comes out.',
    ],
    distractorCards: ['The output always goes in first.', 'Machines don’t need any input at all.'],
    guided: [
      {
        id: 'm2-l2-tb1',
        kind: 'choice',
        prompt: 'For a toaster, what is the input?',
        options: ['Bread', 'Toast', 'Heat'],
        answer: 0,
        hint: 'What do you put in first?',
        explanation: 'Bread goes in, so bread is the input.',
      },
      {
        id: 'm2-l2-tb2',
        kind: 'choice',
        prompt: 'What do we call what the machine DOES?',
        options: ['The process', 'The output', 'The plug'],
        answer: 0,
        hint: 'Input ➡️ ??? ➡️ Output',
        explanation: 'The process is what happens in the middle – the machine’s algorithm.',
      },
      {
        id: 'm2-l2-tb3',
        kind: 'choice',
        prompt: 'For a computer, which is an output?',
        options: ['A picture on the screen', 'Typing on the keyboard'],
        answer: 0,
        hint: 'Which one comes out of the computer?',
        explanation: 'The screen shows things the computer gives back to you – that is output.',
      },
    ],
    example:
      'Input is what goes in, like bread in a toaster. The process is what the machine does to it, like heating the bread. The output is what comes out at the end: crunchy toast! Computers work the same way.',
  },
  guide: {
    objective:
      'By the end, your child can name the input, process and output of everyday machines and of a computer, put a machine’s steps in order, and work out a simple “mystery machine” rule from its inputs and outputs.',
    minutes: 35,
    materials: [
      'A real toaster, kettle or calculator to point at (no need to switch it on)',
      'A shoebox with a slot cut in each end to be a “mystery machine”',
      'Paper, a pen and a few small objects or number cards',
    ],
    parentNotes: [
      {
        term: 'Input',
        meaning:
          'Whatever goes into a machine or program. For a toaster it is bread; for a computer it is what you type, click, tap or say.',
      },
      {
        term: 'Process',
        meaning:
          'What the machine does to the input – its algorithm (its steps). For a toaster it is heating; for a calculator it is adding or multiplying.',
      },
      {
        term: 'Output',
        meaning: 'What comes out at the end. For a toaster it is toast; for a computer it is what appears on the screen, comes out of the speakers or gets printed.',
      },
      {
        term: 'Input device / output device',
        meaning:
          'Computer parts for getting information in (keyboard, mouse, touch screen, microphone) or out (screen, speakers, printer).',
      },
      {
        term: 'Algorithm',
        meaning: 'The list of steps, in order, that a machine or program follows. Here, it is the “process” in the middle.',
      },
    ],
    script: [
      'Today we are going to look at machines in a new way – like a programmer does.',
      'Let’s look at the toaster. What do we put IN? (Bread.) What does the toaster DO? (It heats it.) What comes OUT? (Toast!)',
      'Programmers have special words for these three parts. What goes in is the INPUT. What the machine does is the PROCESS. What comes out is the OUTPUT.',
      'Let’s try another one. A juicer: oranges are the input, squeezing is the process, and juice is the output. Can you do the washing machine?',
      'The process is really an algorithm – a list of steps. A washing machine always washes, then rinses, then spins. Always in that order.',
      'Computers are machines too. The keyboard, mouse and microphone are how things get IN. The screen and speakers are how things come OUT. In the middle is the program a programmer wrote.',
      'Here is a cool thing: the same input and the same algorithm always give the same output. That’s why a calculator always says 2 + 2 = 4.',
      'At the end there are mystery machines. You can’t see inside them, but you can be a detective: look at what goes in and what comes out, and work out the secret rule.',
      'Finally, you will be the teacher and explain input, process and output to me using a machine from our house.',
    ],
    demonstrate: [
      'Walk around the kitchen together and point at three machines. For each one, ask: what goes in, what does it do, what comes out?',
      'On a calculator, type 7 + 5 = slowly. Say “input, input, input… process… output!” as you press each key and see the answer.',
      'Show the first quiz on screen and read the picture together (🍊 ➡️ ⚙️ ➡️ 🧃).',
      'Play “mystery machine” with the shoebox: your child posts a number card in, you secretly add 2 and post the answer out. Repeat until they guess the rule.',
    ],
    questions: [
      {
        level: 'basic',
        q: 'What is the input, process and output of a toaster?',
        answer: 'Input: bread. Process: heating. Output: toast.',
      },
      {
        level: 'basic',
        q: 'Name one input device and one output device on a computer.',
        answer: 'Input: keyboard, mouse, touch screen, microphone, camera. Output: screen, speakers, printer, headphones.',
      },
      {
        level: 'thinking',
        q: 'Why does a calculator always give the same answer to 2 + 2?',
        answer: 'Because the input is the same and the process (the algorithm for adding) is the same, so the output is always the same.',
      },
      {
        level: 'thinking',
        q: 'Is the “spin” in a washing machine an input, a process or an output?',
        answer: 'It is part of the process – it is something the machine does to the clothes.',
      },
      {
        level: 'application',
        q: 'What are the input, process and output when you play a video game and press “jump”?',
        answer: 'Input: pressing the button. Process: the game works out the jump. Output: the character jumps on screen (and maybe a sound plays).',
      },
      {
        level: 'application',
        q: 'Invent a machine that doesn’t exist yet. What is its input, process and output?',
        answer: 'Any creative answer that has all three, e.g. a homework machine: input = a question, process = think about it, output = an answer.',
      },
      {
        level: 'challenge',
        q: 'A mystery machine turns 3 into 7, and 5 into 11. What is its rule? What does 10 become?',
        answer: 'Double the number and add 1 (3×2+1=7, 5×2+1=11). So 10 becomes 21.',
      },
    ],
    mistakes: [
      {
        mistake: 'Calling the machine itself the input (“the input is the toaster”).',
        why: 'The machine is the most visible thing, so children name it first.',
        fix: 'Use your hands: “What goes INTO my hand?” (input) “What do my hands do?” (process) “What comes OUT?” (output). The machine is the hands.',
      },
      {
        mistake: 'Mixing up input and output for computers (saying the screen is an input).',
        why: 'Touch screens are both: you tap them (input) and they show pictures (output).',
        fix: 'Ask “is the information going into the computer or coming out of it?” A touch screen does both jobs – that is a great thing to discover!',
      },
      {
        mistake: 'Guessing a mystery-machine rule from only one example.',
        why: 'With one example many rules fit (2 ➡️ 4 could be “add 2” or “double”).',
        fix: 'Always test the rule on every example. Show how 2 ➡️ 4 and 5 ➡️ 10 rule out “add 2”.',
      },
    ],
    offline: [
      'Mystery machine box: one person secretly chooses a rule (add 3, double, take away 1) and “processes” numbers posted through the shoebox. The other guesses the rule.',
      'Kitchen detectives: draw three boxes (IN ➡️ PROCESS ➡️ OUT) for five machines in the house – kettle, fridge, washing machine, toaster, microwave.',
      'Human calculator: your child is the machine. You give inputs (two numbers), they do the process (add) and say the output out loud.',
    ],
    exercises: [
      'Complete the first quiz and say input, process and output out loud for each picture.',
      'Put the four machine algorithms in order on screen, leaving out the silly cards.',
      'Solve the mystery machines in the final quiz, then invent one for your parent to solve.',
    ],
    homework: [
      'Find five machines at home and write their input, process and output in a table.',
      'Make up two mystery-machine rules and test them on someone in your family.',
      'Look at a phone or tablet and list all the inputs (ways in) and outputs (ways out) you can find.',
    ],
    checklist: [
      'Can name the input, process and output of a toaster, a juicer and a calculator.',
      'Can name at least two computer input devices and two output devices.',
      'Understands that the process is the machine’s algorithm (its ordered steps).',
      'Can work out an “add” or “double” mystery-machine rule from several examples.',
      'Knows that the same input and the same process always give the same output.',
    ],
    ifStuck:
      'Use a sandwich shop. You (the customer) give your order – that is the input. The shop worker makes it following the recipe – that is the process. You get your sandwich – that is the output. Act it out with your child as the shop worker, then go back to the toaster.',
    extension:
      'Chain two machines together: the output of one becomes the input of the next. For example, a juicer’s juice goes into a freezer to become an ice lolly. Ask your child to design a chain of three “number machines” (add 2, then double, then take away 1) and work out what comes out for an input of 5. (Answer: 13.)',
  },
};

export default lesson;
