import type { Lesson } from '../../types';

/**
 * M1 L6 – BIG PROBLEMS, SMALL PIECES
 * Decomposition: breaking a big task into small pieces, putting the pieces in a sensible
 * order, and splitting a robot mission into mini-missions.
 */
const lesson: Lesson = {
  id: 'm1-l6',
  moduleId: 'm1',
  title: 'Big Problems, Small Pieces',
  emoji: '🧱',
  summary: 'A giant job feels scary – until you chop it into small pieces. Let’s learn the trick!',
  concepts: ['decomposition', 'sequencing', 'thinking'],
  steps: [
    {
      type: 'story',
      title: 'A mountain of a job',
      mascot: 'surprised',
      picture: '🧸👕📚🛏️',
      paragraphs: [
        'Beep was told: “Tidy your bedroom!” 😱 Beep looked around. Toys everywhere. Clothes on the floor. Books in a heap. Where do you even START?',
        'Then Beep had a clever idea. Instead of one GIANT job, Beep chopped it into small pieces: 1. Toys in the toy box. 2. Clothes in the basket. 3. Books on the shelf. 4. Make the bed.',
        'Each small piece was easy! And when all the pieces were done… the whole bedroom was tidy. 🎉',
        'Breaking a big problem into small pieces has a big name: DECOMPOSITION. It just means “breaking down”.',
        'Programmers do this all the time. A whole video game is far too big to make in one go, so they split it into small pieces and build one piece at a time.',
      ],
    },
    {
      type: 'examples',
      title: 'Big jobs, small pieces',
      intro: 'Every big job is really lots of small jobs hiding inside!',
      cards: [
        { emoji: '🍕', title: 'Eating a pizza', text: 'You can’t eat a whole pizza in one bite! You eat it slice by slice, bite by bite.' },
        { emoji: '🧱', title: 'A big LEGO model', text: 'Big LEGO sets come in numbered bags. Build bag 1, then bag 2… until it’s finished!' },
        { emoji: '🏖️', title: 'A sandcastle', text: 'Build one tower, then another, then the walls, then dig the moat around it.' },
        { emoji: '🎂', title: 'A birthday party', text: 'Invitations, food, games and decorations – four smaller jobs make one great party.' },
        { emoji: '🖼️', title: 'A school poster', text: 'Title, facts, pictures and colouring. Each piece on its own is easy.' },
      ],
    },
    {
      type: 'story',
      title: 'How to break it down',
      mascot: 'thinking',
      picture: '🧩 ➜ 🟦🟩🟨🟥',
      paragraphs: [
        'Step 1: Say the big job out loud. “Plan a birthday party.”',
        'Step 2: Ask: “What smaller jobs are inside it?” Invitations, food, decorations, games…',
        'Step 3: If a piece still feels too big, break THAT piece down too! “Food” becomes sandwiches, fruit and a cake. 🥪🍓🎂',
        'Step 4: Put the pieces in a sensible ORDER. You can’t hand out invitations before you’ve written them! ✉️',
        'Step 5: Do one piece at a time. Tick it off and move on. ✅',
      ],
    },
    {
      type: 'order',
      title: 'Plan the pieces',
      intro: 'Each big job has been broken into small pieces. Put the pieces in a sensible order!',
      tasks: [
        {
          id: 'm1-l6-o1',
          title: 'Build a sandcastle tower',
          emoji: '🏖️',
          steps: [
            'Fill your bucket right to the top with damp sand',
            'Pat the sand down hard with your spade',
            'Turn the full bucket upside down on the beach',
            'Lift the bucket off slowly – a tower!',
            'Decorate the tower with shells 🐚',
          ],
          hint: 'The bucket must be full before you can flip it over.',
          explanation:
            'Fill, pat, flip, lift, decorate. Each piece needs the one before it: you can’t decorate a tower that hasn’t been built yet!',
        },
        {
          id: 'm1-l6-o2',
          title: 'Plan a birthday party',
          emoji: '🎈',
          steps: [
            'Weeks before: choose the day and time of the party 📅',
            'Then: write invitations that show the day and time ✉️',
            'Next: hand out the invitations to your friends',
            'The day before: buy balloons and party snacks',
            'On the morning: blow up the balloons and decorate the room',
            'At the party: welcome your friends and play games! 🎉',
          ],
          hint: 'Read the time words: weeks before, then, next, the day before, on the morning, at the party.',
          explanation:
            'You need a day before you can write it on the invitations, and the invitations must be written before they are handed out. Snacks are bought before the party, and the room is decorated before the guests arrive.',
        },
        {
          id: 'm1-l6-o3',
          title: 'Make a school poster about an animal',
          emoji: '🖼️',
          steps: [
            'Choose your animal – let’s say penguins 🐧',
            'Find three penguin facts in a library book',
            'Sketch in pencil where the title, facts and pictures will go',
            'Write the title and facts neatly over your pencil plan',
            'Colour in your pictures',
            'Check the spelling, then hand it to your teacher',
          ],
          hint: 'You can’t find facts until you know which animal it is about!',
          explanation:
            'Choose the topic, find facts, plan the layout, write, colour, then check. Planning in pencil first means you don’t run out of space for the important bits.',
        },
        {
          id: 'm1-l6-o4',
          title: 'Tidy a very messy bedroom',
          emoji: '🛏️',
          steps: [
            'Open the curtains so you can see everything',
            'Pick up everything from the floor and put it in one pile on the bed',
            'Sort the pile into toys, books and clothes',
            'Put each little pile where it belongs',
            'Now the bed is empty – make the bed',
            'Look around: is anything still out of place?',
          ],
          distractors: ['Push everything under the bed 🙈', 'Watch TV for an hour first'],
          hint: 'Two of these pieces don’t really tidy anything – leave them out! Then think: you can’t make the bed while the pile is on it.',
          explanation:
            'See the mess, gather it up, sort it, put it away, make the bed, then check. Hiding things under the bed isn’t tidying – it just moves the mess somewhere you can’t see it!',
        },
      ],
    },
    {
      type: 'story',
      title: 'Big missions for Beep',
      mascot: 'happy',
      picture: '🤖🍎🍌🧺',
      paragraphs: [
        'Beep has a big mission: collect an apple AND a banana, then put them in the basket. That sounds like a lot! 😮',
        'Let’s break it into mini-missions. Mini-mission 1: get to the apple and pick it up. 🍎',
        'Mini-mission 2: get to the banana and pick it up. 🍌 Mini-mission 3: walk to the basket. 🧺',
        'Plan ONE mini-mission at a time. When one works, start the next. Big mission done!',
      ],
    },
    {
      type: 'robot',
      title: 'Missions in pieces',
      intro: 'Split each mission into mini-missions. Build the cards for mini-mission 1, then 2, then 3 – and press ▶ Run!',
      levels: [
        {
          id: 'm1-l6-r1',
          mission: 'Pick up the 🍎 apple and the 🍌 banana, then take them to the 🧺 basket.',
          cols: 5,
          rows: 3,
          start: { x: 0, y: 2, dir: 'E' },
          goal: { x: 4, y: 0, emoji: '🧺' },
          items: [
            { x: 2, y: 2, emoji: '🍎' },
            { x: 2, y: 0, emoji: '🍌' },
          ],
          commands: ['forward', 'left', 'right', 'pick'],
          hint: 'Mini-mission 1: forward 2 and pick up the apple. Mini-mission 2: turn left, forward 2, pick up the banana. Mini-mission 3: turn right and go forward to the basket.',
        },
        {
          id: 'm1-l6-r2',
          mission: 'Party time! Collect the 🎈 balloon and the 🎁 present, then go to the 🎂 cake. Walls 🧱 block the middle!',
          cols: 4,
          rows: 4,
          start: { x: 0, y: 0, dir: 'S' },
          goal: { x: 3, y: 0, emoji: '🎂' },
          walls: [
            { x: 1, y: 1 },
            { x: 2, y: 1 },
            { x: 1, y: 2 },
            { x: 2, y: 2 },
          ],
          items: [
            { x: 0, y: 3, emoji: '🎈' },
            { x: 3, y: 3, emoji: '🎁' },
          ],
          commands: ['forward', 'left', 'right', 'pick'],
          hint: 'Beep faces DOWN. Mini-mission 1: go down to the balloon and pick it up. Mini-mission 2: turn left (Beep now faces right), go to the present, pick it up. Mini-mission 3: turn left again and go up to the cake.',
        },
      ],
    },
    {
      type: 'quiz',
      title: 'Big problem, small pieces',
      intro: 'Time to show off your breaking-down skills!',
      questions: [
        {
          id: 'm1-l6-q1',
          kind: 'choice',
          prompt: 'Big job: “Get ready for school”. Which one is a small piece of that job?',
          picture: '🎒',
          options: ['Fly to the moon', 'Brush your teeth', 'Bake a wedding cake'],
          answer: 1,
          hint: 'Which one do you really do every school morning?',
          reteach:
            'The big job “wash the car” has small pieces inside: fill a bucket, add soap, scrub, rinse. Look for the piece that belongs inside the big job.',
          explanation: 'Brushing your teeth is one of the small pieces of getting ready for school, along with getting dressed and eating breakfast.',
          concept: 'decomposition',
          difficulty: 1,
          easier: {
            id: 'm1-l6-q1e',
            kind: 'choice',
            prompt: 'Big job: “Have a bath”. Which is a small piece of it?',
            picture: '🛁',
            options: ['Fill the bath with water', 'Mow the lawn'],
            answer: 0,
            hint: 'Which one happens in the bathroom?',
            explanation: 'Filling the bath is one small piece of having a bath.',
            concept: 'decomposition',
            difficulty: 1,
          },
        },
        {
          id: 'm1-l6-q2',
          kind: 'choice',
          prompt: 'Big job: “Plan a birthday party”. Which one is NOT a piece of that job?',
          picture: '🎈',
          options: ['Send the invitations', 'Buy balloons', 'Do your maths homework'],
          answer: 2,
          hint: 'Which one has nothing to do with a party?',
          reteach:
            'If the big job is “pack for a holiday”, packing a swimsuit belongs, but cleaning the oven doesn’t. Each piece must help the big job.',
          explanation: 'Maths homework is a job, but not part of planning a party. Every piece should help finish the big job.',
          concept: 'decomposition',
          difficulty: 1,
        },
        {
          id: 'm1-l6-q3',
          kind: 'choice',
          prompt:
            'Big job: “Tidy the bedroom”. Beep split it into: toys in the box, clothes in the basket, books on the shelf. Which piece is still missing?',
          picture: '🛏️',
          options: ['Go swimming', 'Eat lunch', 'Make the bed'],
          answer: 2,
          hint: 'Look at the picture. Which part of the bedroom hasn’t been done yet?',
          reteach:
            'If you split “get dressed” into socks, trousers and T-shirt, you’d still be missing your shoes! Check that the pieces cover the WHOLE job.',
          explanation: 'Making the bed is the missing piece. When you break a job down, check that all the pieces together cover the whole job.',
          concept: 'decomposition',
          difficulty: 2,
        },
        {
          id: 'm1-l6-q4',
          kind: 'number',
          prompt: 'A school poster needs: 1 title, 3 facts, 2 pictures and 1 border. If each one is a small piece of work, how many small pieces is that altogether?',
          picture: '🖼️',
          answer: 7,
          hint: 'Add them up: 1 + 3 + 2 + 1.',
          reteach: 'A packed lunch with 1 sandwich, 2 pieces of fruit and 1 drink has 1 + 2 + 1 = 4 things to pack. Add up every piece.',
          explanation: '1 + 3 + 2 + 1 = 7 small pieces. Seven small jobs feel much easier than one giant “make a poster” job!',
          concept: 'decomposition',
          difficulty: 2,
          easier: {
            id: 'm1-l6-q4e',
            kind: 'number',
            prompt: 'Beep split “clean the car” into: wash, rinse, dry. How many pieces is that?',
            answer: 3,
            hint: 'Count the pieces: wash, rinse, dry.',
            explanation: 'Wash, rinse and dry are 3 pieces.',
            concept: 'decomposition',
            difficulty: 1,
          },
        },
        {
          id: 'm1-l6-q5',
          kind: 'choice',
          prompt: 'Why do we break big problems into small pieces?',
          options: [
            'So we can skip the hard bits',
            'It makes the job take longer for no reason',
            'Small pieces are easier to understand and solve one at a time',
          ],
          answer: 2,
          hint: 'Think about eating a pizza. Why slice by slice?',
          reteach:
            'Climbing a mountain in one jump is impossible, but taking one step at a time gets you to the top. Small pieces make big things possible.',
          explanation: 'Small pieces are easier to think about and to do. Finish them one by one, and the big problem is solved!',
          concept: 'decomposition',
          difficulty: 1,
          challenge: {
            id: 'm1-l6-q5c',
            kind: 'choice',
            prompt: 'The piece “Make the party food” is still too big. How could you break it down even more?',
            options: ['Make sandwiches, cut up fruit, bake a cake', 'Have a party', 'Make the food faster'],
            answer: 0,
            hint: 'Which answer splits “food” into smaller jobs?',
            explanation:
              'Sandwiches, fruit and cake are three smaller pieces of “make the food”. When a piece is still too big, you break it down again!',
            concept: 'decomposition',
            difficulty: 3,
          },
        },
        {
          id: 'm1-l6-q6',
          kind: 'choice',
          prompt: 'What is the big word for breaking a big problem into smaller pieces?',
          options: ['Debugging', 'Decomposition', 'Decoration'],
          answer: 1,
          hint: 'It means “breaking down”. Debugging is something else – what was that?',
          reteach:
            'A jigsaw comes in lots of small pieces that together make one big picture. Breaking a big problem into pieces is called decomposition.',
          explanation: 'DECOMPOSITION means breaking a big problem down into smaller pieces. (Debugging means finding and fixing mistakes.)',
          concept: 'decomposition',
          difficulty: 2,
        },
      ],
    },
  ],
  teachBack: {
    prompt: 'Can you explain to a friend how to solve a really BIG problem, like tidying a very messy bedroom?',
    keyIdeas: [
      {
        label: 'Break the big problem into small pieces',
        words: ['break', 'small', 'pieces', 'smaller', 'split', 'chunks', 'bits', 'parts', 'decompos', 'chop'],
      },
      {
        label: 'Do one piece at a time',
        words: ['one at a time', 'one by one', 'each piece', 'each part', 'one piece', 'one bit', 'step by step', 'tick'],
      },
      {
        label: 'Put the pieces in a sensible order',
        words: ['order', 'before', 'after', 'first', 'then', 'next'],
      },
      {
        label: 'Small pieces are easier',
        words: ['easier', 'easy', 'simple', 'less scary', 'not so hard', 'not as hard', 'quicker'],
      },
    ],
    minIdeas: 2,
    cards: [
      'A big problem can feel too hard to start.',
      'So break it into small pieces.',
      'Put the pieces in a sensible order.',
      'Do one piece at a time until the whole problem is solved.',
    ],
    distractorCards: ['Try to do the whole thing in one go.', 'Skip any piece that looks hard.'],
    guided: [
      {
        id: 'm1-l6-tb1',
        kind: 'choice',
        prompt: 'What should you do with a really big problem?',
        options: ['Break it into small pieces', 'Give up straight away'],
        answer: 0,
        hint: 'Remember Beep’s messy bedroom.',
        explanation: 'Break it into small pieces – that’s decomposition!',
      },
      {
        id: 'm1-l6-tb2',
        kind: 'choice',
        prompt: 'Why are small pieces better?',
        options: ['They are easier to do one at a time', 'They make more mess'],
        answer: 0,
        hint: 'Think about eating a pizza slice by slice.',
        explanation: 'Small pieces are easier to understand and to finish.',
      },
      {
        id: 'm1-l6-tb3',
        kind: 'choice',
        prompt: 'Does the order of the pieces matter?',
        options: ['Sometimes – you write invitations before you hand them out', 'Never'],
        answer: 0,
        hint: 'Can you hand out an invitation that hasn’t been written?',
        explanation: 'Some pieces need other pieces done first, so we plan a sensible order.',
      },
    ],
    example:
      'When a problem is really big, you break it into small pieces, like toys, clothes, books and the bed. Then you put the pieces in a sensible order and do one piece at a time. Small pieces are much easier, and when they are all done the big problem is solved!',
  },
  guide: {
    objective:
      'By the end, your child can break a big everyday task into smaller pieces, break a piece down further if it is still too big, put the pieces in a sensible order, and split a robot mission into mini-missions. They know this is called decomposition.',
    minutes: 35,
    materials: [
      'A large sheet of paper and coloured pens for a “big job” mind map',
      'Sticky notes (or small squares of paper) – one per small piece',
      'A slightly messy corner of a room, or a pile of mixed toys, books and clothes',
      'Optional: a LEGO set with numbered bags or instructions',
    ],
    parentNotes: [
      {
        term: 'Decomposition',
        meaning:
          'Breaking a big problem into smaller, more manageable pieces. It is one of the four big ideas of “computational thinking” (with patterns, abstraction and algorithms) that schools teach.',
      },
      {
        term: 'Sub-problem / mini-mission',
        meaning:
          'One of the small pieces of a big problem. In the robot activity, “collect the apple” is a mini-mission inside the big mission.',
      },
      {
        term: 'Sequence',
        meaning: 'The order the pieces are done in. Some pieces depend on others (you write invitations before handing them out).',
      },
      {
        term: 'Functions (preview)',
        meaning:
          'In Module 6, children will learn functions – named mini-programs. Each function usually solves one small piece of a bigger problem, so today’s skill leads straight there.',
      },
    ],
    script: [
      'I have a challenge for you: tidy this whole messy pile! (Point at the pile of toys, books and clothes.) Hmm, how does that feel? A bit too big?',
      'Here’s a secret trick that programmers use. Instead of one giant job, we break it into SMALL PIECES. What smaller jobs are hiding inside “tidy the pile”?',
      'Yes! Toys in the box, books on the shelf, clothes in the basket. (Write each piece on a sticky note.) Each piece on its own is easy, isn’t it?',
      'Breaking a big problem into small pieces has a big name: DECOMPOSITION. It just means breaking down.',
      'Sometimes a piece is still too big. If our big job was “have a party”, the piece “make the food” is still big. So we break that down too: sandwiches, fruit, cake.',
      'Then we think about ORDER. Which pieces must happen before others? You can’t hand out invitations before you’ve written them!',
      'Programmers do this with everything. A video game is far too big to make in one go, so they make it piece by piece: the character, the levels, the score, the music.',
      'On screen, you will put the pieces of big jobs in order, and then help Beep with big missions by splitting them into mini-missions.',
      'At the end, you can teach ME how to solve a really big problem. Ready? Let’s break it down!',
    ],
    demonstrate: [
      'Write a big job (“Plan a birthday party”) in the middle of a big sheet of paper. Draw lines out to the pieces: invitations, food, decorations, games. Break “food” down again into smaller pieces.',
      'Put each piece on a sticky note and let your child arrange them in a sensible order on the table.',
      'Tidy the messy pile together using the pieces: first toys, then books, then clothes. Tick each piece off.',
      'On screen, before the robot level, point at the apple, banana and basket and say the three mini-missions out loud. Build the cards for mini-mission 1 only, run it, then add mini-mission 2.',
    ],
    questions: [
      {
        level: 'basic',
        q: 'What does decomposition mean?',
        answer: 'Breaking a big problem into smaller pieces.',
      },
      {
        level: 'basic',
        q: 'What small pieces are inside “get ready for school”?',
        answer: 'For example: wake up, wash, get dressed, eat breakfast, brush teeth, pack your bag, put on shoes.',
      },
      {
        level: 'thinking',
        q: 'Why is it easier to solve lots of small problems than one big one?',
        answer:
          'Small problems are easier to understand and you can finish them one at a time. You can also see your progress as you tick them off.',
      },
      {
        level: 'thinking',
        q: 'In the birthday party, which piece MUST come before handing out invitations?',
        answer: 'Choosing the day and time, and writing the invitations.',
      },
      {
        level: 'application',
        q: 'Break down “make a pizza” into at least four pieces and put them in order.',
        answer:
          'For example: make or buy the dough, roll it out, spread tomato sauce, add cheese and toppings, ask an adult to bake it, cut it into slices.',
      },
      {
        level: 'application',
        q: 'Beep must collect three stars and go to the flag. How would you split this mission?',
        answer: 'Into four mini-missions: get star 1, get star 2, get star 3, then go to the flag.',
      },
      {
        level: 'challenge',
        q: 'Pick a really big project, like “build a treehouse”. Break it into pieces, then break one of the pieces down again.',
        answer:
          'For example: plan, get wood, build the floor, build the walls, build the roof, add a ladder. Then “build the walls” becomes measure, cut, nail, paint. Any sensible two-level breakdown is great.',
      },
    ],
    mistakes: [
      {
        mistake: 'Making pieces that are still far too big (e.g. splitting “party” into “before the party” and “the party”).',
        why: 'Children stop at the first split because it already looks like an answer.',
        fix: 'For each piece ask: “Could you do this right now, without thinking about it more?” If not, break it down again.',
      },
      {
        mistake: 'Including pieces that don’t belong to the big job (like the distractors in the bedroom task).',
        why: 'Children sometimes list everything they might do, not only what solves the problem.',
        fix: 'Ask about every piece: “Does this help finish the big job?” Cross out the pieces that don’t.',
      },
      {
        mistake: 'Trying to build the whole robot mission at once and getting lost.',
        why: 'Ten or more cards are hard to plan in your head in one go.',
        fix: 'Use the mini-missions literally: build and run the cards for mini-mission 1 only. Once Beep picks up the first item, add the cards for mini-mission 2.',
      },
      {
        mistake: 'Forgetting a piece, so the job isn’t fully done.',
        why: 'When breaking down, it is easy to miss a part (like making the bed).',
        fix: 'After breaking down, imagine doing all the pieces. Is the big job completely done at the end? If not, a piece is missing.',
      },
    ],
    offline: [
      'Big Job Mind Map: write a big job (plan a family picnic, build a den) in the middle of a page and draw branches for each piece. Keep breaking pieces down until every piece is small enough to do right away.',
      'Tidy-Up Race: break tidying a room into pieces on sticky notes. Do the pieces one at a time and stick each finished note on a “Done!” sheet.',
      'LEGO by Bags: build a LEGO model one bag (or one page) at a time, and talk about how the designers decomposed the model for you.',
    ],
    exercises: [
      'Complete the four ordering tasks, both robot missions and the quiz on screen.',
      'For the robot missions, ask your child to say the mini-missions out loud BEFORE building any cards.',
      'On paper, break down “make a school poster” about your child’s favourite animal, then put the pieces in order.',
    ],
    homework: [
      'Choose one big job at home (tidy your desk, sort your toys, help cook dinner). Write its small pieces on a list and tick each one off as you do it.',
      'Ask a grown-up about a big project they have done (moving house, planning a holiday). Draw how they could break it into pieces.',
    ],
    checklist: [
      'Can explain decomposition in their own words.',
      'Can break a big everyday task into at least four sensible pieces.',
      'Can break a piece down again when it is still too big.',
      'Can put pieces in a sensible order and explain why one piece must come before another.',
      'Can split a robot mission with two items into mini-missions and solve it.',
    ],
    ifStuck:
      'Use food. Cut a sandwich or a piece of fruit into small pieces and say: “You can’t eat it all in one bite, but you can eat it piece by piece.” Then do the same with a job: “We can’t tidy the room in one go, but we can do the toys, then the books, then the clothes.” Children understand bite-sized pieces instantly, and the idea transfers.',
    extension:
      'Ask your child to plan a pretend video game: what pieces would it need (a character, levels, a score, sounds, a start screen)? Then break one piece, like “a level”, down further (the ground, obstacles, coins, the finish line). Explain that real game developers work exactly like this, often with different people building different pieces.',
  },
};

export default lesson;
