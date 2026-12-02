import { Ladder } from './rules';
import { LADDERS_PART_1 } from './laddersPart1';
import { LADDERS_PART_2 } from './laddersPart2';
import { LADDERS_PART_3 } from './laddersPart3';

export const LADDERS: Ladder[] = [
  ...LADDERS_PART_1,
  ...LADDERS_PART_2,
  ...LADDERS_PART_3,
];

export function getLadderById(id: number): Ladder {
  const found = LADDERS.find((l) => l.id === id);
  return found || LADDERS[0];
}
