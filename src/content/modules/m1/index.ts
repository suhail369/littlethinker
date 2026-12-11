import type { Module } from '../../types';
import l1 from './l1';
import l2 from './l2';
import l3 from './l3';
import l4 from './l4';
import l5 from './l5';
import l6 from './l6';

const mod: Module = {
  id: 'm1',
  number: 1,
  title: 'Thinking Like a Programmer',
  emoji: '🧠',
  color: 'violet',
  description: 'Learn the secret super-power of programmers: thinking in clear, small steps!',
  lessons: [l1, l2, l3, l4, l5, l6],
};

export default mod;
