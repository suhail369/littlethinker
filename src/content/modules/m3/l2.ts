import type { Lesson } from '../../types';

/**
 * MODULE 3 · LESSON 2 – CHANGING WHAT'S INSIDE
 * The name stays the same; the value can change. score = score + 1.
 */
const lesson: Lesson = {
  id: 'm3-l2',
  moduleId: 'm3',
  title: 'Changing What’s Inside',
  emoji: '🔁',
  summary: 'The value in a box can change. Score goes up, lives go down – but the name stays the same!',
  concepts: ['variables', 'operators', 'sequencing'],
  steps: [
    {
      type: 'story',
      title: 'Beep plays a coin game',
      mascot: 'happy',
      picture: '🎮 score: 0 ➡️ 1 ➡️ 2',
      paragraphs: [
        'Beep is playing a game. At the start, the box called score holds 0.',
        'Beep grabs a coin! 🪙 Now score holds 1. Another coin – now it holds 2!',
        'The NAME of the box stays the same. Only the VALUE inside changes. That’s why it is called a VARIABLE – “variable” means “can change”.',
        'One important rule: a box holds only ONE value at a time. When a new value goes in, the old one is thrown out. 🗑️',
      ],
    },
    {
      type: 'examples',
      title: 'Boxes that change',
      intro: 'In each of these, the name stays the same but the value inside changes.',
      cards: [
        { emoji: '🎮', title: 'score', text: 'score: 0 ➡️ 10 ➡️ 20 as you win points.' },
        { emoji: '❤️', title: 'lives', text: 'lives: 3 ➡️ 2 when you bump into a monster.' },
        { emoji: '👛', title: 'money', text: 'money: 10 ➡️ 7 after you buy an ice cream for 3 coins.' },
        { emoji: '🍫', title: 'chocolates', text: 'chocolates: 5 ➡️ 4 when you eat one. Yum!' },
        { emoji: '🎂', title: 'age', text: 'age: 11 ➡️ 12 on your birthday.' },
        { emoji: '🌡️', title: 'temperature', text: 'temperature: 15 ➡️ 22 when the sun comes out.' },
      ],
    },
    {
      type: 'variables',
      title: 'Change what’s inside',
      intro: 'The boxes already exist. Change the value inside to match what happens in the story.',
      tasks: [
        {
          id: 'm3-l2-v1',
          instruction: 'You collected a coin! 🪙 Change score from 0 to 1.',
          start: [{ name: 'score', value: 0 }],
          goal: [{ name: 'score', value: 1 }],
          hint: 'Find the score box and put 1 inside instead of 0.',
          success: 'Score! The box is still called score, but now it holds 1. 🎉',
        },
        {
          id: 'm3-l2-v2',
          instruction: 'Oh no, a monster! 👾 You lose one life. Change lives to the new number.',
          start: [{ name: 'lives', value: 3 }],
          goal: [{ name: 'lives', value: 2 }],
          hint: 'You had 3 lives. Take away 1. What is left?',
          success: 'lives went from 3 to 2. Careful out there! ❤️❤️',
        },
        {
          id: 'm3-l2-v3',
          instruction: 'You bought an ice cream 🍦 for 3 coins. Change money to show how much is left.',
          start: [{ name: 'money', value: 10 }],
          goal: [{ name: 'money', value: 7 }],
          hint: 'Read the value in money first. Then take away 3.',
          success: '10 take away 3 is 7. Enjoy your ice cream! 🍦',
        },
        {
          id: 'm3-l2-v4',
          instruction: 'You ate 2 chocolates 🍫, then Grandma gave you 4 more. What is in the chocolates box now?',
          start: [{ name: 'chocolates', value: 5 }],
          goal: [{ name: 'chocolates', value: 7 }],
          hint: 'Do it in order: first take away 2 from 5, then add 4 to the answer.',
          success: '5 – 2 = 3, then 3 + 4 = 7. You followed the changes in order, like a computer!',
        },
        {
          id: 'm3-l2-v5',
          instruction: 'Make a NEW box called fruit that holds how many apples and pears there are altogether.',
          start: [
            { name: 'apples', value: 3 },
            { name: 'pears', value: 2 },
          ],
          goal: [
            { name: 'apples', value: 3 },
            { name: 'pears', value: 2 },
            { name: 'fruit', value: 5 },
          ],
          hint: 'Read the value in apples and the value in pears. Add them, and put the answer in a new box called fruit.',
          success: 'You read two boxes and used their values to fill a third one. Clever! 🍎🍐',
        },
        {
          id: 'm3-l2-v6',
          instruction: 'Level up! ⭐ Your score is doubled. Change score to its new value.',
          start: [{ name: 'score', value: 6 }],
          goal: [{ name: 'score', value: 12 }],
          hint: 'Doubled means two times as much. What is 6 + 6?',
          success: '6 doubled is 12. Level-up bonus collected! ⭐',
        },
      ],
    },
    {
      type: 'story',
      title: 'Reading score = score + 1',
      mascot: 'thinking',
      picture: 'score = score + 1',
      paragraphs: [
        'Programmers write a change like this: score = score + 1',
        'In maths, that looks impossible! But in programming, = does NOT mean “is the same as”. It means “PUT INTO the box”.',
        'So we read the RIGHT side first: “Look in the score box. Add 1.” Then the answer goes into the box on the LEFT.',
        'If score was 4, the right side makes 4 + 1 = 5. Then 5 goes into score, and the old 4 is thrown away. 🗑️',
      ],
    },
    {
      type: 'walkthrough',
      title: 'The coin game in Python',
      intro: 'Here is Beep’s coin game written in real Python. Read what each line does, then press Run!',
      code: 'score = 0\nscore = score + 1\nscore = score + 1\nprint(score)',
      lines: [
        'Make a box called score and put 0 inside. The = means “put into”.',
        'Beep grabs a coin! Look in score (0), add 1, and put the answer (1) back into score.',
        'Another coin! Look in score (1), add 1, and put the answer (2) back into score.',
        'print shows on the screen what is inside the box. It shows 2.',
      ],
    },
    {
      type: 'quiz',
      title: 'Trace the boxes',
      intro: 'Follow each line in order, from top to bottom, like a computer. Keep track of what is inside the box!',
      questions: [
        {
          id: 'm3-l2-q1',
          kind: 'number',
          prompt: 'What is inside the apples box at the end?',
          code: 'apples = 3\napples = 5',
          answer: 5,
          hint: 'A box holds only one value. Which value went in LAST?',
          reteach:
            'If you put a red ball in a small box, then take it out and put in a blue ball, the box now holds the blue ball. Only the last one stays.',
          explanation: 'First 3 goes in. Then 5 goes in and the 3 is thrown away. So apples holds 5.',
          concept: 'variables',
          difficulty: 1,
          easier: {
            id: 'm3-l2-q1e',
            kind: 'choice',
            prompt: 'A box held 3. Then Beep put 5 into it. What is inside now?',
            picture: '📦 3 ➡️ 📦 5',
            options: ['3', '5', '3 and 5'],
            answer: 1,
            hint: 'A box can only hold one value at a time.',
            explanation: 'The new value 5 replaces the old value 3.',
            concept: 'variables',
            difficulty: 1,
          },
        },
        {
          id: 'm3-l2-q2',
          kind: 'number',
          prompt: 'How many lives are left at the end?',
          code: 'lives = 3\nlives = lives - 1',
          answer: 2,
          hint: 'Read the right side of line 2 first: look in lives, then take away 1.',
          reteach:
            'You have 3 biscuits on a plate and eat one. You look at the plate (3), take one away, and now there are 2.',
          explanation: 'lives starts at 3. Line 2 looks inside (3), takes away 1, and puts 2 back into lives.',
          concept: 'variables',
          difficulty: 1,
        },
        {
          id: 'm3-l2-q3',
          kind: 'number',
          prompt: 'What is inside score at the end?',
          code: 'score = 0\nscore = score + 10\nscore = score + 10\nscore = score + 10',
          answer: 30,
          hint: 'Go one line at a time and write down the value after each line.',
          reteach:
            'Putting 10p into a money box three times: 10, then 20, then 30. Each time you add to what is already there.',
          explanation: '0 ➡️ 10 ➡️ 20 ➡️ 30. Each line adds 10 to whatever is already in the box.',
          concept: 'variables',
          difficulty: 2,
          challenge: {
            id: 'm3-l2-q3c',
            kind: 'number',
            prompt: 'Tricky one! What is inside box b at the end?',
            code: 'a = 2\nb = a\na = 7',
            answer: 2,
            hint: 'When line 2 runs, b gets a COPY of what is in a at that moment. Does changing a later change b?',
            explanation:
              'Line 2 copies the value 2 from a into b. Line 3 only changes a. So b still holds 2!',
            concept: 'variables',
            difficulty: 3,
          },
        },
        {
          id: 'm3-l2-q4',
          kind: 'number',
          prompt: 'How many coins are in the box at the end?',
          code: 'coins = 10\ncoins = coins + 5\ncoins = coins - 2',
          answer: 13,
          hint: 'Start at 10. Do line 2, then line 3 – in that order.',
          reteach:
            'You have 10 stickers. A friend gives you 5 (now 15). You give 2 away (now 13). Follow each change in order.',
          explanation: '10 ➡️ 15 (add 5) ➡️ 13 (take away 2).',
          concept: 'operators',
          difficulty: 2,
          easier: {
            id: 'm3-l2-q4e',
            kind: 'number',
            prompt: 'How many coins are in the box at the end?',
            code: 'coins = 10\ncoins = coins + 5',
            answer: 15,
            hint: 'Look in coins (10), then add 5.',
            explanation: '10 + 5 = 15, and 15 goes back into coins.',
            concept: 'operators',
            difficulty: 1,
          },
        },
        {
          id: 'm3-l2-q5',
          kind: 'choice',
          prompt: 'In programming, what does the = mean in score = 5?',
          options: [
            'Put 5 into the box called score',
            'score and 5 are the same forever and ever',
            'Ask the computer whether score is 5',
          ],
          answer: 0,
          hint: 'Remember: = does NOT mean “is the same as” in programming.',
          reteach:
            'Think of = as an arrow pointing left: score ⬅️ 5. The value on the right travels into the box on the left.',
          explanation: '= means “put into”. The value on the right goes into the box on the left – and it can change later.',
          concept: 'variables',
          difficulty: 2,
        },
      ],
    },
  ],
  teachBack: {
    prompt: 'Can you explain to a friend how the value inside a variable can change?',
    keyIdeas: [
      {
        label: 'The name stays the same, the value changes',
        words: ['change', 'different', 'new value', 'new number', 'goes up', 'goes down', 'update', 'same name'],
      },
      {
        label: 'A box holds one value – the old one is replaced',
        words: ['old', 'replace', 'thrown away', 'gone', 'one value', 'one thing', 'swap', 'instead', 'overwrite', 'only one'],
      },
      {
        label: 'score = score + 1 adds to what is already there',
        words: ['score + 1', 'plus', 'add', 'take away', 'minus', 'subtract', 'more', 'less', 'put back'],
      },
    ],
    minIdeas: 2,
    cards: [
      'A variable is a box with a name.',
      'The value inside the box can change, but the name stays the same.',
      'score = score + 1 means: look in score, add 1, put the answer back.',
      'The old value is thrown away, because a box holds only one value at a time.',
    ],
    distractorCards: ['Once a box has a value, it can never change.', 'A box keeps all its old values in a pile.'],
    guided: [
      {
        id: 'm3-l2-tb1',
        kind: 'choice',
        prompt: 'score is 4. Then score = score + 1 runs. What is in score?',
        options: ['5', '4', '41'],
        answer: 0,
        hint: 'Look in score, add 1.',
        explanation: '4 + 1 = 5, and 5 goes back into score.',
      },
      {
        id: 'm3-l2-tb2',
        kind: 'choice',
        prompt: 'What happens to the OLD value when a new one goes in?',
        options: ['It is thrown away', 'It stays in the box too'],
        answer: 0,
        hint: 'How many values can a box hold?',
        explanation: 'A box holds only one value, so the old value is replaced.',
      },
      {
        id: 'm3-l2-tb3',
        kind: 'choice',
        prompt: 'Which part changes: the name or the value?',
        options: ['The value', 'The name'],
        answer: 0,
        hint: 'Does score get a new label when you win a point?',
        explanation: 'The name stays the same. The value inside changes.',
      },
    ],
    example:
      'A variable is a box with a name, and the value inside can change. Like score: it starts at 0, and when you get a coin you add 1 and put the new number back in the box. The old number is thrown away, because a box holds only one value at a time.',
  },
  guide: {
    objective:
      'By the end, your child can change the value in a variable to match a story, explain that a box holds only one value at a time, read “score = score + 1” as “look in score, add 1, put the answer back”, and trace a few lines to find the final value.',
    minutes: 35,
    materials: [
      'A small box or cup labelled score',
      'Some counters, buttons or coins',
      'Paper and a pencil for tracing values',
    ],
    parentNotes: [
      {
        term: 'Variable',
        meaning: 'A named box that holds one value. “Variable” means “able to change” – the value can change while the program runs.',
      },
      {
        term: 'Assignment ( = )',
        meaning:
          'In programming, = means “put the value on the right into the box on the left”. It is NOT the maths “equals”. score = 5 puts 5 into score.',
      },
      {
        term: 'score = score + 1',
        meaning:
          'Read the right side first: take the value currently in score, add 1, then store the result back in score. This is how games count points.',
      },
      {
        term: 'Overwriting',
        meaning: 'When a new value goes into a box, the old value is gone for good. A variable holds only one value at a time.',
      },
      {
        term: 'Tracing',
        meaning: 'Following a program line by line, writing down the value of each variable after every line. Programmers do this to understand and debug code.',
      },
      {
        term: 'print',
        meaning: 'A Python instruction that shows a value on the screen. print(score) shows what is inside the score box.',
      },
    ],
    script: [
      'Last time we made boxes with names. Today we find out the best thing about them: what’s inside can CHANGE.',
      'Here is our score box. At the start of a game, it holds 0. (Show an empty box.) Now I win a point! (Add a counter.) What is in the box now? One!',
      'Did the box get a new name? No – it is still called score. Only the value changed. That is why it is called a variable: “variable” means “can change”.',
      'Here is an important rule. A box can hold only ONE value. If score holds 3 and I put 7 in, the 3 is thrown away and only 7 is left.',
      'Programmers write a change like this: score = score + 1. In maths that looks wrong! But in programming, the = sign means “put into”.',
      'So we read the right side first: look in score, add 1. Then put the answer back into score. Let’s try it with the box: what’s in it? Add one. Put it back.',
      'On the screen you’ll change values to match little stories. Then you’ll see Beep’s coin game in real Python, and trace some boxes like a detective.',
      'At the end you’ll be the teacher and explain how a variable’s value can change.',
    ],
    demonstrate: [
      'With a real box labelled score, act out score = score + 1 three times: look inside, add a counter, put it back. Say the new value each time.',
      'Show overwriting: write 3 on a sticky note and put it in the box, then replace it with a note saying 7. Ask “where did the 3 go?”',
      'On screen, do the first “Change what’s inside” task together.',
      'For the walkthrough, write a little table on paper (line | score) and fill it in as you read each line together, then press Run to check.',
    ],
    questions: [
      {
        level: 'basic',
        q: 'What does it mean that a variable can change?',
        answer: 'The value inside the box can be replaced with a new value while the name stays the same.',
      },
      {
        level: 'basic',
        q: 'What does = mean in programming?',
        answer: '“Put into” – the value on the right goes into the box on the left.',
      },
      {
        level: 'thinking',
        q: 'apples = 3, then apples = 5. Why isn’t the answer 8?',
        answer: 'Because the second line REPLACES the value; it doesn’t add. Only 5 is in the box. To add, you would write apples = apples + 5.',
      },
      {
        level: 'thinking',
        q: 'Read score = score + 1 out loud in your own words.',
        answer: '“Look in the score box, add 1, and put the answer back into the score box.”',
      },
      {
        level: 'application',
        q: 'You have 10 coins, spend 4, then find 3. Write the changes as box steps.',
        answer: 'money = 10, money = money - 4 (now 6), money = money + 3 (now 9).',
      },
      {
        level: 'challenge',
        q: 'a = 2, then b = a, then a = 7. What is in b?',
        answer: '2. b got a copy of a’s value when that line ran. Changing a afterwards doesn’t change b.',
      },
    ],
    mistakes: [
      {
        mistake: 'Adding instead of replacing (apples = 3 then apples = 5 gives 8).',
        why: 'Children expect a second value to be added on top of the first.',
        fix: 'Use sticky notes in a box: the new note REPLACES the old one. Only one note fits!',
      },
      {
        mistake: 'Reading = as the maths equals sign and thinking score = score + 1 is “impossible”.',
        why: 'At school, = means both sides are the same.',
        fix: 'Draw it as an arrow pointing left (score ⬅️ score + 1) and always read the right side first.',
      },
      {
        mistake: 'Doing changes out of order or skipping a line when tracing.',
        why: 'They try to do it all in their head at once.',
        fix: 'Write a small table and fill in the value after EVERY line. Point at each line with a finger.',
      },
    ],
    offline: [
      'Score keeper: play a simple game (e.g. throwing socks into a basket). Your child is the “computer” and updates a score box with counters after each throw, saying “score = score + 1” out loud.',
      'Shop game: give your child a money box with 10 coins. Sell them pretend items; they must update the money box and say the new value after each purchase.',
      'Trace on paper: write three or four lines like coins = 5, coins = coins + 2, coins = coins - 1 and trace them in a table together.',
    ],
    exercises: [
      'Complete all six “Change what’s inside” tasks.',
      'Read the Python walkthrough, predict the output, then press Run to check.',
      'Answer the Trace the boxes quiz using a written table for each question.',
    ],
    homework: [
      'Keep a “variable diary” for one day: choose one thing that changes (glasses of water drunk, steps climbed) and write each change as name = name + 1.',
      'Write your own 3-line trace puzzle for a family member, and check their answer.',
    ],
    checklist: [
      'Can change a variable’s value to match a story.',
      'Knows that a new value replaces the old one.',
      'Reads score = score + 1 as “look in score, add 1, put the answer back”.',
      'Can trace 3–4 lines and give the final value.',
      'Understands that = means “put into”, not “is equal to”.',
    ],
    ifStuck:
      'Use a whiteboard or chalkboard as the box. Write “score” at the top and a number underneath. Each change: read the number, work out the new one, then RUB OUT the old number and write the new one. Rubbing out makes it clear that the old value is gone and only one value is ever on the board.',
    extension:
      'Introduce other changes: score = score * 2 (double it) and lives = lives - 1. Ask your child to write a short “game story” as box changes (start with score = 0, then several events) and give it to you to trace. Can they include a change that uses two boxes, like total = apples + pears?',
  },
};

export default lesson;
