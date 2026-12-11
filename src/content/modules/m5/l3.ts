import type { Lesson } from '../../types';

/**
 * M5 L3 – WHILE LOOPS
 * Loops that keep going while a condition is True, something that changes each turn,
 * and (gently) what happens when nothing changes: the infinite loop.
 */
const lesson: Lesson = {
  id: 'm5-l3',
  moduleId: 'm5',
  title: 'While Loops',
  emoji: '🔋',
  summary: 'A while loop keeps going WHILE something is true – and stops when it becomes false.',
  concepts: ['loops', 'conditions'],
  steps: [
    {
      type: 'story',
      title: 'Keep going while…',
      mascot: 'thinking',
      picture: '🔋🔋🔋 ➜ 🪫',
      paragraphs: [
        'Beep loves bouncing on the trampoline! But each jump uses up 1 energy. ⚡',
        'Beep’s rule is: WHILE I still have energy, keep jumping. When my energy reaches 0, stop and rest.',
        'This is a WHILE loop. It does not say “jump 5 times”. It keeps going while a question is True, and stops when the answer becomes False.',
        'That question is called the loop condition. Beep checks it before every single jump.',
      ],
    },
    {
      type: 'examples',
      title: 'While loops in real life',
      intro: 'Each of these keeps going WHILE something is still true.',
      cards: [
        { emoji: '🍪', title: 'Cookie jar', text: 'WHILE there are cookies in the jar, you may take one. Empty jar? Stop!' },
        { emoji: '🥣', title: 'Mixing', text: 'Keep stirring the cake mix WHILE there are still lumps.' },
        { emoji: '🛁', title: 'Bath time', text: 'Keep the tap running WHILE the water is not deep enough.' },
        { emoji: '🎮', title: 'Video game', text: 'Keep playing WHILE you still have lives left.' },
        { emoji: '🧸', title: 'Tidying up', text: 'Keep tidying WHILE there are toys on the floor.' },
        { emoji: '📖', title: 'Bedtime story', text: 'Read another page WHILE you are still awake.' },
      ],
    },
    {
      type: 'story',
      title: 'for or while?',
      mascot: 'happy',
      picture: '🔢 for   ❓ while',
      paragraphs: [
        'A for loop knows the number of turns before it starts: “clap 5 times”.',
        'A while loop does not need to know how many turns it will take. It just keeps checking a question: “are there still cookies?”',
        'Inside a while loop, something must CHANGE each time – like the energy going down by 1. That change is what makes the loop stop in the end.',
        'In Python it looks like this: while energy > 0: – which means “keep going while energy is greater than 0”.',
      ],
    },
    {
      type: 'loop',
      title: 'The while machine',
      intro:
        'Each turn, the number goes down. The loop keeps going WHILE the number is more than 0. Set the right number, then press ▶ Run!',
      tasks: [
        {
          id: 'm5-l3-lp1',
          instruction: 'Each jump uses 1 energy. Give Beep enough energy to jump exactly 5 times.',
          emoji: '🦘',
          verb: 'jump',
          mode: 'while',
          target: 5,
          whileVar: 'energy',
          whileStart: 2,
          whileStep: 1,
          pick: 'start',
          hint: 'Beep stops when energy reaches 0. 1 energy = 1 jump. So how much energy for 5 jumps?',
          success: 'Energy went 5, 4, 3, 2, 1… then 0. After 5 jumps, energy > 0 became False and the loop stopped. 🦘',
        },
        {
          id: 'm5-l3-lp2',
          instruction:
            'There are 12 cookies in the jar. How many should Beep eat each time so the jar is empty after exactly 4 snacks?',
          emoji: '🍪',
          verb: 'snack',
          mode: 'while',
          target: 4,
          whileVar: 'cookies',
          whileStart: 12,
          whileStep: 1,
          pick: 'step',
          hint: 'Share the 12 cookies into 4 equal snacks. 12 ÷ 4 = ?',
          success: '12 → 9 → 6 → 3 → 0. Eating 3 at a time empties the jar in exactly 4 snacks. 🍪',
        },
        {
          id: 'm5-l3-lp3',
          instruction:
            'In Beep’s game, every round costs 1 life. Set the lives so that Beep can play exactly 3 rounds before “Game over”.',
          emoji: '🎮',
          verb: 'play',
          mode: 'while',
          target: 3,
          whileVar: 'lives',
          whileStart: 5,
          whileStep: 1,
          pick: 'start',
          hint: 'Each round takes away 1 life. The game keeps going while lives is more than 0.',
          success: 'lives went 3, 2, 1, 0 – three rounds, then Game over! 🎮',
        },
        {
          id: 'm5-l3-lp4',
          instruction:
            'Beep’s battery starts at 100. Each dance uses some battery. How much should each dance use so Beep dances exactly 5 times?',
          emoji: '💃',
          verb: 'dance',
          mode: 'while',
          target: 5,
          whileVar: 'battery',
          whileStart: 100,
          whileStep: 10,
          pick: 'step',
          hint: 'Split 100 into 5 equal parts. 100 ÷ 5 = ?',
          success: 'Five dances! With 20 battery per dance it goes 100 → 80 → 60 → 40 → 20 → 0, and then battery > 0 is False. 💃',
        },
        {
          id: 'm5-l3-lp5',
          instruction:
            'Beep blows out 2 candles with every puff. How many candles should be on the cake so it takes exactly 4 puffs?',
          emoji: '🎂',
          verb: 'puff',
          mode: 'while',
          target: 4,
          whileVar: 'candles',
          whileStart: 3,
          whileStep: 2,
          pick: 'start',
          hint: '4 puffs, 2 candles each time. How many candles is that?',
          success: 'Four puffs! With 8 candles it goes 8 → 6 → 4 → 2 → 0. (7 candles works too – the last puff only has 1 candle left!) Happy birthday, Beep! 🎉',
        },
      ],
    },
    {
      type: 'story',
      title: 'The loop that never stops',
      mascot: 'surprised',
      picture: '🔁 ♾️',
      paragraphs: [
        'What if Beep forgot to use up energy on each jump? The energy would stay at 5 forever… and Beep would jump forever and ever! 😵‍💫',
        'A loop that never stops is called an INFINITE LOOP. Infinite means “never-ending”.',
        'It is not dangerous – the computer just gets stuck, like a song on repeat. You press Stop and fix the code.',
        'Every programmer writes an infinite loop sometimes. The fix is always the same question: “What should change each time, so that the loop can finish?”',
        'And one more surprise: if the condition is False right at the start, a while loop runs ZERO times. It never even begins!',
      ],
    },
    {
      type: 'spot',
      title: 'Loop detective',
      intro: 'These loops have a problem. Find it and choose the fix.',
      tasks: [
        {
          id: 'm5-l3-s1',
          title: 'Jumping forever',
          intro: 'Beep jumped and jumped and NEVER stopped! A line is missing. Tap the gap where it should go.',
          lines: ['energy = 3', 'while energy > 0:', '    print("Jump! 🦘")'],
          isCode: true,
          mode: 'missing-step',
          answer: 3,
          fixOptions: ['    energy = energy - 1', '    energy = energy + 1', '    print("Stop!")'],
          fixAnswer: 0,
          hint: 'Nothing inside the loop changes the energy. Where should the energy go down?',
          explanation:
            'Without energy = energy - 1 inside the loop, energy stays 3 forever and energy > 0 is always True. Adding the line makes the energy go down, so the loop stops after 3 jumps.',
        },
        {
          id: 'm5-l3-s2',
          title: 'The magic cookie jar',
          intro: 'Beep keeps eating cookies but the jar never gets empty! Which line is wrong?',
          lines: ['cookies = 5', 'while cookies > 0:', '    print("Yum! 🍪")', '    cookies = cookies + 1'],
          isCode: true,
          mode: 'wrong-line',
          answer: 3,
          fixOptions: ['    cookies = cookies - 1', '    cookies = 0 + 1', '    print(cookies)'],
          fixAnswer: 0,
          hint: 'Eating a cookie should make the number go UP or DOWN?',
          explanation:
            'cookies + 1 ADDS a cookie each time, so cookies only gets bigger and the loop never ends. cookies - 1 takes one away, so the jar empties and the loop stops.',
        },
        {
          id: 'm5-l3-s3',
          title: 'The game that never started',
          intro: 'Beep wanted to play 3 rounds, but the game did not even start! Which line is wrong?',
          lines: ['lives = 0', 'while lives > 0:', '    print("Play a round 🎮")', '    lives = lives - 1'],
          isCode: true,
          mode: 'wrong-line',
          answer: 0,
          fixOptions: ['lives = 3', 'lives = -3', 'lives = 0 + 0'],
          fixAnswer: 0,
          hint: 'Check the condition at the very start. Is 0 > 0 True or False?',
          explanation:
            'With lives = 0, the question lives > 0 is False straight away, so the loop runs zero times. Starting with lives = 3 lets Beep play 3 rounds.',
        },
      ],
    },
    {
      type: 'quiz',
      title: 'While loop quiz',
      questions: [
        {
          id: 'm5-l3-q1',
          kind: 'choice',
          prompt: 'When does a while loop stop?',
          options: ['When its question (condition) becomes False', 'After exactly 10 turns', 'Never'],
          answer: 0,
          hint: 'Think about Beep’s energy. When did the jumping stop?',
          reteach:
            'You fill a glass from the tap WHILE it is not full. The moment it is full, the answer changes and you turn the tap off.',
          explanation: 'A while loop checks its condition before each turn. As soon as the condition is False, it stops.',
          concept: 'loops',
          difficulty: 1,
          easier: {
            id: 'm5-l3-q1e',
            kind: 'choice',
            prompt: 'Keep eating grapes WHILE there are grapes in the bowl. The bowl is now empty. What do you do?',
            picture: '🥣',
            options: ['Stop eating', 'Keep eating'],
            answer: 0,
            hint: 'Is “there are grapes in the bowl” still true?',
            explanation: 'The condition is now False (no grapes left), so the loop stops.',
            concept: 'loops',
            difficulty: 1,
          },
        },
        {
          id: 'm5-l3-q2',
          kind: 'number',
          prompt: 'How many times does this loop print “Jump!”?',
          code: 'energy = 4\nwhile energy > 0:\n    print("Jump!")\n    energy = energy - 1',
          answer: 4,
          hint: 'Write down energy after each jump: 4, 3, …',
          reteach:
            'If you have 4 sweets and eat one at a time while you still have some, you eat 4 times before they are gone.',
          explanation: 'energy goes 4, 3, 2, 1 – four jumps. Then energy is 0, 0 > 0 is False, and the loop stops.',
          concept: 'loops',
          difficulty: 2,
          easier: {
            id: 'm5-l3-q2e',
            kind: 'number',
            prompt: 'How many times does this loop print “Jump!”?',
            code: 'energy = 2\nwhile energy > 0:\n    print("Jump!")\n    energy = energy - 1',
            answer: 2,
            hint: 'energy goes 2, then 1, then 0.',
            explanation: 'Jump when energy is 2, jump when it is 1, then 0 > 0 is False. Two jumps.',
            concept: 'loops',
            difficulty: 1,
          },
        },
        {
          id: 'm5-l3-q3',
          kind: 'choice',
          prompt: 'What is an infinite loop?',
          options: ['A loop that never stops', 'A very short loop', 'A loop that counts to 10'],
          answer: 0,
          hint: '“Infinite” means never-ending.',
          reteach:
            'A record player with the needle stuck plays the same bit of song again and again forever – until someone lifts the needle.',
          explanation: 'An infinite loop never stops, because its condition never becomes False. Something inside should have changed.',
          concept: 'loops',
          difficulty: 1,
        },
        {
          id: 'm5-l3-q4',
          kind: 'choice',
          prompt: 'Which line makes this loop finish?',
          code: 'cookies = 3\nwhile cookies > 0:\n    print("Yum!")\n    cookies = cookies - 1',
          options: ['cookies = 3', 'print("Yum!")', 'cookies = cookies - 1'],
          answer: 2,
          hint: 'Which line changes the number that the condition checks?',
          reteach:
            'A sand timer stops when the top is empty. The sand falling down is the “change” that makes it end.',
          explanation: 'cookies = cookies - 1 makes cookies smaller each turn, so in the end cookies > 0 becomes False.',
          concept: 'loops',
          difficulty: 2,
          challenge: {
            id: 'm5-l3-q4c',
            kind: 'number',
            prompt: 'How many times does this loop print “Yum!”?',
            code: 'cookies = 10\nwhile cookies > 0:\n    print("Yum!")\n    cookies = cookies - 3',
            answer: 4,
            hint: 'Write the numbers down: 10, 7, … Keep going while the number is more than 0.',
            explanation: 'cookies goes 10, 7, 4, 1 – all more than 0, so 4 Yums. Next it becomes −2, and −2 > 0 is False.',
            concept: 'loops',
            difficulty: 3,
          },
        },
        {
          id: 'm5-l3-q5',
          kind: 'choice',
          prompt: 'Which loop fits best: “keep brushing WHILE your teeth are not clean”?',
          options: [
            'A while loop – we don’t know how many brushes it will take',
            'A for loop – it always takes exactly 10 brushes',
          ],
          answer: 0,
          hint: 'Do you know the number of brushes before you start?',
          reteach:
            'Looking for your lost shoe: you keep searching WHILE you haven’t found it. You can’t know in advance how many places you will look.',
          explanation: 'When we keep going until something changes – and don’t know how many turns – a while loop is the best fit.',
          concept: 'loops',
          difficulty: 2,
        },
        {
          id: 'm5-l3-q6',
          kind: 'number',
          prompt: 'How many times does this loop print “Play!”?',
          code: 'lives = 0\nwhile lives > 0:\n    print("Play!")\n    lives = lives - 1',
          answer: 0,
          hint: 'Check the condition before the first turn. Is 0 > 0 True?',
          reteach:
            'If the cookie jar is already empty when you open it, you don’t eat any cookies at all. The loop never starts.',
          explanation: 'lives > 0 is False right at the start, so the loop runs zero times and nothing is printed.',
          concept: 'loops',
          difficulty: 3,
        },
      ],
    },
  ],
  teachBack: {
    prompt: 'Can you explain what a while loop is – and what an infinite loop is – to a friend?',
    keyIdeas: [
      {
        label: 'It repeats while something is true',
        words: ['while', 'as long as', 'keep going', 'keeps going', 'still', 'again', 'repeat'],
      },
      {
        label: 'It checks a question each time',
        words: ['check', 'question', 'condition', 'true', 'each time', 'every time', 'ask'],
      },
      {
        label: 'It stops when the condition becomes false',
        words: ['stop', 'false', 'runs out', 'reaches 0', 'zero', 'no more', 'empty', 'finish', 'ends'],
      },
      {
        label: 'Something must change, or it goes on forever',
        words: ['change', 'goes down', 'take away', 'takes away', 'minus', 'never stop', 'forever', 'infinite', 'never ends'],
      },
    ],
    minIdeas: 2,
    cards: [
      'A while loop keeps going while a question is True.',
      'It checks the question before every turn.',
      'Something inside the loop must change, like energy going down.',
      'When the question becomes False, the loop stops.',
    ],
    distractorCards: ['A while loop always runs exactly 10 times.', 'An infinite loop stops after 100 turns.'],
    guided: [
      {
        id: 'm5-l3-tb1',
        kind: 'choice',
        prompt: 'When does a while loop keep going?',
        options: ['While its question is True', 'While its question is False', 'Only once'],
        answer: 0,
        hint: '“Keep jumping WHILE I have energy.”',
        explanation: 'It keeps going while the condition is True.',
      },
      {
        id: 'm5-l3-tb2',
        kind: 'choice',
        prompt: 'What must happen inside a while loop so it can stop?',
        options: ['Something must change, like energy going down', 'Nothing – it stops by itself'],
        answer: 0,
        hint: 'What happened when Beep forgot to use up energy?',
        explanation: 'Something must change each turn, or the condition stays True forever.',
      },
      {
        id: 'm5-l3-tb3',
        kind: 'choice',
        prompt: 'What do we call a loop that never stops?',
        options: ['An infinite loop', 'A counting loop', 'A short loop'],
        answer: 0,
        hint: 'Infinite means never-ending.',
        explanation: 'A loop that never stops is an infinite loop. We fix it by making something change.',
      },
    ],
    example:
      'A while loop keeps going as long as a question is True, like “does Beep still have energy?”. It checks the question every time. Each jump takes away 1 energy, so when the energy reaches 0 the loop stops. If nothing changes, it goes on forever – that is an infinite loop.',
  },
  guide: {
    objective:
      'By the end, your child can explain that a while loop repeats while its condition is True, predict how many times a simple while loop runs, explain why something must change inside the loop, and describe an infinite loop calmly as a bug to fix.',
    minutes: 35,
    materials: [
      'A small pile of sweets, raisins or counters (the “cookie jar”)',
      'A bowl or cup',
      'A sand timer or a phone timer (optional)',
      'Paper and pencil to keep track of numbers',
    ],
    parentNotes: [
      {
        term: 'While loop',
        meaning:
          'A loop that repeats as long as a condition is True. In Python: while energy > 0: followed by indented lines. It is used when we don’t know in advance how many turns are needed.',
      },
      {
        term: 'Loop condition',
        meaning:
          'The yes/no question a while loop checks before every turn, e.g. energy > 0. When it becomes False, the loop ends.',
      },
      {
        term: 'Infinite loop',
        meaning:
          'A loop whose condition never becomes False, so it never ends. It is a common, harmless bug: the program just keeps going until it is stopped. The fix is to make sure something inside the loop changes.',
      },
      {
        term: 'energy = energy - 1',
        meaning:
          'A line that takes the current value of energy, subtracts 1, and stores the result back in energy. It is how the loop counts down.',
      },
      {
        term: 'for loop vs while loop',
        meaning:
          'A for loop runs a known number of times (“clap 5 times”). A while loop runs until a condition changes (“keep going while there are cookies”).',
      },
      {
        term: 'Zero-times loop',
        meaning: 'If the condition is already False before the first turn, a while loop does not run at all.',
      },
    ],
    script: [
      'So far our loops knew exactly how many times to repeat: clap 5 times, count to 10. Today we meet a loop that doesn’t need to know the number. It is called a WHILE loop.',
      'Imagine Beep on a trampoline. Every jump uses 1 energy. Beep’s rule is: WHILE I still have energy, keep jumping. When the energy reaches 0, Beep stops.',
      'Let’s act it out. (Put 4 sweets in the bowl.) Rule: while there are sweets in the bowl, take one and say “Yum!”. (Your child takes them one by one.) Why did you stop? Because the question “are there sweets in the bowl?” became NO.',
      'The question is called the loop condition. The loop checks it before every turn. Yes – go round again. No – stop.',
      'Here is something really important: something has to CHANGE inside the loop. Each time you took a sweet, the pile got smaller. If I secretly put a new sweet in every time you took one, would you ever stop? (No!)',
      'That is called an INFINITE loop – a loop that never ends. It is not scary or dangerous. The computer just keeps going until we press Stop. Every programmer does this by accident sometimes, and the fix is always: “What should change so the loop can finish?”',
      'On the screen, the while machine counts down for you. Your job is to choose the starting number, or how much goes down each time, so that the loop runs exactly the right number of times.',
      'Then you will be a loop detective and find loops that never stop – and one that never even starts!',
    ],
    demonstrate: [
      'Do the sweets-in-the-bowl loop above. Write the number of sweets on paper after each turn: 4, 3, 2, 1, 0 – and circle the 0 where the loop stops.',
      'Show the infinite loop: secretly add a sweet each time one is taken. Laugh about it, then say “What should we change to fix it?”.',
      'In the while machine, on the cookie task, try eating 2 at a time first and count the snacks (6). Then try 3 (4 snacks – correct!).',
      'On the candle task, show that 7 candles also take 4 puffs (7, 5, 3, 1, then −1). Discuss why – the loop stops as soon as the number is no longer more than 0.',
      'In the loop-detective step, read the code aloud and keep track of the number on paper to find where it goes wrong.',
    ],
    questions: [
      { level: 'basic', q: 'When does a while loop stop?', answer: 'When its condition (question) becomes False.' },
      { level: 'basic', q: 'What is an infinite loop?', answer: 'A loop that never stops because its condition never becomes False.' },
      {
        level: 'thinking',
        q: 'Why must something change inside a while loop?',
        answer: 'Otherwise the condition stays True forever and the loop never ends.',
      },
      {
        level: 'thinking',
        q: 'energy = 0 and the loop is while energy > 0. How many times does it run?',
        answer: 'Zero times – the condition is False before the first turn.',
      },
      {
        level: 'application',
        q: 'Describe a while loop from your own day.',
        answer: 'For example: “While my plate is not empty, take another bite” or “While it is raining, stay inside”.',
      },
      {
        level: 'application',
        q: 'Would you use a for loop or a while loop for “keep shooting at the goal until you score”? Why?',
        answer: 'A while loop, because you don’t know how many shots it will take.',
      },
      {
        level: 'challenge',
        q: 'Beep has 10 energy and each jump uses 4. How many jumps? What is the energy at the end?',
        answer: '3 jumps (10 → 6 → 2 → −2). The energy ends at −2, because the loop only checks before each jump.',
      },
    ],
    mistakes: [
      {
        mistake: 'Forgetting to change the variable inside the loop (creating an infinite loop).',
        why: 'Children focus on the action (jump) and forget the bookkeeping (energy goes down).',
        fix: 'Ask after every while loop: “What changes each time?” Use the sweets: no sweet taken means the bowl never empties.',
      },
      {
        mistake: 'Counting one turn too many (thinking energy 3 gives 4 jumps).',
        why: 'They include the moment when energy is 0.',
        fix: 'Write the values on paper and only tick a jump when the number is MORE than 0. When it is 0, cross it out: no jump.',
      },
      {
        mistake: 'Believing every loop must run at least once.',
        why: 'All the examples so far started with a positive number.',
        fix: 'Show the empty cookie jar: if the jar is already empty, you don’t eat any cookies. The while loop checks first.',
      },
      {
        mistake: 'Feeling worried or guilty about infinite loops.',
        why: '“Never-ending” sounds like something has broken.',
        fix: 'Reassure them that it is a normal bug, nothing is damaged, and pressing Stop is fine. Celebrate finding the fix.',
      },
    ],
    offline: [
      'Cookie Jar Loop: put some sweets in a jar. “While there are sweets, take one and do a star jump.” Count the star jumps. Then change the rule to “take two each time” and predict the number of star jumps first.',
      'Freeze Dance: play music. “While the music is playing, keep dancing.” When you pause the music, everyone stops. The music is the condition!',
      'Broken Loop: one person is the “loop”, the other puts sweets back in secretly to make an infinite loop. The loop must work out what is wrong and say the fix.',
    ],
    exercises: [
      'Complete all five while-machine tasks. Before each run, ask your child to say how many times the loop will run.',
      'Solve the three loop-detective tasks and explain each problem in their own words.',
      'On paper, track the numbers for while cookies > 0 starting at 10 and going down by 3. How many turns?',
    ],
    homework: [
      'Write three “while” rules from home life (e.g. “While the bath is not full, keep the tap on”) and say what changes each time.',
      'Draw a cartoon of Beep stuck in an infinite loop, with a speech bubble explaining how to fix it.',
    ],
    checklist: [
      'Can explain that a while loop repeats while its condition is True.',
      'Can predict the number of turns for a simple countdown while loop.',
      'Knows something must change inside the loop for it to stop.',
      'Can describe an infinite loop calmly and say how to fix it.',
      'Knows a while loop can run zero times.',
      'Can choose between a for loop and a while loop for an everyday task.',
    ],
    ifStuck:
      'Use bath time or a cup of water. Pour water into a cup a little at a time and say “while the cup is not full, keep pouring”. Stop when it reaches a line you drew. Then ask: “What changed each time?” (the water got higher) and “What would happen if the cup had a hole in the bottom?” (you would pour forever – an infinite loop!). Then go back to the while machine.',
    extension:
      'Ask your child to design a while-loop game on paper: “While the dragon has health, attack it. Each attack does 15 damage. The dragon starts with 100 health.” How many attacks are needed? What if the sword does 30 damage? What if the dragon heals 15 each turn? (Infinite loop!)',
  },
};

export default lesson;
