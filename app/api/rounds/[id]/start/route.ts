import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { createHash } from 'crypto';

const prisma = new PrismaClient();


function getOutcome(rows: number, dropColumn: number, combinedSeed: string) {
  const pegMap: number[][] = [];
  let pos = dropColumn;
  const path: string[] = [];

  
  for (let r = 0; r < rows; r++) {
    const rowPegs = Array.from({ length: r + 1 }, () => 0.5); 
    pegMap.push(rowPegs);
    
    
    const moveRight = parseInt(combinedSeed.slice(0, 8), 16) % 2 === 0; 
    if (moveRight && pos < 12) pos++;
    path.push(moveRight ? 'R' : 'L');
  }
  return { binIndex: pos, path, pegMap };
}

export async function POST(
  req: Request, 
  context: { params: Promise<{ id: string }> } // params ko Promise banaya
) {
  try {
    const { id } = await context.params; // params ko await kiya
    const { clientSeed, dropColumn } = await req.json();

    
    const round = await prisma.round.findUnique({ where: { id: id } });
    if (!round) return NextResponse.json({ error: "Round not found" }, { status: 404 });

    
    const combinedSeed = createHash('sha256')
      .update(`${round.serverSeed}:${clientSeed}:${round.nonce}`)
      .digest('hex');

   
    const { binIndex, path, pegMap } = getOutcome(12, dropColumn, combinedSeed);

    
    const updatedRound = await prisma.round.update({
      where: { id: id },
      data: {
        clientSeed,
        combinedSeed,
        pegMapHash: createHash('sha256').update(JSON.stringify(pegMap)).digest('hex'),
        binIndex,
        pathJson: JSON.stringify(path),
        status: 'STARTED',
        payoutMultiplier: 1.0, 
        betCents: 100
      },
    });

    return NextResponse.json(updatedRound);
  } catch (error: any) {
    console.error("API START ERROR:", error); 
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}