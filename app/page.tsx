"use client";

import { useState } from "react";
import SHA256 from "crypto-js/sha256";

// 🎯 simple demo Plinko game (UI + logic)
export default function Page() {
  const [result, setResult] = useState<number | null>(null);

  const playGame = () => {
    // simple random result (demo)
    const randomSeed = Math.random().toString();
    const hash = SHA256(randomSeed).toString();

    const bin = parseInt(hash.slice(0, 6), 16) % 13; // 0-12 bins

    setResult(bin);
  };

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h1>🎮 Plinko Game</h1>

      <button onClick={playGame}>Drop Ball</button>

      {result !== null && (
        <div style={{ marginTop: 20 }}>
          <h2>🎯 Result</h2>
          <p>Ball landed on Bin: <b>{result}</b></p>
        </div>
      )}
    </div>
  );
}