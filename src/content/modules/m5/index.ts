import type { Module } from '../../types';
import l1 from './l1';
import l2 from './l2';
import l3 from './l3';
import l4 from './l4';

const mod: Module = {
  id: 'm5',
  number: 5,
  title: 'Loops: Again and Again',
  emoji: '🔁',
  color: 'sun',
  description: 'Why say it ten times when you can say “repeat 10 times”? Meet loops!',
  lessons: [l1, l2, l3, l4],
};

export default mod;
