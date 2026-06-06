import { sha256 } from "./crypto";
import { XorShift32 } from "./prng";

export const ROWS = 12;

export function generateRound(
  seed: number,
  dropColumn: number
) {
  const rng = new XorShift32(seed);

  const pegMap: number[][] = [];

  for (let r = 0; r < ROWS; r++) {
    const row: number[] = [];

    for (let c = 0; c <= r; c++) {
      const bias =
        0.5 +
        (rng.random() - 0.5) * 0.2;

      row.push(
        Number(bias.toFixed(6))
      );
    }

    pegMap.push(row);
  }

  const pegMapHash = sha256(
    JSON.stringify(pegMap)
  );

  const adj =
    (dropColumn - Math.floor(ROWS / 2))
    * 0.01;

  let pos = 0;

  const path = [];

  for (let r = 0; r < ROWS; r++) {

    const pegIndex =
      Math.min(pos, r);

    let bias =
      pegMap[r][pegIndex] + adj;

    bias = Math.max(
      0,
      Math.min(1, bias)
    );

    const rnd = rng.random();

    const left = rnd < bias;

    if (!left) {
      pos++;
    }

    path.push({
      row: r,
      rnd,
      bias,
      direction:
        left ? "L" : "R"
    });
  }

  return {
    pegMap,
    pegMapHash,
    path,
    binIndex: pos
  };
}