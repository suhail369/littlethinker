import type { Module } from '../../types';
import l1 from './l1';
import l2 from './l2';
import l3 from './l3';
import l4 from './l4';

const mod: Module = {
  id: 'm4',
  number: 4,
  title: 'Decisions: If This, Then That',
  emoji: '🔀',
  color: 'peach',
  description: 'Programs can choose what to do – just like you choose an umbrella when it rains.',
  lessons: [l1, l2, l3, l4],
};

export default mod;
