import { createHash } from 'crypto';

export function mulberry32(a: number) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function generateRoundResult(serverSeed: string, clientSeed: string, nonce: string, dropColumn: number) {
  const combinedSeed = createHash('sha256').update(`${serverSeed}:${clientSeed}:${nonce}`).digest('hex');
  const seed = parseInt(combinedSeed.substring(0, 8), 16);
  const rand = mulberry32(seed);
  const rows = 12;
  let pos = 0;
  const path = [];
  for (let r = 0; r < rows; r++) {
    if (rand() < 0.5) { path.push('L'); } 
    else { path.push('R'); pos += 1; }
  }
  return { binIndex: pos, path, pegMapHash: combinedSeed };
}