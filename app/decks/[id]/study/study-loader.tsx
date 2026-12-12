import Link from "next/link";
import { notFound } from "next/navigation";
import { listCards } from "@/lib/cards";
import { getDeck } from "@/lib/decks";
import { sortForStudy } from "@/lib/leitner";
import { StudySession } from "./study-session";

export async function StudyLoader({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const deck = await getDeck(id);
  if (!deck) notFound();
  const deckHref = `/decks/${deck.id}`;
  // Send the client only what it shows: no boxes, timestamps or keys.
  const cards = sortForStudy(await listCards(deck.id)).map(
    ({ id, front, back }) => ({ id, front, back }),
  );

  return (
    <div className="flex flex-col gap-8">
      <Link href={deckHref} className="text-blue-700 hover:underline">
        ← Back to deck
      </Link>
      <h1 className="text-3xl font-bold break-words">Study: {deck.name}</h1>
      {cards.length === 0 ? (
        <div className="flex flex-col gap-2">
          <p className="text-gray-600">No cards yet.</p>
          <Link href={deckHref} className="text-blue-700 hover:underline">
            Add cards to this deck
          </Link>
        </div>
      ) : (
        <StudySession cards={cards} deckHref={deckHref} />
      )}
    </div>
  );
}
