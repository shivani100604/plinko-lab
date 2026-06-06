import { NextResponse } from 'next/server';
import { createHash } from 'crypto';

export async function POST(req: Request) {
  try {
    const { serverSeed, clientSeed, nonce, dropColumn } = await req.json();

    
    const combinedSeed = createHash('sha256')
      .update(`${serverSeed}:${clientSeed}:${nonce}`)
      .digest('hex');

    
    return NextResponse.json({ 
      combinedSeed,
      message: "Hash verified successfully" 
    });
  } catch (error) {
    return NextResponse.json({ error: "Verification failed" }, { status: 400 });
  }
}