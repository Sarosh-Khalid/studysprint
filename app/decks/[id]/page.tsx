import { Suspense } from "react";
import Link from "next/link";
import { DeckDetail } from "./deck-detail";

export default function DeckPage({ params }: PageProps<"/decks/[id]">) {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-8 p-8">
      <Link href="/" className="text-blue-700 hover:underline">
        ← Back to decks
      </Link>
      <Suspense fallback={<p className="text-gray-500">Loading deck…</p>}>
        <DeckDetail params={params} />
      </Suspense>
    </main>
  );
}
