import { sha256 } from "./crypto";

export function createCommit(
  serverSeed: string,
  nonce: string
) {
  return sha256(`${serverSeed}:${nonce}`);
}

export function createCombinedSeed(
  serverSeed: string,
  clientSeed: string,
  nonce: string
) {
  return sha256(
    `${serverSeed}:${clientSeed}:${nonce}`
  );
}

export function seedToUint32(
  combinedSeed: string
): number {
  return parseInt(
    combinedSeed.slice(0, 8),
    16
  );
}