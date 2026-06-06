import { NextResponse } from "next/server";
import crypto from "crypto";

import { prisma } from "@/lib/prisma";
import { sha256 } from "@/lib/crypto";

export async function POST() {
  const serverSeed =
    crypto.randomBytes(32).toString("hex");

  const nonce =
    crypto.randomBytes(8).toString("hex");

  const commitHex =
    sha256(`${serverSeed}:${nonce}`);

  const round =
    await prisma.round.create({
      data: {
        status: "CREATED",

        nonce,
        commitHex,

        serverSeed,

        clientSeed: "",

        combinedSeed: "",

        pegMapHash: "",

        dropColumn: 6,

        binIndex: 0,

        payoutMultiplier: 1,

        betCents: 0,

        pathJson: "[]"
      }
    });

  return NextResponse.json({
    roundId: round.id,
    commitHex,
    nonce
  });
}