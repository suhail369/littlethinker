import type { PyError } from './harness';

export interface FriendlyError {
  title: string;
  explain: string;
  tip: string;
}

/** Turns a Python error into a child-friendly explanation. */
export function explainError(err: PyError): FriendlyError {
  const m = err.message;
  const where = err.line ? ` on line ${err.line}` : '';
  switch (err.type) {
    case 'NameError': {
      const name = /name '([^']+)'/.exec(m)?.[1];
      return {
        title: `Python doesn’t know the word “${name ?? '?'}”${where}`,
        explain: `Python looked for something called ${name ? `“${name}”` : 'that'} but couldn’t find it. It’s like asking for a box that was never made.`,
        tip: 'Check the spelling (capital letters matter!), make sure you created the variable BEFORE using it, and put text inside "quotes".',
      };
    }
    case 'SyntaxError': {
      let tip = 'Look carefully at that line: brackets ( ), quotes " " and colons : must all match up.';
      if (/expected ':'/.test(m)) tip = 'You forgot the colon “:” at the end of the line. Lines starting with if, else, for, while and def need one.';
      else if (/unterminated string|EOL while scanning|unterminated triple/.test(m)) tip = 'A piece of text is missing its closing quote mark. Every " needs a partner ".';
      else if (/was never closed/.test(m)) tip = 'A bracket was opened but never closed. Count your ( and ) – they should match.';
      else if (/unmatched/.test(m)) tip = 'There is a closing bracket with no opening partner.';
      else if (/'=' .*'=='|Maybe you meant '=='/.test(m)) tip = 'To COMPARE two things use == (two equals signs). One = puts a value in a box.';
      else if (/invalid character/.test(m)) tip = 'There is a strange character (maybe a curly quote “ ” from copying). Retype the quotes with your keyboard.';
      else if (/Perhaps you forgot a comma/.test(m)) tip = 'Python thinks a comma is missing between two things.';
      return {
        title: `Python couldn’t read your code${where}`,
        explain: `This is a “grammar” mistake: Python’s message was “${m}”. Python reads code very strictly, like a robot reading a recipe.`,
        tip,
      };
    }
    case 'IndentationError':
    case 'TabError':
      return {
        title: `The spaces at the start of a line are wrong${where}`,
        explain: /expected an indented block/.test(m)
          ? 'After a line ending in “:”, the next lines must be pushed in (indented) with 4 spaces to show they belong inside.'
          : 'Python uses the spaces at the start of each line to know which lines belong together. One line is pushed in too much or too little.',
        tip: 'Line up the lines that belong together. Use 4 spaces (or the Tab key) for each level.',
      };
    case 'TypeError':
      if (/concatenate str|can only concatenate|must be str, not int|unsupported operand type.*'str'|'int' and 'str'|'str' and 'int'/.test(m)) {
        return {
          title: `Mixing words and numbers${where}`,
          explain: 'You tried to join text and a number together. Python doesn’t know if you want maths or words!',
          tip: 'Turn the number into text with str(number), or turn text into a number with int(text). Remember: input() always gives text.',
        };
      }
      if (/missing \d+ required positional argument|takes \d+ positional argument/.test(m)) {
        return {
          title: `The function got the wrong number of inputs${where}`,
          explain: `Python said: “${m}”. A function machine needs exactly the inputs it was built for.`,
          tip: 'Look at the def line: count the inputs in the brackets, and give that many when you call it.',
        };
      }
      if (/not callable/.test(m)) {
        return { title: `That isn’t a function${where}`, explain: `Python said: “${m}”.`, tip: 'You may have put ( ) after a variable, or used a function name as a variable name.' };
      }
      return { title: `Wrong kind of thing${where}`, explain: `Python said: “${m}”.`, tip: 'Check whether each value is a number, text or a list, and whether that kind can do what you asked.' };
    case 'ValueError':
      if (/invalid literal for int/.test(m)) {
        return {
          title: `That isn’t a whole number${where}`,
          explain: 'int() can only turn things like "42" into numbers. It can’t turn words like "hello" (or "4.5") into a whole number.',
          tip: 'Type a whole number when the program asks, using digits only.',
        };
      }
      return { title: `A value didn’t make sense${where}`, explain: `Python said: “${m}”.`, tip: 'Check the value you gave to that function.' };
    case 'ZeroDivisionError':
      return {
        title: `Dividing by zero${where}`,
        explain: 'You can’t share sweets between 0 friends – there’s nobody to give them to! Computers can’t divide by zero either.',
        tip: 'Make sure the number you divide by is not 0. You could use an if to check first.',
      };
    case 'IndexError':
      return {
        title: `That position isn’t in the list${where}`,
        explain: 'You asked for an item number that the list doesn’t have. A list with 3 items has positions 0, 1 and 2 – there is no position 3!',
        tip: 'Remember Python counts from 0. The last item is at position len(list) - 1.',
      };
    case 'KeyError':
      return { title: `That key isn’t there${where}`, explain: `Python couldn’t find ${m} in the dictionary.`, tip: 'Check the spelling of the key, or add it first.' };
    case 'AttributeError':
      return { title: `That thing can’t do that${where}`, explain: `Python said: “${m}”.`, tip: 'Check the spelling after the dot, e.g. .append( ) or .upper( ).' };
    case 'RecursionError':
      return { title: 'A function kept calling itself forever', explain: 'The machine started itself again and again without stopping.', tip: 'Make sure there is a way for it to stop.' };
    case 'TimeoutError':
      return {
        title: 'Your program ran for too long',
        explain: 'It looks like a loop never stops – the condition never becomes False.',
        tip: 'Check your while loop: does something inside it change so the loop can finish?',
      };
    case 'KeyboardInterrupt':
      return { title: 'You stopped the program', explain: 'The program was stopped with the Stop button.', tip: 'If it was stuck in a loop, check the loop’s condition.' };
    case 'EOFError':
      return {
        title: 'The program wanted more answers',
        explain: 'Your program asked for input() more times than there were answers available.',
        tip: 'Check how many times your program calls input().',
      };
    default:
      return { title: `${err.type}${where}`, explain: `Python said: “${m}”.`, tip: 'Read the line Python points to and check it slowly, one piece at a time.' };
  }
}
