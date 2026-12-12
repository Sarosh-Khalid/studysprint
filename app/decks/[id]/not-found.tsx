import Link from "next/link";

export default function DeckNotFound() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-4 p-8">
      <h1 className="text-3xl font-bold">Deck not found</h1>
      <p className="text-gray-600">This deck doesn&apos;t exist or was deleted.</p>
      <Link href="/" className="text-blue-700 hover:underline">
        ← Back to decks
      </Link>
    </main>
  );
}
