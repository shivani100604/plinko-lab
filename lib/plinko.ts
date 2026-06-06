import { XorShift32 } from '@/lib/prng';

export function getOutcome(
  rows: number,
  dropColumn: number,
  combinedSeed: string
) {
  const seedInt = parseInt(combinedSeed.slice(0, 8), 16) || 1;

  const prng = new XorShift32(seedInt);

  let pos = dropColumn;
  const path: string[] = [];

  const MAX_COL = 12;
  const MIN_COL = 0;

  for (let r = 0; r < rows; r++) {
    const rand = prng.random();
    const moveRight = rand >= 0.5;

    if (moveRight && pos < MAX_COL) {
      pos++;
      path.push('R');
    } 
    else if (!moveRight && pos > MIN_COL) {
      pos--;
      path.push('L');
    } 
    else {
      
      const forcedMove = pos === MIN_COL ? 'R' : 'L';
      path.push(forcedMove);

      if (forcedMove === 'R') pos++;
      else pos--;
    }
  }

  return {
    binIndex: pos,
    path,
  };
}