import type { Module } from '../../types';
import l1 from './l1';
import l2 from './l2';
import l3 from './l3';

const mod: Module = {
  id: 'm8',
  number: 8,
  title: 'Putting It All Together',
  emoji: '🧩',
  color: 'indigo',
  description: 'Mix variables, decisions, loops, functions and lists to solve bigger puzzles.',
  lessons: [l1, l2, l3],
};

export default mod;
