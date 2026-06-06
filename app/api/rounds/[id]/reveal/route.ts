import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const round = await prisma.round.findUnique({
    where: { id },
  });

  if (!round) {
    return NextResponse.json(
      { error: "Round not found" },
      { status: 404 }
    );
  }

  await prisma.round.update({
    where: { id },
    data: {
      status: "REVEALED",
      revealedAt: new Date(),
    },
  });

  return NextResponse.json({
    roundId: round.id,
    serverSeed: round.serverSeed,
    clientSeed: round.clientSeed,
    nonce: round.nonce,
    combinedSeed: round.combinedSeed,
    pegMapHash: round.pegMapHash,
    binIndex: round.binIndex,
    path: JSON.parse(round.pathJson),
  });
}