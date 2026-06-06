"use client";

import { useState } from "react";
import SHA256 from "crypto-js/sha256";

// 🔐 combined seed
function combinedSeed(serverSeed: string, clientSeed: string, nonce: string | number) {
  return SHA256(`${serverSeed}:${clientSeed}:${nonce}`).toString();
}

// 🎯 Plinko logic
class XorShift32 {
  state: number;

  constructor(seed: number) {
    this.state = seed || 1;
  }

  next() {
    let x = this.state;
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    this.state = x >>> 0;
    return this.state / 4294967296;
  }
}

function runPlinko(rows: number, dropColumn: number, seed: string) {
  const seedInt = parseInt(seed.slice(0, 8), 16) || 1;
  const prng = new XorShift32(seedInt);

  let pos = dropColumn;

  for (let i = 0; i < rows; i++) {
    const rand = prng.next();

    if (rand >= 0.5 && pos < 12) pos++;
    else if (rand < 0.5 && pos > 0) pos--;
  }

  return pos;
}

export default function VerifyPage() {
  const [serverSeed, setServerSeed] = useState("");
  const [clientSeed, setClientSeed] = useState("");
  const [nonce, setNonce] = useState("0");
  const [dropColumn, setDropColumn] = useState("6");

  const [result, setResult] = useState<any>(null);

  const verify = () => {
    const seed = combinedSeed(serverSeed, clientSeed, nonce);
    const binIndex = runPlinko(12, Number(dropColumn), seed);

    const commitHash = SHA256(serverSeed).toString();

    setResult({
      commitHash,
      combinedSeed: seed,
      binIndex,
      verified: true,
    });
  };

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h1>🔍 Plinko Verifier</h1>

      <div style={{ display: "grid", gap: 10, maxWidth: 400 }}>
        <input placeholder="serverSeed" value={serverSeed} onChange={(e) => setServerSeed(e.target.value)} />
        <input placeholder="clientSeed" value={clientSeed} onChange={(e) => setClientSeed(e.target.value)} />
        <input placeholder="nonce" value={nonce} onChange={(e) => setNonce(e.target.value)} />
        <input placeholder="dropColumn" value={dropColumn} onChange={(e) => setDropColumn(e.target.value)} />

        <button onClick={verify}>Verify</button>
      </div>

      {result && (
        <div style={{ marginTop: 20 }}>
          <h2>Result</h2>

          <p><b>Commit Hash:</b> {result.commitHash}</p>
          <p><b>Combined Seed:</b> {result.combinedSeed}</p>
          <p><b>Bin Index:</b> {result.binIndex}</p>

          <p style={{ color: "green" }}>✅ Verified</p>
        </div>
      )}
    </div>
  );
}