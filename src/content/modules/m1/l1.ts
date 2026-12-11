import type { Lesson } from '../../types';

/**
 * REFERENCE LESSON – the quality bar for every other lesson.
 * The very first lesson a child sees: "CAN YOU TEACH A ROBOT?"
 */
const lesson: Lesson = {
  id: 'm1-l1',
  moduleId: 'm1',
  title: 'Can You Teach a Robot?',
  emoji: '🤖',
  summary: 'Robots only do EXACTLY what we tell them. Let’s give Beep perfect instructions!',
  concepts: ['thinking', 'algorithms', 'sequencing'],
  steps: [
    {
      type: 'story',
      title: 'Meet Beep!',
      mascot: 'wave',
      picture: '🤖',
      paragraphs: [
        'Hi! I am Beep, a little robot. 👋',
        'I am very good at following instructions. But I have a secret… I cannot think for myself!',
        'If you say “go to the kitchen”, I don’t know what that means. I need tiny, clear steps like “move forward” and “turn right”.',
        'Programmers are people who give computers clear steps. Today, YOU are my programmer!',
        'Let’s play straight away: tap “Move forward” cards to build my instructions, then press ▶ Run and watch me go!',
      ],
    },
    {
      type: 'robot',
      title: 'Teach Beep to move',
      intro: 'Tap the command cards to build Beep’s instructions, then press ▶ Run! “Forward” moves one square the way Beep’s little arrow points. “Turn left” and “Turn right” spin Beep on the spot – no moving. “Back” goes one square backwards without turning.',
      levels: [
        {
          id: 'm1-l1-r1',
          mission: 'Help Beep reach the 🔋 battery. It is straight ahead!',
          cols: 5,
          rows: 1,
          start: { x: 0, y: 0, dir: 'E' },
          goal: { x: 3, y: 0, emoji: '🔋' },
          commands: ['forward', 'back'],
          hint: 'Count the squares between Beep and the battery. Beep needs one “forward” for each square.',
        },
        {
          id: 'm1-l1-r2',
          mission: 'The 🍪 cookie is around the corner. Beep must turn!',
          cols: 4,
          rows: 4,
          start: { x: 0, y: 0, dir: 'E' },
          goal: { x: 2, y: 2, emoji: '🍪' },
          commands: ['forward', 'left', 'right'],
          hint: 'Go forward 2 squares first. Then, which way must Beep turn to face DOWN the screen? Try “turn right”.',
        },
        {
          id: 'm1-l1-r3',
          mission: 'Beep is facing UP. Can you get Beep to the ⭐ star?',
          cols: 4,
          rows: 4,
          start: { x: 0, y: 3, dir: 'N' },
          goal: { x: 3, y: 1, emoji: '⭐' },
          commands: ['forward', 'left', 'right'],
          hint: 'Beep is looking up. Move up 2 squares first, then turn to face the star and move again.',
        },
        {
          id: 'm1-l1-r4',
          mission: 'Pick up the 🎁 present on the way to the 🏁 flag!',
          cols: 5,
          rows: 3,
          start: { x: 0, y: 1, dir: 'E' },
          goal: { x: 4, y: 1, emoji: '🏁' },
          items: [{ x: 2, y: 1, emoji: '🎁' }],
          commands: ['forward', 'left', 'right', 'pick'],
          hint: 'Stop on the present’s square and use “pick up”. Then keep going to the flag.',
        },
        {
          id: 'm1-l1-r5',
          mission: 'A wall 🧱 is in the way! Find a path around it to the 🍎 apple.',
          cols: 5,
          rows: 3,
          start: { x: 0, y: 1, dir: 'E' },
          goal: { x: 4, y: 1, emoji: '🍎' },
          walls: [{ x: 2, y: 1 }],
          commands: ['forward', 'back', 'left', 'right'],
          hint: 'Beep cannot walk through walls. Try going up or down a row, moving past the wall, then coming back.',
        },
      ],
    },
    {
      type: 'examples',
      title: 'Clear instructions vs. fuzzy instructions',
      intro: 'A robot can follow a clear instruction. A fuzzy one makes it confused. 🤔',
      cards: [
        { emoji: '✅', title: 'Clear', text: '“Move forward 1 square.” Beep knows exactly what to do.' },
        { emoji: '❓', title: 'Fuzzy', text: '“Go over there.” Over where? Beep is confused!' },
        { emoji: '✅', title: 'Clear', text: '“Turn right.” Beep turns on the spot to face a new way.' },
        { emoji: '❓', title: 'Fuzzy', text: '“Get the toy.” Which toy? How far? Beep needs steps!' },
      ],
    },
    {
      type: 'quiz',
      title: 'Think like a programmer',
      questions: [
        {
          id: 'm1-l1-q1',
          kind: 'choice',
          prompt: 'Which instruction is CLEAR enough for a robot?',
          options: ['Go and tidy up', 'Move forward 2 squares', 'Do the thing', 'Be helpful'],
          answer: 1,
          hint: 'A robot needs to know exactly what to do and how much.',
          reteach:
            'Think of telling a friend with a blindfold how to find a chair. “Over there” doesn’t help. “Take 2 steps forward” does!',
          explanation: '“Move forward 2 squares” says exactly WHAT to do and HOW MUCH. The others are fuzzy.',
          concept: 'thinking',
          difficulty: 1,
          easier: {
            id: 'm1-l1-q1e',
            kind: 'choice',
            prompt: 'Beep must walk to a box 3 squares ahead. Which instruction should you give?',
            picture: '🤖 ⬜ ⬜ 📦',
            options: ['Go get it', 'Move forward 3 squares'],
            answer: 1,
            hint: 'Which one tells Beep how far to go?',
            explanation: 'It tells Beep exactly how far to walk. Robots love exact numbers!',
            concept: 'thinking',
            difficulty: 1,
          },
          challenge: {
            id: 'm1-l1-q1c',
            kind: 'choice',
            prompt: 'Beep faces right. You say: “turn left, move forward 1”. Where does Beep go?',
            picture: '🤖➡️',
            options: ['One square up', 'One square down', 'One square right', 'Nowhere'],
            answer: 0,
            hint: 'Stand up and face right. Now turn to your left. Which way are you looking?',
            explanation: 'Facing right and turning left makes Beep face UP. Then “forward 1” moves one square up.',
            concept: 'thinking',
            difficulty: 3,
          },
        },
        {
          id: 'm1-l1-q2',
          kind: 'choice',
          prompt: 'Beep is told “turn right”. What happens?',
          options: [
            'Beep moves one square to the right',
            'Beep spins on the spot and now faces a new direction',
            'Beep goes back to the start',
          ],
          answer: 1,
          hint: 'Remember: turning is not the same as walking.',
          reteach: 'When you turn your head to look at a friend, your feet don’t move. Turning only changes where you are facing.',
          explanation: 'Turning only changes the direction Beep faces. Beep stays on the same square.',
          concept: 'sequencing',
          difficulty: 1,
        },
        {
          id: 'm1-l1-q3',
          kind: 'number',
          prompt: 'Beep is facing the cake and the cake is 4 squares away. How many “move forward” cards does Beep need?',
          picture: '🤖 ⬜ ⬜ ⬜ 🎂',
          answer: 4,
          hint: 'Count each square Beep has to step onto, including the cake’s square.',
          reteach: 'Climbing 4 stairs needs 4 steps – one step for each stair. Beep needs one card for each square.',
          explanation: 'One “move forward” card moves Beep one square, so 4 squares need 4 cards.',
          concept: 'algorithms',
          difficulty: 1,
        },
        {
          id: 'm1-l1-q4',
          kind: 'choice',
          prompt: 'Your instructions made Beep bump into a wall. What should a good programmer do?',
          options: ['Give up', 'Shout at the robot', 'Look at each step to find which one went wrong, then fix it'],
          answer: 2,
          hint: 'Programmers expect mistakes. What do they do about them?',
          explanation:
            'Finding and fixing mistakes is called DEBUGGING. Every programmer does it – mistakes are how we learn!',
          concept: 'debugging',
          difficulty: 1,
        },
      ],
    },
  ],
  teachBack: {
    prompt:
      'Imagine your friend has never met a robot. Can you explain how to give a robot good instructions?',
    keyIdeas: [
      {
        label: 'Instructions must be clear and exact',
        words: ['clear', 'exact', 'exactly', 'precise', 'simple', 'small step', 'tiny', 'specific', 'how many', 'how far'],
      },
      {
        label: 'Steps go in order, one at a time',
        words: ['order', 'step by step', 'one at a time', 'first', 'then', 'next', 'sequence', 'after'],
      },
      {
        label: 'Robots only do what they are told',
        words: ['only do', 'cannot think', "can't think", 'exactly what', 'what you tell', 'what you say', 'told', 'follow'],
      },
      {
        label: 'Fix mistakes by checking each step',
        words: ['mistake', 'fix', 'wrong', 'check', 'debug', 'try again', 'bug'],
      },
    ],
    minIdeas: 2,
    cards: [
      'A robot cannot think for itself.',
      'So we give it small, clear instructions.',
      'We put the steps in the right order.',
      'If something goes wrong, we check each step and fix it.',
    ],
    distractorCards: ['Robots understand everything we say.', 'The order of the steps does not matter.'],
    guided: [
      {
        id: 'm1-l1-tb1',
        kind: 'choice',
        prompt: 'Can a robot guess what you mean?',
        options: ['Yes, robots are good guessers', 'No, it only does exactly what it is told'],
        answer: 1,
        hint: 'Remember Beep’s secret!',
        explanation: 'Robots follow instructions exactly. They can’t guess.',
      },
      {
        id: 'm1-l1-tb2',
        kind: 'choice',
        prompt: 'What kind of instructions does a robot need?',
        options: ['Small, clear steps in order', 'One big fuzzy instruction'],
        answer: 0,
        hint: 'Think about “move forward 2” vs “go over there”.',
        explanation: 'Small, clear steps in the right order – that is what programmers write!',
      },
      {
        id: 'm1-l1-tb3',
        kind: 'choice',
        prompt: 'What do you do when the robot makes a mistake?',
        options: ['Check each step to find the wrong one and fix it', 'Throw the robot away'],
        answer: 0,
        hint: 'What did we do when Beep bumped into a wall?',
        explanation: 'We look for the wrong step and fix it. That’s called debugging!',
      },
    ],
    example:
      'A robot can’t think for itself, so it only does exactly what you tell it. You have to give it small, clear steps in the right order, like “move forward 2” and “turn right”. If it goes wrong, you check each step and fix the one that’s wrong.',
  },
  guide: {
    objective:
      'By the end, your child can give a robot (or a person) short, exact, step-by-step instructions to reach a goal, and can find and fix a wrong step.',
    minutes: 30,
    materials: [
      'A few sheets of paper or sticky notes to make a “grid” on the floor (or use floor tiles)',
      'A small toy or a sweet as the “treasure”',
      'Optional: a blindfold or scarf',
    ],
    parentNotes: [
      {
        term: 'Instruction',
        meaning: 'One small command, such as “move forward”. Computers follow instructions one at a time.',
      },
      {
        term: 'Algorithm',
        meaning:
          'A list of instructions in the right order that solves a problem – like a recipe. Your child is writing algorithms when they arrange Beep’s command cards.',
      },
      {
        term: 'Program / programmer',
        meaning:
          'A program is a set of instructions for a computer. A programmer is the person who writes them. Today your child is the programmer and Beep is the computer.',
      },
      {
        term: 'Debugging',
        meaning: 'Finding and fixing mistakes (called “bugs”) in instructions. It is a normal, everyday part of programming.',
      },
    ],
    script: [
      'Today we are going to learn the most important secret about computers. Are you ready?',
      'Computers and robots are VERY obedient, but they cannot think for themselves. They do exactly what we tell them – nothing more, nothing less.',
      'Let me show you. I am going to be a robot now. Tell me how to get to the door. (If they say “go to the door”, stay still and say in a robot voice: “I do not understand. Please give me exact steps.”)',
      'Good! You need to tell me exactly what to do: how many steps, and when to turn. “Move forward 3 steps. Turn right.” That is how programmers talk to computers.',
      'A list of exact steps in the right order is called an ALGORITHM. It is a big word for a simple idea: it is like a recipe.',
      'On the screen there is a little robot called Beep. You will put command cards in order to help Beep reach the battery. Then press Run and watch carefully.',
      'If Beep goes the wrong way, that is not a problem! Programmers make mistakes all the time. We just look at each step, find the wrong one, and fix it. That is called DEBUGGING.',
      'When you finish, you will be the teacher and explain to me how to give a robot good instructions.',
    ],
    demonstrate: [
      'Before using the screen, play “human robot”: you are the robot and only follow exact commands (forward, back, turn left, turn right). Exaggerate funny mistakes when an instruction is fuzzy.',
      'Show the first Beep level on screen. Point to the small arrow on Beep – it shows which way Beep is facing.',
      'Tap “Move forward” three times and press ▶ Run so they see one card = one square.',
      'Show that “Turn right” does not move Beep to another square – it only spins Beep around.',
      'Deliberately add one wrong card, run it, and show how to remove that card (tap the ✕ on it) and run again.',
    ],
    questions: [
      {
        level: 'basic',
        q: 'Can a robot guess what we mean?',
        answer: 'No. A robot only does exactly what we tell it. It cannot guess or “fill in the gaps”.',
      },
      {
        level: 'basic',
        q: 'What is the difference between “turn right” and “move forward”?',
        answer: 'Turning only changes the direction the robot faces; it stays on the same square. Moving forward takes it to the next square.',
      },
      {
        level: 'thinking',
        q: 'Why is “go to the kitchen” a bad instruction for a robot?',
        answer:
          'It is too fuzzy. The robot doesn’t know where the kitchen is, which way to go, or how far. It needs small exact steps.',
      },
      {
        level: 'application',
        q: 'Give me (the robot) instructions to walk from the sofa to the door.',
        answer:
          'Any correct sequence such as “stand up, turn left, move forward 4 steps, turn right, move forward 2 steps”. Follow it literally and let them fix any mistakes.',
      },
      {
        level: 'thinking',
        q: 'Beep bumped into a wall. How can you find out which instruction was wrong?',
        answer: 'Go through the instructions one at a time and follow Beep’s path with your finger until the step where it goes wrong.',
      },
      {
        level: 'challenge',
        q: 'Can you find two different sets of instructions that both get Beep to the same place? Which one is shorter?',
        answer:
          'Yes – there are often several correct algorithms. The shorter one uses fewer steps. Programmers often look for the simplest solution, but any working solution is good.',
      },
    ],
    mistakes: [
      {
        mistake: 'Thinking “turn right” moves the robot one square to the right.',
        why: 'In everyday speech “go right” means walking to the right, so children merge the two ideas.',
        fix: 'Stand up together. Turn right on the spot without walking. Then say “now forward” and take a step. Repeat with Beep on screen.',
      },
      {
        mistake: 'Mixing up left and right when Beep is facing down or left.',
        why: 'Left/right depend on which way the robot faces, not on the screen.',
        fix: 'Let them rotate the tablet, or stand and face the same way Beep is facing before choosing the turn.',
      },
      {
        mistake: 'Getting upset when the robot goes the wrong way.',
        why: 'Children often see mistakes as failure.',
        fix: 'Celebrate the bug! Say “Great, we found a bug – let’s be detectives.” Point to the step where things went wrong.',
      },
      {
        mistake: 'Counting squares wrongly (off by one).',
        why: 'Children often count the square the robot is already standing on.',
        fix: 'Count jumps, not squares: put a finger on Beep and say “one” only when the finger moves to the next square.',
      },
    ],
    offline: [
      'Human Robot: one child is the robot, the other gives commands to reach a hidden toy. Swap roles. The robot must follow instructions exactly (even silly ones!).',
      'Blindfold Maze: set up cushions as walls. A blindfolded “robot” is guided only with forward / back / turn left / turn right.',
      'Draw a 5×5 grid on paper. Put a coin as the robot and a sweet as the goal. Write the instructions on sticky notes before moving the coin.',
    ],
    exercises: [
      'Complete all five Beep levels on screen.',
      'For level 3, ask them to say the instructions out loud BEFORE pressing Run, then check if they were right.',
      'Ask them to find a second, different solution for level 5.',
    ],
    homework: [
      'Write the instructions for getting from your bed to the bathroom, using only: forward (with a number of steps), turn left, turn right.',
      'Teach someone in the family to be a “human robot” and give them three missions.',
    ],
    checklist: [
      'Can explain in their own words why a robot needs exact instructions.',
      'Knows that turning does not move the robot to a new square.',
      'Can solve a Beep level with a turn in it.',
      'Can find the wrong card when Beep goes the wrong way and fix it.',
      'Can give a person correct step-by-step directions in the room.',
    ],
    ifStuck:
      'Try the “jam sandwich” idea instead: ask them to tell you how to make a sandwich, and follow their words literally. If they say “put jam on the bread” put the whole jar on the bread! They will quickly see that a computer needs very exact, small, ordered steps. Then go back to Beep.',
    extension:
      'Ask them to solve level 5 with the fewest cards possible, then design their own robot level on paper (grid, walls, start, goal) and challenge a family member to write the instructions.',
  },
};

export default lesson;
