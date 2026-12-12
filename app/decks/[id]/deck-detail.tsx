import Link from "next/link";
import { notFound } from "next/navigation";
import { listCards } from "@/lib/cards";
import { getDeck } from "@/lib/decks";
import { deleteCard } from "../../actions";
import { AddCardForm } from "./add-card-form";

export async function DeckDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const deck = await getDeck(id);
  if (!deck) notFound();
  const cards = await listCards(deck.id);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-start justify-between gap-4">
        <h1 className="text-3xl font-bold break-words">{deck.name}</h1>
        <Link
          href={`/decks/${deck.id}/study`}
          className="shrink-0 rounded bg-green-600 px-4 py-2 font-medium text-white hover:bg-green-700"
        >
          Study
        </Link>
      </div>
      <AddCardForm deckId={deck.id} />
      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold">Cards ({cards.length})</h2>
        {cards.length === 0 ? (
          <p className="text-gray-600">No cards yet — add one above.</p>
        ) : (
          <ul className="divide-y divide-gray-200 rounded border border-gray-200">
            {cards.map((card) => (
              <li key={card.id} className="flex items-start gap-4 p-3">
                <div className="grid flex-1 gap-1 sm:grid-cols-2 sm:gap-4">
                  <p className="break-words font-medium">{card.front}</p>
                  <p className="break-words text-gray-700">{card.back}</p>
                </div>
                <span className="shrink-0 rounded bg-gray-100 px-2 py-0.5 text-sm text-gray-700">
                  Box {card.box}
                </span>
                <form action={deleteCard.bind(null, card.id)}>
                  <button
                    type="submit"
                    aria-label={`Delete card ${card.front}`}
                    className="text-sm text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </form>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
