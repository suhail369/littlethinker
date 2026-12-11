import type { Lesson } from '../../types';

/**
 * M4 L1 – IF IT RAINS…
 * The very first look at decisions: a yes/no question, an IF path and an ELSE path.
 */
const lesson: Lesson = {
  id: 'm4-l1',
  moduleId: 'm4',
  title: 'If It Rains…',
  emoji: '☂️',
  summary: 'Programs can make choices: IF something is true, do one thing – ELSE, do another.',
  concepts: ['conditions', 'thinking'],
  steps: [
    {
      type: 'story',
      title: 'Beep looks out of the window',
      mascot: 'thinking',
      picture: '🌧️ ☂️',
      paragraphs: [
        'Every morning, Beep looks out of the window and asks a question: “Is it raining?” 🌧️',
        'IF it is raining, Beep takes an umbrella ☂️. ELSE – that means “otherwise” – Beep leaves the umbrella at home.',
        'That is a DECISION. Beep checks something, then picks one of two paths. Never both!',
        'Computers make decisions like this millions of times a day. Today you will learn how they do it.',
      ],
    },
    {
      type: 'examples',
      title: 'Decisions are everywhere',
      intro: 'You make IF / ELSE decisions all day long – usually without even noticing! 🤔',
      cards: [
        { emoji: '🌧️', title: 'Rain', text: 'IF it is raining, take an umbrella. ELSE, leave it at home.' },
        { emoji: '🥶', title: 'Cold', text: 'IF it is cold outside, wear a coat. ELSE, a T-shirt is fine.' },
        { emoji: '🌙', title: 'Night', text: 'IF it is dark, switch the light on. ELSE, keep it off.' },
        { emoji: '🚦', title: 'Crossing the road', text: 'IF the little man is green, cross carefully. ELSE, wait.' },
        { emoji: '🍽️', title: 'Hungry', text: 'IF your tummy rumbles, have a snack. ELSE, keep playing.' },
        { emoji: '🐷', title: 'Pocket money', text: 'IF you have saved enough, buy the toy. ELSE, keep saving.' },
      ],
    },
    {
      type: 'story',
      title: 'How a decision works',
      mascot: 'happy',
      picture: '❓ ➜ ✅ or ❌',
      paragraphs: [
        'Every decision starts with a QUESTION that has only two answers: YES or NO. Programmers call these answers True and False.',
        'IF the answer is YES (True), the computer does the IF job.',
        'ELSE – when the answer is NO (False) – it does the ELSE job instead.',
        'The computer always does exactly ONE of the two jobs. It never does both, and it never does neither.',
        'In the next game, move the slider 🎚️ and watch which path lights up!',
      ],
    },
    {
      type: 'decision',
      title: 'The Decision Game',
      intro:
        'Move the slider to change the situation. Watch the program choose the IF path or the ELSE path. Can you reach each goal?',
      tasks: [
        {
          id: 'm4-l1-d1',
          title: 'Umbrella or not?',
          story: 'Beep is about to go outside. Will Beep need an umbrella?',
          variable: { name: 'rain', label: 'Raindrops falling (0 = none)', emoji: '🌧️', min: 0, max: 10, start: 0 },
          op: '>',
          value: 0,
          ifText: 'Take an umbrella! ☂️',
          elseText: 'No umbrella today 😎',
          goal: 'if',
          goalText: 'Make it rain so the program says “Take an umbrella!”',
          hint: 'Right now there is no rain at all. Slide the raindrops up – even 1 drop counts as rain!',
          question: {
            id: 'm4-l1-d1q',
            kind: 'choice',
            prompt: 'The slider is back on 0 raindrops. Which message shows?',
            options: ['Take an umbrella! ☂️', 'No umbrella today 😎', 'Both messages'],
            answer: 1,
            hint: 'Is 0 raindrops “raining”?',
            reteach:
              'Think of a doorbell. If nobody presses it, it does not ring. 0 raindrops is like nobody pressing the bell – the answer is NO.',
            explanation:
              'With 0 raindrops the answer to “is it raining?” is NO, so the ELSE message shows: No umbrella today.',
            concept: 'conditions',
            difficulty: 1,
          },
        },
        {
          id: 'm4-l1-d2',
          title: 'Coat weather',
          story: 'Beep is getting dressed. Does Beep need the big warm coat?',
          variable: { name: 'temperature', label: 'Temperature outside (°C)', emoji: '🌡️', min: -5, max: 30, start: 20 },
          op: '<',
          value: 10,
          ifText: 'Wear your warm coat! 🧥',
          elseText: 'A T-shirt is fine 👕',
          goal: 'if',
          goalText: 'Make it cold enough that Beep needs a coat.',
          hint: 'Coats are for cold days. Slide the temperature DOWN until it is below 10.',
          question: {
            id: 'm4-l1-d2q',
            kind: 'choice',
            prompt: 'It is 25 °C – a hot, sunny day. What does the program say?',
            options: ['Wear your warm coat! 🧥', 'A T-shirt is fine 👕'],
            answer: 1,
            hint: 'Is 25 a cold temperature?',
            reteach:
              'Bath water at 25 would feel warm, not cold. The question “is it colder than 10?” gets a NO, so the ELSE job happens.',
            explanation: '25 is not below 10, so the answer is NO and the ELSE path runs: a T-shirt is fine.',
            concept: 'conditions',
            difficulty: 1,
          },
        },
        {
          id: 'm4-l1-d3',
          title: 'Lights on at night',
          story: 'Beep’s smart lamp switches itself on when it gets dark.',
          variable: {
            name: 'sunlight',
            label: 'Sunlight outside (0 = pitch dark, 10 = very sunny)',
            emoji: '☀️',
            min: 0,
            max: 10,
            start: 8,
          },
          op: '<',
          value: 3,
          ifText: 'Switch the lights on! 💡',
          elseText: 'Lights off – it is bright outside ☀️',
          goal: 'if',
          goalText: 'Make it night-time so the lamp switches on.',
          hint: 'Night means very little sunlight. Slide the sunlight down to 0, 1 or 2.',
          question: {
            id: 'm4-l1-d3q',
            kind: 'choice',
            prompt: 'Which part is the QUESTION that the lamp asks?',
            options: ['Is the sunlight less than 3?', 'Switch the lights on!', 'Lights off – it is bright outside'],
            answer: 0,
            hint: 'The question is the part that can be answered with yes or no.',
            reteach:
              'At a shop the question is “do you have enough money?”. “Pay” and “walk away” are the two jobs. Find the part that is a question.',
            explanation:
              'The question is “is the sunlight less than 3?”. The other two are the jobs the lamp might do, depending on the answer.',
            concept: 'conditions',
            difficulty: 1,
          },
        },
        {
          id: 'm4-l1-d4',
          title: 'Can Beep buy the toy?',
          story: 'Beep wants a toy robot that costs £12. Beep checks the piggy bank.',
          variable: { name: 'money', label: 'Pocket money saved (£)', emoji: '🪙', min: 0, max: 20, start: 5 },
          op: '>=',
          value: 12,
          ifText: 'Buy the toy robot! 🤖',
          elseText: 'Keep saving in the piggy bank 🐷',
          goal: 'if',
          goalText: 'Save enough money for the £12 toy!',
          hint: 'You need £12 or more. Slide the money up to 12 or higher.',
          question: {
            id: 'm4-l1-d4q',
            kind: 'number',
            prompt: 'Beep has £5 and the toy costs £12. How many more pounds must Beep save?',
            answer: 7,
            hint: 'Count up from 5 to 12.',
            reteach:
              'If a jigsaw has 12 pieces and you have placed 5, you still need the pieces from 6 to 12. Count them!',
            explanation: '12 − 5 = 7. With £7 more, Beep has exactly £12, and the program says “Buy the toy robot!”.',
            concept: 'conditions',
            difficulty: 2,
          },
        },
        {
          id: 'm4-l1-d5',
          title: 'Ice cream or hot chocolate?',
          story: 'After school Beep has a treat. On hot days it is ice cream, otherwise hot chocolate.',
          variable: { name: 'temperature', label: 'Temperature outside (°C)', emoji: '🌡️', min: 0, max: 35, start: 28 },
          op: '>=',
          value: 25,
          ifText: 'Ice cream time! 🍦',
          elseText: 'Hot chocolate time! ☕',
          goal: 'else',
          goalText: 'This time make the program choose the ELSE path: hot chocolate!',
          hint: 'Ice cream needs 25 degrees or more. Slide the temperature DOWN below 25 to get hot chocolate.',
          question: {
            id: 'm4-l1-d5q',
            kind: 'choice',
            prompt: 'Can the program ever say “Ice cream time!” AND “Hot chocolate time!” at the same time?',
            options: ['Yes, on a warm day', 'No – it always picks exactly one'],
            answer: 1,
            hint: 'Think about a fork in a path. Can you walk down both sides at once?',
            reteach:
              'When you flip a coin it lands on heads OR tails – never both. An IF / ELSE works the same way.',
            explanation: 'An IF / ELSE always runs exactly one of its two paths. Never both, never none.',
            concept: 'conditions',
            difficulty: 1,
          },
        },
      ],
    },
    {
      type: 'story',
      title: 'Decisions inside games and gadgets',
      mascot: 'happy',
      picture: '🎮 📱 🚪',
      paragraphs: [
        'A game checks: IF Beep touches a coin, add 1 point. 🪙',
        'A phone checks: IF the battery is low, show a red battery. ELSE, show a green one. 🔋',
        'The supermarket door checks: IF someone is close, open. ELSE, stay shut. 🚪',
        'Sometimes there is no ELSE at all: IF the phone rings, answer it. If it does not ring, nothing special happens – you just carry on.',
        'A program is full of little questions like these. That is how it seems clever!',
      ],
    },
    {
      type: 'order',
      title: 'Build a decision',
      intro: 'Put the steps in the right order. One card in each task does NOT belong – leave it out!',
      tasks: [
        {
          id: 'm4-l1-o1',
          title: 'The umbrella decision',
          emoji: '☂️',
          steps: [
            'Look out of the window',
            'Ask the question: is it raining?',
            'IF the answer is yes: take your umbrella',
            'ELSE: leave the umbrella at home',
            'Walk out of the door',
          ],
          distractors: ['Take the umbrella AND leave it at home'],
          hint: 'First you look, then you ask the question, then you choose. Only then can you leave the house!',
          explanation:
            'You must look and ask the question BEFORE you can choose. The IF path comes first and the ELSE path is the “otherwise”. You cannot take the umbrella and leave it at home at the same time!',
        },
        {
          id: 'm4-l1-o2',
          title: 'Crossing the road',
          emoji: '🚦',
          steps: [
            'Stop at the edge of the pavement',
            'Look at the traffic light',
            'Ask the question: is the little man green?',
            'IF yes: cross the road carefully',
            'ELSE: wait and look again',
          ],
          distractors: ['Close your eyes and run across'],
          hint: 'You need to stop and look before you can ask the question about the light.',
          explanation:
            'Stop, look, ask, then choose. The question “is the little man green?” decides whether you cross (IF) or wait (ELSE).',
        },
        {
          id: 'm4-l1-o3',
          title: 'Feeding Biscuit the dog',
          emoji: '🐶',
          steps: [
            'Walk over to Biscuit’s bowl',
            'Ask the question: is the bowl empty?',
            'IF yes: fill it with dog food',
            'ELSE: leave the food in the cupboard',
            'Give Biscuit a pat on the head',
          ],
          distractors: ['Fill the bowl even if it is already full'],
          hint: 'You can only ask “is the bowl empty?” once you are standing next to it.',
          explanation:
            'Go to the bowl, ask the question, then do ONE job: fill it (IF) or leave the food (ELSE). The pat on the head happens either way, so it comes at the end.',
        },
      ],
    },
    {
      type: 'quiz',
      title: 'Decision detective',
      questions: [
        {
          id: 'm4-l1-q1',
          kind: 'choice',
          prompt: 'Which of these is a DECISION?',
          options: ['Brush your teeth', 'IF it is cold, wear a hat. ELSE, don’t.', 'Walk forward 3 steps', 'Eat your breakfast'],
          answer: 1,
          hint: 'A decision has a question and two possible paths.',
          reteach:
            'At a fork in a path in the woods, you must choose left OR right. A decision is like that fork: one question, two ways to go.',
          explanation:
            'Only the hat sentence asks a question (is it cold?) and has two paths (hat or no hat). The others are plain instructions.',
          concept: 'conditions',
          difficulty: 1,
          easier: {
            id: 'm4-l1-q1e',
            kind: 'choice',
            prompt: 'Beep asks: “Is it raining?” What kind of answer does Beep need?',
            picture: '🤖 ❓ 🌧️',
            options: ['Yes or No', 'A colour', 'A song'],
            answer: 0,
            hint: 'Can it be raining a little bit purple? 😄',
            explanation: 'A decision question always has a yes or no answer. Programmers say True or False.',
            concept: 'conditions',
            difficulty: 1,
          },
        },
        {
          id: 'm4-l1-q2',
          kind: 'choice',
          prompt: 'IF the dog is hungry, give it food. ELSE, play ball. The dog is NOT hungry. What do you do?',
          picture: '🐶 ❓',
          options: ['Give it food', 'Play ball', 'Both', 'Nothing'],
          answer: 1,
          hint: 'The answer to the question is NO. Which path is for NO?',
          reteach:
            'At a vending machine: IF you put in enough coins, you get a drink. Otherwise, you get your coins back. A NO answer always goes down the ELSE path.',
          explanation: 'The answer is NO (the dog is not hungry), so we skip the IF job and do the ELSE job: play ball!',
          concept: 'conditions',
          difficulty: 1,
          easier: {
            id: 'm4-l1-q2e',
            kind: 'choice',
            prompt: 'IF it is sunny, wear sunglasses. ELSE, leave them in your bag. It IS sunny. What do you do?',
            picture: '☀️ 🕶️',
            options: ['Wear sunglasses', 'Leave them in your bag'],
            answer: 0,
            hint: 'The answer is YES. YES goes to the IF job.',
            explanation: 'It is sunny, so the answer is YES and you do the IF job: wear your sunglasses.',
            concept: 'conditions',
            difficulty: 1,
          },
        },
        {
          id: 'm4-l1-q3',
          kind: 'choice',
          prompt: 'What does the word ELSE mean?',
          options: ['Always', 'Otherwise', 'Again', 'Stop'],
          answer: 1,
          hint: 'Say the sentence out loud: “IF it rains take an umbrella, ELSE leave it at home.” Swap ELSE for each word.',
          reteach:
            'Your teacher says: “Hand in your homework, otherwise you stay in at break.” Otherwise means “if you DON’T do the first thing”. That is exactly what ELSE means.',
          explanation: 'ELSE means “otherwise” – the job to do when the answer to the question is NO.',
          concept: 'conditions',
          difficulty: 1,
          challenge: {
            id: 'm4-l1-q3c',
            kind: 'choice',
            prompt: 'IF the number is bigger than 5, say “big”. ELSE, say “small”. What does the program say for the number 5?',
            options: ['big', 'small'],
            answer: 1,
            hint: 'Is 5 bigger than 5? Or are they the same?',
            explanation:
              '5 is not bigger than 5 – they are the same! So the answer is NO and the ELSE path runs: “small”.',
            concept: 'conditions',
            difficulty: 3,
          },
        },
        {
          id: 'm4-l1-q4',
          kind: 'number',
          prompt:
            'A game says: IF Beep touches a star, add 1 point. Beep touches a star 4 times and misses the stars 2 times. How many points does Beep get?',
          picture: '⭐⭐⭐⭐ ❌❌',
          answer: 4,
          hint: 'A point is added only when the answer to “did Beep touch a star?” is YES.',
          reteach:
            'A teacher gives a sticker every time you answer correctly. Wrong answers get no sticker – and no sticker taken away. Count only the YES times.',
          explanation: 'The IF job (add 1 point) only happens on the 4 YES times. The misses do nothing, so Beep has 4 points.',
          concept: 'conditions',
          difficulty: 2,
        },
        {
          id: 'm4-l1-q5',
          kind: 'choice',
          prompt: 'Why do computers need IF and ELSE?',
          options: [
            'So they can do different things in different situations',
            'So they can run faster',
            'So they never make mistakes',
          ],
          answer: 0,
          hint: 'Think about the lamp, the umbrella and the toy. What changed each time?',
          reteach:
            'A football goalkeeper dives left IF the ball goes left, ELSE right. Without decisions, the goalie would always dive the same way – and miss!',
          explanation:
            'IF and ELSE let a program react to what is happening: rain or sun, enough money or not. That is what makes programs seem clever.',
          concept: 'conditions',
          difficulty: 1,
        },
      ],
    },
  ],
  teachBack: {
    prompt: 'Imagine your friend has never heard of programming. Can you explain what IF and ELSE mean?',
    keyIdeas: [
      {
        label: 'A decision checks a yes/no question',
        words: ['question', 'check', 'ask', 'is it', 'condition', 'yes or no', 'true or false', 'find out', 'test'],
      },
      {
        label: 'IF the answer is yes, do the IF job',
        words: ['if', 'if it', 'if the', 'when it', 'yes', 'true'],
      },
      {
        label: 'ELSE means otherwise – the other job',
        words: ['else', 'otherwise', 'if not', 'other thing', 'something else', 'other job', 'false', 'if no'],
      },
      {
        label: 'Only one of the two paths happens',
        words: ['only one', 'one of', 'not both', 'never both', 'either', 'choose', 'choice', 'decide', 'decision', 'pick'],
      },
    ],
    minIdeas: 2,
    cards: [
      'A decision starts with a question that has a yes or no answer.',
      'IF the answer is yes, the computer does the IF job.',
      'ELSE (otherwise), it does the ELSE job.',
      'It always does exactly one of the two jobs.',
    ],
    distractorCards: ['The computer does both jobs to be safe.', 'ELSE means “do it again”.'],
    guided: [
      {
        id: 'm4-l1-tb1',
        kind: 'choice',
        prompt: 'What does every decision start with?',
        options: ['A question with a yes or no answer', 'A song', 'A long list of steps'],
        answer: 0,
        hint: 'Think of “Is it raining?”',
        explanation: 'Every decision starts with a yes/no question. Programmers call the answers True and False.',
      },
      {
        id: 'm4-l1-tb2',
        kind: 'choice',
        prompt: 'When does the ELSE job happen?',
        options: ['When the answer is NO', 'When the answer is YES', 'Every time'],
        answer: 0,
        hint: 'ELSE means “otherwise”.',
        explanation: 'The ELSE job only happens when the answer to the question is NO (False).',
      },
      {
        id: 'm4-l1-tb3',
        kind: 'choice',
        prompt: 'How many of the two jobs does the computer do?',
        options: ['Exactly one', 'Both', 'None'],
        answer: 0,
        hint: 'Can Beep take the umbrella AND leave it at home?',
        explanation: 'Exactly one. The answer picks the path – IF or ELSE – never both.',
      },
    ],
    example:
      'An IF is a decision. The computer checks a question, like “is it raining?”. If the answer is yes, it does the IF job, like taking an umbrella. Otherwise it does the ELSE job instead. It only ever does one of the two.',
  },
  guide: {
    objective:
      'By the end, your child can explain that a decision is a yes/no question with two paths (IF and ELSE), predict which path runs in a simple situation, and give everyday examples of IF / ELSE.',
    minutes: 30,
    materials: [
      'An umbrella (or a drawing of one)',
      'Two sheets of paper: write YES ✅ on one and NO ❌ on the other',
      'A coin',
      'A few small sweets, raisins or counters',
    ],
    parentNotes: [
      {
        term: 'Decision',
        meaning:
          'A point in a program where the computer chooses between two (or more) things to do, depending on a question. Example: “if it is raining, show an umbrella picture”.',
      },
      {
        term: 'Condition',
        meaning:
          'The yes/no question inside a decision, such as “is it raining?” or “is the money 12 or more?”. In this app the question appears on the slider screen.',
      },
      {
        term: 'IF',
        meaning: 'The word programs use to start a decision: “IF this question is true, do this job.”',
      },
      {
        term: 'ELSE',
        meaning:
          'Means “otherwise”. The job the computer does when the answer to the question is no. ELSE is optional – sometimes nothing special happens when the answer is no.',
      },
      {
        term: 'True / False',
        meaning:
          'How computers say yes and no. A condition is always either True (yes) or False (no) – never “a bit”.',
      },
      {
        term: 'Branch / path',
        meaning:
          'Each of the possible jobs in a decision. Picture a path that splits in two: the IF branch and the ELSE branch. The computer walks down exactly one of them.',
      },
    ],
    script: [
      'Today we are going to learn how computers make choices. Did you know you make hundreds of choices every day without even thinking?',
      'This morning, did you look outside before going out? If it was raining, you probably grabbed a coat or an umbrella. If it wasn’t, you didn’t bother. That was a decision!',
      'Every decision starts with a QUESTION that has only two possible answers: yes or no. “Is it raining?” Yes or no. Computers call these answers True and False.',
      'Then there are two paths. IF the answer is yes, we do one job – take the umbrella. ELSE – which is just a fancy word for “otherwise” – we do the other job: leave it at home.',
      'Here is the important bit: we always do exactly ONE of the two jobs. We never take the umbrella and leave it at home at the same time!',
      'Computers do exactly the same. Your phone asks “is the battery low?” and shows a red battery or a green one. A game asks “did the player touch the coin?” and adds a point or not.',
      'On the screen there is a decision game. You will move a slider – like turning the rain up or down – and watch which path the program picks. Try to reach each goal.',
      'If the program picks the “wrong” path, that’s great – it’s a clue! Read the question again and ask yourself: is the answer yes or no right now?',
      'At the end you will be the teacher and explain IF and ELSE to me. I’m looking forward to it!',
    ],
    demonstrate: [
      'Hold up the umbrella. Ask “Is it raining?” Hold up the YES sheet and pick up the umbrella. Then hold up the NO sheet and put the umbrella down. Repeat quickly a few times so the pattern sticks.',
      'Open the Decision Game. Point to the question on screen (for example “rain > 0”) and read it aloud as a normal sentence: “Is the rain more than zero?”',
      'Move the slider slowly and point out the exact moment the message switches from the ELSE message to the IF message.',
      'On the ice cream task, show that the goal is the ELSE path this time – you have to make the answer NO on purpose.',
      'Show the “Build a decision” cards and point out the card that does not belong (doing both jobs at once).',
    ],
    questions: [
      {
        level: 'basic',
        q: 'What two answers can a decision question have?',
        answer: 'Yes or no. Computers call them True and False.',
      },
      {
        level: 'basic',
        q: 'What does ELSE mean?',
        answer: '“Otherwise” – the job you do when the answer to the question is no.',
      },
      {
        level: 'thinking',
        q: 'Can a program do the IF job AND the ELSE job at the same time?',
        answer: 'No. It always does exactly one of them, depending on whether the answer is yes or no.',
      },
      {
        level: 'thinking',
        q: 'The lamp switches on when sunlight is less than 3. Sunlight is 3. Is the lamp on or off?',
        answer: 'Off. 3 is not LESS than 3 – it is equal. So the answer is no and the ELSE job (lights off) runs.',
      },
      {
        level: 'application',
        q: 'Make up your own IF / ELSE sentence about getting ready for school.',
        answer:
          'Any sentence with a yes/no question and two jobs, e.g. “IF it is PE day, pack my trainers. ELSE, leave them at home.”',
      },
      {
        level: 'application',
        q: 'What question might a video game ask when you press the jump button near a wall?',
        answer: 'For example “IF there is a wall in front, don’t move. ELSE, jump forward.” Any sensible yes/no question is fine.',
      },
      {
        level: 'challenge',
        q: 'Can you think of a decision that has NO else – where nothing happens if the answer is no?',
        answer:
          '“IF the phone rings, answer it.” If it doesn’t ring, you just carry on. Programs can have an IF on its own.',
      },
    ],
    mistakes: [
      {
        mistake: 'Thinking both jobs happen (“take the umbrella and also leave it”).',
        why: 'Children sometimes read the IF and ELSE lines as a list of steps to do in order.',
        fix: 'Use the fork-in-the-path picture: stand at a “fork” in the room and physically walk down only one side depending on the YES/NO card.',
      },
      {
        mistake: 'Getting the edge wrong: thinking 3 is “less than 3” or 5 is “bigger than 5”.',
        why: 'Equal numbers feel “close enough” to count.',
        fix: 'Use real objects: put 3 sweets in each hand and ask “does this hand have LESS?” No – they are the same. Equal is not less and not more.',
      },
      {
        mistake: 'Mixing up which message belongs to YES and which to NO.',
        why: 'The IF message is shown first, so children sometimes assume it always runs.',
        fix: 'Before moving the slider, ask them to say the question out loud and answer it with YES or NO first, then point to the matching message.',
      },
      {
        mistake: 'Writing a decision “question” that is not yes/no, like “what is the weather?”.',
        why: 'Everyday questions are often open questions.',
        fix: 'Play “Yes/No only”: turn their question into one with a yes/no answer – “Is the weather rainy?”.',
      },
    ],
    offline: [
      'YES / NO Game: you read out IF / ELSE sentences (“IF you are wearing socks, touch your nose. ELSE, touch your ear.”). Your child must do the right action. Swap roles and let them invent the rules.',
      'Sorting Hat: put a pile of household objects on the table. Make a rule like “IF it is made of plastic, put it in the box. ELSE, put it on the shelf.” Sort everything, then change the rule.',
      'Coin Decision: flip a coin. “IF heads, do 3 star jumps. ELSE, do 3 squats.” Let your child write the next rule on a piece of paper.',
    ],
    exercises: [
      'Complete all five tasks in the Decision Game and answer the follow-up question after each one.',
      'For the pocket-money task, ask them to find the SMALLEST amount that still buys the toy (12) before moving the slider.',
      'Finish the three “Build a decision” tasks and explain why the extra card does not belong.',
    ],
    homework: [
      'Find three IF / ELSE decisions you make at home this week and write each one as “IF … ELSE …”.',
      'Make a poster with one decision drawn as a fork in a path: the question at the top, the YES path on one side and the NO path on the other.',
    ],
    checklist: [
      'Can say that a decision starts with a yes/no question.',
      'Knows ELSE means “otherwise”.',
      'Can predict which message the program shows for a given slider value.',
      'Understands that exactly one path runs – never both.',
      'Can invent their own IF / ELSE sentence from everyday life.',
    ],
    ifStuck:
      'Try the traffic-light game instead. Stand at one end of the room and hold up a green or red piece of paper. The rule is: “IF the paper is green, walk. ELSE, stand still.” Play it a few times, then let your child hold the paper. Afterwards say: “The question was ‘is it green?’. Green meant YES – walk. Red meant NO – stand still. That is IF and ELSE!” Then go back to the slider game.',
    extension:
      'Ask your child to design a decision for a smart home gadget (a fridge, a doorbell, a garden sprinkler). They should write the question, the IF job and the ELSE job, and then test it with three different situations, saying which job happens each time.',
  },
};

export default lesson;
