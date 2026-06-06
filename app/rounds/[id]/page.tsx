import Link from 'next/link';

async function getRound(id: string) {
  const res = await fetch(
    `http://localhost:3000/api/rounds/${id}/reveal`,
    {
      cache: 'no-store',
    }
  );

  return res.json();
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const round = await getRound(id);

  return (
    <main className="min-h-screen p-10">
      <h1 className="text-4xl font-bold mb-6">
        Round Details
      </h1>

      <div className="space-y-2">
        <p>Round: {id}</p>
        <p>Bin: {round.binIndex}</p>
        <p>Nonce: {round.nonce}</p>
        <p>Server Seed: {round.serverSeed}</p>
      </div>

      <Link
        href="/verify"
        className="text-blue-500"
      >
        Verify Round
      </Link>
    </main>
  );
}