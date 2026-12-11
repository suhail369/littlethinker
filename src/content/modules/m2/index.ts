import type { Module } from '../../types';
import l1 from './l1';
import l2 from './l2';
import l3 from './l3';
import l4 from './l4';

const mod: Module = {
  id: 'm2',
  number: 2,
  title: 'Algorithms: Recipes for Computers',
  emoji: '📜',
  color: 'sky',
  description: 'An algorithm is a recipe: exact steps in the right order. Let’s write some!',
  lessons: [l1, l2, l3, l4],
};

export default mod;
