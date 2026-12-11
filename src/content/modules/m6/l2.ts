import type { Lesson } from '../../types';

/**
 * M6 · L2 – BUILD & CALL YOUR OWN
 * Defining a function with def, calling it, forgetting to call it, calling it many times.
 */
const lesson: Lesson = {
  id: 'm6-l2',
  moduleId: 'm6',
  title: 'Build & Call Your Own',
  emoji: '🛠️',
  summary: 'Build your very own machine in Python with def – then press its button by calling it!',
  concepts: ['functions', 'python-basics', 'debugging'],
  steps: [
    {
      type: 'story',
      title: 'Building vs. pressing the button',
      mascot: 'happy',
      picture: '🛠️ ➜ 🔘',
      paragraphs: [
        'Last time we USED machines. Today we BUILD our own! 🛠️',
        'Every machine has two moments. First somebody BUILDS it and puts the job inside. Later somebody PRESSES THE BUTTON to make it work.',
        'In Python, building a machine is called DEFINING a function. We use the word def.',
        'Pressing the button is called CALLING the function. We write the machine’s name with round brackets, like say_hello().',
        'Building a machine does not switch it on. Only calling it does!',
      ],
    },
    {
      type: 'examples',
      title: 'Build first, use later',
      intro: 'In real life, building something and using it are two different moments. 🕐',
      cards: [
        {
          emoji: '📝',
          title: 'A recipe card',
          text: 'Writing a pancake recipe is like DEFINING. Actually cooking pancakes from the card is like CALLING. You can cook from the same card every Sunday!',
        },
        {
          emoji: '🐶',
          title: 'Teaching a dog a trick',
          text: 'First you teach your dog what “sit” means (defining). After that, every time you say “Sit!”, the dog does it (calling).',
        },
        {
          emoji: '🔔',
          title: 'A doorbell',
          text: 'An electrician puts the doorbell in once (defining). Every visitor presses it to make it ring (calling).',
        },
        {
          emoji: '🎤',
          title: 'Recording a song',
          text: 'A singer records a song once (defining). You press play whenever you want to hear it (calling).',
        },
      ],
    },
    {
      type: 'walkthrough',
      title: 'Your first machine: say_hello',
      intro: 'Here is a tiny Python program that builds a machine and then calls it. Let’s read it line by line, then press Run!',
      code: 'def say_hello():\n    print("Hello!")\n\nsay_hello()',
      lines: [
        'def means “define” – we are BUILDING a new machine. Its name is say_hello. The empty brackets () mean it needs no inputs. The colon : means “here comes the machine’s job”.',
        'This line is pushed in by 4 spaces. That shows it is INSIDE the machine – it is the machine’s job. The job is to print (show on the screen) the words Hello!',
        'An empty line to keep things tidy. It separates building the machine from using it.',
        'Now we CALL the machine: its name, then (). This presses the button! Python jumps into the machine, does its job, and Hello! appears on the screen.',
      ],
    },
    {
      type: 'story',
      title: 'Two important secrets',
      mascot: 'surprised',
      picture: '🤫',
      paragraphs: [
        'Secret 1: If you build a machine but never call it, NOTHING happens. 😶 The machine just sits there waiting, like a recipe card nobody cooks from.',
        'Secret 2: You can call a machine as many times as you like. Call it three times and it does its job three times! 🔁',
        'Also: Python reads your program from top to bottom. So build the machine FIRST, and call it AFTER. You can’t press the button of a machine that hasn’t been built yet!',
      ],
    },
    {
      type: 'walkthrough',
      title: 'Three cheers!',
      intro: 'This program builds one machine and calls it three times. How many cheers will appear? Guess first, then press Run!',
      code: 'def cheer():\n    print("Hip hip hooray! 🎉")\n\ncheer()\ncheer()\ncheer()',
      lines: [
        'Build (define) a machine called cheer. No inputs, so the brackets are empty. The colon says “the job comes next”.',
        'The job, pushed in by 4 spaces: print Hip hip hooray! 🎉 on the screen.',
        'An empty line to keep things tidy.',
        'Call cheer – the first cheer appears!',
        'Call cheer again – the machine does its job again. Second cheer!',
        'And a third time. We wrote the job ONCE but used it THREE times. Don’t Repeat Yourself! 🎉',
      ],
    },
    {
      type: 'function',
      title: 'Press the button = call the machine',
      intro:
        'Each press of the button is one CALL. Read the code on each machine, then call it!',
      tasks: [
        {
          id: 'm6-l2-f1',
          instruction: 'Here is the cheer machine from the program. Its code is written on it. Call it by pressing the button!',
          machine: {
            name: 'cheer',
            emoji: '🎉',
            params: [],
            paramKinds: [],
            rule: { kind: 'template', template: 'Hip hip hooray! 🎉' },
            code: 'def cheer():\n    print("Hip hip hooray! 🎉")',
          },
          mode: 'use',
          targetOutput: 'Hip hip hooray! 🎉',
          hint: 'The machine has no slot. Pressing the button is the same as writing cheer() in Python.',
          success: 'Pressing the button did the same as writing cheer() in Python. You called the function!',
        },
        {
          id: 'm6-l2-f2',
          instruction: 'Read the code on this machine first. What will it print? Now call it and see if you were right!',
          machine: {
            name: 'robot_dance',
            emoji: '💃',
            params: [],
            paramKinds: [],
            rule: { kind: 'template', template: '🤖 Beep boop, let’s dance!' },
            code: 'def robot_dance():\n    print("🤖 Beep boop, let’s dance!")',
          },
          mode: 'use',
          targetOutput: '🤖 Beep boop, let’s dance!',
          hint: 'Look at the line pushed in by 4 spaces – that is the machine’s job.',
          success: 'Reading the code first and predicting the result is exactly what programmers do!',
        },
        {
          id: 'm6-l2-f3',
          instruction: 'This machine’s code is hidden. Call it three times. Watch closely!',
          machine: {
            name: 'secret_song',
            emoji: '🎵',
            params: [],
            paramKinds: [],
            rule: { kind: 'template', template: '🎵 Beep boop, beep boop! 🎵' },
            code: 'def secret_song():\n    print("🎵 Beep boop, beep boop! 🎵")',
          },
          mode: 'guess',
          question: {
            id: 'm6-l2-f3q',
            kind: 'choice',
            prompt: 'What happened each time you called the machine?',
            options: [
              'It did exactly the same thing every time',
              'It did something different every time',
              'It only worked the first time',
            ],
            answer: 0,
            hint: 'Compare the first, second and third outputs.',
            explanation:
              'This machine has no slot, so nothing can change its job. It does the same thing every time. Next lesson we add slots so one machine can do different things!',
            concept: 'functions',
            difficulty: 1,
          },
          hint: 'Press the button, read the output, and do it again.',
          success: 'A machine without inputs always does the same job. That’s useful – but slots will make machines even more powerful!',
        },
      ],
    },
    {
      type: 'spot',
      title: 'Machine bug hunt',
      intro: 'Beep built some machines, but they don’t work properly. 🐛 Can you find each bug and fix it?',
      tasks: [
        {
          id: 'm6-l2-s1',
          title: 'The silent program',
          intro: 'Beep wanted the screen to say Hello!. Beep ran this program but NOTHING appeared. Tap the gap where a line is missing.',
          lines: ['def say_hello():', '    print("Hello!")'],
          isCode: true,
          mode: 'missing-step',
          answer: 2,
          fixOptions: ['say_hello()', 'def say_hello()', 'print say_hello'],
          fixAnswer: 0,
          hint: 'The machine is built… but did anyone press its button?',
          explanation:
            'The machine was built but never called. Adding say_hello() at the bottom presses the button, and Hello! appears.',
        },
        {
          id: 'm6-l2-s2',
          title: 'Pointing is not pressing',
          intro: 'Beep wanted a clap. Still nothing on the screen! Which line is wrong?',
          lines: ['def clap():', '    print("Clap! 👏")', 'clap'],
          isCode: true,
          mode: 'wrong-line',
          answer: 2,
          fixOptions: ['clap()', 'def clap', 'clap:'],
          fixAnswer: 0,
          hint: 'How do we CALL a machine? Name… and then what?',
          explanation:
            'Writing just the name is like pointing at the machine. The round brackets () are what press its button: clap().',
        },
        {
          id: 'm6-l2-s3',
          title: 'Fell out of the machine',
          intro:
            'This program crashed with an IndentationError – Python’s way of saying “something isn’t pushed in properly”. Which line is wrong?',
          lines: ['def wave():', 'print("Bye bye! 👋")', 'wave()'],
          isCode: true,
          mode: 'wrong-line',
          answer: 1,
          fixOptions: [
            'Push the print line in by 4 spaces so it is inside the machine',
            'Delete the print line',
            'Put another wave() under it',
          ],
          fixAnswer: 0,
          hint: 'Which line should be INSIDE the machine? How do we show that in Python?',
          explanation:
            'The job must be pushed in by 4 spaces to be inside the machine. Without the spaces, the machine is empty and Python complains.',
        },
        {
          id: 'm6-l2-s4',
          title: 'Too early!',
          intro:
            'Python reads from top to bottom. This program crashed with a NameError that says the name say_hi is not defined. Which line is in the wrong place?',
          lines: ['say_hi()', 'def say_hi():', '    print("Hi there!")'],
          isCode: true,
          mode: 'wrong-line',
          answer: 0,
          fixOptions: [
            'Move say_hi() to the bottom, after the machine is built',
            'Remove the brackets so it says say_hi',
            'Change def to call',
          ],
          fixAnswer: 0,
          hint: 'When Python reads line 1, has the machine been built yet?',
          explanation:
            'On line 1 the machine doesn’t exist yet – it is built on lines 2 and 3. Build first, call after!',
        },
      ],
    },
    {
      type: 'code',
      title: 'Build and call in Python',
      intro: 'Your turn to write real Python! Remember: def to build, 4 spaces for the job, and name() to call.',
      exercises: [
        {
          id: 'm6-l2-c1',
          title: 'Press the button',
          task: 'The say_hello machine is already built. Add ONE line at the bottom that calls it, so Hello! appears.',
          starter: 'def say_hello():\n    print("Hello!")\n\n# Call the machine on the line below:\n',
          solution: 'def say_hello():\n    print("Hello!")\n\n# Call the machine on the line below:\nsay_hello()\n',
          hints: [
            'To call a machine, write its name with round brackets after it.',
            'Write say_hello() on the last line, right at the start of the line (no spaces in front).',
          ],
          check: {
            expectedOutput: 'Hello!',
            testCode: 'assert "say_hello" in globals(), "Keep the say_hello machine – don’t delete it!"',
          },
          explanation: 'You called a function! The machine was waiting, and your line pressed its button.',
          concept: 'functions',
          difficulty: 1,
        },
        {
          id: 'm6-l2-c2',
          title: 'Three cheers',
          task: 'The cheer machine is built. Call it THREE times so the cheer appears three times.',
          starter: 'def cheer():\n    print("Hip hip hooray! 🎉")\n\n# Call cheer three times:\n',
          solution: 'def cheer():\n    print("Hip hip hooray! 🎉")\n\n# Call cheer three times:\ncheer()\ncheer()\ncheer()\n',
          hints: [
            'One call = one cheer. How many calls do you need?',
            'Write cheer() on three separate lines, one under the other, with no spaces in front.',
          ],
          check: {
            expectedOutput: 'Hip hip hooray! 🎉\nHip hip hooray! 🎉\nHip hip hooray! 🎉',
            testCode: 'assert "cheer" in globals(), "Keep the cheer machine – call it instead of copying the print line!"',
          },
          explanation: 'You wrote the job once and used it three times. That’s the whole point of functions!',
          concept: 'functions',
          difficulty: 1,
        },
        {
          id: 'm6-l2-c3',
          title: 'Build your own machine',
          task: 'Build a machine called say_goodbye. Its job is to print Goodbye, see you soon! Then call it once.',
          starter: '# Build a machine called say_goodbye:\n\n\n# Now call it:\n',
          solution: '# Build a machine called say_goodbye:\ndef say_goodbye():\n    print("Goodbye, see you soon!")\n\n# Now call it:\nsay_goodbye()\n',
          hints: [
            'Start with def say_goodbye(): – don’t forget the colon at the end!',
            'On the next line, push in 4 spaces and write print("Goodbye, see you soon!")',
            'Finally, on a new line with no spaces in front, call it: say_goodbye()',
          ],
          check: {
            expectedOutput: 'Goodbye, see you soon!',
            codeIncludes: ['def say_goodbye'],
            testCode: 'assert callable(globals().get("say_goodbye")), "Build a machine called say_goodbye using def"',
          },
          explanation: 'You built a brand new machine from nothing and then called it. You are a function builder now! 🛠️',
          concept: 'functions',
          difficulty: 2,
        },
        {
          id: 'm6-l2-c4',
          title: 'A machine with three steps',
          task: 'The morning machine should print three steps: Wake up!, Brush your teeth! and Eat breakfast!. Add the two missing steps inside the machine, then call it once.',
          starter: 'def morning():\n    print("Wake up!")\n    # Add two more steps here, pushed in by 4 spaces\n\n# Call the machine:\n',
          solution:
            'def morning():\n    print("Wake up!")\n    print("Brush your teeth!")\n    print("Eat breakfast!")\n\n# Call the machine:\nmorning()\n',
          hints: [
            'Every line of the job must be pushed in by 4 spaces, just like print("Wake up!").',
            'Add print("Brush your teeth!") and print("Eat breakfast!") under the first print, both pushed in.',
            'Then write morning() at the very bottom with no spaces in front.',
          ],
          check: {
            expectedOutput: 'Wake up!\nBrush your teeth!\nEat breakfast!',
            testCode: 'assert callable(globals().get("morning")), "Keep the morning machine and put the steps inside it"',
          },
          explanation: 'A machine can hold many steps. One call to morning() did all three, in order!',
          concept: 'functions',
          difficulty: 2,
        },
        {
          id: 'm6-l2-c5',
          title: 'Fix the lion machine',
          task: 'This lion machine has TWO bugs, so it doesn’t roar. Find both and fix them so the screen shows ROAR! I am a lion!',
          starter: 'def roar()\n    print("ROAR! I am a lion!")\n\nroar\n',
          solution: 'def roar():\n    print("ROAR! I am a lion!")\n\nroar()\n',
          hints: [
            'Look at the end of the def line. What does every def line end with?',
            'Look at the last line. It names the machine, but does it press the button?',
            'The fixed lines are def roar(): and roar()',
          ],
          check: {
            expectedOutput: 'ROAR! I am a lion!',
          },
          explanation: 'Bug 1: the def line needs a colon :. Bug 2: calling needs brackets (). Two bugs squashed! 🦁',
          concept: 'debugging',
          difficulty: 2,
        },
        {
          id: 'm6-l2-c6',
          title: 'A machine that uses machines',
          task: 'Build a machine called lunch_time that calls wash_hands() and then eat_lunch(). Then call lunch_time() TWICE.',
          starter:
            'def wash_hands():\n    print("Wash hands")\n\ndef eat_lunch():\n    print("Eat lunch")\n\n# Build lunch_time here. Its job: call wash_hands() then eat_lunch()\n\n\n# Call lunch_time twice:\n',
          solution:
            'def wash_hands():\n    print("Wash hands")\n\ndef eat_lunch():\n    print("Eat lunch")\n\n# Build lunch_time here. Its job: call wash_hands() then eat_lunch()\ndef lunch_time():\n    wash_hands()\n    eat_lunch()\n\n# Call lunch_time twice:\nlunch_time()\nlunch_time()\n',
          hints: [
            'A machine’s job can be calling OTHER machines! Start with def lunch_time():',
            'Inside it (pushed in by 4 spaces), write wash_hands() on one line and eat_lunch() on the next.',
            'At the bottom, with no spaces in front, write lunch_time() twice.',
          ],
          check: {
            expectedOutput: 'Wash hands\nEat lunch\nWash hands\nEat lunch',
            testCode:
              'import io, contextlib\nassert callable(globals().get("lunch_time")), "Build a machine called lunch_time"\n_buf = io.StringIO()\nwith contextlib.redirect_stdout(_buf):\n    lunch_time()\nassert _buf.getvalue() == "Wash hands\\nEat lunch\\n", "lunch_time should call wash_hands() and then eat_lunch()"',
          },
          explanation:
            'Big machines can be built from small machines! This is how programmers break big jobs into small pieces.',
          concept: 'functions',
          difficulty: 3,
        },
      ],
    },
    {
      type: 'quiz',
      title: 'Builder’s quiz',
      questions: [
        {
          id: 'm6-l2-q1',
          kind: 'choice',
          prompt: 'Beep ran this program. What appeared on the screen?',
          code: 'def say_hello():\n    print("Hello!")',
          options: ['Hello!', 'Nothing – the machine was built but never called', 'say_hello', 'Hello! Hello!'],
          answer: 1,
          hint: 'Look for a line that CALLS the machine: its name with () and no def in front.',
          reteach:
            'Writing a cake recipe on a card doesn’t give you a cake. Someone has to actually bake it! Building a function is the recipe; calling it is the baking.',
          explanation: 'There is no say_hello() line, so the button is never pressed. The machine waits quietly and nothing appears.',
          concept: 'functions',
          difficulty: 2,
          easier: {
            id: 'm6-l2-q1e',
            kind: 'choice',
            prompt: 'You write a pancake recipe but never cook it. Do you get pancakes?',
            picture: '📝🥞❓',
            options: ['Yes, lots of pancakes', 'No – somebody has to actually cook it'],
            answer: 1,
            hint: 'Does writing a recipe make food appear?',
            explanation: 'No pancakes! In the same way, a function only does its job when it is called.',
            concept: 'functions',
            difficulty: 1,
          },
        },
        {
          id: 'm6-l2-q2',
          kind: 'number',
          prompt: 'How many times will Boing! appear on the screen?',
          code: 'def jump():\n    print("Boing!")\n\njump()\njump()\njump()',
          answer: 3,
          hint: 'Count the lines that CALL jump (not the def line).',
          reteach:
            'Every time you press a doorbell it rings once. Press it 3 times and you hear 3 rings – the same bell, used 3 times.',
          explanation: 'jump() is called three times, so the machine does its job three times: three Boing!s.',
          concept: 'functions',
          difficulty: 1,
          challenge: {
            id: 'm6-l2-q2c',
            kind: 'number',
            prompt: 'Tricky! Now the bounce machine calls jump twice. How many Boing!s appear?',
            code: 'def jump():\n    print("Boing!")\n\ndef bounce():\n    jump()\n    jump()\n\nbounce()\nbounce()',
            answer: 4,
            hint: 'Each bounce() makes 2 Boing!s. How many times is bounce called?',
            explanation: 'bounce is called 2 times, and each bounce calls jump 2 times. 2 × 2 = 4 Boing!s.',
            concept: 'functions',
            difficulty: 3,
          },
        },
        {
          id: 'm6-l2-q3',
          kind: 'choice',
          prompt: 'In Python, what does the word def mean?',
          options: ['define – build a new machine', 'delete – throw a machine away', 'defend – protect the computer'],
          answer: 0,
          hint: 'def comes at the start of the line where we BUILD the machine.',
          reteach:
            'In a dictionary, a definition tells you what a word means. def tells Python what a new machine name means – what its job is.',
          explanation: 'def is short for define. It tells Python: “I am building a new function, and here is its job.”',
          concept: 'functions',
          difficulty: 1,
        },
        {
          id: 'm6-l2-q4',
          kind: 'choice',
          prompt: 'Which line CALLS the machine?',
          code: 'def clap():\n    print("Clap! 👏")\n\nclap()',
          options: ['def clap():', '    print("Clap! 👏")', 'clap()'],
          answer: 2,
          hint: 'Calling = the name with brackets, and NO def in front.',
          reteach:
            'Think of a TV: the factory builds the button into the remote (def), but YOU press it on the sofa (calling). The call is the line that makes it happen right now.',
          explanation: 'clap() is the call. def clap(): builds the machine, and the print line is the job inside it.',
          concept: 'functions',
          difficulty: 1,
          easier: {
            id: 'm6-l2-q4e',
            kind: 'choice',
            prompt: 'Which one presses the clap machine’s button?',
            options: ['clap()', 'def clap():'],
            answer: 0,
            hint: 'The one WITHOUT def is the button press.',
            explanation: 'clap() calls (presses the button). def clap(): builds the machine.',
            concept: 'functions',
            difficulty: 1,
          },
        },
        {
          id: 'm6-l2-q5',
          kind: 'choice',
          prompt: 'Why is the print line pushed in by 4 spaces?',
          code: 'def wave():\n    print("Bye bye! 👋")',
          options: [
            'To show it is INSIDE the machine – it is part of the job',
            'Just to look pretty; it doesn’t matter',
            'So that Python skips it',
          ],
          answer: 0,
          hint: 'How does Python know which lines belong to the machine?',
          reteach:
            'In a shopping list, the items written under “Bakery” and pushed in a little all belong to the bakery. The spaces in Python work the same way.',
          explanation: 'The spaces (called indentation) tell Python which lines are inside the machine. Without them, Python gets confused.',
          concept: 'python-basics',
          difficulty: 2,
        },
      ],
    },
  ],
  teachBack: {
    prompt: 'Can you explain to a friend how to build your own function in Python and make it do its job?',
    keyIdeas: [
      {
        label: 'Use def to build (define) the machine',
        words: ['def', 'define', 'build', 'create', 'make a machine', 'make the machine', 'write the machine'],
      },
      {
        label: 'The job goes inside, pushed in with spaces',
        words: ['inside', 'spaces', 'indent', 'pushed in', 'push it in', 'tab', 'colon'],
      },
      {
        label: 'Call it with its name and brackets',
        words: ['call', 'bracket', 'press the button', 'press its button', 'use it', 'run it', 'say its name', 'write its name'],
      },
      {
        label: 'Nothing happens until you call it – and you can call it many times',
        words: ['nothing happens', 'nothing', 'forget', 'again', 'many times', 'lots of times', 'over and over', 'twice', 'more than once', 'as many'],
      },
    ],
    minIdeas: 2,
    cards: [
      'Write def, then the machine’s name, brackets and a colon.',
      'Underneath, push the job in by 4 spaces so it is inside the machine.',
      'To use the machine, call it: write its name with () at the end.',
      'If you never call it, nothing happens. You can call it as many times as you like!',
    ],
    distractorCards: ['Building the machine with def also switches it on straight away.', 'You can only call a machine once.'],
    guided: [
      {
        id: 'm6-l2-tb1',
        kind: 'choice',
        prompt: 'Which word do we use to BUILD a new function?',
        options: ['def', 'call'],
        answer: 0,
        hint: 'It is short for “define”.',
        explanation: 'def builds (defines) a new function.',
      },
      {
        id: 'm6-l2-tb2',
        kind: 'choice',
        prompt: 'How do we CALL the function say_hello?',
        options: ['say_hello()', 'def say_hello'],
        answer: 0,
        hint: 'Name, then brackets, no def.',
        explanation: 'say_hello() presses the machine’s button.',
      },
      {
        id: 'm6-l2-tb3',
        kind: 'choice',
        prompt: 'What happens if you build a function but never call it?',
        options: ['Nothing happens', 'It runs by itself anyway'],
        answer: 0,
        hint: 'Does a recipe card cook food by itself?',
        explanation: 'Nothing happens until you call it.',
      },
    ],
    example:
      'You build a function with def, then its name, brackets and a colon, like def say_hello():. The job goes underneath, pushed in with 4 spaces so it is inside the machine. Then you call it by writing its name with brackets, like say_hello(). If you forget to call it, nothing happens, but you can call it again as many times as you like.',
  },
  guide: {
    objective:
      'By the end, your child can write a small Python function with def, call it, explain that defining a function does not run it, call a function several times, and fix the common bugs (missing call, missing brackets, missing colon, missing indentation, calling too early).',
    minutes: 40,
    materials: [
      'An index card or piece of paper to write a “recipe card”',
      'The shoebox machine from last lesson (optional)',
      'A computer or tablet with the lesson open',
    ],
    parentNotes: [
      {
        term: 'Define (def)',
        meaning:
          'To define a function means to build it: give it a name and write its job. In Python this line always starts with def and ends with a colon, for example def say_hello():',
      },
      {
        term: 'Call (calling a function)',
        meaning:
          'To call a function means to run it – to “press its button”. You write the name with round brackets: say_hello(). Without the brackets nothing happens.',
      },
      {
        term: 'Round brackets ()',
        meaning:
          'Brackets after a function name. When building, they hold the names of any inputs (empty today). When calling, they are what actually makes the function run.',
      },
      {
        term: 'Colon :',
        meaning: 'The two dots at the end of the def line. It means “the job is coming next”. Forgetting it causes a SyntaxError.',
      },
      {
        term: 'Indentation',
        meaning:
          'Pushing lines in from the left, using 4 spaces. In Python, indented lines under def belong INSIDE the function. Wrong indentation causes an IndentationError.',
      },
      {
        term: 'print',
        meaning: 'A built-in Python instruction that shows something on the screen. Text to show goes inside quotes: print("Hello!").',
      },
      {
        term: 'SyntaxError, IndentationError, NameError',
        meaning:
          'Error messages Python shows when something is wrong. SyntaxError = the code is not written in proper Python (like a missing colon). IndentationError = the spaces at the start of a line are wrong. NameError = Python doesn’t know a name yet (for example, calling a function before it is built). Errors are normal and helpful clues!',
      },
      {
        term: 'Top to bottom',
        meaning: 'Python runs a program one line at a time, from the first line down. A function must be defined above the line that calls it.',
      },
    ],
    script: [
      'Last time we used machines that other people built. Today we are going to build our OWN machines in real Python. Exciting!',
      'Every machine has two moments. First, somebody builds it and puts the job inside. Later, somebody presses the button to use it. Programmers call these DEFINING and CALLING.',
      'Let’s act it out. I am writing a recipe card for “make toast” (write it). Have we got toast yet? No! The card is like DEFINING. Now let’s actually make toast following the card – that’s CALLING.',
      'In Python, we define a machine with the word def. We write def, then the name, then empty brackets and a colon: def say_hello():. Underneath, pushed in by 4 spaces, we write the job: print("Hello!").',
      'To call the machine, we write its name with brackets: say_hello(). The brackets are like pressing the button. Without them, nothing happens.',
      'Here is a big secret: if you build a machine but never call it, NOTHING happens. The computer just remembers the machine and waits.',
      'And another secret: you can call it as many times as you like. Three calls, three hellos.',
      'Python reads from the top to the bottom, like we read a book. So we must build the machine first, and call it underneath.',
      'You will meet some buggy programs today. Bugs are clues, not failures! We will be detectives and fix them together.',
      'At the end, you will be the teacher and explain to me how to build and call a function.',
    ],
    demonstrate: [
      'Write the recipe card for “make toast” while saying “I am DEFINING.” Pause and ask “Is there toast yet?” Then pretend to follow it and say “Now I am CALLING it.”',
      'Open the say_hello walkthrough. Point to def, the name, the brackets, and the colon one by one. Then point to the 4 spaces before print.',
      'Press Run on the walkthrough. Then (in a code exercise box) delete the say_hello() line and run again – show that nothing appears. Put it back.',
      'In the Three cheers walkthrough, ask your child to predict the number of cheers before pressing Run.',
      'In the bug hunt, think out loud: “Line 1 builds the machine… line 2 is the job… is there a line that calls it?”',
    ],
    questions: [
      {
        level: 'basic',
        q: 'Which word do we use to build a function in Python?',
        answer: 'def (short for define).',
      },
      {
        level: 'basic',
        q: 'How do you call (run) a function called dance?',
        answer: 'Write dance() – the name followed by round brackets.',
      },
      {
        level: 'thinking',
        q: 'A program builds a function but nothing appears on the screen. What is the most likely reason?',
        answer: 'The function was never called. Defining a function doesn’t run it; you need a line like say_hello() too.',
      },
      {
        level: 'thinking',
        q: 'Why must the print line be pushed in by 4 spaces?',
        answer: 'The spaces show it belongs inside the function. Without them, Python thinks the function is empty and shows an error.',
      },
      {
        level: 'application',
        q: 'Write a function called meow that prints Meow! and call it twice.',
        answer: 'def meow():\n    print("Meow!")\n\nmeow()\nmeow()',
      },
      {
        level: 'application',
        q: 'What is wrong with putting say_hi() on the first line, above def say_hi():?',
        answer: 'Python reads from top to bottom. On line 1 the function doesn’t exist yet, so Python shows a NameError. Move the call below the definition.',
      },
      {
        level: 'challenge',
        q: 'Can one function call another function? Give an example.',
        answer:
          'Yes. For example def bedtime(): with brush_teeth() and read_story() inside it. Calling bedtime() runs both. This is how big programs are built from small pieces.',
      },
    ],
    mistakes: [
      {
        mistake: 'Building the function but forgetting to call it, then wondering why nothing happens.',
        why: 'Children expect writing the job to make it happen, like writing a sentence on the screen.',
        fix: 'Use the recipe-card idea: “Is there toast yet?” Then add the call line at the bottom together and run it again.',
      },
      {
        mistake: 'Calling without brackets (say_hello instead of say_hello()).',
        why: 'The name looks complete; the brackets seem unimportant.',
        fix: 'Say “the brackets are the button”. Point at the machine and say its name – nothing happens. Then “press” the brackets with your finger – now it works.',
      },
      {
        mistake: 'Forgetting the colon or the 4 spaces.',
        why: 'These are small symbols that are easy to miss, and they are new.',
        fix: 'Make a little checklist card: def ✔, name ✔, () ✔, : ✔, 4 spaces ✔. Tick it after writing each function.',
      },
      {
        mistake: 'Writing the call above the def.',
        why: 'Children don’t yet know that Python reads strictly from top to bottom.',
        fix: 'Read the program aloud from line 1 like a story. When you reach the call, ask “Have we built this machine yet?”',
      },
    ],
    offline: [
      'Recipe Cards: write two “function cards”, for example “clap: clap your hands twice” and “spin: turn around once”. Then call them out loud in any order: “spin! clap! clap!” The other person performs each card’s job.',
      'Dog Trainer: one person is a “dog” who only does tricks that have been defined. First define a trick (“paw = lift your right hand”), then call it. Try calling a trick that hasn’t been defined – the dog just looks confused (a NameError!).',
      'Bug Detective on paper: write a tiny function on paper with a bug (missing colon or missing brackets) and challenge each other to spot it.',
    ],
    exercises: [
      'Finish both walkthroughs, pressing Run each time. Predict the output first.',
      'Complete the Machine bug hunt. Ask your child to explain each bug in their own words.',
      'Complete code exercises 1–5. Exercise 6 (machines that use machines) is a bonus for confident learners.',
    ],
    homework: [
      'On paper, write a Python function called bedtime that prints three steps for going to bed, and then call it.',
      'Teach a family member the difference between defining and calling, using the recipe card example.',
      'Find something at home that is built once and used many times (a light switch, a doorbell) and explain how it is like a function.',
    ],
    checklist: [
      'Can write def name(): with the colon and empty brackets.',
      'Indents the job by 4 spaces.',
      'Calls the function with name() below the definition.',
      'Can explain why nothing happens if the function is never called.',
      'Can find and fix a missing colon, missing brackets, or missing call.',
    ],
    ifStuck:
      'Use a light switch and a lamp. An electrician wires the lamp up once (that’s defining – it doesn’t light up yet!). Flicking the switch is calling – now the light comes on. You can flick it on as many times as you want without rewiring anything. Draw a lamp next to “def lamp():” and a hand on a switch next to “lamp()”.',
    extension:
      'Ask them to build a small “morning routine” program from several functions: wake_up(), brush_teeth(), get_dressed(), and one big morning() function that calls the others in the right order. Then ask: what changes if we swap two lines inside morning()?',
  },
};

export default lesson;
