import type { Module } from '../../types';
import l1 from './l1';
import l2 from './l2';
import l3 from './l3';
import l4 from './l4';

const mod: Module = {
  id: 'm7',
  number: 7,
  title: 'Lists: Lots of Things Together',
  emoji: '📋',
  color: 'teal',
  description: 'Keep many things in one tidy list – and learn why computers count from zero.',
  lessons: [l1, l2, l3, l4],
};

export default mod;
