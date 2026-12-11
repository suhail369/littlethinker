import type { Module } from '../../types';
import l1 from './l1';
import l2 from './l2';
import l3 from './l3';
import l4 from './l4';

const mod: Module = {
  id: 'm3',
  number: 3,
  title: 'Variables: Boxes With Names',
  emoji: '📦',
  color: 'mint',
  description: 'Programs remember things by putting them in named boxes called variables.',
  lessons: [l1, l2, l3, l4],
};

export default mod;
